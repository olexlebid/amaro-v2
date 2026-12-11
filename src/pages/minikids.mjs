// Hip-Hop Mini Kids (6–9 J.) — Figma 21:884 / 87:724
import { SITE, icon, img, btn, eyebrow, sticker, hand, testimonial, ctaSection, sectionHead, slot } from '../lib.mjs';

const TILES = [
  ['music', '01', 'Rhythmus im Blut', 'Takt hören, Takt fühlen, Takt tanzen. Aus Zappeln wird Groove – ganz nebenbei wachsen Koordination und Körpergefühl.', -2],
  ['sparkle', '02', 'Die ersten Choreos', 'Kleine Schrittfolgen werden zur echten Choreo. Merken, wiederholen, zeigen: Training für Körper und Köpfchen.', 1],
  ['users', '03', 'Crew-Gefühl &amp; Mut', 'Zusammen üben, zusammen feiern. Niemand muss allein vortanzen – und das Selbstvertrauen wächst mit jeder Stunde.', -1],
];

export default {
  slug: 'hip-hop-mini-kids',
  title: 'Hip-Hop Mini Kids (6–9 Jahre) in Hannover – Tanzschule Amaro',
  description: 'Hip-Hop für Kinder von 6 bis 9 Jahren in Hannover-Badenstedt: erste Grooves, kleine Gruppen, ADTV-Pädagogen. 2 Probestunden gratis.',
  body: `
<section class="hero-page hero-page--mini" data-hero>
  <div class="container hero-page__grid hero-page__grid--copy-wide">
    <div class="hero-page__copy">
      <p class="t-mono t-muted hero-page__crumb"><a href="kindertanz-hip-hop.html">Kindertanz &amp; Hip-Hop</a> / Mini Kids</p>
      ${eyebrow('01 / 05', 'Hip-Hop Mini Kids · 6–9 Jahre')}
      <h1 class="t-h1 hero-page__title" data-split>Kleine Crew.<br><span class="t-accent mark mark--green" style="--mrot:-1deg">Große&nbsp;Moves.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Die ersten Grooves, einfache Choreos und jede Menge Energie: In der Mini Crew lernt dein Kind die Basics des Streetdance – und merkt schnell, dass zusammen tanzen doppelt so viel Spaß macht wie allein vorm Bildschirm.</p>
      <div class="btns" data-reveal>${btn('Probestunde sichern')}${btn('Trainingszeiten', '#zeiten', { style: 'secondary' })}</div>
      <ul class="facts" data-reveal>
        <li>${icon('users')}Kleine Gruppen</li><li>${icon('star')}2 Probestunden gratis</li><li>${icon('check')}ADTV-Pädagogen</li>
      </ul>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:3deg" data-tilt>${img('kids-cypher', 'Mini Crew in Action: Kinder feuern einen kleinen Breakdancer an', { eager: true })}</div>
      ${sticker('free', { rot: -14, style: 'left:-8%;top:6%' })}
      ${sticker('google', { rot: 9, style: 'right:-6%;top:-6%' })}
      ${sticker('champion', { rot: -6, style: 'left:-4%;bottom:-6%' })}
      ${sticker('adtv', { rot: 12, style: 'right:-2%;bottom:10%' })}
      <span class="tag tag--yellow tag--static" style="right:30%;top:-4%;transform:rotate(-8deg)">6–9 J.</span>
      ${hand('Mini Crew in Action!', { rot: -4, size: 'l', style: 'left:22%;bottom:-14%' })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('02 / 05', 'Was dein Kind lernt'), 'Mehr als nur<br>ein paar Moves.', 'Spielerisch, im Takt und in einer Crew, die zusammenhält. Das nimmt dein Kind mit – auf die Tanzfläche und in den Alltag.')}
    <div class="tiles tiles--tall">
      ${TILES.map(([ic, n, t, d, r]) => `<article class="tile" style="--rot:${r}deg" data-reveal><div class="tile__top"><span class="icon-circle icon-circle--cta">${icon(ic)}</span><span class="t-h3 t-muted">${n}</span></div><h3 class="t-h4">${t}</h3><p class="t-body-m t-muted">${d}</p></article>`).join('')}
    </div>
    ${hand('…und ganz viel Spaß!', { rot: -4, size: 'l', cls: 'hand--static tiles__hand' })}
  </div>
</section>

<section class="section section--stage" id="zeiten" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('03 / 05', 'Trainingszeiten'), 'Wann tanzt<br>die Mini Crew?', 'Zweimal pro Woche, nachmittags nach der Schule. Such dir einen Tag aus – oder komm einfach zu beiden.')}
    <div class="week week--5">
      ${['Mo', 'Di', 'Mi'].map((d) => `<div class="week__day"><p class="t-mono week__label">${d}</p><p class="week__empty t-body-s">Pause – Zeit für Hausaufgaben</p></div>`).join('')}
      <div class="week__day"><p class="t-mono week__label">Do</p>${slot('16:45 – 17:30', 'Hip-Hop Mini Kids', '6–9 J. · Saal 1', 'kids')}</div>
      <div class="week__day"><p class="t-mono week__label">Fr</p>${slot('16:30 – 17:15', 'Hip-Hop Mini Kids', '6–9 J. · Saal 1', 'kids')}</div>
    </div>
    <div class="info-cards">
      <div class="info-card"><span class="icon-circle icon-circle--stage">${icon('calendar')}</span><p class="t-label t-muted">Preis</p><p class="t-h5">ab 39 € / Monat*</p></div>
      <div class="info-card"><span class="icon-circle icon-circle--stage">${icon('star')}</span><p class="t-label t-muted">Probestunden</p><p class="t-h5">2 × gratis, ganz ohne Vertrag</p></div>
      <div class="info-card"><span class="icon-circle icon-circle--stage">${icon('sparkle')}</span><p class="t-label t-muted">Förderung</p><p class="t-h5">Zuschuss über Krankenkasse &amp; BuT möglich</p></div>
    </div>
    <div class="row-foot">${btn('Probestunde am Donnerstag sichern')}<p class="t-caption t-muted">*Platzhalter-Preis · Beispielzeiten, aktuelle Zeiten kommen live aus dem Kursplan.</p></div>
  </div>
</section>

<section class="section quotes">
  <div class="container">
    ${eyebrow('04 / 05', 'Elternstimmen')}
    <h2 class="t-h2" data-split>Was Eltern<br>nach drei Wochen sagen.</h2>
    <div class="quotes__grid">
      ${testimonial('„Am Anfang stand sie nur am Rand. Nach drei Wochen hat sie uns zu Hause die ganze Choreo vorgetanzt.“', 'LM', 'Mama von Lina, 7', 'Mini Kids · Platzhalter-Zitat', -3)}
      ${testimonial('„Endlich ein Hobby, bei dem er sich richtig auspowert – und trotzdem mit guter Laune heimkommt.“', 'BP', 'Papa von Ben, 8', 'Mini Kids · Platzhalter-Zitat', 2)}
      ${testimonial('„Kleine Gruppe, geduldige Trainer. Und ich trinke in Ruhe meinen Kaffee, während er tanzt.“', 'EM', 'Mama von Emil, 6', 'Mini Kids · Platzhalter-Zitat', -1)}
    </div>
    ${sticker('google', { rot: 10, style: 'right:4%;top:6%' })}
    ${hand('echte Google-Stimmen folgen', { rot: 4, style: 'right:4%;top:22%' })}
  </div>
</section>

${ctaSection({
  label: '05 / 05 · Probestunde',
  title: 'Diese Woche<br>wird getanzt.',
  text: 'Termin wählen, Turnschuhe einpacken, loslegen. Die ersten zwei Stunden gehen auf uns – ganz ohne Vertrag.',
  buttons: btn('Probestunde sichern', SITE.booking, { style: 'dark' }) + btn('Fragen? Ruf uns an', SITE.phoneHref, { style: 'secondary', icon: 'phone' }),
  stickers: sticker('free', { rot: 12, style: 'right:4%;top:-6%' }) + '<span class="tag tag--yellow tag--static" style="left:8%;top:20%;transform:rotate(-10deg)">6–9 J.</span>',
  handNote: hand('Trinkflasche nicht vergessen!', { rot: -5, size: 'l', style: 'left:8%;bottom:12%' }),
})}`,
};
