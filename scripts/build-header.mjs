// Draws the animated 3D profile header as plain SVG (GitHub blocks JavaScript in READMEs).
// Run: node scripts/build-header.mjs
import { writeFileSync } from 'node:fs';

const FONT = `font-family="'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif"`;
const W = 1200, H = 400;

// Glowing layers of a full-stack app: [top face, left face, right face, label]
const layers = [
  ['#7dcfff', '#2a7fb0', '#1f6690', 'Interface'],
  ['#7aa2f7', '#3d5fb8', '#304c98', 'API'],
  ['#bb9af7', '#7650c4', '#6040a5', 'AI'],
  ['#ff7eb6', '#b8407a', '#983263', 'Data'],
];
const cx = 880, hw = 150, hh = 58, thick = 16, gap = 50, top = 88;
let slabs = '';
for (let i = layers.length - 1; i >= 0; i--) {
  const [face, left, right, label] = layers[i], y = top + i * gap;
  slabs += `<g class="l" style="animation-delay:${(-i * 0.8).toFixed(1)}s">
<polygon fill="${left}" points="${cx - hw},${y} ${cx},${y + hh} ${cx},${y + hh + thick} ${cx - hw},${y + thick}"/>
<polygon fill="${right}" points="${cx + hw},${y} ${cx},${y + hh} ${cx},${y + hh + thick} ${cx + hw},${y + thick}"/>
<polygon fill="${face}" points="${cx},${y - hh} ${cx + hw},${y} ${cx},${y + hh} ${cx - hw},${y}"/>
<polygon fill="url(#shine)" points="${cx},${y - hh} ${cx + hw},${y} ${cx},${y + hh} ${cx - hw},${y}"/>
<text x="${cx + hw + 22}" y="${y + 15}" ${FONT} font-size="21" font-weight="600" fill="${face}">${label}</text></g>`;
}

// Small 3D cubes floating around the title.
const cube = (x, y, s, [face, left, right], delay) => `<g class="c" style="animation-delay:${delay}s">
<polygon fill="${face}" points="${x},${y - s} ${x + s},${y - s / 2} ${x},${y} ${x - s},${y - s / 2}"/>
<polygon fill="${left}" points="${x - s},${y - s / 2} ${x},${y} ${x},${y + s} ${x - s},${y + s / 2}"/>
<polygon fill="${right}" points="${x + s},${y - s / 2} ${x},${y} ${x},${y + s} ${x + s},${y + s / 2}"/></g>`;
const cubes = cube(620, 84, 20, layers[2], -1) + cube(664, 262, 14, layers[0], -3) + cube(76, 62, 13, layers[3], -2) + cube(520, 292, 11, layers[1], -4);

// Two repeating waves; each path is twice the width so the loop has no visible jump.
const wave = (y, a) => {
  let d = `M0 ${y}`;
  for (let x = 0; x < W * 2; x += 600) d += ` q150 ${-a} 300 0 t300 0`;
  return `${d} V${H} H0 Z`;
};

writeFileSync(new URL('../assets/header.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lakshya Mittal. Full stack developer, open source contributor and AI engineer">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16161e"/><stop offset=".55" stop-color="#1f2145"/><stop offset="1" stop-color="#3a1f5c"/></linearGradient>
<linearGradient id="name" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7dcfff"/><stop offset=".5" stop-color="#bb9af7"/><stop offset="1" stop-color="#ff7eb6"/></linearGradient>
<linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7aa2f7"/><stop offset=".5" stop-color="#bb9af7"/><stop offset="1" stop-color="#7aa2f7"/></linearGradient>
<linearGradient id="shine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#bb9af7" stop-opacity=".45"/><stop offset="1" stop-color="#bb9af7" stop-opacity="0"/></radialGradient>
<clipPath id="card"><rect width="${W}" height="${H}" rx="20"/></clipPath>
</defs>
<style>.l{animation:l 5s ease-in-out infinite}@keyframes l{50%{transform:translateY(-9px)}}.c{animation:c 6s ease-in-out infinite}@keyframes c{50%{transform:translateY(-14px)}}.w{animation:w 14s linear infinite}.w2{animation-duration:22s;animation-direction:reverse}@keyframes w{to{transform:translateX(-${W}px)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<ellipse cx="${cx}" cy="190" rx="380" ry="230" fill="url(#glow)"/>
<path class="w w2" d="${wave(352, 34)}" fill="url(#w)" opacity=".25"/>
<path class="w" d="${wave(368, 26)}" fill="url(#w)" opacity=".5"/>
${cubes}
<text x="70" y="172" ${FONT} font-size="68" font-weight="800" letter-spacing="-1" fill="url(#name)">Lakshya Mittal</text>
<text x="73" y="220" ${FONT} font-size="25" font-weight="600" fill="#e4e8ff">Full Stack Developer · AI Engineer</text>
<text x="73" y="254" ${FONT} font-size="21" fill="#a9b1d6">Open Source Contributor</text>
${slabs}
</g></svg>\n`);
