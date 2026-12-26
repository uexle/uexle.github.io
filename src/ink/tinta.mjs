// Motor de nanquim: formas com contorno que engrossa embaixo e à direita, e traços que afinam nas pontas.
const f = (n) => +n.toFixed(1);
const seg = (P, closed) => {
  const o = [], n = P.length, at = (i) => (closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    let [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    if (b[2]) a = b; if (c[2]) d = c;
    const m = Math.max(3, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 5));
    for (let k = 0; k < m; k++) { const t = k / m, q = t * t, r = q * t; o.push([0, 1].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * q + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * r))); }
  }
  if (!closed) o.push(P[n - 1]);
  return o;
};
const poly = (S) => 'M' + S.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
export const p = (d, c = '#111') => `<path d="${d}" fill="${c}"/>`;
export const area = (P) => poly(seg(P, true));
export function forma(P, cor, w = 5) {
  const S = seg(P, true), n = S.length; let A = 0;
  for (let i = 0; i < n; i++) { const a = S[i], b = S[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; }
  const s = A > 0 ? 1 : -1;
  const O = S.map((q, i) => { const a = S[(i + n - 2) % n], b = S[(i + 2) % n], x = (b[1] - a[1]) * s, y = (a[0] - b[0]) * s, l = Math.hypot(x, y) || 1, h = w * (.72 + .55 * Math.max(0, (x * .45 + y * .9) / l)); return [q[0] + x / l * h, q[1] + y / l * h]; });
  return p(poly(O)) + `<path d="${poly(O)}" fill="none" stroke="#111" stroke-width="1" stroke-linejoin="round"/>` + p(poly(S), cor);
}
export function traco(P, w = 5, c = '#111', a = .15, b = .15) {
  const S = seg(P, false), n = S.length, L = [], R = [];
  S.forEach((q, i) => { const u = S[Math.max(0, i - 1)], v = S[Math.min(n - 1, i + 1)], x = v[0] - u[0], y = v[1] - u[1], l = Math.hypot(x, y) || 1, t = i / (n - 1), h = w / 2 * Math.min(1, a + (1 - a) * Math.sin(Math.min(1, t / .4) * 1.57), b + (1 - b) * Math.sin(Math.min(1, (1 - t) / .4) * 1.57)); L.push([q[0] - y / l * h, q[1] + x / l * h]); R.push([q[0] + y / l * h, q[1] - x / l * h]); });
  return p(poly([...L, ...R.reverse()]), c);
}
export const elipse = (x, y, a, b, g = 0) => Array.from({ length: 14 }, (_, i) => { const t = i / 14 * 6.2832, r = g / 57.3, u = a * Math.cos(t), v = b * Math.sin(t); return [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)]; });
export const linha = (P) => { const S = seg(P, false); return 'M' + S.map((q) => f(q[0]) + ' ' + f(q[1])).join('L'); };
export const tubo = (P, w, c, o = 5) => { const d = linha(P); return `<path d="${d}" fill="none" stroke="#111" stroke-width="${w + o * 2}" stroke-linecap="round" stroke-linejoin="round"/>` + (c ? `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : ''); };
