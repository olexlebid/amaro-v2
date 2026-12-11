// Mediathek — Figma "Mediathek – Desktop" (59:3046, lightbox 63:3243, empty 64:3314) / Mobile (120:2651).
// Gallery: category + year filters and sort with Flip (M15), native <dialog> lightbox. All media are examples.
import { SITE, icon, img, btn, eyebrow, tag, sticker, hand, ctaSection, scrollCue } from '../lib.mjs';

// kind: 'media' = image tile with caption chip, 'news' = image + tag + headline below.
// cats: filter keys; year: for the year filter; video: shows play badge + duration.
const ITEMS = [
  { kind: 'media', img: 'hero-crew-jump', alt: 'Crew springt beim Sommerfest gleichzeitig in die Luft', label: 'Fotos · Sommerfest', title: 'Sprung ins Wochenende', cats: 'fotos events', year: 2026, text: 'Sommerfest im Hof: die ganze Crew in der Luft – und alle landen im Takt.' },
  { kind: 'news', img: 'trophies-spotlight', alt: 'Pokale im Scheinwerferlicht', label: 'Turnier', title: 'Bronze in Frankfurt: Unsere Junioren tanzen aufs Treppchen', cats: 'turniere', year: 2026, text: 'Unsere Junioren holen Bronze in Frankfurt.' },
  { kind: 'media', img: 'kids-cypher', alt: 'Kinder im Kreis feuern einen Breaker an', label: 'Videos · Kids Cypher', title: 'Erster Battle der Mini Kids', cats: 'videos', year: 2025, video: '02:14', text: 'Erster Battle der Mini Kids – mit viel Applaus aus dem Kreis.' },
  { kind: 'media', img: 'stage-crew-competition', alt: 'Hip-Hop-Crew auf der Bühne im Finale der Deutschen Meisterschaft', label: 'Videos · Deutsche Meisterschaft', title: 'Finale – die ganze Choreo', cats: 'videos turniere', year: 2026, video: '02:14', text: 'Drei Minuten, die sich nach drei Sekunden anfühlen: unsere Hip-Hop-Crew im Finale, gefilmt von den Eltern in Reihe 4.' },
  { kind: 'media', img: 'kindertanz-scarves', alt: 'Kinder tanzen mit bunten Tüchern', label: 'Fotos · Kindertanz', title: 'Tücher, Takt und ganz viel Kichern', cats: 'fotos', year: 2025, text: 'Kindertanz am Freitag: Tücher, Takt und ganz viel Kichern.' },
  { kind: 'news', img: 'schueler-discofox', alt: 'Jugendliche tanzen beim Abschlussball', label: 'Event', title: 'Abschlussball: Die schönsten Bilder sind online', cats: 'events fotos', year: 2025, text: 'Die schönsten Bilder vom Abschlussball sind online.' },
  { kind: 'news', img: 'feet-sneaker-ballroom', alt: 'Sneaker und Tanzschuhe auf dem Parkett', label: 'News', title: 'Ab Herbst: neue Hip-Hop-Gruppe für 10- bis 12-Jährige', cats: '', year: 2026, text: 'Ab Herbst startet eine neue Hip-Hop-Gruppe für 10- bis 12-Jährige.' },
  { kind: 'media', img: 'couple-ballroom-evening', alt: 'Paar tanzt Discofox beim Tanzabend', label: 'Events · Tanzabend', title: 'Discofox bis Mitternacht', cats: 'events fotos', year: 2025, text: 'Tanzabend im Saal: Discofox bis Mitternacht.' },
  { kind: 'media', img: 'eventlocation-hall', alt: 'Saal der Tanzschule im Abendlicht', label: 'Events · Saal', title: 'Unser Saal im Abendlicht', cats: 'events fotos', year: 2024, text: 'Unser Saal im Abendlicht – bereit für das nächste Fest.' },
];
const FILTERS = [['all', 'Alle'], ['fotos', 'Fotos'], ['videos', 'Videos'], ['turniere', 'Turniere'], ['events', 'Events']];
const YEARS = Array.from({ length: 2026 - 2006 + 1 }, (_, i) => 2026 - i);
const PLAYLIST = [['kids-cypher', 'Kids Cypher: erster Battle'], ['schueler-discofox', 'Abschlussball – Eröffnungswalzer'], ['couple-ballroom-evening', 'Discofox-Abend im Saal'], ['wedding-first-dance', 'Hochzeitstanz: vorher / nachher']];
const POPULAR = [[3, 'Finale DM'], [2, 'Kids Cypher'], [7, 'Tanzabend']];

const tile = (it, i) => {
  const data = `data-media-item="${it.cats}" data-year="${it.year}" data-order="${i}" data-title="${it.title}" data-label="${it.label} · Beispiel-Termin" data-text="${it.text}"${it.video ? ' data-video' : ''}`;
  const open = `class="mtile__btn" type="button" data-lightbox="${i}" data-cursor="Ansehen" aria-label="${it.title} – groß ansehen"`;
  if (it.kind === 'news') return `<li class="mtile mtile--news" ${data}><button ${open}>${img(it.img, it.alt)}</button><p class="mtile__meta t-mono"><span class="pill-tag pill-tag--${it.label === 'News' ? 'green' : 'yellow'} t-mono">${it.label}</span>Beispiel-Termin</p><h3 class="t-h6">${it.title}</h3></li>`;
  return `<li class="mtile" ${data}><button ${open}>${img(it.img, it.alt)}${it.video ? `<span class="mtile__dur t-mono">Beispiel ${it.video}</span><span class="play mtile__play" aria-hidden="true">${icon('play')}</span>` : ''}<span class="mtile__cap"><span class="t-mono">${it.label}</span>${it.title}</span></button></li>`;
};

export default {
  slug: 'mediathek',
  title: 'Mediathek – Fotos & Videos der Tanzschule Amaro',
  description: 'Fotos, Videos, Turnier-Highlights und Events aus der Tanzschule Amaro in Hannover-Badenstedt – vom ersten Tanzschritt bis zum Finale der Deutschen Meisterschaft.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 05', 'Mediathek · Fotos &amp; Videos')}
      <h1 class="t-h1 hero-page__title" data-split>Bühne frei<br>für unsere<br><span class="mark mark--box" style="--mrot:-1deg">Momente.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Fotos, Videos, Turnier-Highlights und Events aus der Tanzschule Amaro – vom ersten Wackeln der Kleinsten bis zum Finale der Deutschen Meisterschaft.</p>
      <div class="btns" data-reveal>${btn('Galerie öffnen', '#galerie')}${btn('Videos ansehen', '#reel', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>Neue Bilder nach jedem Auftritt · Fotos nur mit Einverständnis der Eltern</p>
    </div>
    <div class="hero-page__visual media-hero">
      <div class="poster media-hero__p1" style="--rot:3deg" data-tilt>${img('stage-crew-competition', 'Hip-Hop-Crew auf der Bühne bei der Deutschen Meisterschaft', { eager: true })}<span class="chip t-mono">Turnier · Deutsche Meisterschaft</span></div>
      <div class="poster media-hero__p2" style="--rot:-4deg">${img('kids-cypher', 'Kinder tanzen im Kreis')}<span class="chip t-mono">Video · Beispiel 02:14</span><span class="play media-hero__play" aria-hidden="true">${icon('play')}</span></div>
      <div class="poster media-hero__p3" style="--rot:6deg" data-parallax="-50">${img('trophies-spotlight', 'Pokale der Amaro-Teams')}</div>
      ${sticker('champion', { rot: -10, style: 'left:2%;top:-6%' })}
      ${hand('Such dich – du bist bestimmt dabei!', { rot: -3, style: 'left:14%;bottom:-8%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section media" id="galerie" data-media>
  <div class="container">
    <div class="shead"><div>${eyebrow('02 / 05', 'Galerie')}<h2 class="t-h2" data-split>Alles auf einen Blick.</h2></div><p class="shead__lead t-body-m" data-reveal>Filter nach Fotos, Videos, Turnieren oder Events – oder lass dich einfach durch ein ganzes Jahr Amaro treiben.</p></div>
    <div class="media-filter" role="group" aria-label="Galerie filtern">
      <span class="t-mono t-muted media-filter__label">Filter</span>
      ${FILTERS.map(([v, l], i) => tag(l, { selected: i === 0, attrs: `data-media-filter="${v}"` })).join('')}
      <label class="media-filter__select"><span class="visually-hidden">Jahr</span><select data-media-year><option value="all">Alle Jahre</option>${YEARS.map((y) => `<option value="${y}">Jahr: ${y}</option>`).join('')}</select>${icon('chevron-down')}</label>
      <label class="media-filter__select media-filter__sort"><span class="visually-hidden">Sortierung</span><select data-media-sort><option value="new">Neueste zuerst</option><option value="old">Älteste zuerst</option></select>${icon('chevron-down')}</label>
      <span class="visually-hidden" aria-live="polite" data-media-count>${ITEMS.length} Beiträge</span>
    </div>
    <ul class="mgrid" data-media-grid>${ITEMS.map(tile).join('')}</ul>
    <div class="media-more" data-media-more>
      ${btn('Mehr laden', '', { tagName: 'button', style: 'secondary', icon: 'plus', attrs: 'type="button" disabled aria-describedby="more-note"' })}
      ${hand('da kommt noch mehr – seit 2006!', { rot: -3, cls: 'hand--static' })}
      <p class="visually-hidden" id="more-note">Weitere Beiträge folgen nach dem nächsten Event.</p>
    </div>
    <div class="media-empty" data-media-empty hidden>
      <div class="media-empty__art" aria-hidden="true"><span class="media-empty__zero">0</span><span class="media-empty__pola" style="--rot:-6deg"></span><span class="media-empty__pola" style="--rot:5deg"></span><p class="hand t-hand-m">Die Kamera läuft schon!</p></div>
      <div class="media-empty__msg">
        <p class="t-mono t-muted" data-media-empty-label>0 Beiträge</p>
        <h3 class="t-h3">Hier ist es noch still.</h3>
        <p class="t-body-m t-muted">Für diese Auswahl haben wir noch nichts online – früher tanzten wir mehr, als wir filmten. Setz die Filter zurück oder schick uns deine alten Schätze: Wir digitalisieren gern mit.</p>
        <div class="btns">${btn('Filter zurücksetzen', '', { tagName: 'button', style: 'dark', icon: 'close', attrs: 'type="button" data-media-reset' })}${btn('Fotos einsenden', `mailto:${SITE.mail}?subject=Fotos%20f%C3%BCr%20die%20Mediathek`, { style: 'secondary', icon: 'mail' })}</div>
        <p class="t-mono t-muted media-empty__pop-label">Stattdessen beliebt</p>
        <div class="media-empty__pop">${POPULAR.map(([i, l]) => `<button type="button" class="media-empty__thumb" data-media-open="${i}">${img(ITEMS[i].img, '')}<span class="t-caption">${l}</span></button>`).join('')}</div>
      </div>
    </div>
  </div>
</section>

<dialog class="lightbox" data-lightbox-dialog aria-label="Mediathek-Ansicht">
  <div class="lightbox__inner">
    <div class="lightbox__top"><p class="t-mono"><span data-lightbox-count></span> <span class="lightbox__title" data-lightbox-title></span></p></div>
    <figure class="lightbox__figure"><div class="lightbox__media"><img class="lightbox__img" alt="" data-lightbox-img><span class="lightbox__video-label t-mono" data-lightbox-video hidden>Beispiel-Video</span></div>
      <figcaption class="lightbox__cap"><span class="t-mono" data-lightbox-label></span><span class="t-body-m" data-lightbox-text></span></figcaption></figure>
    <button class="lightbox__close" type="button" aria-label="Schließen" data-lightbox-close>${icon('close')}</button>
    <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Vorheriger Beitrag" data-lightbox-prev>${icon('arrow-right')}</button>
    <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Nächster Beitrag" data-lightbox-next>${icon('arrow-right')}</button>
    <p class="lightbox__keys t-mono" aria-hidden="true"><kbd>Esc</kbd> Schließen · <kbd>←</kbd> <kbd>→</kbd> Blättern</p>
  </div>
</dialog>

<section class="section section--stage reel-sec" id="reel" data-theme="dark">
  <div class="container">
    <div class="shead"><div>${eyebrow('03 / 05', 'Video des Monats')}<h2 class="t-h2" data-split>Vom Training<br><span class="t-green">aufs Treppchen.</span></h2></div><div><p class="shead__lead t-body-m" data-reveal>Ein Jahr Hip-Hop-Crew in drei Minuten: Schweiß im Saal, Nervenflattern hinter der Bühne und der Moment, wenn die Wertung kommt.</p></div></div>
    ${hand('Gänsehaut garantiert.', { rot: -3, cls: 'reel-sec__hand' })}
    <div class="reel-feature" data-reel>
      <div class="reel-feature__frame">
        <video class="reel-feature__video" muted loop playsinline preload="none" poster="video/amaro-reel-poster.jpg" aria-label="Beispiel-Video: Training und Auftritt der Hip-Hop-Crew" data-reel-video>
          <source src="video/amaro-reel.webm" type="video/webm"><source src="video/amaro-reel.mp4" type="video/mp4">
        </video>
        <button class="play reel-feature__play" type="button" aria-label="Video abspielen" data-reel-toggle>${icon('play')}</button>
        <div class="reel-feature__cap"><p class="t-mono">Beispiel-Video · 03:12</p><p class="t-h6" data-reel-title>Deutsche Meisterschaft – unser Weg ins Finale</p></div>
        <div class="reel-feature__progress" aria-hidden="true"><span data-reel-progress></span></div>
        ${sticker('champion', { rot: 10, style: 'right:3%;top:5%' })}
      </div>
    </div>
    <ul class="playlist">
      ${PLAYLIST.map(([im, t]) => `<li><button type="button" class="playlist__item" data-reel-pick="${t}">${img(im, '')}<span class="play playlist__play" aria-hidden="true">${icon('play')}</span><span class="t-mono">Beispiel-Video</span><span class="t-body-s">${t}</span></button></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section--surface">
  <div class="container submit">
    <div class="submit__copy">
      ${eyebrow('04 / 05', 'Mitmachen')}
      <h2 class="t-h2" data-split>Du hast den<br>Moment<br>eingefangen?</h2>
      <p class="t-body-m t-muted" data-reveal>Schick uns deine Fotos und Videos vom Auftritt, Turnier oder Tanzabend. Mit deinem Okay landen sie hier in der Mediathek – Kinderfotos nur mit Einverständnis der Eltern.</p>
      <div class="btns" data-reveal>${btn('Fotos einsenden', `mailto:${SITE.mail}?subject=Fotos%20f%C3%BCr%20die%20Mediathek`, { style: 'dark', icon: 'mail' })}${btn('Instagram', SITE.instagram, { style: 'secondary', icon: 'instagram' })}</div>
      <p class="t-caption t-muted">Wir antworten in der Regel innerhalb weniger Werktage.</p>
    </div>
    <div class="submit__stack" aria-hidden="true">
      <figure class="polaroid" style="--rot:-6deg;left:2%;top:6%" data-sticker>${img('feet-sneaker-ballroom', '')}<figcaption class="hand t-hand-m">Sneaker trifft Parkett</figcaption></figure>
      <figure class="polaroid" style="--rot:5deg;right:0;top:0" data-sticker>${img('schueler-discofox', '')}<figcaption class="hand t-hand-m">Abschlussball 2026</figcaption></figure>
      <figure class="polaroid" style="--rot:-3deg;left:20%;bottom:-2%" data-sticker>${img('wedding-first-dance', '')}<figcaption class="hand t-hand-m">Erster Tanz, null Panik</figcaption></figure>
      ${sticker('google', { rot: -10, style: 'right:6%;bottom:14%' })}
    </div>
  </div>
</section>

${ctaSection({
  label: '05 / 05 · Mitmachen',
  title: 'Bereit, mit Champions<br>zu trainieren?',
  variant: 'h1',
  text: 'Wähl deinen Trainer oder lass dich einfach in die passende Gruppe einteilen – die ersten zwei Probestunden sind gratis.',
  count: [],
  buttons: btn('Kostenlose Probestunde', SITE.booking, { style: 'dark' }) + btn('Kursplan ansehen', 'kursplan.html', { style: 'secondary' }),
  stickers: sticker('champion', { rot: 10, style: 'right:4%;top:-4%' }) + sticker('google', { rot: -10, style: 'left:6%;bottom:22%' }),
  handNote: hand('von der Galerie aufs Parkett!', { rot: -4, style: 'right:12%;bottom:4%' }),
})}`,
};
