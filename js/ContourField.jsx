// Full-field topographic contour background: a smooth periodic scalar field
// traced at evenly spaced levels with marching squares, tiled seamlessly.
const W = 2000, H = 1400;
const WAVES = [
  { m: 1, n: 1, a: 1.00, p: 0.0, q: 0.6 },
  { m: 2, n: 1, a: 0.62, p: 1.1, q: 2.2 },
  { m: 1, n: 2, a: 0.55, p: 2.4, q: 0.3 },
  { m: 3, n: 2, a: 0.34, p: 0.7, q: 1.7 },
  { m: 2, n: 3, a: 0.28, p: 2.9, q: 2.6 },
  { m: 4, n: 1, a: 0.20, p: 1.9, q: 0.9 },
  { m: 1, n: 4, a: 0.16, p: 0.4, q: 1.2 },
  { m: 5, n: 3, a: 0.11, p: 2.1, q: 0.2 },
];

function fieldAt(u, v, relief) {
  let z = 0, norm = 0;
  for (const w of WAVES) {
    const k = Math.pow(w.a, 1 / Math.max(relief, 0.2));
    z += k * Math.sin(2 * Math.PI * w.m * u + w.p) * Math.sin(2 * Math.PI * w.n * v + w.q);
    norm += k;
  }
  return z / norm;
}

function contourSegments({ levels, relief, res = 150 }) {
  const cols = res, rows = Math.round(res * H / W);
  const grid = [];
  for (let j = 0; j <= rows; j++) {
    const row = [];
    for (let i = 0; i <= cols; i++) row.push(fieldAt(i / cols, j / rows, relief));
    grid.push(row);
  }
  const dx = W / cols, dy = H / rows;
  const out = [];
  for (let l = 0; l < levels; l++) {
    const t = -0.9 + (1.8 * (l + 0.5)) / levels;
    let d = "";
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = grid[j][i], b = grid[j][i + 1], c = grid[j + 1][i + 1], e = grid[j + 1][i];
        const x0 = i * dx, y0 = j * dy, x1 = x0 + dx, y1 = y0 + dy;
        const ix = (va, vb, pa, pb) => pa + ((t - va) / (vb - va)) * (pb - pa);
        const pts = [];
        if ((a < t) !== (b < t)) pts.push([ix(a, b, x0, x1), y0]);
        if ((b < t) !== (c < t)) pts.push([x1, ix(b, c, y0, y1)]);
        if ((c < t) !== (e < t)) pts.push([ix(c, e, x1, x0), y1]);
        if ((e < t) !== (a < t)) pts.push([x0, ix(e, a, y1, y0)]);
        for (let k = 0; k + 1 < pts.length; k += 2) {
          d += `M${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}L${pts[k + 1][0].toFixed(1)} ${pts[k + 1][1].toFixed(1)}`;
        }
      }
    }
    if (d) out.push({ d, index: l });
  }
  return out;
}

function ContourField({ show = true, opacity = 0.5, spacing = 34, amplitude = 26, weight = 1, color = "var(--color-ink-2)", tile = 1500 }) {
  const levels = Math.max(6, Math.round(1400 / spacing));
  const relief = Math.max(0.3, amplitude / 26);
  const paths = React.useMemo(() => (show ? contourSegments({ levels, relief }) : []), [show, levels, relief]);
  if (!show) return null;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", opacity, overflow: "hidden" }}>
      <svg width="100%" height="100%" preserveAspectRatio="none" style={{ display: "block" }}>
        <defs>
          <pattern id="contour-tile" patternUnits="userSpaceOnUse" width={tile} height={tile * H / W} viewBox={`0 0 ${W} ${H}`}>
            {paths.map((p) => <path key={p.index} d={p.d} fill="none" stroke={color} strokeWidth={p.index % 5 === 0 ? weight * 2 : weight} strokeLinecap="round" />)}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#contour-tile)" />
      </svg>
    </div>
  );
}

Object.assign(window, { ContourField, contourSegments });
