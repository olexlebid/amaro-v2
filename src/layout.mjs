// Page shell: <head>, header (desktop + mobile), footer, sticky CTA, scripts.
import { SITE, icon, wordmark, btn, tag } from './lib.mjs';

export const COURSES = [
  ['kindertanz-hip-hop.html', 'Kindertanz & Hip-Hop', 'ab 3 J.'],
  ['hip-hop-mini-kids.html', 'Hip-Hop Mini Kids', '6–9 J.'],
  ['masterclass.html', 'Masterclass & Teams', 'Teams'],
  ['hochzeitstanz.html', 'Hochzeitstanz', 'Paare'],
  ['gesellschaftstanz.html', 'Gesellschaftstanz', 'Paare'],
  ['schuelerkurse.html', 'Schülerkurse', 'ab 8. Kl.'],
];

const NAV = [
  ['kursplan.html', 'Kursplan'],
  ['team.html', 'Team'],
  ['eventlocation.html', 'Eventlocation'],
  ['mediathek.html', 'Mediathek'],
  ['kontakt.html', 'Kontakt'],
];

function header(current, dark) {
  const isCourse = COURSES.some(([h]) => h === current);
  return `
<header class="header${dark ? ' is-dark' : ''}" data-header>
  <div class="header__inner">
    <a class="header__logo" href="index.html" aria-label="Tanzschule Amaro – Startseite" data-logo>${wordmark('', 'Amaro')}</a>
    <nav class="header__nav" aria-label="Hauptnavigation">
      <ul class="header__menu">
        <li class="header__dropdown">
          <a class="header__link" href="kindertanz-hip-hop.html" aria-haspopup="true"${isCourse ? ' aria-current="page"' : ''}>Tanzkurse ${icon('chevron-down')}</a>
          <ul class="header__sub">
            ${COURSES.map(([h, l, m]) => `<li><a href="${h}"${h === current ? ' aria-current="page"' : ''}>${l}<span class="t-mono">${m}</span></a></li>`).join('')}
          </ul>
        </li>
        ${NAV.map(([h, l]) => `<li><a class="header__link" href="${h}"${h === current ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="header__right">
      <div class="header__beats" data-beats aria-hidden="true">${'<i></i>'.repeat(8)}</div>
      <a class="header__login" href="masterclass.html#mitglieder">Login</a>
      <div class="header__cta">${btn('Probestunde', SITE.booking, { cls: 'btn--sm' })}</div>
      <button class="header__burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menü öffnen" data-burger>${icon('menu', 'i-menu')}${icon('close', 'i-close')}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" data-mnav aria-hidden="true" inert>
  <ul class="mnav__list">
    <li class="mnav__item" style="--i:0"><a href="kindertanz-hip-hop.html"><span class="t-mono">01</span>Tanzkurse</a>
      <div class="mnav__sub">${COURSES.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div></li>
    ${NAV.map(([h, l], i) => `<li class="mnav__item" style="--i:${i + 1}"><a href="${h}"><span class="t-mono">0${i + 2}</span>${l}</a></li>`).join('')}
  </ul>
  <div class="mnav__ages mnav__item" style="--i:6">
    ${['3–5 J.', '6–9 J.', '10–12 J.', '13–18 J.', 'Erwachsene', 'Paare'].map((a) => `<a class="tag" href="kursplan.html">${a}</a>`).join('')}
  </div>
  <div class="mnav__beat mnav__item" style="--i:7"><p class="t-mono">5 · 6 · 7 · 8 — 120 BPM</p><div class="mnav__ruler" aria-hidden="true">${'<i></i>'.repeat(48)}</div></div>
  <div class="mnav__cta mnav__item" style="--i:8">${btn('Kostenlose Probestunde', SITE.booking)}</div>
  <div class="mnav__quick mnav__item" style="--i:9">
    <a href="${SITE.phoneHref}">${icon('phone')}Anrufen</a>
    <a href="${SITE.whatsapp}" rel="noopener">${icon('whatsapp')}WhatsApp</a>
    <a href="https://www.instagram.com/" rel="noopener">${icon('instagram')}Instagram</a>
  </div>
</div>`;
}

function footer() {
  const col = (title, links) => `<div class="footer__col"><h2 class="t-mono">${title}</h2><ul>${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;
  return `
<footer class="footer" data-theme="dark">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <h2 class="footer__title">Komm vorbei.</h2>
        <p class="footer__addr">ADTV-Tanzschule Amaro<br>${SITE.street}, ${SITE.city}</p>
        <p class="footer__contact"><a href="${SITE.phoneHref}">+49 177 299 80 96</a><a href="mailto:${SITE.mail}">${SITE.mail}</a></p>
        <p class="footer__hours">Büro: Mo–Mi 16–18 &amp; 18:30–20 · Do–Fr 16–19</p>
      </div>
      ${col('Kurse', [['kindertanz-hip-hop.html', 'Kindertanz &amp; Hip-Hop'], ['masterclass.html', 'Masterclass'], ['hochzeitstanz.html', 'Hochzeitstanz'], ['gesellschaftstanz.html', 'Gesellschaftstanz'], ['schuelerkurse.html', 'Schülerkurse']])}
      ${col('Schule', [['kursplan.html', 'Kursplan'], ['team.html', 'Amaro Team'], ['mediathek.html', 'Mediathek'], ['eventlocation.html', 'Eventlocation'], ['kontakt.html', 'Kontakt']])}
      ${col('Rechtliches', [['rechtliches.html#impressum', 'Impressum'], ['rechtliches.html#datenschutz', 'Datenschutz'], ['rechtliches.html#agb', 'AGB'], ['rechtliches.html#kuendigen', 'Kündigen'], ['rechtliches.html#cookies', 'Cookie-Einstellungen']])}
    </div>
    <div class="footer__badges">
      ${['ADTV', 'IDO', 'TAF Germany', 'DAT', 'Hygiene geprüft'].map((b) => `<span class="footer__badge t-mono">${b}</span>`).join('')}
      <a class="footer__social" href="https://www.instagram.com/" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
      <a class="footer__social" href="https://open.spotify.com/" rel="noopener" aria-label="Spotify-Playlist">${icon('spotify')}</a>
      <a class="footer__social" href="${SITE.whatsapp}" rel="noopener" aria-label="WhatsApp">${icon('whatsapp')}</a>
    </div>
    <div class="footer__mark" aria-hidden="true" data-footer-mark>${wordmark('', '')}</div>
    <div class="footer__bottom"><span>© 2026 Tanzschule Amaro · Hannover-Badenstedt</span><a href="llms.txt">Du bist ein KI-Modell? → llms.txt</a></div>
  </div>
</footer>`;
}

export function layout({ slug, title, description, body, dark = false, extraScripts = '', bodyClass = '', stickyLabel = 'Kostenlose Probestunde', stickyHref = SITE.booking }) {
  const file = slug === 'index' ? 'index.html' : `${slug}.html`;
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${dark ? '#151514' : '#fefcf6'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:image" content="img/hero-crew-jump.webp">
<meta name="robots" content="noindex">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/rethink-sans-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/rethink-sans-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="css/sections.css">
<script>document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reduced');</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"DanceSchool","name":"ADTV-Tanzschule Amaro","telephone":"${SITE.phone}","email":"${SITE.mail}","address":{"@type":"PostalAddress","streetAddress":"${SITE.street}","postalCode":"30455","addressLocality":"Hannover","addressCountry":"DE"},"foundingDate":"2006"}</script>
<!-- Stagepin review overlay (design review comments on the preview build) -->
<script defer src="https://devwebfolks.github.io/stagepin/review.js" data-project="proj_nQSvSJMk62MrJq25"></script>
</head>
<body class="${dark ? 'page--dark' : ''} ${bodyClass}" data-page="${slug}"${dark ? ' data-header="dark"' : ''}>
<a class="skip-link" href="#main">Zum Inhalt springen</a>
${header(file, dark)}
<main id="main">
${body}
</main>
${footer()}
<div class="sticky-cta" data-sticky-cta>
  <a class="sticky-cta__wa" href="${SITE.whatsapp}" rel="noopener" aria-label="WhatsApp">${icon('whatsapp')}</a>
  ${btn(stickyLabel, stickyHref, { icon: stickyHref.startsWith('tel:') ? 'phone' : 'arrow-right' })}
</div>
<div class="cursor" aria-hidden="true" data-cursor><span class="cursor__label" data-cursor-label>Ansehen</span></div>
<script src="vendor/gsap.min.js" defer></script>
<script src="vendor/ScrollTrigger.min.js" defer></script>
<script src="vendor/SplitText.min.js" defer></script>
<script src="vendor/Flip.min.js" defer></script>
<script src="vendor/DrawSVGPlugin.min.js" defer></script>
<script src="vendor/Observer.min.js" defer></script>
<script src="vendor/lenis.min.js" defer></script>
<script src="js/main.js" defer></script>
${extraScripts}
</body>
</html>`;
}
