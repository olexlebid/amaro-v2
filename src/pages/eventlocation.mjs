// Eventlocation — Figma "Eventlocation – Desktop" (41:2226) / Mobile (106:1979)
import { SITE, icon, img, btn, eyebrow, sticker, hand, stat, faq, ctaSection, sectionHead, scrollCue } from '../lib.mjs';

const FEATURES = [
  ['users', '01', 'Bis zu 120 Gäste', 'Bankett, Stehempfang oder Konzertbestuhlung – ihr entscheidet, wie der Saal aussieht.'],
  ['check', '02', 'Klimaanlage', 'Angenehm temperiert zu jeder Jahreszeit, auch wenn die Tanzfläche kocht.'],
  ['music', '03', 'Profi-Licht &amp; Sound', 'Individuell auf eure Zonen einstellbar: Tanzfläche, Bühne, Lounge.'],
  ['sparkle', '04', 'Bar, Lounge, Garderobe &amp; Terrasse', 'Für Pausen und Gespräche abseits der Tanzfläche.'],
  ['star', '05', 'Catering frei wählbar', 'Bringt euren eigenen Caterer mit oder fragt uns nach Empfehlungen aus der Umgebung.'],
  ['parking', '06', 'Kostenlose Parkplätze', 'Direkt vor der Tür – eure Gäste müssen nicht im Viertel suchen.'],
];
const OCCASIONS = [
  ['wedding-first-dance', 'Brautpaar beim ersten Tanz', 'Hochzeiten', 'Von der Trauung bis zum letzten Tanz: ein Saal, der sich für euren großen Tag herausputzen lässt.', -3],
  ['couple-ballroom-evening', 'Paar feiert tanzend', 'Geburtstage &amp; Jubiläen', 'Tanzfläche, Karaoke, laute Musik bis spät: euer Fest, eure Playlist.', 2],
  ['schueler-discofox', 'Gruppe beim Tanz-Crashkurs', 'Junggesellenabschiede', 'Startet mit einem privaten Tanz-Crashkurs für die ganze Gruppe, bevor der Abend richtig losgeht.', -2],
  ['kids-cypher', 'Kinder tanzen im Kreis', 'Kindergeburtstage', 'Genug Platz zum Toben, Tanzen und Kuchenessen – mit Betreuung durch unsere Trainer.', 3],
];
const DATES = [['Fr', '11.9'], ['Sa', '12.9'], ['So', '13.9'], ['Fr', '18.9', 1], ['Sa', '19.9', 1], ['So', '20.9'], ['Fr', '25.9']];

export default {
  slug: 'eventlocation',
  title: 'Eventlocation in Hannover für bis zu 120 Gäste – Tanzschule Amaro',
  description: 'Saal mit Licht und Sound in Hannover-Badenstedt für Hochzeiten, Geburtstage, JGA, Kindergeburtstage und Firmenfeiern. Bis 120 Gäste, klimatisiert, Catering frei wählbar, kostenlose Parkplätze.',
  stickyLabel: 'Verfügbarkeit prüfen',
  stickyHref: '#anfrage-saal',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 07', 'Eventlocation · Hannover-Badenstedt')}
      <h1 class="t-h1 hero-page__title" data-split>Dein Raum<br>in Hannover</h1>
      <p class="t-h4 hero-page__sub" data-reveal>für Feiern bis zu</p>
      <p class="t-h1 hero-page__big" data-reveal><span class="mark mark--box" style="--mrot:-1deg">120 Gäste.</span></p>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Professionell mit Licht und Sound ausgestatteter Saal in Badenstedt – für Hochzeiten, Geburtstage, Junggesellenabschiede und Firmenfeiern.</p>
      <div class="btns" data-reveal>${btn('Besichtigungstermin vereinbaren', '#anfrage-saal')}${btn('Verfügbarkeit prüfen', '#anfrage-saal', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>Unverbindlich &amp; kostenlos · Catering frei wählbar · Parkplätze direkt vor der Tür</p>
    </div>
    <div class="hero-page__visual hero-page__visual--duo">
      <div class="poster hero-page__p1 hero-page__p1--wide" style="--rot:3deg" data-tilt>${img('eventlocation-hall', 'Saal der Tanzschule Amaro mit Bühne und Lichtern', { eager: true })}<span class="chip t-mono"><span class="dot"></span>Saal · bis 120 Gäste · klimatisiert</span></div>
      <div class="poster hero-page__p2" style="--rot:-5deg" data-parallax="-60">${img('couple-ballroom-evening', 'Paar tanzt auf einer Feier')}</div>
      ${sticker('google', { rot: -10, style: 'left:-4%;top:-4%' })}
      ${sticker('adtv', { rot: 8, style: 'left:22%;bottom:6%' })}
      ${hand('bis zur letzten Tanzrunde!', { rot: 4, style: 'left:30%;bottom:-12%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--surface">
  <div class="container">
    <div class="shead"><div>${eyebrow('02 / 07', 'Ausstattung &amp; Fakten')}<h2 class="t-h2" data-split>Alle Fakten, bevor ihr<br>fragen müsst.</h2></div><div><p class="shead__lead t-body-m" data-reveal>Ihr plant etwas Großes und wollt keine Überraschungen. Hier steht alles, was ihr für eure Planung braucht – schwarz auf weiß.</p>${hand('versprochen: kein Kleingedrucktes', { rot: -2, cls: 'hand--static' })}</div></div>
    <div class="stats stats--4">
      ${stat('120', 'Gäste maximal', 'Bankett, Stehempfang oder Konzertbestuhlung', 'accent')}
      ${stat('3', 'Bestuhlungsvarianten', 'Vom gesetzten Dinner bis zur offenen Tanzfläche', 'plain')}
      ${stat('4', 'Jahreszeiten', 'Klimatisiert – im Juli so angenehm wie im Januar', 'plain')}
      ${stat('0 €', 'Parkgebühren', 'Kostenlose Parkplätze direkt vor der Tür', 'stage')}
    </div>
    <ul class="feature-list">
      ${FEATURES.map(([ic, n, t, d]) => `<li data-reveal><span class="icon-circle">${icon(ic)}</span><div><p class="t-mono t-muted">${n}</p><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></div></li>`).join('')}
    </ul>
    <p class="t-caption t-muted section-foot">Grundriss &amp; m²-Angaben folgen – Mindestgäste und Mietdauer stimmen wir individuell mit euch ab.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('03 / 07', 'Anlässe'), 'Für welchen Anlass<br>suchst du eine Location?', 'Ob 20 oder 120 Gäste, ob Trauung oder Toben: Der Saal zieht sich für jeden Anlass um.')}
    <div class="occasions">
      ${OCCASIONS.map(([im, alt, t, d, r], i) => `<article class="occasion" data-reveal><div class="occasion__media" style="--rot:${r}deg" data-tilt>${img(im, alt)}</div><p class="t-mono t-muted">0${i + 1} · Anlass</p><h3 class="t-h5">${t}</h3><p class="t-body-s t-muted">${d}</p></article>`).join('')}
      ${sticker('champion', { rot: 10, style: 'right:-2%;top:-8%' })}
    </div>
    <div class="occasions__foot">
      <p class="pill-tag pill-tag--surface">${icon('sparkle')} Auch für Firmenfeiern, Sommerfeste &amp; Vereinsabende</p>
      <p class="t-body-s t-muted">– sprecht uns einfach an.</p>
      ${hand('eure Playlist, euer Fest!', { rot: -3, cls: 'hand--static' })}
    </div>
  </div>
</section>

<section class="section section--stage" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('04 / 07', 'Extras &amp; Einblick'), 'Nicht nur der Raum.<br>Das ganze Paket.', 'Wir vermieten nicht nur vier Wände. Auf Wunsch organisieren wir DJ oder Moderation, ein Tanz-Warm-up für eure Gäste oder bereiten den Ehrengast auf seinen großen Auftritt vor.')}
    <div class="lightview" data-lightview>
      ${img('eventlocation-hall', 'Blick in den Saal der Tanzschule Amaro')}
      <div class="lightview__modes" role="group" aria-label="Lichtstimmung wählen">
        <button type="button" class="lightview__mode" aria-pressed="false" data-light="day">Tageslicht</button>
        <button type="button" class="lightview__mode" aria-pressed="true" data-light="evening">Abendstimmung</button>
        <button type="button" class="lightview__mode" aria-pressed="false" data-light="club">Clubbeleuchtung</button>
      </div>
      <span class="chip t-mono lightview__360">${icon('play')} 360°-Rundgang · folgt</span>
      <div class="lightview__cap"><h3 class="t-h5">Wirf schon jetzt einen Blick hinein.</h3><p class="t-body-s">Tageslicht, Abendstimmung oder Clubbeleuchtung: so vielseitig zeigt sich unser Saal.</p></div>
    </div>
    <div class="extras-foot">${hand('alles aus einer Hand', { rot: -3, cls: 'hand--static', style: 'color:var(--accent-cta)' })}</div>
    <div class="extras">
      ${[['+01', 'music', 'DJ oder Moderation', 'Ihr habt keinen? Wir vermitteln euch jemanden aus unserem Netzwerk. Euer eigener DJ ist natürlich auch willkommen.'], ['+02', 'users', 'Tanz-Warm-up für eure Gäste', 'Ein kurzer Salsa- oder Discofox-Crashkurs – danach steht garantiert niemand mehr am Rand.'], ['+03', 'sparkle', 'Auftritt für den Ehrengast', 'Vater-Tochter-Tanz, Hochzeitsmix oder Überraschungs-Choreo: Wir proben vorher mit euch.']].map(([n, ic, t, d]) => `<article class="extra" data-reveal><div class="extra__top"><span class="t-h4 extra__num">${n}</span>${icon(ic)}</div><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--surface" id="anfrage-saal">
  <div class="container casting casting--wide">
    <div class="casting__left">
      ${eyebrow('05 / 07', 'Anfrage')}
      <h2 class="t-h2" data-split>Verfügbarkeit<br>in 2 Minuten<br>prüfen.</h2>
      <p class="t-body-l t-muted casting__lead">Kein Anruf nötig. Sagt uns, was ihr plant – wir melden uns mit einem Angebot.</p>
      <ol class="steps steps--filled">
        ${[['Anfrage senden', 'Datum, Anlass, Gäste – mehr brauchen wir nicht.'], ['Angebot erhalten', 'Individuell gerechnet, ohne Pauschal-Überraschungen.'], ['Saal besichtigen', 'Kommt vorbei und stellt euch euer Fest schon mal vor.']].map(([t, d], i) => `<li class="steps__item"><span class="steps__dot t-h6">${i + 1}</span><div><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></div></li>`).join('')}
      </ol>
      <p class="contact-line">${icon('phone')} Lieber persönlich? <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>
      <p class="t-caption t-muted">Bürozeiten Mo–Mi 16–18 &amp; 18:30–20 Uhr · Do–Fr 16–19 Uhr</p>
      ${hand('dauert wirklich nur 2 Minuten', { rot: -2, cls: 'hand--static' })}
    </div>
    <form class="form-card form-card--white" data-form novalidate aria-labelledby="saal-title">
      <div class="form-card__head"><h3 class="t-h4" id="saal-title">Eure Anfrage</h3><span class="price__badge t-mono">Unverbindlich &amp; kostenlos</span></div>
      <fieldset class="chips-field"><legend class="field__label">Wunschdatum</legend>
        <div class="date-chips">${DATES.map(([d, n, taken], i) => `<label class="date-chip"><input type="radio" name="datum" value="${d} ${n}"${taken ? ' disabled' : ''}${i === 1 ? ' checked' : ''}><span><small>${d}</small>${n}</span>${taken ? '<span class="visually-hidden"> (bereits belegt)</span>' : ''}</label>`).join('')}</div>
        <p class="t-caption t-muted">Beispiel-Termine · durchgestrichen = bereits belegt · Live-Kalender folgt</p>
      </fieldset>
      <fieldset class="chips-field"><legend class="field__label">Art der Veranstaltung</legend>
        <div class="seg">${['Hochzeit', 'Geburtstag', 'JGA', 'Firmenfeier', 'Sonstiges'].map((t, i) => `<label class="seg__opt"><input type="radio" name="anlass" value="${t}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
      </fieldset>
      <div class="form-row">
        <div class="field"><label class="field__label" for="s-guests">Anzahl der Gäste</label><input class="field__input" id="s-guests" name="gaeste" inputmode="numeric" pattern="([1-9]|[1-9][0-9]|1[01][0-9]|120)" required placeholder="z. B. 80"><p class="field__help" data-error-text="Bitte gebt eine Zahl bis 120 ein."></p></div>
        <div class="field"><label class="field__label" for="s-name">Name</label><input class="field__input" id="s-name" name="name" required autocomplete="name" placeholder="Vor- und Nachname"><p class="field__help" data-error-text="Bitte gebt euren Namen ein."></p></div>
      </div>
      <div class="form-row">
        <div class="field"><label class="field__label" for="s-tel">Telefon</label><input class="field__input" id="s-tel" name="telefon" type="tel" required autocomplete="tel" pattern="[0-9 +\\(\\)\\/\\-]{7,}" placeholder="0511 …"><p class="field__help" data-error-text="Die Nummer scheint unvollständig zu sein."></p></div>
        <div class="field"><label class="field__label" for="s-mail">E-Mail</label><input class="field__input" id="s-mail" name="email" type="email" required autocomplete="email" placeholder="name@beispiel.de"><p class="field__help" data-error-text="Bitte gebt eine gültige E-Mail-Adresse ein.">Hierhin schicken wir euer Angebot.</p></div>
      </div>
      <fieldset class="chips-field"><legend class="field__label">Zusatzoptionen</legend>
        <div class="checks-row">${['DJ', 'Barservice', 'Tanz-Workshop'].map((t) => `<label class="check-pill"><input type="checkbox" name="extras" value="${t}"><span>${t}</span></label>`).join('')}</div>
      </fieldset>
      <div class="form-card__submit">${btn('Verfügbarkeit prüfen', '', { tagName: 'button', attrs: 'type="submit"' })}<p class="t-caption t-muted">Mit dem Absenden akzeptierst du unsere <a class="t-link" href="rechtliches.html#datenschutz">Datenschutzhinweise</a>.</p></div>
      <div class="form-success" data-form-success hidden><span class="icon-circle icon-circle--cta">${icon('check')}</span><p class="t-h5">Danke! Eure Anfrage ist da.</p><p class="t-body-s t-muted">Wir melden uns mit einem Angebot. (Demo – es wurde nichts versendet.)</p></div>
    </form>
  </div>
</section>

<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('06 / 07', 'Location-FAQ')}
      <h2 class="t-h3" data-split>Fragen zur Location</h2>
      <p class="t-body-s t-muted">Noch was offen? Ruft uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a> oder schreibt an <a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a></p>
      ${hand('wir haben schon alles erlebt', { rot: -3, cls: 'hand--static' })}
    </div>
    ${faq([
      ['Können wir einen eigenen Caterer mitbringen?', 'Ja, bei der Wahl eures Caterings seid ihr völlig frei. Auf Wunsch empfehlen wir euch gern Partner aus der Umgebung.'],
      ['Gibt es genug Parkplätze für unsere Gäste?', 'Ja. Kostenlose Parkplätze liegen direkt vor der Tür – eure Gäste müssen nicht im Viertel suchen.'],
      ['Wie kurzfristig können wir eine Anfrage stellen?', 'Fragt einfach an. Gerade unter der Woche sind auch kurzfristige Termine oft noch frei.'],
      ['Können wir unseren eigenen DJ mitbringen?', 'Natürlich. Wenn ihr keinen habt, vermitteln wir euch jemanden aus unserem Netzwerk.'],
      ['Können wir den Saal vorher besichtigen?', 'Ja, sehr gern. Vereinbart einfach einen kostenlosen Besichtigungstermin.'],
    ], { name: 'faq-event', variant: 'lines' })}
  </div>
</section>

${ctaSection({
  label: '07 / 07 · Besichtigung &amp; Anfrage',
  title: 'Euer Fest.',
  sub: 'Lasst uns darüber sprechen.',
  text: 'Prüft die Verfügbarkeit für euer Datum oder vereinbart einen Besichtigungstermin – unverbindlich und kostenlos.',
  count: [1, 2, 3],
  buttons: btn('Besichtigungstermin vereinbaren', '#anfrage-saal', { style: 'dark' }) + btn('Verfügbarkeit prüfen', '#anfrage-saal', { style: 'secondary' }),
  stickers: sticker('google', { rot: -12, style: 'left:4%;bottom:12%' }) + sticker('champion', { rot: 10, style: 'right:4%;top:40%' }),
  handNote: hand('wir freuen uns auf euch!', { rot: -4, size: 'l', style: 'right:16%;bottom:2%' }),
})}`,
};
