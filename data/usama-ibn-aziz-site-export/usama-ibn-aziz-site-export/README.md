# Usama Ibn Aziz: website export

Everything from https://sites.google.com/view/usamaibnaziz (the About, Resume and
Research & Projects pages), exported on 4 December 2026 so the site can be rebuilt
with a new design.

## What's inside

| Path | What it is |
|---|---|
| `data/site.json` | All the content as structured data: profile, contact, academic profiles, education, experience, 5 publications (with tools, methods, validation, results, DOIs), 4 manuscripts under review, 3 ongoing projects, skills, awards, each page's layout, every image, and the issues found. Use this to build the new site. |
| `content/*.md` | The same content as readable pages (`site-wide`, `about`, `resume`, `research-projects`), for copying into any site builder. Generated from `site.json`, so the two always agree. |
| `images/manifest.csv` | All 27 images: id, page, section, position, role, alt text, local file, original URL. |
| `images/gallery.html` | A visual index of every image. Open it in a browser. |
| `tools/download_assets.py` | Downloads the images, the CV and the original pages (see below). |
| `files/` | The CV PDF is saved here by the script. |
| `original-pages/` | Created by the script: each page's HTML and its exact visible text. |

## Step 1: download the images and the CV

The images are stored on Google's servers, so the zip lists them with their
addresses and includes a script that fetches them. You need Python 3.8 or newer
(free from python.org); nothing else to install.

Open a terminal in this folder and run:

```
python tools/download_assets.py
```

On Windows you can also use `py tools\download_assets.py`. It takes about a minute and:

- saves all 27 images into `images/about`, `images/icons`, `images/research` and `images/ui`, each with the right file type
- reads the live pages first, so if Google has changed an image's address since the export, it uses the new one; any image that isn't in the list is saved to `images/extra`
- saves each page's HTML and its exact text (with images marked by id) into `original-pages/`
- tries to download the CV embedded on the Resume page as `files/Usama-Ibn-Aziz-CV.pdf`
- fills in the saved file paths in `data/site.json` and `images/manifest.csv`, and rebuilds `images/gallery.html`

Running it again skips anything already downloaded (`--force` re-downloads).
`python tools/download_assets.py --help` lists the options.

If you'd rather not run anything, `images/gallery.html` shows every image from
its Google address, and you can right-click to save any of them.

## What's exact and what's rewritten

- **As on the site:** names, titles, dates, numbers, DOIs, journal details,
  quartiles and impact factors, tools, methods, validation details, results,
  manuscript IDs, author lists, every list (skills, awards, interests, projects),
  headings, labels, links and image addresses.
- **Rewritten:** the longer paragraphs (About intro and "Nice to Meet You",
  Resume summary and About, experience bullets, publication summaries, project
  focus lines). The tool I used to read the site returns those paraphrased, so
  they are close rewrites you can use as draft copy. For the original wording,
  run the script and look in `original-pages/*.md`.

## Check these before the new site goes live

1. **Email.** The address shown is `usamaibnaziz@email.com`, but the link
   behind it goes to `email@email.com`, a placeholder. Confirm the real address.
2. **Plastic porous media paper.** Marked Published (27 September 2026) with DOI
   10.1155/amse/2131215, but also listed under Manuscripts under Review
   (ID 2131215). The DOI returned an error when checked on 4 December 2026; the
   other four resolved. Confirm its status and list it once.
3. **Heading typo.** The research sections are titled "Reaserch 1" to "Reaserch 5".
4. **R² value.** The Journal of Energy Storage paper gives the Random Forest R²
   as about 0.97 in its summary and on the Resume, but 0.98 in the Key result.
5. **Resume publications.** The Resume lists four papers; Research & Projects has
   five. The ICMERE 2025 conference paper is missing from the Resume.
6. **Publisher of Nature Environment and Pollution Technology.** The site says EM
   International; library records list Technoscience Publications.

Smaller items (a leftover "Not specified in the provided paper" line, title
variants between pages, a two-stage project status, missing author lists, the
Google Scholar logo as the About page's social preview, redirect-wrapped profile
links, missing alt text, the CV file name) are in `issues_found` in `site.json`.

## How `site.json` is organised

| Key | Contents |
|---|---|
| `export` | Source, export date, which fields are rewritten, download date (set by the script) |
| `navigation`, `pages` | Menu, each page's title, social preview text and block-by-block layout |
| `profile` | Name, headline, keywords, intro and about text, research interests |
| `contact`, `academic_profiles` | Email (with the placeholder note), phone, LinkedIn; Google Scholar, ResearchGate, ORCID, Scopus, Web of Science with clean URLs and ids |
| `education`, `experience` | Degree, CGPA, graduation date; three research roles with dates and highlights |
| `publications` | Five papers in site order, each with venue, metrics, status, DOI, authors (where known), tools, methods, validation, results, summaries and its images |
| `manuscripts_under_review`, `ongoing_projects`, `current_projects_resume` | Four manuscripts with authors and IDs; three projects; the Resume's project list |
| `skills`, `honors_awards` | Skills by group; five awards with years |
| `files` | The CV (filled in by the script) |
| `images` | 27 images with page, section, position, role, alt text, source URL and local file |
| `issues_found` | Everything above that needs checking, with suggestions |

Images are referenced by id (for example `research-2-image-3`). In each research
block the first image sits above the paper title and the rest are figures; no
image has a caption or descriptive alt text on the current site.

## Details added from outside the site

The research blocks don't show authors. Author lists for two papers come from
the publisher's page (the ICMERE 2025 paper) and from library records (the 2024
Markov chain paper); each says where it came from in `authors_source`. The
plastic porous media paper's authors come from the site's own under-review list.
DOIs were checked on 4 December 2026, as noted in each paper's `check` field.
