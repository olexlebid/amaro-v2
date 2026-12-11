// Unser Team — Figma 47:2481. Portraits are placeholders ("Foto folgt"), no AI faces of real people.
import { SITE, icon, img, btn, eyebrow, sticker, hand, teamCard, ctaSection, sectionHead } from '../lib.mjs';

const TRAINERS = [
  ['Samir Khan', 'Choreograf · Hip-Hop-Teams'],
  ['Trainer:in folgt', 'Kindertanz'],
  ['Trainer:in folgt', 'Hip-Hop Kids'],
  ['Trainer:in folgt', 'Gesellschaftstanz'],
  ['Trainer:in folgt', 'Hochzeitstanz'],
  ['Trainer:in folgt', 'Schülerkurse'],
  ['Trainer:in folgt', 'Breaking'],
  ['Trainer:in folgt', 'Teens &amp; Teams'],
];

export default {
  slug: 'team',
  title: 'Unser Team – Tanzschule Amaro Hannover',
  description: 'Martin & Romeleen Priebe und 13 Trainer:innen: ADTV-Tanzlehrer, Choreografen und Deutsche Meister. Lerne das Team der Tanzschule Amaro kennen.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 04', 'Unser Team')}
      <h1 class="t-h1 hero-page__title" data-split>Die Leute<br><span class="t-accent mark" style="--mrot:-1deg">hinter dem Takt.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Seit 2006 tanzen bei uns Kinder, Teens und Paare. Dahinter steht eine Familie – und ein Team aus 13 Trainer:innen, die selbst auf Bühnen und Turnierflächen zu Hause sind.</p>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:3deg" data-tilt>${img('coach-silhouette', 'Silhouette einer Trainerin vor dem Fenster', { eager: true })}</div>
      ${sticker('champion', { rot: -10, style: 'left:-8%;bottom:6%' })}
    </div>
  </div>
</section>

<section class="section section--surface">
  <div class="container founders">
    <div class="founders__cards">
      ${teamCard('Martin Priebe', 'Gründer · ADTV-Tanzlehrer', -3)}
      ${teamCard('Romeleen Priebe', 'Gründerin · ADTV-Tanzlehrerin', 3)}
    </div>
    <div class="founders__copy">
      ${eyebrow('02 / 04', 'Die Gründer')}
      <h2 class="t-h2" data-split>Martin &amp; Romeleen.</h2>
      <p class="t-body-l t-muted">Aus einer gemeinsamen Leidenschaft wurde 2006 die Tanzschule Amaro. Bis heute stehen beide selbst im Saal – und kennen die meisten Schüler:innen beim Namen.</p>
      ${hand('seit 2006 dabei', { rot: -4, size: 'l', cls: 'hand--static' })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('03 / 04', 'Trainer:innen'), '13 Trainer:innen.<br>Ein Takt.', 'Vom Kindertanz bis zur Wettkampf-Crew: Jede:r hat ein Spezialgebiet – und alle haben Geduld.')}
    <div class="team-grid">
      ${TRAINERS.map(([n, r], i) => teamCard(n, r, [-2, 1, -1, 2, 1, -2, 2, -1][i], 'data-reveal')).join('')}
    </div>
    <p class="placeholder-note t-caption t-muted">Fotos und Namen folgen nach dem Shooting im Studio.</p>
  </div>
</section>

${ctaSection({
  label: '04 / 04 · Jobs',
  title: 'Du tanzt<br>und erklärst gern?',
  text: 'Wir suchen immer Trainer:innen und Assistenz für Kinder- und Teenkurse. Schreib uns ein paar Zeilen und einen Video-Link.',
  buttons: btn('Bewerbung schreiben', `mailto:${SITE.mail}?subject=Bewerbung%20Trainer`, { style: 'dark', icon: 'mail' }) + btn('Erst mal kennenlernen', 'kontakt.html', { style: 'secondary' }),
  stickers: sticker('adtv', { rot: 12, style: 'right:4%;top:-6%' }),
})}`,
};
