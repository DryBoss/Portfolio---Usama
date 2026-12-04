#!/usr/bin/env python3
"""Download the images, the embedded CV and the original pages of
https://sites.google.com/view/usamaibnaziz into this export folder.

Run it from anywhere, with Python 3.8 or newer (nothing else to install):

    python tools/download_assets.py

What it does
  * reads the three live pages and saves each one's HTML and exact visible
    text into original-pages/
  * downloads every image listed in data/site.json into images/, with the
    right file type; if Google has changed an image's address since the
    export, it uses the address on the live page instead
  * also saves any image on the live pages that is not in the list
  * tries to download the CV embedded on the Resume page into files/
  * writes the saved file paths into data/site.json and images/manifest.csv
  * rebuilds images/gallery.html, a visual index of every image

Run it again at any time: files that are already there are skipped.

Options
  --force      download images and the CV again even if they already exist
  --no-pages   don't read the live pages; just download the listed images
  --no-cv      skip the CV
  --offline    no internet: only rebuild images/manifest.csv and images/gallery.html
  --delay S    seconds to wait between requests (default 0.4)
"""

import argparse
import csv
import html
import http.client
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE_JSON = ROOT / "data" / "site.json"
MANIFEST_CSV = ROOT / "images" / "manifest.csv"
GALLERY_HTML = ROOT / "images" / "gallery.html"
PAGES_DIR = ROOT / "original-pages"

USER_AGENT = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/126.0 Safari/537.36")
IMAGE_ACCEPT = "image/png,image/jpeg,image/gif,image/*;q=0.8,*/*;q=0.5"

# Images uploaded by the site owner live on these hosts. Google's own UI
# images (gstatic.com) are only downloaded when they are in the list.
CONTENT_HOSTS = ("sites.google.com/sitesv-images-rt/", "googleusercontent.com/")
CONTENT_IMAGE_RE = re.compile(
    r"https://(?:sites\.google\.com/sitesv-images-rt/[A-Za-z0-9_\-]+"
    r"|lh[0-9]+\.googleusercontent\.com/[A-Za-z0-9_\-/]+)"
    r"(?:=[A-Za-z0-9_\-]+)?")
DRIVE_ID_RES = (
    re.compile(r"drive\.google\.com/file/d/([A-Za-z0-9_\-]{20,})"),
    re.compile(r"docs\.google\.com/file/d/([A-Za-z0-9_\-]{20,})"),
    re.compile(r"drive\.google\.com/(?:open|uc)\?(?:[^\"'<>\s]*?&)?id=([A-Za-z0-9_\-]{20,})"),
)
MATCH_PREFIX = 24
EXTENSIONS = {
    "image/png": ".png", "image/jpeg": ".jpg", "image/gif": ".gif",
    "image/webp": ".webp", "image/svg+xml": ".svg", "image/avif": ".avif",
    "image/x-icon": ".ico", "image/vnd.microsoft.icon": ".ico",
}


class FetchError(Exception):
    pass


def say(message=""):
    print(message, flush=True)


def fetch(url, accept="*/*", tries=3, timeout=45):
    """Return (body, content_type, content_disposition) or raise FetchError."""
    last = "unknown error"
    for attempt in range(1, tries + 1):
        request = urllib.request.Request(url, headers={
            "User-Agent": USER_AGENT,
            "Accept": accept,
            "Accept-Language": "en-US,en;q=0.8",
        })
        try:
            with urllib.request.urlopen(request, timeout=timeout) as response:
                return (response.read(),
                        response.headers.get("Content-Type") or "",
                        response.headers.get("Content-Disposition") or "")
        except urllib.error.HTTPError as err:
            last = "HTTP %d" % err.code
            if err.code in (400, 401, 403, 404, 410):
                break
        except (OSError, http.client.HTTPException) as err:
            last = str(getattr(err, "reason", err)) or err.__class__.__name__
            if "CERTIFICATE_VERIFY_FAILED" in last:
                raise FetchError(
                    "SSL certificate check failed. On a Mac, open your Python folder in "
                    "Applications and run 'Install Certificates.command', then try again.")
        if attempt < tries:
            time.sleep(1.5 * attempt)
    raise FetchError(last)


def sniff_extension(data, content_type=""):
    """File extension from the file's first bytes, falling back to Content-Type."""
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if data.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return ".gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    if data[4:12] in (b"ftypavif", b"ftypavis"):
        return ".avif"
    if data.startswith(b"%PDF"):
        return ".pdf"
    if data.startswith(b"\x00\x00\x01\x00"):
        return ".ico"
    start = data[:1024].lstrip().lower()
    if start.startswith(b"<svg") or (start.startswith(b"<?xml") and b"<svg" in start):
        return ".svg"
    if start.startswith((b"<!doctype", b"<html", b"<head", b"<body")):
        return ""
    return EXTENSIONS.get(content_type.split(";")[0].strip().lower(), "")


def image_key(url):
    """Identity of an image, ignoring Google's size ending such as =w1280."""
    base = url.split("=", 1)[0]
    if "/sitesv-images-rt/" in base:
        return base.rsplit("/", 1)[-1]
    if "googleusercontent.com/" in base:
        return base.split("googleusercontent.com/", 1)[1]
    return base


def is_content_image(url):
    return any(host in url for host in CONTENT_HOSTS)


def normalise(text):
    """Undo the escaping Google uses inside scripts and attributes."""
    text = text.replace("\\u003d", "=").replace("\\u0026", "&").replace("\\/", "/")
    return html.unescape(text)


def clean_href(href, page_url):
    href = (href or "").strip()
    if not href or href.startswith(("#", "javascript:")):
        return ""
    href = urllib.parse.urljoin(page_url, href)
    parsed = urllib.parse.urlparse(href)
    if parsed.netloc.endswith("google.com") and parsed.path == "/url":
        target = urllib.parse.parse_qs(parsed.query).get("q")
        if target:
            href = target[0]
    return href


def rel(path):
    return Path(path).resolve().relative_to(ROOT).as_posix()


class PageReader(HTMLParser):
    """One pass over a page: <img> sources in order, og:image, title, visible text."""

    SKIP = {"script", "style", "noscript", "template", "svg", "iframe", "object", "head"}
    BLOCK = {"p", "div", "section", "article", "header", "footer", "nav", "main", "aside",
             "ul", "ol", "table", "tr", "td", "th", "blockquote", "figure", "figcaption",
             "form", "hr", "dl", "dt", "dd"}
    HEADINGS = {"h1": 1, "h2": 2, "h3": 3, "h4": 4, "h5": 5, "h6": 6}

    def __init__(self, page_url):
        super().__init__(convert_charrefs=True)
        self.page_url = page_url
        self.images = []
        self.og_image = None
        self.title = None
        self.lines = []
        self._parts = []
        self._prefix = ""
        self._skip = 0
        self._links = []
        self._in_head = False
        self._in_title = False

    def _flush(self):
        text = " ".join("".join(self._parts).split())
        if text:
            self.lines.append(self._prefix + text)
        self._parts = []
        self._prefix = ""

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "head":
            self._in_head = True
        elif tag == "body":
            self._in_head = False
            self._skip = 0  # in case </head> was left out
        if tag == "meta" and a.get("property") == "og:image" and a.get("content"):
            self.og_image = a["content"]
        if tag == "title" and self._in_head:
            self._in_title = True
        if tag in self.SKIP:
            self._skip += 1
            return
        if self._skip:
            return
        if tag in self.HEADINGS:
            self._flush()
            self._prefix = "#" * self.HEADINGS[tag] + " "
        elif tag == "li":
            self._flush()
            self._prefix = "- "
        elif tag == "br" or tag in self.BLOCK:
            self._flush()
        elif tag == "a":
            self._links.append(a.get("href", ""))
        elif tag == "img":
            src = a.get("src", "")
            if src:
                src = urllib.parse.urljoin(self.page_url, src)
                self.images.append(src)
                self._flush()
                self.lines.append("[image: %s]" % src)

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag == "head":
            self._in_head = False
        if tag in self.SKIP:
            if self._skip:
                self._skip -= 1
            return
        if self._skip:
            return
        if tag in self.HEADINGS or tag == "li" or tag in self.BLOCK:
            self._flush()
        elif tag == "a":
            href = clean_href(self._links.pop() if self._links else "", self.page_url)
            if href:
                self._parts.append(" <%s> " % href)

    def handle_data(self, data):
        if self._in_title:
            self.title = ((self.title or "") + data).strip()
        if self._skip:
            return
        self._parts.append(data)

    def close(self):
        super().close()
        self._flush()


def render_text(reader, id_by_key, page_url):
    """The page's visible text as light Markdown, with images shown by id."""
    out = ["<!-- Visible text of %s, saved %s by tools/download_assets.py -->"
           % (page_url, date.today().isoformat())]
    if reader.title:
        out += ["", "<!-- Page title: %s -->" % reader.title]
    previous = None
    for line in reader.lines:
        if line.startswith("[image: ") and line.endswith("]"):
            src = normalise(line[len("[image: "):-1])
            line = "[image: %s]" % id_by_key.get(image_key(src), src)
        if line == previous:
            continue
        if not (line.startswith("- ") and previous and previous.startswith("- ")):
            out.append("")
        out.append(line)
        previous = line
    return "\n".join(out).strip() + "\n"


def reconcile(images, live_by_page, other_by_page):
    """Match listed images to the live pages. Returns (updated ids, added ids)."""
    updated, added = [], []
    taken = set()
    for slug, live_urls in live_by_page.items():
        live = []
        seen = set()
        for url in live_urls:
            key = image_key(url)
            if key not in seen:
                seen.add(key)
                live.append(url)
        listed = [img for img in images
                  if img.get("page") == slug and is_content_image(img.get("source_url", ""))]
        matched = {}
        # 1. same image, or the same long prefix (a copying slip in the tail)
        for img in listed:
            key = image_key(img["source_url"])
            for url in live:
                live_key = image_key(url)
                if live_key in taken:
                    continue
                if live_key == key or live_key[:MATCH_PREFIX] == key[:MATCH_PREFIX]:
                    matched[img["id"]] = url
                    taken.add(live_key)
                    break
        # 2. Google re-issued the addresses: pair the rest by position if counts agree
        if len(live) == len(listed):
            for img, url in zip(listed, live):
                live_key = image_key(url)
                if img["id"] not in matched and live_key not in taken:
                    matched[img["id"]] = url
                    taken.add(live_key)
        for img in listed:
            url = matched.get(img["id"])
            if url and image_key(url) != image_key(img["source_url"]):
                img.setdefault("source_url_at_export", img["source_url"])
                img["source_url"] = url
                updated.append(img["id"])
        # 3. anything else on the page (extra <img>, og:image, images inside page code)
        known = {image_key(i["source_url"]) for i in images}
        count = sum(1 for i in images if i.get("id", "").startswith(slug + "-extra-"))
        for url in live + other_by_page.get(slug, []):
            live_key = image_key(url)
            if live_key in taken or live_key in known:
                continue
            count += 1
            new_id = "%s-extra-%d" % (slug, count)
            images.append({
                "id": new_id, "page": slug,
                "section": "found on the live page, not in the original list",
                "position": count, "role": "unlisted", "alt_on_site": "",
                "source_url": url, "save_as": "images/extra/" + new_id, "file": None,
            })
            added.append(new_id)
            taken.add(live_key)
            known.add(live_key)
    return updated, added


def existing_file(entry):
    if entry.get("file"):
        path = ROOT / entry["file"]
        if path.is_file() and path.stat().st_size > 0:
            return path
    stem = ROOT / entry["save_as"]
    if stem.parent.is_dir():
        for path in sorted(stem.parent.glob(stem.name + ".*")):
            if path.is_file() and path.stat().st_size > 0:
                return path
    return None


def download_images(images, force, delay):
    saved, skipped, failed = 0, 0, []
    for img in images:
        found = existing_file(img)
        if found and not force:
            img["file"] = rel(found)
            skipped += 1
            continue
        try:
            data, content_type, _ = fetch(img["source_url"], accept=IMAGE_ACCEPT)
            ext = sniff_extension(data, content_type)
            if not ext or ext == ".pdf":
                raise FetchError("the server did not send an image")
            target = ROOT / (img["save_as"] + ext)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
            img["file"] = rel(target)
            saved += 1
            say("  saved   %s" % img["file"])
        except FetchError as err:
            failed.append((img["id"], str(err)))
            say("  FAILED  %s (%s)" % (img["id"], err))
        time.sleep(delay)
    return saved, skipped, failed


def download_cv(resume_text, files, force, delay):
    entry = next((f for f in files if f.get("id") == "cv"), None)
    if entry is None:
        return "no CV entry in data/site.json"
    target = ROOT / entry["save_as"]
    if target.is_file() and target.stat().st_size > 0 and not force:
        entry["file"] = rel(target)
        return "already saved as " + entry["file"]
    if resume_text is None:
        return "skipped: the Resume page could not be read"
    ids = []
    for pattern in DRIVE_ID_RES:
        for match in pattern.finditer(resume_text):
            if match.group(1) not in ids:
                ids.append(match.group(1))
    if not ids:
        return "no Google Drive link found on the Resume page"
    for file_id in ids:
        for url in ("https://drive.google.com/uc?export=download&id=" + file_id,
                    "https://drive.usercontent.google.com/download?id=%s&export=download&confirm=t"
                    % file_id):
            try:
                data, _, _ = fetch(url, accept="application/pdf,*/*;q=0.8", tries=2)
            except FetchError:
                continue
            finally:
                time.sleep(delay)
            if data.startswith(b"%PDF"):
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
                entry["file"] = rel(target)
                entry["source_url"] = "https://drive.google.com/file/d/%s/view" % file_id
                return "saved as " + entry["file"]
    return ("found the Drive link but could not download a PDF; the file may not be "
            "shared publicly. Download it from the Resume page and save it as "
            + entry["save_as"])


def write_manifest(images):
    MANIFEST_CSV.parent.mkdir(parents=True, exist_ok=True)
    with MANIFEST_CSV.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        writer.writerow(["id", "page", "section", "position", "role", "alt_on_site",
                         "file", "source_url"])
        for img in images:
            writer.writerow([img.get("id", ""), img.get("page", ""), img.get("section", ""),
                             img.get("position", ""), img.get("role", ""),
                             img.get("alt_on_site", ""), img.get("file") or "",
                             img.get("source_url", "")])


GALLERY_TEMPLATE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Image gallery: Usama Ibn Aziz site export</title>
<style>
  :root { --ink: #1d232b; --muted: #5d6773; --line: #dfe3e8; --bg: #f6f7f9; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 15px/1.5 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
         color: var(--ink); background: var(--bg); }
  header { padding: 32px 40px 8px; max-width: 1240px; margin: 0 auto; }
  h1 { font-size: 24px; margin: 0 0 6px; }
  header p { margin: 0 0 6px; color: var(--muted); max-width: 760px; }
  main { padding: 8px 40px 48px; max-width: 1240px; margin: 0 auto; }
  h2 { font-size: 17px; margin: 32px 0 12px; padding-bottom: 6px; border-bottom: 1px solid var(--line); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
  figure { margin: 0; background: #fff; border: 1px solid var(--line); border-radius: 10px;
           overflow: hidden; display: flex; flex-direction: column; }
  .frame { aspect-ratio: 4 / 3; display: flex; align-items: center; justify-content: center;
           background-color: #e9ecf0;
           background-image: linear-gradient(45deg, #dde1e6 25%, transparent 25%),
             linear-gradient(-45deg, #dde1e6 25%, transparent 25%),
             linear-gradient(45deg, transparent 75%, #dde1e6 75%),
             linear-gradient(-45deg, transparent 75%, #dde1e6 75%);
           background-size: 16px 16px; background-position: 0 0, 0 8px, 8px -8px, -8px 0; }
  .frame img { max-width: 100%; max-height: 100%; object-fit: contain; }
  figcaption { padding: 10px 12px 12px; font-size: 13px; color: var(--muted); }
  figcaption b { display: block; color: var(--ink); font-size: 14px; margin-bottom: 2px;
                 word-break: break-all; }
  figcaption a { color: #1f5fbf; }
  .tag { display: inline-block; font-size: 12px; padding: 1px 7px; border-radius: 99px;
         background: #eef1f5; margin-right: 4px; }
  .missing { color: #b3261e; }
</style>
</head>
<body>
<header>
  <h1>Image gallery</h1>
  <p>__SUMMARY__</p>
  <p>Images not downloaded yet are shown from their Google address, which needs an internet connection. Run <code>python tools/download_assets.py</code> to save them all locally; this page is rebuilt when it finishes.</p>
</header>
<main>
__SECTIONS__
</main>
</body>
</html>
"""


def write_gallery(images):
    esc = html.escape
    groups = []
    for img in images:
        label = "%s · %s" % (img.get("page", ""), img.get("section", ""))
        if not groups or groups[-1][0] != label:
            groups.append((label, []))
        groups[-1][1].append(img)
    local_count = 0
    sections = []
    for label, items in groups:
        cards = []
        for img in items:
            local = img.get("file")
            if local and (ROOT / local).is_file():
                local_count += 1
                src = Path(local).relative_to("images").as_posix() if local.startswith("images/") \
                    else "../" + local
                where = '<a href="%s">%s</a>' % (esc(src), esc(local))
            else:
                src = img.get("source_url", "")
                where = '<span class="missing">not downloaded yet</span> · <a href="%s">source</a>' \
                    % esc(src)
            alt = img.get("alt_on_site") or ""
            cards.append(
                '<figure><div class="frame"><img src="%s" alt="%s" loading="lazy" '
                'referrerpolicy="no-referrer"></div><figcaption><b>%s</b>'
                '<span class="tag">%s</span><span class="tag">position %s</span><br>'
                'alt text on site: %s<br>%s</figcaption></figure>'
                % (esc(src), esc(img.get("id", "")), esc(img.get("id", "")),
                   esc(str(img.get("role", ""))), esc(str(img.get("position", ""))),
                   esc(alt) if alt else "none", where))
        sections.append('<h2>%s</h2>\n<div class="grid">\n%s\n</div>' % (esc(label), "\n".join(cards)))
    summary = "%d images from https://sites.google.com/view/usamaibnaziz, grouped by page and section; %d saved locally." \
        % (len(images), local_count)
    page = GALLERY_TEMPLATE.replace("__SUMMARY__", esc(summary)).replace("__SECTIONS__", "\n".join(sections))
    GALLERY_HTML.parent.mkdir(parents=True, exist_ok=True)
    GALLERY_HTML.write_text(page, encoding="utf-8")


def save_site(site):
    SITE_JSON.write_text(json.dumps(site, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def parse_args(argv):
    parser = argparse.ArgumentParser(
        description="Download the images, CV and original pages for this site export.")
    parser.add_argument("--force", action="store_true", help="download again even if files exist")
    parser.add_argument("--no-pages", action="store_true", help="don't read the live pages")
    parser.add_argument("--no-cv", action="store_true", help="skip the embedded CV")
    parser.add_argument("--offline", action="store_true",
                        help="no internet: rebuild images/manifest.csv and images/gallery.html only")
    parser.add_argument("--delay", type=float, default=0.4, help="seconds between requests")
    return parser.parse_args(argv)


def main(argv=None):
    try:
        sys.stdout.reconfigure(errors="replace")
    except (AttributeError, ValueError):
        pass
    args = parse_args(argv)
    site = json.loads(SITE_JSON.read_text(encoding="utf-8"))
    images = site["images"]

    if args.offline:
        for img in images:
            found = existing_file(img)
            img["file"] = rel(found) if found else None
        write_manifest(images)
        write_gallery(images)
        say("Rebuilt images/manifest.csv and images/gallery.html (%d images)." % len(images))
        return 0

    pages = {}
    if not args.no_pages:
        say("Reading the live pages...")
        live_by_page, other_by_page = {}, {}
        for page in site["pages"]:
            slug, url = page["slug"], page["url"]
            try:
                raw, _, _ = fetch(url, accept="text/html,application/xhtml+xml,*/*;q=0.8")
            except FetchError as err:
                say("  could not read %s (%s); its images will use the saved list" % (slug, err))
                continue
            text = raw.decode("utf-8", errors="replace")
            reader = PageReader(url)
            reader.feed(text)
            reader.close()
            body = [normalise(src) for src in reader.images]
            live_by_page[slug] = [src for src in body if is_content_image(src)]
            others = [normalise(reader.og_image)] if reader.og_image else []
            others += [u for u in CONTENT_IMAGE_RE.findall(normalise(text))]
            other_by_page[slug] = [u for u in others if is_content_image(u)]
            pages[slug] = (raw, reader, url, normalise(text))
            say("  read %-18s %d images on the page" % (slug, len(live_by_page[slug])))
            time.sleep(args.delay)
        updated, added = reconcile(images, live_by_page, other_by_page)
        if updated:
            say("  %d image address(es) had changed and were updated: %s"
                % (len(updated), ", ".join(updated)))
        if added:
            say("  %d image(s) on the live pages were not in the list and were added: %s"
                % (len(added), ", ".join(added)))

    cv_result = "skipped (--no-cv)"
    failed = []
    try:
        say("Downloading %d images..." % len(images))
        saved, skipped, failed = download_images(images, args.force, args.delay)
        if not args.no_cv:
            resume = pages.get("resume")
            cv_result = download_cv(resume[3] if resume else None, site.get("files", []),
                                    args.force, args.delay)
        if pages:
            PAGES_DIR.mkdir(parents=True, exist_ok=True)
            id_by_key = {image_key(img["source_url"]): img["id"] for img in images}
            for slug, (raw, reader, url, _) in pages.items():
                (PAGES_DIR / (slug + ".html")).write_bytes(raw)
                (PAGES_DIR / (slug + ".md")).write_text(
                    render_text(reader, id_by_key, url), encoding="utf-8")
    finally:
        site["export"]["assets_downloaded_on"] = date.today().isoformat()
        save_site(site)
        write_manifest(images)
        write_gallery(images)

    say("")
    say("Images: %d saved, %d already there, %d failed." % (saved, skipped, len(failed)))
    for image_id, reason in failed:
        say("  %s: %s" % (image_id, reason))
    say("CV: " + cv_result)
    if pages:
        say("Original pages: %s saved in original-pages/" % ", ".join(sorted(pages)))
    say("Updated data/site.json and images/manifest.csv. Open images/gallery.html to browse.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
