// Static build: renders every page module through the layout into /docs (GitHub Pages: main → /docs).
import { mkdir, rm, writeFile, cp, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';
import { layout } from './layout.mjs';
import { WORDMARK_PATH } from './lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
// Base path on GitHub Pages (only needed for 404.html, which can be served from any depth).
const BASE = process.env.BASE_PATH || '/amaro-v2/';

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// 1) Static assets
await cp(join(ROOT, 'static'), OUT, { recursive: true });

// 2) Generated assets
await writeFile(join(OUT, 'img/wordmark-mask.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 326 130" preserveAspectRatio="none"><path d="${WORDMARK_PATH}" fill="#000"/></svg>`);
await writeFile(join(OUT, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#151514"/><circle cx="32" cy="32" r="14" fill="#42c263"/><circle cx="32" cy="32" r="5" fill="#151514"/></svg>`);
await writeFile(join(OUT, '.nojekyll'), '');
await writeFile(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n'); // preview build: keep out of search engines
await writeFile(join(OUT, 'llms.txt'), `# Tanzschule Amaro

> ADTV-Tanzschule in Hannover-Badenstedt seit 2006. Kindertanz ab 3 Jahren, Hip-Hop, Masterclass & Wettkampf-Teams, Hochzeitstanz, Gesellschaftstanz für Paare, Schülerkurse. 2 Probestunden gratis.

- Adresse: Badenstedter Str. 132 (Centerplan 26, 2. OG), 30455 Hannover
- Telefon: +49 177 2998096
- E-Mail: info@tanzschule-amaro.de
- Büro: Mo–Mi 16–18 & 18:30–20 Uhr, Do–Fr 16–19 Uhr
- Erfolge: 18× Deutscher Meister (Hip-Hop-Teams), Bronze bei der EM

## Seiten
- [Kindertanz & Hip-Hop](kindertanz-hip-hop.html)
- [Hip-Hop Mini Kids](hip-hop-mini-kids.html)
- [Masterclass & Teams](masterclass.html)
- [Hochzeitstanz](hochzeitstanz.html)
- [Gesellschaftstanz](gesellschaftstanz.html)
- [Schülerkurse](schuelerkurse.html)
- [Kursplan](kursplan.html)
- [Team](team.html)
- [Eventlocation](eventlocation.html)
- [Mediathek](mediathek.html)
- [Kontakt](kontakt.html)
`);

// 3) three.js gallery bundle (tree-shaken, minified)
await esbuild({
  entryPoints: [join(ROOT, 'src/js/gallery3d.js')], bundle: true, minify: true, format: 'esm',
  target: ['es2020'], outdir: join(OUT, 'js'), entryNames: '[name].min', chunkNames: '[name]-[hash]', splitting: true, legalComments: 'none', logLevel: 'warning',
});

// 4) Pages
const pageFiles = (await readdir(join(ROOT, 'src/pages'))).filter((f) => f.endsWith('.mjs'));
for (const f of pageFiles) {
  const page = (await import(join(ROOT, 'src/pages', f))).default;
  let html = layout(page);
  if (page.slug === '404') html = html.replace('<head>', `<head>\n<base href="${BASE}">`);
  const name = page.slug === 'index' ? 'index.html' : `${page.slug}.html`;
  await writeFile(join(OUT, name), html);
  console.log('✓', name);
}
