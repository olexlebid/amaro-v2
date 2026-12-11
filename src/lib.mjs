// Shared HTML helpers that mirror the Figma components.
// Every page module composes these helpers; build.mjs writes the final HTML.

export const SITE = {
  name: 'Tanzschule Amaro',
  phone: '+49 177 2998096',
  phoneHref: 'tel:+491772998096',
  whatsapp: 'https://wa.me/491772998096',
  mail: 'info@tanzschule-amaro.de',
  instagram: 'https://www.instagram.com/',
  street: 'Badenstedter Str. 132',
  city: '30455 Hannover',
  booking: 'kontakt.html#anfrage',
};

// Icon set exported from Figma (Section / Icons), strokes use currentColor.
const ICON_PATHS = {
  'arrow-right': '<path d="M5 12H19M13 18L19 12L13 6"/>',
  'arrow-up-right': '<path d="M7 17L17 7M17 16V7H8"/>',
  'arrow-down': '<path d="M12 5V19M18 13L12 19L6 13"/>',
  plus: '<path d="M12 5V19M5 12H19"/>',
  close: '<path d="M6 6L18 18M18 6L6 18"/>',
  menu: '<path d="M4 8H20M4 16H14"/>',
  check: '<path d="M5 12.5L9.5 17L19 7.5"/>',
  star: '<path class="fill" d="M12 3.5L14.6 8.8L20.5 9.7L16.2 13.8L17.2 19.6L12 16.9L6.8 19.6L7.8 13.8L3.5 9.7L9.4 8.8L12 3.5Z"/>',
  play: '<path class="fill" d="M8 5.5V18.5L18.5 12L8 5.5Z"/>',
  pause: '<path d="M8 5V19M16 5V19"/>',
  phone: '<path d="M5 4H8.5L10.2 8.3L8 9.7C9.09 12.03 10.97 13.91 13.3 15L14.7 12.8L19 14.5V18C19 19.1 18.1 20 17 20C9.6 19.5 3.5 13.4 3 6C3 4.9 3.9 4 5 4Z"/>',
  whatsapp: '<path d="M4 20L5.3 16C3.4 12.7 4.5 8.4 7.8 6.1C11.1 3.9 15.6 4.5 18.2 7.6C20.8 10.7 20.6 15.2 17.7 18C16.2 19.4 14.1 20.1 12 20C10.6 20 9.3 19.7 8.1 19L4 20Z"/><path d="M9 9.5C9.3 12 11.5 14.2 14 14.5L15.2 13.3L13.4 12.4L12.6 13.2C11.5 12.8 10.7 12 10.3 10.9L11.1 10.1L10.2 8.3L9 9.5Z"/>',
  mail: '<path d="M3.5 6.5H20.5V17.5H3.5V6.5Z"/><path d="M3.5 7L12 13.5L20.5 7"/>',
  'map-pin': '<path d="M12 21C12 21 5.5 15 5.5 10C5.5 6.4 8.4 3.5 12 3.5C15.6 3.5 18.5 6.4 18.5 10C18.5 15 12 21 12 21Z"/><circle cx="12" cy="10" r="2.3"/>',
  calendar: '<path d="M4 10H20M8 3.5V7.5M16 3.5V7.5M4 6H20V20H4V6Z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12L15 14"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>',
  spotify: '<circle cx="12" cy="12" r="8.5"/><path d="M7.5 9.5C10.5 8.5 14 8.8 16.5 10.3M8 12.5C10.5 11.8 13.2 12.1 15.3 13.3M8.6 15.3C10.6 14.8 12.5 15 14.2 15.9"/>',
  music: '<path d="M9 18V6L19 4V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20C3 16.7 5.7 14 9 14C12.3 14 15 16.7 15 20M16 4.8C17.8 4.8 19.2 6.2 19.2 8C19.2 9.8 17.8 11.2 16 11.2M21 20C21 17.5 19.3 15.2 17 14.4"/>',
  trophy: '<path d="M7 4H17V9C17 11.8 14.8 14 12 14C9.2 14 7 11.8 7 9V4ZM17 6H20V7.5C20 9.4 18.4 11 16.5 11M7 6H4V7.5C4 9.4 5.6 11 7.5 11M12 14V18M8 20H16"/>',
  sparkle: '<path class="fill" d="M12 3C12.8 7.5 16 10.7 20.5 11.5C16 12.3 12.8 15.5 12 20C11.2 15.5 8 12.3 3.5 11.5C8 10.7 11.2 7.5 12 3Z"/>',
  'chevron-down': '<path d="M6 9.5L12 15.5L18 9.5"/>',
  filter: '<path d="M4 6H20M7 12H17M10 18H14"/>',
  parking: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 16V8H12.8C14.2 8 15.3 9.1 15.3 10.5C15.3 11.9 14.2 13 12.8 13H10"/>',
};

export function icon(name, cls = '') {
  const p = ICON_PATHS[name] || '';
  const filled = p.includes('class="fill"');
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p.replace(/ class="fill"/g, '')}</svg>`;
}

// Amaro wordmark path (Assets → Logo / Amaro, viewBox 0 0 326 130)
export const WORDMARK_PATH = 'M99.05 113.93C87.97 107.08 77.93 82.99 74.71 70.69L58.74 9.58C57.76 5.8 56.31 0 51.33 0C48.62 0 46.58 1.78 45.25 4.1L8.14 68.97C6.55 71.76 0 69.79 0 77.59C0 82.4 4.09 82 8.08 82H20.06C24.9 82 30.07 82.24 30.07 75.99C30.07 68.6 22.08 72.92 24.77 68.21L29.47 60H52.01L55.87 74.77C62.69 100.88 77.49 130 108.46 130C124.28 130 147 117.78 147 100.76C147 95.3 144.2 91.6 138.41 91.6C132.9 91.6 127.83 95.45 127.83 100.95C127.83 104.55 129.96 107.14 129.96 108.41C129.96 110.85 122.17 114.92 118.8 115.95C116.7 116.59 113.55 117.02 111.31 117.02C107.37 117.02 102.56 116.09 99.05 113.93ZM86.26 70.6C82.02 70.55 78.15 72.68 78.15 77.58C78.15 80.01 79.2 82 81.82 82H161.05C165.03 82 168.12 80.7 168.12 76.01C168.12 72.04 165.21 70.93 161.69 70.6L165.98 38.32C167.2 29.15 160.36 22 150.56 22C143.99 22 139.51 24.86 134.5 28.63C130.36 23.81 127.79 22 121.06 22C116.42 22 114.16 23.38 110.28 25.72C108.89 24.29 107.45 22 105.27 22C104.3 22 103.45 22.44 102.62 22.72L91.23 26.54C87.61 27.75 84.22 28.4 84.22 32.96C84.22 39.33 90.79 36.5 90.42 39.29L86.26 70.6ZM186.7 47.55C178.31 52.6 170.34 57.36 170.34 68.83C170.34 76.89 174.95 82.5 183.4 82.5C190.12 82.5 192.05 81.22 197.46 77.39C200.43 80.45 202.31 82.5 206.91 82.5C214.02 82.5 222.13 77.12 222.13 69.71C222.13 67.3 221.19 65.3 218.56 65.3C216.62 65.3 216.17 66.39 214.68 65.97L217.72 43.13C217.92 41.58 218.07 38.5 218.07 36.95C218.07 25.38 209.24 22 199.18 22C188.79 22 176.19 29.64 176.19 40.06C176.19 44.89 179.72 47.57 184.24 47.57C184.75 47.57 185.73 47.53 186.7 47.55ZM255.28 25.04C253.34 23.72 250.97 21.67 248.63 22.46L238.64 25.81C233.8 27.43 228.57 27.76 228.57 33.84C228.57 40.47 234.98 37.25 234.61 40.09L230.55 70.6C227.28 71.9 222.53 71.5 222.53 77.34C222.53 80.42 223.94 82 227.01 82H247.18C251.6 82 257.12 82.04 257.12 76.03C257.12 71.08 252.75 71.34 248.64 70.6L252.01 45.27C252.23 43.61 253.72 38.99 255.84 38.99C257.4 38.99 258.64 41.48 262.86 41.48C268.6 41.48 272.45 36.41 272.45 30.82C272.45 25.71 269.3 22 264 22C260.67 22 258.06 23.48 255.28 25.04ZM299.75 21.5C280.75 21.5 266.96 38.2 266.96 56.51C266.96 71.57 275.96 82.5 291.63 82.5C311.08 82.5 325.28 66.32 325.28 47.51C325.28 31.49 316.03 21.5 299.75 21.5ZM37.48 46H48.35L44.94 32.96L37.48 46ZM189.51 46.13L197.16 43.08C199.91 41.98 201.02 40.37 201.02 37.22C201.02 34.65 200.06 33.11 197.13 33.11C192.15 33.11 197.65 37.77 189.51 46.13ZM297.49 33.58C289.02 33.58 286.84 46.55 286.84 52.88C286.84 58.34 287.58 70.61 295.09 70.61C303.17 70.61 306.16 54.82 306.16 48.37C306.16 42.86 304.69 33.58 297.49 33.58ZM116.1 36.54C112.96 36.54 108.47 39.6 107.93 43.67L104.68 68.08C104.24 71.46 105.96 71.48 108.59 71.48C112.3 71.48 114.81 71.49 115.22 68.38L118.83 41.21C119.09 39.27 118.93 36.54 116.1 36.54ZM144.77 36.54C141.64 36.54 137.14 39.6 136.6 43.67L133.35 68.08C132.91 71.45 134.58 71.48 137.26 71.48C140.97 71.48 143.48 71.49 143.89 68.38L147.5 41.21C147.74 39.42 147.65 36.54 144.77 36.54ZM198.25 53.48C194.53 55.44 189.22 58.9 189.22 63.97C189.22 66.07 190.19 67.35 192.31 67.35C194.57 67.35 196.6 65.9 196.93 63.45L198.25 53.48Z';

export const wordmark = (cls = '', label = 'Amaro') =>
  `<svg class="${cls}" viewBox="0 0 326 130" width="326" height="130" role="img" aria-label="${label}"><path fill-rule="evenodd" clip-rule="evenodd" d="${WORDMARK_PATH}"/></svg>`;

// Image registry: file name → intrinsic size (exported from Figma assets)
const IMG = {
  'hero-crew-jump': [827, 466], 'cutout-dancer-hoodie': [463, 691], 'kindertanz-scarves': [758, 509],
  'stage-crew-competition': [760, 507], 'wedding-first-dance': [691, 464], 'couple-ballroom-evening': [693, 462],
  'schueler-discofox': [691, 464], 'eventlocation-hall': [693, 462], 'trophies-spotlight': [506, 633],
  'feet-sneaker-ballroom': [691, 464], 'kids-cypher': [760, 507], 'coach-silhouette': [508, 631],
};

export function img(name, alt, { cls = '', eager = false, sizes = '' } = {}) {
  const [w, h] = IMG[name] || [800, 600];
  return `<img src="img/${name}.webp" alt="${alt}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${sizes ? ` sizes="${sizes}"` : ''}>`;
}

// Button (Figma: Button, Style=Primary|Secondary|Dark|On Dark) with M01 count-in.
export function btn(label, href = SITE.booking, { style = 'primary', icon: ic = 'arrow-right', cls = '', attrs = '', tagName } = {}) {
  const mod = style === 'primary' ? '' : ` btn--${style === 'on-dark' ? 'ondark' : style}`;
  const inner = `<span class="btn__label">${label}</span><span class="btn__count" aria-hidden="true"><span class="btn__count-roll"><span>5</span><span>6</span><span>7</span><span>8</span></span></span><span class="btn__circle">${icon(ic)}</span>`;
  if (tagName === 'button' || !href) return `<button class="btn${mod} ${cls}" data-magnet ${attrs}>${inner}</button>`;
  return `<a class="btn${mod} ${cls}" href="${href}" data-magnet ${attrs}>${inner}</a>`;
}

export const eyebrow = (num, text) =>
  `<div class="eyebrow" data-eyebrow><span class="eyebrow__num">${num}</span><span class="eyebrow__line"></span><span class="eyebrow__text">${text}</span></div>`;

// Sticker (Type=Champion|ADTV|Google|Free)
export function sticker(type, { rot = -12, style = '', big, small } = {}) {
  const presets = {
    champion: ['18×', 'Deutscher<br>Meister'],
    adtv: ['ADTV', 'zertifiziert'],
    google: ['4,8 ★', 'Google ·<br>120+ Stimmen'],
    free: ['2×', 'Probe-<br>stunden<br>gratis'],
  };
  const [b, s] = presets[type];
  const label = `${(big ?? b)} ${(small ?? s).replace(/<br>/g, ' ')}`.replace(/-\s/g, '');
  return `<div class="sticker sticker--${type}" style="--rot:${rot}deg;${style}" data-sticker role="img" aria-label="${label}"><div class="sticker__wob"><span class="sticker__big" aria-hidden="true">${big ?? b}</span><span class="sticker__small" aria-hidden="true">${small ?? s}</span></div></div>`;
}

export const hand = (text, { rot = -5, size = 'm', style = '', cls = '' } = {}) =>
  `<p class="hand t-hand-${size} ${cls}" style="--rot:${rot}deg;${style}" data-hand>${text}</p>`;

export const tag = (label, { selected = false, attrs = '', cls = '' } = {}) =>
  `<button type="button" class="tag ${cls}" aria-pressed="${selected}" ${attrs}>${label}</button>`;

export const scrollCue = () =>
  `<div class="scroll-cue t-mono" aria-hidden="true"><span>Scroll</span><span data-cue>5</span><span data-cue>6</span><span data-cue>7</span><span data-cue>8</span></div>`;

// Stat tile with M06 count-up. `num` may contain a number plus suffix/prefix ("18×", "20+", "0 €").
export function stat(num, label, text, theme = 'stage') {
  const m = String(num).match(/^(\D*)(\d+)(.*)$/);
  const numHtml = m && !/[.,]/.test(m[3].charAt(0)) && Number(m[2]) > 1
    ? `${m[1]}<span data-count="${m[2]}">${m[2]}</span>${m[3]}`
    : num;
  return `<div class="stat stat--${theme}" data-stat><div class="stat__num">${numHtml}</div><div class="stat__label">${label}</div>${text ? `<p class="stat__text">${text}</p>` : ''}</div>`;
}

export const faq = (items, { name = 'faq', variant = '' } = {}) =>
  `<div class="faq${variant ? ` faq--${variant}` : ''}" data-faq>${items.map(([q, a], i) => `<details class="faq__item" name="${name}"${i === 0 ? ' open' : ''}><summary>${q}<span class="faq__icon">${icon('plus')}</span></summary><div class="faq__answer"><p>${a}</p></div></details>`).join('')}</div>`;

export function testimonial(quote, initials, name, meta, rot = 0) {
  return `<figure class="tcard" style="--rot:${rot}deg"><div class="tcard__stars" role="img" aria-label="5 von 5 Sternen">${icon('star').repeat(5)}</div><blockquote class="tcard__quote">${quote}</blockquote><figcaption class="tcard__who"><span class="tcard__avatar" aria-hidden="true">${initials}</span><span><span class="tcard__name">${name}</span><br><span class="tcard__meta">${meta}</span></span></figcaption></figure>`;
}

export function price({ title, sub, amount, text, cta = 'Termin anfragen', href = SITE.booking, rec = false, badge = 'Beliebtestes Paket' }) {
  return `<article class="price${rec ? ' price--rec' : ''}" data-price>${rec ? `<span class="price__badge t-mono">${badge}</span>` : ''}<h3 class="price__title">${title}</h3><p class="price__sub">${sub}</p><p class="price__amount">${amount}</p><p class="price__text">${text}</p>${btn(cta, href, { style: rec ? 'primary' : 'secondary' })}</article>`;
}

export const slot = (time, name, meta, group = 'kids', { href = SITE.booking, attrs = '' } = {}) =>
  `<a class="slot slot--${group}" href="${href}" ${attrs}><span class="slot__time">${time}</span><span class="slot__name">${name}</span><span class="slot__meta">${meta}</span></a>`;

// Team card. `photo` = image key for a stand-in photo (Figma uses a silhouette until the team shoot).
export const teamCard = (name, role, rot = 0, attrs = '', photo = 'coach-silhouette') =>
  `<article class="team-card" style="--rot:${rot}deg" ${attrs}><div class="team-card__portrait${photo ? ' team-card__portrait--photo' : ''}" role="img" aria-label="Platzhalter – Foto von ${name} folgt">${photo ? img(photo, '') : ''}<span class="chip t-mono">Foto folgt</span></div><h3 class="team-card__name">${name}</h3><p class="team-card__role">${role}</p></article>`;

export function courseCard({ title, age, text, when, trainer, price: pr, image, alt, attrs = '' }) {
  return `<article class="ccard" ${attrs}>
    <div class="ccard__body">
      <div class="ccard__title"><h3 class="t-h3">${title}</h3><span class="ccard__age">${age}</span></div>
      <p class="ccard__text">${text}</p>
      <dl class="ccard__facts">
        <div class="ccard__fact"><dt>${icon('calendar')}Wann</dt><dd>${when}</dd></div>
        <div class="ccard__fact"><dt>${icon('users')}Trainer</dt><dd>${trainer}</dd></div>
        <div class="ccard__fact"><dt>${icon('sparkle')}Preis</dt><dd>${pr}</dd></div>
      </dl>
      <div class="ccard__actions">${btn('Probestunde sichern')}<a class="textlink" href="kursplan.html">Kurs ansehen ${icon('arrow-right')}</a></div>
    </div>
    <div class="ccard__media" data-clip>${img(image, alt)}</div>
  </article>`;
}

// Big centered CTA section (count-in) used at the end of most pages.
export function ctaSection({ label, title, accent, sub, text, count = [1, 2, 3, 4], buttons, stickers = '', handNote = '', dark = false, variant = 'display' }) {
  const titleHtml = variant === 'h1'
    ? `<h2 class="t-h1" data-split>${title}${accent ? `<br><span class="t-accent">${accent}</span>` : ''}</h2>`
    : `<h2 class="t-display" data-split>${title}</h2>${sub ? `<p class="t-h2 cta__sub">${sub}</p>` : ''}`;
  return `<section class="cta section ${dark ? 'section--stage' : 'section--cta'}" ${dark ? 'data-theme="dark"' : ''}>
    <div class="container cta__inner">
      <p class="t-mono cta__label">${label}</p>
      ${titleHtml}
      <p class="t-body-l cta__text">${text}</p>
      <div class="countin" data-countin aria-hidden="true">${count.map((n) => `<span>${n}</span>`).join('')}</div>
      <div class="btns cta__btns">${buttons}</div>
      ${stickers}
      ${handNote}
    </div>
  </section>`;
}

export const sectionHead = (eb, title, lead = '', { tag: t = 'h2', cls = 't-h2' } = {}) =>
  `<div class="shead"><div>${eb}<${t} class="${cls}" data-split>${title}</${t}></div>${lead ? `<p class="shead__lead t-body-l" data-reveal>${lead}</p>` : ''}</div>`;
