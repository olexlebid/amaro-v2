// Unser Team — Figma "Team – Desktop" (47:2481) / Mobile (111:2220).
// Portraits are stand-in photos with a "Foto folgt" chip until the team shoot; no AI faces of real people.
import { SITE, icon, img, btn, eyebrow, sticker, hand, stat, teamCard, ctaSection, scrollCue } from '../lib.mjs';

// [name, role, filter groups]
const TRAINERS = [
  ['Samir Khan', 'Choreograf Hip-Hop', 'hiphop turnier'],
  ['Name folgt', 'Spezialisierung folgt', 'kindertanz'],
  ['Name folgt', 'Spezialisierung folgt', 'hiphop'],
  ['Name folgt', 'Spezialisierung folgt', 'paartanz'],
  ['Name folgt', 'Spezialisierung folgt', 'paartanz turnier'],
  ['Name folgt', 'Spezialisierung folgt', 'kindertanz'],
  ['Name folgt', 'Spezialisierung folgt', 'hiphop'],
];
const FILTERS = [['all', 'Alle'], ['kindertanz', 'Kindertanz'], ['hiphop', 'Hip-Hop'], ['paartanz', 'Paartanz'], ['turnier', 'Turnier']];
const VALUES = [
  ['01', 'Hobby statt Pflicht', 'Tanzen soll sich anfühlen wie ein Zuhause, nicht wie ein Termin. Das ist Martins Philosophie seit dem ersten Tag.'],
  ['02', 'Pädagogik mit System', 'Anatomie, Bewegungslehre und Kinderpsychologie gehören zur ADTV-Ausbildung – damit dein Kind sicher und altersgerecht lernt.'],
  ['03', 'Technik und Mut', 'Saubere Schritte sind die halbe Miete. Die andere Hälfte: sich auf der Bühne zu zeigen. Wir trainieren beides.'],
];
const ROT = [-2, 1, -1, 2, 1, -2, 2];

export default {
  slug: 'team',
  title: 'Unser Team – Tanzschule Amaro Hannover',
  description: 'Martin & Romeleen Priebe und 13 Trainer: ADTV-zertifizierte Pädagogik, Europameisterin Ekaterina Draganova und 18× Deutscher Meister. Lerne das Team der Tanzschule Amaro kennen.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 06', 'Amaro Team · Trainer')}
      <h1 class="t-h1 hero-page__title" data-split>Deine<br>Wegbegleiter<br><span class="t-accent mark" style="--mrot:-1deg">im Tanz.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Seit 2006 unter der Leitung von Martin Priebe: Unser Team verbindet ADTV-zertifizierte Pädagogik mit echter Wettkampferfahrung – vom ersten Schritt bis aufs europäische Parkett.</p>
      <div class="btns" data-reveal>${btn('Kostenlose Probestunde buchen')}${btn('Trainer kennenlernen', '#trainer', { style: 'secondary' })}</div>
    </div>
    <div class="hero-page__visual team-fan">
      <span class="team-fan__ghost" aria-hidden="true">13</span>
      ${teamCard('Martin Priebe', 'Gründer · ADTV-Ausbildungsleiter', -9, 'data-tilt')}
      ${teamCard('Samir Khan', 'Choreograf Hip-Hop', 8, 'data-tilt')}
      ${teamCard('Ekaterina Draganova', 'Europameisterin Standard &amp; Latein', -1, 'data-tilt')}
      ${sticker('champion', { rot: -8, style: 'right:-2%;top:-4%' })}
      ${sticker('adtv', { rot: -10, style: 'left:-4%;bottom:6%' })}
      ${hand('13 Trainer, ein Herzschlag', { rot: 4, style: 'right:6%;bottom:-2%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--surface">
  <div class="container">
    <div class="shead"><div>${eyebrow('02 / 06', 'Die Leitung')}<h2 class="t-h2" data-split>Zwei, die Amaro seit<br>2006 tragen.</h2></div><p class="shead__lead t-body-m" data-reveal>Gegründet in Hannover-Badenstedt, gewachsen zu einer ADTV-Tanzschule mit 13 Trainern – und trotzdem kennen wir jede Familie beim Namen.</p></div>
    <div class="leads">
      ${hand('ein Team – auf und neben dem Parkett', { rot: -3, cls: 'leads__hand' })}
      <article class="lead-card" data-reveal>
        ${teamCard('Martin Priebe', 'Gründer · ADTV-Ausbildungsleiter', -3)}
        <div class="lead-card__copy"><p class="t-mono t-muted">Gründer · seit 2006</p><h3 class="t-h3">Martin Priebe</h3><p class="t-body-s t-muted">Martin hat Amaro gegründet, ist offizieller ADTV-Tanzlehrer und Ausbildungsleiter des ADTV – er bildet also selbst neue Trainer aus. Seine Philosophie: Tanzen soll sich nie wie Pflicht anfühlen, sondern wie ein Hobby, bei dem du dich zu Hause fühlst.</p></div>
      </article>
      <article class="lead-card" data-reveal>
        ${teamCard('Romeleen Priebe', 'Mitgründerin', 2)}
        <div class="lead-card__copy"><p class="t-mono t-muted">Mitgründerin · seit 2006</p><h3 class="t-h3">Romeleen Priebe</h3><p class="t-body-s t-muted">Romeleen hat Amaro 2006 gemeinsam mit Martin gegründet. Sie sorgt dafür, dass hinter den Kulissen alles läuft – damit du dich vom ersten Anruf bis zur letzten Stunde willkommen fühlst.</p><span class="pill-tag pill-tag--yellow t-mono">Platzhalter-Text · Rolle folgt</span></div>
      </article>
    </div>
  </div>
</section>

<section class="section section--stage" data-theme="dark">
  <div class="container spotlight">
    <div class="spotlight__visual">
      <div class="poster spotlight__trophies" style="--rot:8deg" data-parallax="-40">${img('trophies-spotlight', 'Pokale der Amaro-Teams im Scheinwerferlicht')}</div>
      ${teamCard('Ekaterina Draganova', 'Trainerin Paartanz &amp; Turnier', -5, 'data-tilt')}
      ${sticker('champion', { rot: -12, style: 'left:52%;bottom:2%' })}
    </div>
    <div class="spotlight__copy">
      ${eyebrow('03 / 06', 'Im Rampenlicht')}
      <span class="pill-tag pill-tag--green t-mono">Europameisterin · Standard &amp; Latein</span>
      <h2 class="t-h1" data-split>Ekaterina<br>Draganova</h2>
      <p class="t-body-l" data-reveal>Ekaterina ist Europameisterin in Standard und Latein und unterrichtet bei uns Paare und ambitionierte Turniertänzer. Ihren eigenen Weg vom Trainingssaal aufs internationale Parkett gibt sie an ihre Schüler weiter.</p>
      <figure class="spotlight__quote" data-reveal><blockquote class="t-h5">„Technik allein reicht nicht. Es braucht auch den Mut, sich zu zeigen.“</blockquote><figcaption class="t-mono">Platzhalter-Zitat · sinngemäß, wird mit Ekaterina abgestimmt</figcaption></figure>
      <div class="stats stats--2">
        ${stat('EM', 'Europameisterin', 'Standard und Latein', 'raised')}
        ${stat('18×', 'Deutscher Meister', 'Titel der Amaro-Teams', 'raised')}
      </div>
      ${btn('Paartanz bei Ekaterina', 'gesellschaftstanz.html', { style: 'ondark' })}
    </div>
  </div>
</section>

<section class="section" id="trainer">
  <div class="container">
    <div class="shead"><div>${eyebrow('04 / 06', 'Unser Team')}<h2 class="t-h2" data-split>13 Trainer, ein Team.</h2></div><p class="shead__lead t-body-m" data-reveal>Jeder mit eigenem Schwerpunkt, alle mit demselben Ziel: dass du dich bei uns wohlfühlst und weiterentwickelst.</p></div>
    <div class="filterbar" data-flip-filter="#team-list" role="group" aria-label="Trainer filtern">
      ${FILTERS.map(([v, l], i) => `<button type="button" class="tag" data-filter="${v}" aria-pressed="${i === 0}">${l}</button>`).join('')}
      ${hand('Gesichter folgen – versprochen!', { rot: -3, cls: 'hand--static filterbar__hand' })}
    </div>
    <div class="team-grid" id="team-list">
      ${TRAINERS.map(([n, r, g], i) => teamCard(n, r, ROT[i], `data-item data-groups="${g}"`)).join('')}
      <article class="team-more" data-item data-groups="kindertanz hiphop paartanz turnier" style="--rot:2deg"><span class="team-more__num">+5</span><h3 class="t-h6">weitere Trainer</h3><p class="t-body-s">Neue Fotos &amp; Porträts kommen nach unserem Team-Shooting.</p></article>
    </div>
    <div class="team-strip" data-reveal><span class="icon-circle">${icon('trophy')}</span><div><p class="t-mono t-muted">Samir Khan · Choreograf Hip-Hop</p><p class="t-body-m">Unter seiner Leitung holten Hip-Hop-Teams beim Bundesfinale „Tanzen in der Schule“ in Frankfurt den 1. und 4. Platz.</p></div></div>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    <div class="adtv">
      <div class="adtv__intro">
        ${eyebrow('05 / 06', 'ADTV &amp; Werte')}
        <h2 class="t-h3" data-split>Was steckt hinter<br>dem ADTV-Siegel?</h2>
        <p class="t-body-m t-muted" data-reveal>ADTV steht für Allgemeiner Deutscher Tanzlehrerverband – den strengsten Qualitätsstandard für Tanzpädagogik in Deutschland. Die Ausbildung dauert drei Jahre und geht weit über Schrittfolgen hinaus.</p>
        <div class="adtv__sticker">${sticker('adtv', { rot: -8, style: 'position:relative' })}</div>
      </div>
      <ol class="values">
        ${VALUES.map(([n, t, d]) => `<li data-reveal><span class="values__num">${n}</span><div><h3 class="t-h5">${t}</h3><p class="t-body-s t-muted">${d}</p></div></li>`).join('')}
      </ol>
    </div>
    <div class="stats stats--4">
      ${stat('18×', 'Deutscher Meister', 'Titel unserer Teams auf nationalen Meisterschaften', 'accent')}
      ${stat('13', 'Trainer', 'Jeder mit eigenem Schwerpunkt', 'plain')}
      ${stat('3', 'Jahre ADTV-Ausbildung', 'Bevor jemand bei uns allein unterrichtet', 'plain')}
      ${stat('2006', 'Gegründet', 'In Hannover-Badenstedt', 'stage')}
    </div>
  </div>
</section>

${ctaSection({
  label: '06 / 06 · Mitmachen',
  title: 'Werde Teil',
  sub: 'des Amaro-Teams.',
  text: 'Als Schüler:in in deiner ersten Probestunde – oder als Trainer:in mit eigener Leidenschaft. Die ersten zwei Probestunden sind gratis.',
  count: [1, 2, 3],
  buttons: btn('Kostenlose Probestunde buchen') + btn('Als Trainer:in bewerben', `mailto:${SITE.mail}?subject=Bewerbung%20als%20Trainer%3Ain`, { style: 'secondary', icon: 'mail' }),
  stickers: sticker('champion', { rot: 10, style: 'right:6%;top:8%' }) + sticker('google', { rot: -10, style: 'left:6%;bottom:12%' }),
  handNote: hand('wir zählen schon mit!', { rot: -4, style: 'right:14%;bottom:18%' }),
})}`,
};
