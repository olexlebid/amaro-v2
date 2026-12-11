// Legal page placeholder — Impressum/Datenschutz texts must come from the client, never written by us.
import { SITE, eyebrow } from '../lib.mjs';

export default {
  slug: 'rechtliches',
  title: 'Impressum & Datenschutz – Tanzschule Amaro',
  description: 'Impressum, Datenschutz und AGB der Tanzschule Amaro.',
  body: `
<section class="hero-page hero-page--compact">
  <div class="container">
    ${eyebrow('§', 'Rechtliches')}
    <h1 class="t-h1 hero-page__title">Rechtliches</h1>
  </div>
</section>
<section class="section legal">
  <div class="container legal__inner">
    <h2 class="t-h3" id="impressum">Impressum</h2>
    <p class="placeholder-note">Inhalte folgen – der Text wird von der Tanzschule bereitgestellt.</p>
    <p class="t-body-m">Tanzschule Amaro<br>${SITE.street}<br>${SITE.city}<br>Telefon: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a><br>E-Mail: <a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a></p>
    <h2 class="t-h3" id="datenschutz">Datenschutz</h2>
    <p class="placeholder-note">Inhalte folgen – der Text wird von der Tanzschule bereitgestellt.</p>
    <h2 class="t-h3" id="agb">AGB</h2>
    <p class="placeholder-note">Inhalte folgen – der Text wird von der Tanzschule bereitgestellt.</p>
    <h2 class="t-h3" id="kuendigen">Kündigen</h2>
    <p class="placeholder-note">Kündigungsbutton folgt – wird mit Nimbus verbunden.</p>
    <h2 class="t-h3" id="cookies">Cookie-Einstellungen</h2>
    <p class="t-body-m">Diese Vorschau setzt keine Cookies. Externe Inhalte (Google Maps, YouTube) werden erst nach deinem Klick geladen.</p>
  </div>
</section>`,
};
