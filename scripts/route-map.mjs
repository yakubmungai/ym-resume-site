/**
 * Generates src/assets/route_map.svg, the home page's signature graphic:
 * a dot map (from the globe's Natural Earth land points) with the route
 * Dar es Salaam → Gainesville → Houston. White on transparent; it sits on the
 * blue field. Run: node scripts/route-map.mjs
 */
import fs from 'node:fs';

const src = fs.readFileSync('src/os/globe/land-points.ts', 'utf8');
const nums = src.match(/Int16Array\(\[([^\]]+)\]/)[1].split(',').map(Number);
const R = Math.PI / 180;
const vec = (la, lo) => [Math.cos(la * R) * Math.cos(lo * R), Math.cos(la * R) * Math.sin(lo * R), Math.sin(la * R)];
const land = [];
for (let i = 0; i < nums.length; i += 2) land.push(vec(nums[i] / 10, nums[i + 1] / 10));

const [LON0, LON1, LAT0, LAT1, STEP] = [-118, 62, -42, 58, 2.2];
const W = 1800;
const H = Math.round((W * (LAT1 - LAT0)) / (LON1 - LON0));
const X = (lo) => ((lo - LON0) / (LON1 - LON0)) * W;
const Y = (la) => ((LAT1 - la) / (LAT1 - LAT0)) * H;
const near = Math.cos(1.25 * R);

const dots = [];
for (let la = LAT1 - STEP / 2; la > LAT0; la -= STEP)
  for (let lo = LON0 + STEP / 2; lo < LON1; lo += STEP) {
    const v = vec(la, lo);
    if (land.some((p) => p[0] * v[0] + p[1] * v[1] + p[2] * v[2] > near)) dots.push([X(lo), Y(la)]);
  }

const DAR = [-6.79, 39.21];
const GNV = [29.65, -82.32];
const HOU = [29.76, -95.37];
const xy = ([la, lo]) => [X(lo), Y(la)].map((n) => +n.toFixed(1));

// Great circle for the ocean crossing.
const A = vec(...DAR);
const B = vec(...GNV);
const om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
const long = [];
for (let i = 0; i <= 80; i++) {
  const s1 = Math.sin((1 - i / 80) * om) / Math.sin(om);
  const s2 = Math.sin((i / 80) * om) / Math.sin(om);
  const p = [0, 1, 2].map((k) => A[k] * s1 + B[k] * s2);
  long.push(xy([Math.asin(p[2]) / R, Math.atan2(p[1], p[0]) / R]));
}
const [dx, dy] = xy(DAR);
const [gx, gy] = xy(GNV);
const [hx, hy] = xy(HOU);
// The short hop west gets a small lift so it reads as its own leg.
const route = `M${long.map((p) => p.join(' ')).join(' L')} Q${((gx + hx) / 2).toFixed(1)} ${(gy - 62).toFixed(1)} ${hx} ${hy}`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<style>
.r{stroke-dasharray:1;stroke-dashoffset:1;animation:d 2.2s cubic-bezier(.16,1,.3,1) .4s forwards}
@keyframes d{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.r{animation:none;stroke-dashoffset:0}}
</style>
<g fill="#fff" fill-opacity=".42">${dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.4"/>`).join('')}</g>
<path class="r" pathLength="1" d="${route}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<g fill="#fff"><circle cx="${dx}" cy="${dy}" r="14"/><circle cx="${gx}" cy="${gy}" r="11"/><circle cx="${hx}" cy="${hy}" r="14"/></g>
<circle cx="${hx}" cy="${hy}" r="30" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".6"/>
</svg>
`;
fs.writeFileSync('src/assets/route_map.svg', svg);
console.log(`${dots.length} dots, ${W}x${H}`);
