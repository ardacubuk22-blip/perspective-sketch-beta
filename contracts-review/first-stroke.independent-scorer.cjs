// Independent implementation of ChatGPT's First Stroke v0.1 guided scoring text (written from the prose spec, not from its code).
'use strict';
const fs = require('fs');
const EPS = 1e-6;

function toPx(p, vp) { return { x: p.x * vp.widthCss, y: p.y * vp.heightCss }; }
function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y }; }
function dot(a, b) { return a.x * b.x + a.y * b.y; }
function len(a) { return Math.hypot(a.x, a.y); }

function halfWidth(L, pointerType) {
  const base = 0.05 * L;
  return pointerType === 'touch' ? Math.max(base, Math.min(14, 0.15 * L)) : base;
}

function distinct(pts) {
  const out = [];
  for (const p of pts) { const q = out[out.length - 1]; if (!q || Math.hypot(p.x - q.x, p.y - q.y) > EPS) out.push(p); }
  return out;
}

// Clip segment A->B to corridor |n·(s-G0)|<=h and 0<=u·(s-G0)<=L; return projected interval or null.
function clipInterval(A, B, G0, u, n, L, h) {
  let lo = 0, hi = 1;
  const D = sub(B, A), A0 = sub(A, G0);
  const cons = [[dot(A0, n), dot(D, n), -h, h], [dot(A0, u), dot(D, u), 0, L]];
  for (const [c0, c1, mn, mx] of cons) {
    if (Math.abs(c1) < 1e-12) { if (c0 < mn - EPS || c0 > mx + EPS) return null; continue; }
    let a = (mn - c0) / c1, b = (mx - c0) / c1; if (a > b) [a, b] = [b, a];
    lo = Math.max(lo, a); hi = Math.min(hi, b); if (lo > hi + 1e-12) return null;
  }
  const t1 = dot(A0, u) + lo * dot(D, u), t2 = dot(A0, u) + hi * dot(D, u);
  return [Math.min(t1, t2), Math.max(t1, t2)];
}

function unionLength(iv) {
  iv.sort((a, b) => a[0] - b[0]); let total = 0, cur = null;
  for (const [a, b] of iv) { if (!cur || a > cur[1]) { if (cur) total += cur[1] - cur[0]; cur = [a, b]; } else cur[1] = Math.max(cur[1], b); }
  if (cur) total += cur[1] - cur[0]; return total;
}

function acuteAngleDeg(v, u) {
  const c = Math.min(1, Math.abs(dot(v, u)) / (len(v) * len(u)));
  return Math.acos(c) * 180 / Math.PI;
}

// Alternative angle for comparison: total-least-squares direction of in-corridor raw samples (hook-tolerant).
function tlsAngle(P, G0, u, n, L, h) {
  const ins = P.filter(p => { const d = sub(p, G0); return Math.abs(dot(d, n)) <= h + EPS && dot(d, u) >= -EPS && dot(d, u) <= L + EPS; });
  const S = ins.length >= 2 ? ins : P;
  const mx = S.reduce((s, p) => s + p.x, 0) / S.length, my = S.reduce((s, p) => s + p.y, 0) / S.length;
  let sxx = 0, syy = 0, sxy = 0; for (const p of S) { sxx += (p.x - mx) ** 2; syy += (p.y - my) ** 2; sxy += (p.x - mx) * (p.y - my); }
  const th = 0.5 * Math.atan2(2 * sxy, sxx - syy); return acuteAngleDeg({ x: Math.cos(th), y: Math.sin(th) }, u);
}

function score(c) {
  const vp = c.viewport, G0 = toPx(c.guide[0], vp), G1 = toPx(c.guide[1], vp);
  const L = len(sub(G1, G0)), u = { x: (G1.x - G0.x) / L, y: (G1.y - G0.y) / L }, n = { x: -u.y, y: u.x };
  const h = halfWidth(L, c.pointerType);
  const P = distinct(c.points.map(p => toPx(p, vp)));
  if (P.length < 2) return { verdict: 'hint', coverage: 0, angleDeg: null, reason: 'short' };
  const iv = []; for (let i = 0; i + 1 < P.length; i++) { const r = clipInterval(P[i], P[i + 1], G0, u, n, L, h); if (r) iv.push(r); }
  const coverage = unionLength(iv) / L;
  if (coverage < 0.7 - EPS) return { verdict: 'hint', coverage, angleDeg: null, reason: 'coverage' };
  const angleDeg = acuteAngleDeg(sub(P[P.length - 1], P[0]), u);
  const verdict = angleDeg <= 6 + EPS ? 'pass' : angleDeg <= 12 + EPS ? 'hint' : 'retry';
  return { verdict, coverage, angleDeg, reason: verdict === 'pass' ? 'none' : 'angle', tlsAngleDeg: tlsAngle(P, G0, u, n, L, h) };
}

const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let fail = 0;
for (const c of d.cases) {
  const r = score(c), e = c.expected;
  const ok = r.verdict === e.verdict && r.reason === e.reason && Math.abs(r.coverage - e.coverage) < 1e-6 &&
    (e.angleDeg === null ? r.angleDeg === null : Math.abs(r.angleDeg - e.angleDeg) < 1e-6);
  if (!ok) fail++;
  console.log((ok ? 'PASS ' : 'FAIL ') + c.name.padEnd(38) + JSON.stringify({ v: r.verdict, cov: +r.coverage.toFixed(4), ang: r.angleDeg == null ? null : +r.angleDeg.toFixed(3), tls: r.tlsAngleDeg == null ? undefined : +r.tlsAngleDeg.toFixed(3) }));
}
console.log(fail ? fail + ' FAILED' : 'all ' + d.cases.length + ' fixture cases match');
process.exitCode = fail ? 1 : 0;
