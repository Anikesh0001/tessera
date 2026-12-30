// Open-source fonts bundled with the site. Loaded only when a tool uses them.
export const LIB = [
  ['Inter', 'sans', 1, () => import('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url')],
  ['Playfair Display', 'serif', 1, () => import('@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2?url')],
  ['Lora', 'serif', 1, () => import('@fontsource-variable/lora/files/lora-latin-wght-normal.woff2?url')],
  ['Space Grotesk', 'sans', 1, () => import('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2?url')],
  ['Fraunces', 'serif', 1, () => import('@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2?url')],
  ['Source Serif 4', 'serif', 1, () => import('@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2?url')],
  ['Work Sans', 'sans', 1, () => import('@fontsource-variable/work-sans/files/work-sans-latin-wght-normal.woff2?url')],
  ['DM Sans', 'sans', 1, () => import('@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url')],
  ['Libre Franklin', 'sans', 1, () => import('@fontsource-variable/libre-franklin/files/libre-franklin-latin-wght-normal.woff2?url')],
  ['Bitter', 'serif', 1, () => import('@fontsource-variable/bitter/files/bitter-latin-wght-normal.woff2?url')],
  ['Archivo', 'sans', 1, () => import('@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url')],
  ['Newsreader', 'serif', 1, () => import('@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2?url')],
  ['Karla', 'sans', 1, () => import('@fontsource-variable/karla/files/karla-latin-wght-normal.woff2?url')],
  ['Crimson Pro', 'serif', 1, () => import('@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-normal.woff2?url')],
  ['Manrope', 'sans', 1, () => import('@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url')],
  ['Outfit', 'sans', 1, () => import('@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2?url')],
  ['Sora', 'sans', 1, () => import('@fontsource-variable/sora/files/sora-latin-wght-normal.woff2?url')],
  ['Literata', 'serif', 1, () => import('@fontsource-variable/literata/files/literata-latin-wght-normal.woff2?url')],
  ['Oswald', 'display', 1, () => import('@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2?url')],
  ['Raleway', 'sans', 1, () => import('@fontsource-variable/raleway/files/raleway-latin-wght-normal.woff2?url')],
  ['Montserrat', 'sans', 1, () => import('@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url')],
  ['Nunito', 'sans', 1, () => import('@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2?url')],
  ['Caveat', 'hand', 1, () => import('@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2?url')],
  ['Dancing Script', 'hand', 1, () => import('@fontsource-variable/dancing-script/files/dancing-script-latin-wght-normal.woff2?url')],
  ['Bricolage Grotesque', 'sans', 1, () => import('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url')],
  ['Schibsted Grotesk', 'sans', 1, () => import('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2?url')],
  ['JetBrains Mono', 'mono', 1, () => import('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url')],
  ['Anton', 'display', 0, () => import('@fontsource/anton/files/anton-latin-400-normal.woff2?url')],
  ['Bebas Neue', 'display', 0, () => import('@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2?url')],
  ['Pacifico', 'hand', 0, () => import('@fontsource/pacifico/files/pacifico-latin-400-normal.woff2?url')],
  ['Abril Fatface', 'serif', 0, () => import('@fontsource/abril-fatface/files/abril-fatface-latin-400-normal.woff2?url')],
  ['Permanent Marker', 'hand', 0, () => import('@fontsource/permanent-marker/files/permanent-marker-latin-400-normal.woff2?url')],
];
const done = new Map();
const STD = { Helvetica: 'Helvetica, Arial, "Noto Sans", sans-serif', Times: '"Times New Roman", Times, serif', Courier: '"Courier New", Courier, monospace' };
export const family = (n) => STD[n] || `"T ${n}", ${{ serif: 'Georgia, serif', mono: 'monospace', hand: 'cursive' }[LIB.find((f) => f[0] === n)?.[1]] || 'system-ui, sans-serif'}`;
export function useFont(n) { if (!done.has(n)) { const f = LIB.find((x) => x[0] === n); if (!f) return Promise.resolve(); done.set(n, f[3]().then(async (m) => { const a = new FontFace('T ' + n, `url(${m.default})`, f[2] ? { weight: '200 900' } : {}); document.fonts.add(await a.load()); return a; })); } return done.get(n); }
export const fontUrl = async (n) => (await LIB.find((x) => x[0] === n)[3]()).default;
