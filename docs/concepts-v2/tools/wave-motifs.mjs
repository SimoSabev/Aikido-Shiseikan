// Generates the traditional Japanese water motifs used as brand details in concept 25.
//   seigaiha-tile.svg  青海波 seamless tile: concentric rings, only the visible arcs are drawn
//                      (computed exactly, no paper-coloured fills), so it works as a mask,
//                      on any background and in any colour.
//   seigaiha-edge.svg  seigaiha as the scalloped top edge of a solid blue band, repeat-x.
//   kanze-mizu.svg     観世水 flowing water: three parallel strands, one continuous line each,
//                      rolling through oblong eddies (point-symmetric double spirals joined by
//                      curvature-continuous tails), repeat-x seamless. 150 x 60, 1 px lines.
//   kanze-mizu-single.svg  the same with one strand and a 2-unit line: show it at 30 px tall
//                      for a 1 px line.
// All geometry is computed (exact arcs, exact offsets), nothing is traced or hand drawn.
// Usage: node docs/concepts-v2/tools/wave-motifs.mjs [out_dir]
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const OUT = resolve(process.argv[2] || "docs/concepts-v2/assets/brand");
mkdirSync(OUT, { recursive: true });
const TAU = Math.PI * 2;
const f = (n) => (Math.abs(n) < 1e-9 ? "0" : String(+n.toFixed(2)));

/* ---------------- seigaiha ---------------- */

// Scale (one fan of rings) at centre c with outer radius R. Rows sit R/2 apart, every other row
// shifted by R, scales in a row touch. Rows lower on the page are laid over the rows above them.
function seigaihaArcs({ R, rings, cols, rows, keep }) {
  const scales = [];
  for (let j = rows[0]; j <= rows[1]; j++)
    for (let i = cols[0]; i <= cols[1]; i++) scales.push({ x: 2 * R * i + (j & 1 ? R : 0), y: (j * R) / 2, j });
  const arcs = [];
  for (const s of scales) {
    const over = scales.filter((o) => o.j > s.j);
    for (let k = rings; k >= 1; k--) {
      const rho = (R * k) / rings;
      const hidden = [];
      let whole = false;
      for (const o of over) {
        const dx = o.x - s.x, dy = o.y - s.y, d = Math.hypot(dx, dy);
        if (d >= R + rho - 1e-9) continue;
        if (d + rho <= R + 1e-9) { whole = true; break; }
        const a0 = Math.atan2(dy, dx);
        const al = Math.acos(Math.max(-1, Math.min(1, (rho * rho + d * d - R * R) / (2 * rho * d))));
        hidden.push([a0 - al, a0 + al]);
      }
      if (whole) continue;
      for (const [a, b] of visible(hidden)) arcs.push({ cx: s.x, cy: s.y, r: rho, a, b, k });
    }
  }
  return arcs.filter((arc) => keep(arc));
}

// Complement of a union of angular intervals on the circle, as [a, b] with a < b.
function visible(hidden) {
  if (!hidden.length) return [[-Math.PI / 2, -Math.PI / 2 + TAU]];
  const norm = [];
  // Work on a line: shift every interval so it starts in [0, TAU) and split the ones that wrap.
  for (const [a0, b0] of hidden) {
    const w = b0 - a0;
    const a = ((a0 % TAU) + TAU) % TAU;
    if (a + w <= TAU) norm.push([a, a + w]);
    else { norm.push([a, TAU]); norm.push([0, a + w - TAU]); }
  }
  norm.sort((p, q) => p[0] - q[0]);
  const merged = [];
  for (const iv of norm) {
    const last = merged[merged.length - 1];
    if (last && iv[0] <= last[1] + 1e-12) last[1] = Math.max(last[1], iv[1]);
    else merged.push([...iv]);
  }
  const gaps = [];
  for (let i = 0; i < merged.length; i++) {
    const end = merged[i][1], next = i + 1 < merged.length ? merged[i + 1][0] : merged[0][0] + TAU;
    if (next - end > 1e-6) gaps.push([end, next]);
  }
  return gaps;
}

function arcPath({ cx, cy, r, a, b }) {
  const p = (t) => `${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))}`;
  if (b - a > TAU - 1e-6) return `M${p(a)}A${f(r)} ${f(r)} 0 1 1 ${p(a + Math.PI)}A${f(r)} ${f(r)} 0 1 1 ${p(a)}`;
  return `M${p(a)}A${f(r)} ${f(r)} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p(b)}`;
}

// Does any point of the arc fall inside the rectangle (grown by m)?
const arcTouches = (arc, x0, y0, x1, y1, m) => {
  for (let i = 0; i <= 64; i++) {
    const t = arc.a + ((arc.b - arc.a) * i) / 64;
    const x = arc.cx + arc.r * Math.cos(t), y = arc.cy + arc.r * Math.sin(t);
    if (x >= x0 - m && x <= x1 + m && y >= y0 - m && y <= y1 + m) return true;
  }
  return false;
};

// Seamless tile, 2R wide and R tall. Strokes in currentColor: pasted inline it takes the text
// colour; as a background or mask image it is black (use it as a mask, colour = background).
function seigaihaTile({ R = 20, rings = 4, sw = 1 }) {
  const W = 2 * R, H = R;
  const arcs = seigaihaArcs({ R, rings, cols: [-2, 3], rows: [-4, 6], keep: (a) => arcTouches(a, 0, 0, W, H, sw) });
  const d = arcs.map(arcPath).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>Seigaiha (青海波), seamless tile</title>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round"/>
</svg>
`;
}

// Seigaiha as the top edge of a solid band. The silhouette is the true upper envelope of the
// first two rows (big scallops, the next row's crest closing each valley); inside, the rings are
// hairlines that thin out row by row (one ring fewer per row), a stepped fade with no gradient.
function seigaihaEdge({ R = 16, rings = 4, rowsDeep = 3, fill = "#00589a", line = "#1f6eab", sw = 1 }) {
  const W = 2 * R, H = R + ((rowsDeep + 1) * R) / 2;
  // Rows j=2 (centres x = 0, 2R; y = R) and j=3 (centre x = R; y = 1.5R) meet at P.
  const ax = 0, ay = R, bx = R, by = 1.5 * R;
  const mx = (ax + bx) / 2, my = (ay + by) / 2, d = Math.hypot(bx - ax, by - ay), h = Math.sqrt(R * R - (d * d) / 4);
  const px = mx + (h * (by - ay)) / d, py = my - (h * (bx - ax)) / d; // upper intersection
  const qx = 2 * R - px; // mirror on the right
  const sil = `M0 ${f(H)}V0A${R} ${R} 0 0 1 ${f(px)} ${f(py)}A${R} ${R} 0 0 1 ${f(qx)} ${f(py)}A${R} ${R} 0 0 1 ${f(2 * R)} 0V${f(H)}Z`;
  const arcs = seigaihaArcs({ R, rings, cols: [-2, 2], rows: [2, 2 + rowsDeep + 2], keep: () => true })
    .filter((a) => {
      const row = Math.round((a.cy * 2) / R) - 2; // 0 = the edge row
      if (row > rowsDeep) return false;
      if (row === 0 && a.k === rings) return false; // the silhouette is that line
      return a.k > row;
    })
    .filter((a) => arcTouches(a, 0, 0, W, H, sw));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${f(H)}" width="${W}" height="${f(H)}">
<title>Seigaiha (青海波) edge, repeat-x</title>
<clipPath id="s"><path d="${sil}"/></clipPath>
<path d="${sil}" fill="${fill}"/>
<path clip-path="url(#s)" d="${arcs.map(arcPath).join("")}" fill="none" stroke="${line}" stroke-width="${sw}" stroke-linecap="round"/>
</svg>
`;
}

/* ---------------- kanze-mizu ---------------- */
// One continuous line per strand: it rolls into an eddy, turns through an S at the eddy's centre
// and unrolls out into the next eddy ("flowing water never stops").
//  - Eddy: a point-symmetric double spiral P(t) = rho(t) (cos th(t), sin th(t)) with rho odd and
//    th even in t (rho = A t, th = c sqrt(t^2 + e^2)): Archimedean turns (even spacing) with a
//    smooth S through the centre. Stretched sideways so the eddy is oblong.
//  - Tail: a quintic Hermite from the top of one eddy to the bottom of the next, matching
//    position, tangent and curvature at both ends (no kink, no jump in curvature).
//  - Strands: exact parallel offsets of that centreline (normal times distance); an inner
//    strand stops where it would fold (near the eddy centre) and starts again after it.
// Built in maths coordinates (y up) and flipped so the eddies curl clockwise like the logo's crest.

const add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, s) => [a[0] * s, a[1] * s];

function eddySamples({ A, turns, sx, eps, n }) {
  // The out-arm turns clockwise (maths) and ends at the top of the eddy (angle pi/2), heading +x.
  const c = turns * Math.PI, phi0 = Math.PI / 2 + c;
  const pts = [];
  for (let i = -n; i <= n; i++) {
    const t = i / n, rho = A * t, th = phi0 - (c * Math.sqrt(t * t + eps * eps)) / Math.sqrt(1 + eps * eps);
    pts.push([rho * Math.cos(th) * sx, rho * Math.sin(th)]);
  }
  return pts;
}

// tangent (unit), curvature at the end of a dense polyline, by a local circle fit of 3 points
function endFrame(pts, i, h) {
  const a = pts[i - h], b = pts[i], c = pts[i + h];
  const v = [c[0] - a[0], c[1] - a[1]], L = Math.hypot(...v);
  const ab = Math.hypot(b[0] - a[0], b[1] - a[1]), bc = Math.hypot(c[0] - b[0], c[1] - b[1]);
  const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  return { p: b, t: [v[0] / L, v[1] / L], k: (2 * cross) / (ab * bc * L) };
}

// Quintic Hermite p(u), u in [0,1], with p, p', p'' given at both ends.
function quintic(p0, d0, a0, p1, d1, a1, m) {
  const out = [];
  for (let i = 0; i <= m; i++) {
    const u = i / m, u2 = u * u, u3 = u2 * u, u4 = u3 * u, u5 = u4 * u;
    const h0 = 1 - 10 * u3 + 15 * u4 - 6 * u5, h1 = u - 6 * u3 + 8 * u4 - 3 * u5, h2 = 0.5 * u2 - 1.5 * u3 + 1.5 * u4 - 0.5 * u5;
    const h3 = 0.5 * u3 - u4 + 0.5 * u5, h4 = -4 * u3 + 7 * u4 - 3 * u5, h5 = 10 * u3 - 15 * u4 + 6 * u5;
    out.push([0, 1].map((j) => h0 * p0[j] + h1 * d0[j] + h2 * a0[j] + h3 * a1[j] + h4 * d1[j] + h5 * p1[j]));
  }
  return out;
}

function kanzeCentreline({ A = 26, turns = 2, sx = 1.6, eps = 0.32, pitch = 150, n = 4000, ds = 0.25 }) {
  const eddy = eddySamples({ A, turns, sx, eps, n });
  const h = 3, last = eddy.length - 1 - h;
  const end = endFrame(eddy, last, h); // out-arm end of this eddy
  // in-arm start of the next eddy: P(-t) = -P(t), same tangent, opposite curvature
  const startB = { p: add([pitch, 0], mul(end.p, -1)), t: end.t, k: -end.k };
  const L = Math.hypot(startB.p[0] - end.p[0], startB.p[1] - end.p[1]) * 1.15;
  const nrm = (t) => [-t[1], t[0]];
  const tail = quintic(end.p, mul(end.t, L), mul(nrm(end.t), end.k * L * L), startB.p, mul(startB.t, L), mul(nrm(startB.t), startB.k * L * L), 2000);
  // one period: the eddy (from its in-arm start to its out-arm end) then the tail to the next eddy
  const dense = eddy.slice(h, last + 1).concat(tail.slice(1));
  // resample by arc length
  const out = [];
  let acc = 0, next = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1], b = dense[i], seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (next <= acc + seg) { const u = (next - acc) / seg; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); next += ds; }
    acc += seg;
  }
  // heading and curvature by central differences on the uniform samples
  const pts = out.map((p, i) => {
    const a = out[Math.max(i - 1, 0)], b = out[Math.min(i + 1, out.length - 1)];
    return { x: p[0], y: p[1], th: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  });
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(i - 1, 0)].th, b = pts[Math.min(i + 1, pts.length - 1)].th;
    let dth = b - a; while (dth > Math.PI) dth -= TAU; while (dth < -Math.PI) dth += TAU;
    pts[i].k = dth / (2 * ds);
  }
  return { pts, pitch, ds };
}

function kanzeStrands({ lines = 3, gap = 2.6, lim = 0.3, ...o }) {
  const { pts, pitch, ds } = kanzeCentreline(o);
  const strands = [];
  for (let n = 0; n < lines; n++) {
    const d = (n - (lines - 1) / 2) * gap;
    const runs = [];
    let run = [];
    for (const t of pts) {
      const speed = 1 - d * t.k;
      if (speed < lim) { if (run.length > 1) runs.push(run); run = []; continue; }
      run.push({ x: t.x - d * Math.sin(t.th), y: t.y + d * Math.cos(t.th), tx: Math.cos(t.th) * speed, ty: Math.sin(t.th) * speed });
    }
    if (run.length > 1) runs.push(run);
    strands.push(runs);
  }
  return { strands, pitch, ds };
}

function kanzeSvg({ sw = 1, ...o } = {}) {
  const K = kanzeStrands(o);
  const all = K.strands.flat(2);
  const minY = Math.min(...all.map((t) => t.y)), maxY = Math.max(...all.map((t) => t.y));
  const W = K.pitch, Hh = maxY - minY + 2 * sw, x0 = W / 2; // seam in the middle of a tail
  let d = "";
  for (const shift of [-2, -1, 0, 1]) {
    const xf = (x, y) => [x + shift * W + x0, maxY - y + sw];
    for (const runs of K.strands) for (const run of runs) {
      const xs = run.map((t) => t.x + shift * W + x0);
      if (Math.max(...xs) < -sw || Math.min(...xs) > W + sw) continue;
      d += hermitePath(run, 16, K.ds, xf);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(Hh)}" width="${f(W)}" height="${f(Hh)}">
<title>Kanze-mizu (観世水), flowing water, repeat-x</title>
<path d="${d}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round"/>
</svg>
`;
}

// Cubic Hermite through samples with their exact tangents (derivative per unit of centreline
// length), so the Béziers follow the true offset curve.
function hermitePath(pts, step, ds, xf) {
  const last = pts.length - 1;
  const [x0, y0] = xf(pts[0].x, pts[0].y);
  let d = `M${f(x0)} ${f(y0)}`;
  for (let i = 0; i < last; ) {
    const j = Math.min(i + step, last), a = pts[i], b = pts[j], h = (j - i) * ds;
    const [ax, ay] = xf(a.x, a.y), [bx, by] = xf(b.x, b.y);
    const [ax2, ay2] = xf(a.x + a.tx, a.y + a.ty), [bx2, by2] = xf(b.x + b.tx, b.y + b.ty);
    d += `C${f(ax + ((ax2 - ax) * h) / 3)} ${f(ay + ((ay2 - ay) * h) / 3)} ${f(bx - ((bx2 - bx) * h) / 3)} ${f(by - ((by2 - by) * h) / 3)} ${f(bx)} ${f(by)}`;
    i = j;
  }
  return d;
}

const kz = kanzeSvg();
writeFileSync(`${OUT}/seigaiha-tile.svg`, seigaihaTile({}));
writeFileSync(`${OUT}/seigaiha-edge.svg`, seigaihaEdge({}));
writeFileSync(`${OUT}/kanze-mizu.svg`, kz); // 150 x 60, 1 px lines at natural size
writeFileSync(`${OUT}/kanze-mizu-single.svg`, kanzeSvg({ lines: 1, sw: 2 })); // one strand: show at half size for 1 px
console.log("wrote", OUT);
