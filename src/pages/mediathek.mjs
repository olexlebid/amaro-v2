// Mediathek — Figma 59:3046 (+ lightbox 63:3243, empty 64:3314). Filter with Flip (M15), native <dialog> lightbox.
import { icon, img, btn, eyebrow, tag } from '../lib.mjs';

// [image, alt, category, caption, isVideo]
const ITEMS = [
  ['stage-crew-competition', 'Hip-Hop-Crew auf der Bühne beim Bundesfinale', 'turniere', 'Bundesfinale · Frankfurt'],
  ['kindertanz-scarves', 'Kinder tanzen mit bunten Tüchern', 'kurse', 'Kindertanz · Saal 2'],
  ['hero-crew-jump', 'Crew springt gleichzeitig in die Luft', 'kurse', 'Training · Saal 1', true],
  ['trophies-spotlight', 'Pokale im Spotlight', 'turniere', 'Backstage · Pokale'],
  ['wedding-first-dance', 'Brautpaar beim ersten Tanz', 'events', 'Hochzeitstanz'],
  ['kids-cypher', 'Kinder im Kreis feuern einen Breaker an', 'kurse', 'Cypher · Nachwuchs'],
  ['couple-ballroom-evening', 'Paar tanzt Standard im Saal', 'events', 'Tanzparty'],
  ['schueler-discofox', 'Jugendliche tanzen Discofox', 'kurse', 'Schülerkurs'],
  ['eventlocation-hall', 'Festlich dekorierter Saal', 'events', 'Abschlussball'],
  ['feet-sneaker-ballroom', 'Sneaker und Tanzschuhe auf dem Parkett', 'kurse', 'Detail'],
  ['coach-silhouette', 'Trainerin vor dem Fenster', 'turniere', 'Coaching', true],
];
const FILTERS = [['all', 'Alle'], ['kurse', 'Kurse'], ['turniere', 'Turniere'], ['events', 'Events &amp; Bälle'], ['videos', 'Videos']];

export default {
  slug: 'mediathek',
  title: 'Mediathek – Fotos & Videos der Tanzschule Amaro',
  description: 'Fotos und Videos aus Kursen, Turnieren und Bällen der Tanzschule Amaro in Hannover-Badenstedt.',
  body: `
<section class="hero-page hero-page--compact" data-hero>
  <div class="container">
    ${eyebrow('01 / 02', 'Mediathek')}
    <h1 class="t-h1 hero-page__title" data-split>Mehr sehen,<br><span class="t-accent mark" style="--mrot:-1deg">weniger lesen.</span></h1>
    <p class="t-body-l t-muted hero-page__lead" data-reveal>Kurse, Turniere, Bälle: Ein paar Momente aus dem Saal. Alle Fotos von Kindern nur mit Einverständnis der Eltern.</p>
  </div>
</section>

<section class="section reel-feature" id="reel" data-theme="dark">
  <div class="container">
    <div class="reel-feature__frame">
      <video class="reel-feature__video" muted loop playsinline preload="none" poster="video/amaro-reel-poster.jpg" aria-label="Video: Training in der Tanzschule Amaro" data-reel-video>
        <source src="video/amaro-reel.webm" type="video/webm"><source src="video/amaro-reel.mp4" type="video/mp4">
      </video>
      <button class="play reel-feature__play" type="button" aria-label="Video abspielen" data-reel-toggle>${icon('play')}</button>
      <p class="reel-feature__cap t-mono">Reel · Saal 1 · 0:15</p>
    </div>
  </div>
</section>

<section class="section media" data-media>
  <div class="container">
    <div class="filterbar" role="group" aria-label="Mediathek filtern">
      ${FILTERS.map(([v, l], i) => tag(l, { selected: i === 0, attrs: `data-media-filter="${v}"` })).join('')}
      <span class="filterbar__count t-mono t-muted" aria-live="polite" data-media-count>${ITEMS.length} Beiträge</span>
    </div>
    <ul class="masonry" data-media-grid>
      ${ITEMS.map(([im, alt, cat, cap, vid], i) => `<li class="masonry__item" data-media-item="${cat}${vid ? ' videos' : ''}">
        <button class="masonry__btn" type="button" data-lightbox="${i}" data-cursor="Ansehen" aria-label="${alt} – groß ansehen">
          ${img(im, alt)}
          ${vid ? `<span class="play masonry__play" aria-hidden="true">${icon('play')}</span>` : ''}
          <span class="masonry__cap t-mono">${cap}</span>
        </button>
      </li>`).join('')}
    </ul>
    <div class="empty-state" data-media-empty hidden>
      <span class="icon-circle">${icon('sparkle')}</span>
      <h2 class="t-h4">Hier ist es noch leer.</h2>
      <p class="t-body-m t-muted">Neue Fotos kommen nach dem nächsten Event. Bis dahin: alle Beiträge ansehen.</p>
      ${btn('Alle anzeigen', '', { tagName: 'button', style: 'secondary', icon: 'filter', attrs: 'type="button" data-media-reset' })}
    </div>
  </div>
</section>

<dialog class="lightbox" data-lightbox-dialog aria-label="Bildansicht">
  <div class="lightbox__inner">
    <figure class="lightbox__figure"><img class="lightbox__img" alt="" data-lightbox-img><figcaption class="lightbox__cap t-mono" data-lightbox-cap></figcaption></figure>
    <button class="lightbox__close" type="button" aria-label="Schließen" data-lightbox-close>${icon('close')}</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Vorheriges Bild" data-lightbox-prev>${icon('arrow-right')}</button>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Nächstes Bild" data-lightbox-next>${icon('arrow-right')}</button>
    <p class="lightbox__count t-mono" data-lightbox-count></p>
  </div>
</dialog>

<section class="section section--cta cta">
  <div class="container cta__inner">
    <p class="t-mono cta__label">02 / 02 · Mehr Momente</p>
    <h2 class="t-h1" data-split>Mehr gibt’s<br>auf Instagram.</h2>
    <div class="btns cta__btns">${btn('Auf Instagram folgen', 'https://www.instagram.com/', { style: 'dark', icon: 'instagram' })}${btn('Probestunde sichern', 'kontakt.html#anfrage', { style: 'secondary' })}</div>
  </div>
</section>`,
};
