// Kursplan — Figma "Kursplan – Desktop" (52:2743, empty state 55:2992) / Mobile (116:2457, 118:2601).
// Two filters (age + weekday) hide non-matching slots with Flip; zero matches shows the empty card.
import { SITE, icon, img, btn, eyebrow, tag, slot, sticker, hand, ctaSection, scrollCue } from '../lib.mjs';

// Colour group follows the age filter: Kids = yellow, Teens & Crews = green, Erwachsene = sand, Paare = dark.
const GROUP = { '3-5': 'kids', '6-9': 'kids', '10-12': 'kids', '13-18': 'teens', adults: 'adults', paare: 'paare' };
// Example schedule from Figma: time, course, age filter value, meta.
const C = (t, n, age, meta) => ({ t, n, age, g: GROUP[age], meta: `${meta} · Beispielzeit` });
const PLAN = {
  Mo: [C('16:00 – 17:00', 'Whazz up', '13-18', 'Crew'), C('17:00 – 18:00', 'Bionic', '13-18', 'Crew'), C('18:00 – 19:00', 'The Boss', '13-18', 'Crew'), C('19:00 – 20:00', 'Hip-Hop Adults', 'adults', 'Erwachsene'), C('20:00 – 21:30', 'Drilla', '13-18', 'Crew')],
  Di: [C('16:00 – 17:00', 'Dela Dance', '13-18', 'Crew'), C('17:00 – 18:15', 'Hip-Hop Classic', '13-18', '13–18 J.'), C('18:30 – 19:45', 'Leveste', '13-18', 'Crew'), C('20:00 – 21:15', 'Grundkurs', 'paare', 'Paare')],
  Mi: [C('15:30 – 16:30', 'Hip-Hop Kids', '10-12', '10–12 J.'), C('16:30 – 17:45', 'Sharksbite', '13-18', 'Crew'), C('18:00 – 19:15', 'Grundkurs', 'adults', 'Erwachsene'), C('20:00 – 21:30', 'Paare Club', 'paare', 'Paare')],
  Do: [C('16:00 – 17:00', 'Bionic', '13-18', 'Crew'), C('17:00 – 18:00', 'Hip-Hop Kids', '10-12', '10–12 J.'), C('18:00 – 19:15', 'The Boss', '13-18', 'Crew'), C('19:30 – 20:45', 'Hip-Hop Adults', 'adults', 'Erwachsene'), C('21:00 – 22:15', 'Drilla', '13-18', 'Crew')],
  Fr: [C('15:00 – 15:45', 'Kindertanz', '3-5', '3–5 J.'), C('16:00 – 17:00', 'Mini Kids', '6-9', '6–9 J.'), C('17:00 – 18:00', 'Whazz up', '13-18', 'Crew'), C('18:00 – 19:15', 'Hip-Hop Teens', '13-18', '13–18 J.'), C('20:30 – 22:00', 'Übungsabend', 'paare', 'Paare')],
  Sa: [],
  So: [C('16:30 – 17:30', 'Paarkurs II', 'paare', 'Paare'), C('17:30 – 18:45', 'Grundkurs', 'paare', 'Paare'), C('19:30 – 21:00', 'Clubtanz', 'paare', 'Paare')],
};

const DAYS = [['Mo', 'Montag'], ['Di', 'Dienstag'], ['Mi', 'Mittwoch'], ['Do', 'Donnerstag'], ['Fr', 'Freitag'], ['Sa', 'Samstag'], ['So', 'Sonntag']];
const AGES = [['all', 'Alle'], ['3-5', '3–5 J.'], ['6-9', '6–9 J.'], ['10-12', '10–12 J.'], ['13-18', '13–18 J.'], ['adults', 'Erwachsene'], ['paare', 'Paare']];
const LEGEND = [['kids', 'Kids 3–12 J.'], ['teens', 'Teens &amp; Crews'], ['adults', 'Erwachsene'], ['paare', 'Paare']];
const LEGEND_CARDS = [
  [['15:00 – 15:45', 'Kindertanz', '3–5 J. · Beispielzeit', 'kids'], 'Kids · 3–12 J.', 'Kindertanz, Mini Kids und Hip-Hop Kids – spielerisch, mit viel Bewegung und Musik.', -2],
  [['18:00 – 19:15', 'Hip-Hop Teens', '13–18 J. · Beispielzeit', 'teens'], 'Teens &amp; Crews · 13–18 J.', 'Hip-Hop Teens und unsere Crews wie Whazz up, Bionic oder Sharksbite – vom Training bis auf die Bühne.', 1],
  [['19:00 – 20:00', 'Hip-Hop Adults', 'Erwachsene · Beispielzeit', 'adults'], 'Erwachsene', 'Hip-Hop und Grundkurse – du bist nie zu alt für deinen ersten Groove.', -1],
  [['19:30 – 21:00', 'Clubtanz', 'Paare · Beispielzeit', 'paare'], 'Paare', 'Grundkurs, Paarkurs, Paare Club und Clubtanz – euer fester Abend zu zweit.', 2],
];
const STEPS = [['01', 'Kurs antippen', 'Im Plan auf deinen Wunschkurs tippen.'], ['02', 'Probestunde wählen', 'Termin aussuchen – die ersten zwei Stunden sind gratis.'], ['03', 'Einfach vorbeikommen', 'Bequeme Kleidung, Wasserflasche, gute Laune. Fertig.']];
const total = Object.values(PLAN).flat().length;

export default {
  slug: 'kursplan',
  title: 'Kursplan – Tanzschule Amaro Hannover',
  description: 'Alle Gruppen der Tanzschule Amaro auf einen Blick – von den Mini Kids bis zum Paarkurs am Sonntag. Filter setzen, Kurs antippen, kostenlose Probestunde sichern.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 04', 'Kursplan · Hannover-Badenstedt')}
      <h1 class="t-h1 hero-page__title" data-split>Finde deine<br><span class="mark mark--box" style="--mrot:-1deg">Stunde.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Alle Gruppen auf einen Blick – von den Mini Kids bis zum Paarkurs am Sonntag. Filter setzen, Kurs antippen, Probestunde sichern.</p>
      <div class="btns" data-reveal>${btn('Zum Wochenplan', '#wochenplan')}${btn('Beratung anfragen', 'kontakt.html#anfrage', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>2 Probestunden gratis · Zeiten sind Beispielzeiten, der Live-Plan folgt</p>
    </div>
    <div class="hero-page__visual hero-page__visual--duo">
      <div class="poster hero-page__p1 hero-page__p1--wide" style="--rot:3deg" data-tilt>${img('kids-cypher', 'Kinder tanzen Hip-Hop im Kreis', { eager: true })}</div>
      <div class="poster plan-hero__p2" style="--rot:-6deg" data-parallax="-50">${img('feet-sneaker-ballroom', 'Sneaker auf dem Parkett')}</div>
      <div class="today-card" data-reveal><p class="t-mono today-card__live"><span class="dot"></span>Heute · gleich geht’s los</p>${slot('16:00 – 17:00', 'Hip-Hop Mini Kids', '6–9 J. · Beispielzeit', 'kids')}</div>
      ${sticker('free', { rot: 10, style: 'right:-3%;top:-4%' })}
      ${hand('einfach Kurs antippen!', { rot: 4, style: 'right:16%;bottom:-10%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--surface plan" id="wochenplan" data-plan>
  <div class="container">
    <div class="plan__head">
      <div>${eyebrow('02 / 04', 'Wochenplan')}<h2 class="t-h2" data-split>Die Woche auf<br>einen Blick.</h2></div>
      <div class="legend t-caption">${LEGEND.map(([g, l]) => `<span><i class="legend__dot slot--${g}"></i>${l}</span>`).join('')}</div>
    </div>
    <div class="plan-filter" role="group" aria-label="Kurse filtern">
      <div class="plan-filter__row"><span class="t-mono t-muted plan-filter__label" id="f-age">Alter</span><div class="plan-filter__tags" role="group" aria-labelledby="f-age">${AGES.map(([v, l], i) => tag(l, { selected: i === 0, attrs: `data-plan-age="${v}"` })).join('')}</div></div>
      <div class="plan-filter__row"><span class="t-mono t-muted plan-filter__label" id="f-day">Tag</span><div class="plan-filter__tags plan-filter__tags--days" role="group" aria-labelledby="f-day">${tag('Alle Tage', { selected: true, attrs: 'data-plan-day="all"' })}${DAYS.map(([d, full]) => tag(d, { attrs: `data-plan-day="${d}" aria-label="${full}"` })).join('')}</div>
        <button type="button" class="plan-filter__reset t-caption" data-plan-reset>${icon('close')}Filter zurücksetzen</button></div>
      <p class="visually-hidden" aria-live="polite" data-plan-count>${total} Kurse</p>
    </div>
    <div class="week week--7" data-plan-week>
      ${DAYS.map(([d, full]) => `<div class="week__day" data-plan-col="${d}"><h3 class="week__label t-body-s"><span>${full}</span><span class="week__today t-mono" hidden>Heute</span></h3>${PLAN[d].length ? PLAN[d].map((s) => slot(s.t, s.n, s.meta, s.g, { attrs: `data-plan-slot data-age="${s.age}" data-day="${d}" aria-label="${full}, ${s.t}: ${s.n}, ${s.meta.replace(/ · /g, ', ')} – Probestunde buchen"` })).join('') : '<p class="week__empty t-caption"><span class="t-mono">Kein Gruppenkurs</span><br>Workshops &amp; Events kündigen wir in der Mediathek an.</p>'}</div>`).join('')}
    </div>
    <div class="plan-empty" data-plan-empty hidden>
      <div class="plan-empty__art" aria-hidden="true"><span class="plan-empty__zero">0</span><span class="plan-empty__ghost"></span><span class="plan-empty__ghost"></span><span class="plan-empty__ghost"></span></div>
      <div class="plan-empty__msg">
        <p class="t-mono t-muted" data-plan-empty-label>0 Kurse</p>
        <h3 class="t-h3">Hier tanzt gerade niemand.</h3>
        <p class="t-body-m t-muted" data-plan-empty-text>Für diese Kombination gibt es gerade keinen Kurs. Setz die Filter zurück und sieh dir die ganze Woche an.</p>
        <div class="btns">${btn('Filter zurücksetzen', '', { tagName: 'button', style: 'dark', icon: 'close', attrs: 'type="button" data-plan-reset' })}${btn('Tag ansehen', '', { tagName: 'button', style: 'secondary', attrs: 'type="button" data-plan-next-day hidden' })}</div>
        <div class="plan-empty__next" data-plan-next hidden><p class="t-mono t-muted" data-plan-next-label>Nächster passender Kurs</p><div data-plan-next-slot></div></div>
      </div>
    </div>
    <div class="plan__foot">
      <p class="t-caption t-muted">Alle Zeiten sind Beispielzeiten – der Live-Plan wird automatisch aus unserer Kursverwaltung geladen. Crew-Gruppen nach Einladung bzw. Casting.</p>
      ${hand('Kurs antippen = Probestunde sichern', { rot: -2, cls: 'hand--static' })}
    </div>
  </div>
</section>

<section class="section section--stage" data-theme="dark">
  <div class="container">
    <div class="shead"><div>${eyebrow('03 / 04', 'So funktioniert’s')}<h2 class="t-h2" data-split>Vier Farben. Ein Plan.</h2></div><p class="shead__lead t-body-m" data-reveal>Jede Farbe steht für eine Gruppe. So siehst du sofort, wo du – oder dein Kind – hingehörst.</p></div>
    <div class="legend-cards">
      ${LEGEND_CARDS.map(([[t, n, m, g], h, d, rot]) => `<article class="legend-card" data-reveal><div style="transform:rotate(${rot}deg)">${slot(t, n, m, g)}</div><h3 class="t-h6">${h}</h3><p class="t-body-s">${d}</p></article>`).join('')}
    </div>
    <ol class="how-steps">
      ${STEPS.map(([n, t, d], i) => `<li data-reveal><span class="how-steps__num">${n}</span><div><h3 class="t-h6">${t}</h3><p class="t-body-s">${d}</p></div>${i < 2 ? `<span class="how-steps__arrow" aria-hidden="true">${icon('arrow-right')}</span>` : ''}</li>`).join('')}
    </ol>
    ${hand('1, 2, 3 – und du tanzt!', { rot: -3, cls: 'hand--static how-steps__hand' })}
  </div>
</section>

${ctaSection({
  label: '04 / 04 · Beratung',
  title: 'Unsicher?',
  sub: 'Wir finden deine Gruppe.',
  text: 'Sag uns Alter, Lieblingsstil und Wunschtag – wir schlagen dir die passende Gruppe vor. Die ersten zwei Probestunden sind gratis.',
  count: [1, 2, 3],
  buttons: btn('Kostenlose Probestunde', SITE.booking, { style: 'dark' }) + btn(`${SITE.phone} anrufen`, SITE.phoneHref, { style: 'secondary' }),
  stickers: sticker('google', { rot: -10, style: 'left:8%;bottom:20%' }) + sticker('champion', { rot: 10, style: 'right:8%;top:42%' }),
  handNote: hand('wir zählen dich ein!', { rot: -4, style: 'right:12%;bottom:4%' }),
})}`,
};
