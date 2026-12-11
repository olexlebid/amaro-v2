// 404 page — GitHub Pages serves /404.html automatically.
import { btn } from '../lib.mjs';

export default {
  slug: '404',
  title: 'Seite nicht gefunden – Tanzschule Amaro',
  description: 'Diese Seite gibt es nicht (mehr).',
  dark: true,
  body: `
<section class="section notfound" data-theme="dark">
  <div class="container notfound__inner">
    <p class="t-mono notfound__count" aria-hidden="true">5 · 6 · 7 · …</p>
    <h1 class="t-mega notfound__num">404</h1>
    <p class="t-h3">Aus dem Takt gekommen.</p>
    <p class="t-body-l t-muted">Diese Seite gibt es nicht (mehr). Zurück auf die Tanzfläche?</p>
    <div class="btns">${btn('Zur Startseite', 'index.html')}${btn('Kursplan ansehen', 'kursplan.html', { style: 'on-dark' })}</div>
  </div>
</section>`,
};
