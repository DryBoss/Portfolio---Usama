// Tracer threads: the way a flow is photographed with smoke or dye.
// Each step the trail layer fades a little and every tracer adds the short segment it just travelled,
// so it leaves a thread behind it that slowly disappears.

export function createTrails() {
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d')
  let W = 0, H = 0
  return {
    canvas, ctx,
    resize(w, h, dpr) {
      W = w; H = h
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineCap = 'round'
    },
    fade(amount) {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = `rgba(0,0,0,${amount})`
      ctx.fillRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
    },
    clear() { ctx.clearRect(0, 0, W, H) },
  }
}

// Segments that share a colour, stored as x0, y0, x1, y1 and drawn with a single stroke.
export function createBatch(size) {
  const segs = new Float32Array(size * 4)
  let n = 0
  return {
    add(x0, y0, x1, y1) { if (n < size) { const k = n++ * 4; segs[k] = x0; segs[k + 1] = y0; segs[k + 2] = x1; segs[k + 3] = y1 } },
    stroke(ctx, style, width) {
      if (n) {
        ctx.beginPath()
        for (let k = 0; k < n * 4; k += 4) { ctx.moveTo(segs[k], segs[k + 1]); ctx.lineTo(segs[k + 2], segs[k + 3]) }
        ctx.strokeStyle = style; ctx.lineWidth = width; ctx.stroke()
      }
      n = 0
    },
  }
}
