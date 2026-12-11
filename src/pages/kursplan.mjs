// Kursplan — Figma 52:2743 (+ empty state 55:3028). Filters dim non-matching slots (M15).
import { SITE, icon, btn, eyebrow, tag, slot, sectionHead, ctaSection, sticker } from '../lib.mjs';

// [day, time, course, meta, group]
const PLAN = [
  ['Mo', '15:30 – 16:15', 'Kindertanz', '3–5 J. · Saal 2', 'kids'],
  ['Mo', '17:00 – 18:00', 'Hip-Hop Kids', '10–12 J. · Saal 1', 'kids'],
  ['Mo', '18:15 – 19:30', 'Hip-Hop Teens', '13–18 J. · Saal 1', 'teens'],
  ['Mo', '20:00 – 21:15', 'Welttanzprogramm 1', 'Paare · Saal 2', 'paare'],
  ['Di', '16:00 – 16:45', 'Kindertanz', '3–5 J. · Saal 2', 'kids'],
  ['Di', '18:00 – 19:30', 'Schülerkurs', 'ab 8. Kl. · Saal 1', 'teens'],
  ['Di', '19:45 – 21:15', 'Team-Training', 'Casting · Saal 1', 'teens'],
  ['Mi', '17:00 – 18:00', 'Breaking', '10–18 J. · Saal 2', 'teens'],
  ['Mi', '20:30 – 21:45', 'Welttanzprogramm 2', 'Paare · Saal 2', 'adults'],
  ['Do', '16:45 – 17:30', 'Hip-Hop Mini Kids', '6–9 J. · Saal 1', 'kids'],
  ['Do', '18:00 – 19:15', 'Ladies Dance', 'Erwachsene · Saal 2', 'adults'],
  ['Do', '20:00 – 21:15', 'Welttanzprogramm 1', 'Paare · Saal 2', 'paare'],
  ['Fr', '16:30 – 17:15', 'Hip-Hop Mini Kids', '6–9 J. · Saal 1', 'kids'],
  ['Fr', '17:30 – 19:00', 'Team-Training', 'Casting · Saal 1', 'teens'],
  ['Fr', '19:30 – 21:00', 'Tanzkreis', 'Paare · Saal 2', 'paare'],
  ['Sa', '11:00 – 12:30', 'Masterclass', 'offen · Saal 1', 'teens'],
  ['So', '18:00 – 19:15', 'Welttanzprogramm 1', 'Paare · Saal 1', 'paare'],
];
const DAYS = [['Mo', 'Montag'], ['Di', 'Dienstag'], ['Mi', 'Mittwoch'], ['Do', 'Donnerstag'], ['Fr', 'Freitag'], ['Sa', 'Samstag'], ['So', 'Sonntag']];
const FILTERS = [['all', 'Alle'], ['kids', 'Kinder'], ['teens', 'Teens &amp; Teams'], ['adults', 'Erwachsene'], ['paare', 'Paare']];

export default {
  slug: 'kursplan',
  title: 'Kursplan – Tanzschule Amaro Hannover',
  description: 'Alle Kurse der Woche auf einen Blick: Kindertanz, Hip-Hop, Schülerkurse, Paare. Filtern, Slot antippen, Probestunde buchen.',
  body: `
<section class="hero-page hero-page--compact" data-hero>
  <div class="container">
    ${eyebrow('01 / 02', 'Kursplan')}
    <h1 class="t-h1 hero-page__title" data-split>Deine Woche<br><span class="t-accent mark" style="--mrot:-1deg">im Takt.</span></h1>
    <p class="t-body-l t-muted hero-page__lead" data-reveal>Filter wählen, Slot antippen, Probestunde buchen. Die ersten zwei Stunden sind gratis.</p>
  </div>
</section>

<section class="section plan" data-plan>
  <div class="container">
    <div class="filterbar" role="group" aria-label="Kurse filtern">
      ${FILTERS.map(([v, l], i) => tag(l, { selected: i === 0, attrs: `data-plan-filter="${v}"` })).join('')}
      <span class="filterbar__count t-mono t-muted" aria-live="polite" data-plan-count>${PLAN.length} Kurse</span>
    </div>
    <div class="legend t-caption">
      <span><i class="legend__dot slot--kids"></i>Kinder</span><span><i class="legend__dot slot--teens"></i>Teens &amp; Teams</span><span><i class="legend__dot slot--adults"></i>Erwachsene</span><span><i class="legend__dot slot--paare"></i>Paare</span>
    </div>
    <div class="week week--7" data-plan-week>
      ${DAYS.map(([d, full]) => {
        const slots = PLAN.filter((p) => p[0] === d);
        return `<div class="week__day"><h2 class="t-mono week__label"><abbr title="${full}">${d}</abbr></h2>${slots.map(([, t, n, m, g]) => slot(t, n, m, g, { attrs: `data-plan-slot="${g}" aria-label="${full}, ${t}: ${n}, ${m.replace(/ · /g, ', ')} – Probestunde buchen"` })).join('')}</div>`;
      }).join('')}
    </div>
    <div class="empty-state" data-plan-empty hidden>
      <span class="icon-circle">${icon('calendar')}</span>
      <h2 class="t-h4">Für diesen Filter gibt’s gerade keinen Kurs.</h2>
      <p class="t-body-m t-muted">Schreib uns, wir setzen dich auf die Warteliste oder finden eine Alternative.</p>
      <div class="btns">${btn('Alle Kurse zeigen', '', { tagName: 'button', style: 'secondary', icon: 'filter', attrs: 'type="button" data-plan-reset' })}${btn('Nachricht schreiben', 'kontakt.html', { icon: 'mail' })}</div>
    </div>
    <p class="t-caption t-muted section-foot">Beispielzeiten · Der Live-Kursplan kommt später direkt aus Nimbus.</p>
  </div>
</section>

${ctaSection({
  label: '02 / 02 · Probestunde',
  title: 'Slot gefunden?',
  text: 'Dann sicher dir deine Probestunde. Wenn nicht: Ruf uns an, wir finden einen Termin.',
  buttons: btn('Probestunde sichern', SITE.booking, { style: 'dark' }) + btn('Anrufen', SITE.phoneHref, { style: 'secondary', icon: 'phone' }),
  stickers: sticker('free', { rot: 12, style: 'right:4%;top:-6%' }),
})}`,
};
