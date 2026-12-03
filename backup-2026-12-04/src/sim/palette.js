// Soft colour map for temperature on a white page, centred on the mean temperature:
// the well-mixed bulk stays white, rising warm fluid turns pale coral, sinking cool fluid pale teal.
const STOPS_HOT = [[0, '#ffffff'], [0.35, '#fdebe5'], [0.7, '#f5b3a0'], [1, '#e9806a']]
const STOPS_COLD = [[0, '#ffffff'], [0.35, '#e8f4f7'], [0.7, '#b2d9e4'], [1, '#6fb3c8']]

const hex = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16))

function ramp(stops, t) {
  for (let k = 1; k < stops.length; k++) {
    if (t <= stops[k][0]) {
      const [t0, c0] = stops[k - 1], [t1, c1] = stops[k]
      const f = (t - t0) / (t1 - t0), a = hex(c0), b = hex(c1)
      return a.map((x, j) => Math.round(x + (b[j] - x) * f))
    }
  }
  return hex(stops[stops.length - 1][1])
}

// 512 entries: index 0 is coldest, 256 is the mean, 511 is hottest. Packed as ABGR for ImageData.
export function buildLut() {
  const lut = new Uint32Array(512)
  for (let k = 0; k < 512; k++) {
    const s = (k - 256) / 256
    const [r, g, b] = s >= 0 ? ramp(STOPS_HOT, s) : ramp(STOPS_COLD, -s)
    lut[k] = (255 << 24) | (b << 16) | (g << 8) | r
  }
  return lut
}
