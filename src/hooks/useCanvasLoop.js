import { useEffect } from 'react'

// With reduced motion or data saver on, the live figures show a still frame instead of animating.
export const prefersStill = () =>
  typeof matchMedia === 'function' && (matchMedia('(prefers-reduced-motion: reduce)').matches || !!navigator.connection?.saveData)

// Runs a live figure on a canvas. The figure is built when the canvas comes near the screen, built again
// after a resize, and its tick() runs once per animation frame only while the canvas is on screen.
// make(canvas, { still }) returns { resize(W, H, dpr), tick(now, dt), dispose?(), slack?, margin? }:
//   tick() returns false when there is nothing left to do (a still frame is finished); fig.wake() restarts it.
//   slack: height changes (px) to ignore, such as a phone's address bar sliding away.
// `make` must keep the same identity between renders (wrap it in useCallback).
export default function useCanvasLoop(canvasRef, make) {
  useEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const fig = make(cv, { still: prefersStill() })
    let raf = 0, near = false, W = 0, H = 0, last = 0, dead = false, rt = 0

    const loop = (t) => {
      raf = 0
      if (dead || !near || !W) return
      const dt = last ? Math.min(t - last, 64) : 16.7
      last = t
      if (fig.tick(t, dt) !== false) raf = requestAnimationFrame(loop)
    }
    const wake = () => {
      if (!raf && near && !dead) { last = 0; raf = requestAnimationFrame(loop) }
    }
    const measure = () => {
      if (dead) return
      const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height)
      if (!w || !h) return
      if (W && Math.abs(w - W) <= 1 && Math.abs(h - H) <= (fig.slack || 1)) return
      W = w; H = h
      fig.resize(W, H, Math.min(window.devicePixelRatio || 1, 2))
      wake()
    }
    fig.wake = wake

    const ro = new ResizeObserver(() => {
      clearTimeout(rt)
      if (near) rt = setTimeout(measure, W ? 150 : 0)
    })
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting
      if (near) { measure(); wake() }
    }, { rootMargin: fig.margin || '120px 0px' })
    ro.observe(cv)
    io.observe(cv)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      clearTimeout(rt)
      ro.disconnect(); io.disconnect()
      fig.dispose?.()
    }
  }, [canvasRef, make])
}
