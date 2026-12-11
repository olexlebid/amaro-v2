// Gesellschaftstanz für Paare — Figma 32:1733
import { SITE, icon, img, btn, eyebrow, sticker, hand, slot, faq, stat, ctaSection, sectionHead } from '../lib.mjs';

const LEVELS = [
  ['Einsteiger', 'Welttanzprogramm 1', 'Discofox, Langsamer Walzer, Cha-Cha-Cha, Foxtrott. Nach acht Abenden traut ihr euch auf jede Party.', 'Do 20:00 – 21:15'],
  ['Fortgeschrittene', 'Welttanzprogramm 2–4', 'Tango, Rumba, Wiener Walzer und neue Figuren für die Tänze, die ihr schon kennt.', 'Mi 20:30 – 21:45'],
  ['Tanzkreis', 'Für Paare mit Erfahrung', 'Einmal pro Woche tanzen, ohne Kursende. Neue Figuren, alte Bekannte, gute Musik.', 'Fr 19:30 – 21:00'],
];
const DANCES = ['Discofox', 'Langsamer Walzer', 'Cha-Cha-Cha', 'Foxtrott', 'Rumba', 'Tango', 'Wiener Walzer', 'Salsa', 'Jive', 'Quickstep'];

export default {
  slug: 'gesellschaftstanz',
  title: 'Gesellschaftstanz für Paare in Hannover – Tanzschule Amaro',
  description: 'Tanzkurse für Paare in Hannover-Badenstedt: Discofox, Walzer, Cha-Cha-Cha und mehr. Einsteiger, Fortgeschrittene und Tanzkreise. 2 Probestunden gratis.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 06', 'Gesellschaftstanz · Paare')}
      <h1 class="t-h1 hero-page__title" data-split>Ein Abend pro Woche.<br><span class="t-accent mark" style="--mrot:-1deg">Nur ihr zwei.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Handy weg, Musik an. Bei uns lernt ihr die Tänze, die auf jeder Feier laufen – in entspannter Atmosphäre, mit Paaren, die genauso viel Lust auf einen Abend zu zweit haben wie ihr.</p>
      <div class="btns" data-reveal>${btn('Probestunde sichern')}${btn('Kursstufen ansehen', '#stufen', { style: 'secondary' })}</div>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:3deg" data-tilt>${img('couple-ballroom-evening', 'Paar tanzt Standard in einem warm beleuchteten Saal', { eager: true })}</div>
      ${sticker('free', { rot: -12, style: 'left:-8%;top:8%' })}
      ${sticker('adtv', { rot: 10, style: 'right:-6%;bottom:4%' })}
      ${hand('Date Night, aber mit Schritten', { rot: -4, style: 'left:10%;bottom:-12%' })}
    </div>
  </div>
</section>

<section class="section marquee-section" aria-label="Tänze im Kurs">
  <div class="marquee" data-marquee="left">
    <div class="marquee__track">
    <div class="marquee__group">${DANCES.map((d) => `<span class="t-h3">${d}</span><span class="marquee__dot" aria-hidden="true">✺</span>`).join('')}</div>
    <div class="marquee__group" aria-hidden="true">${DANCES.map((d) => `<span class="t-h3">${d}</span><span class="marquee__dot">✺</span>`).join('')}</div>
    </div>
  </div>
</section>

<section class="section" id="stufen">
  <div class="container">
    ${sectionHead(eyebrow('02 / 06', 'Kursstufen'), 'Vom ersten Schritt<br>bis zum Tanzkreis.', 'Ihr steigt dort ein, wo ihr gerade steht. Unsicher? Kommt zur Probestunde, wir finden gemeinsam die richtige Stufe.')}
    <div class="levels">
      ${LEVELS.map(([t, s, d, w], i) => `<article class="level-card" style="--rot:${[-1, 1, -1][i]}deg" data-reveal>
        <p class="t-mono level-card__step">Stufe ${i + 1}</p>
        <h3 class="t-h4">${t}</h3><p class="t-h6 t-muted">${s}</p>
        <p class="t-body-s">${d}</p>
        <p class="level-card__when t-body-s">${icon('clock')}${w} <span class="t-caption t-muted">· Beispielzeit</span></p>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section section--stage" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('03 / 06', 'Warum Amaro'), 'Mehr als ein<br>Tanzkurs.')}
    <div class="stats stats--4">
      ${stat('20+', 'Jahre ADTV', 'Tanzschule in Badenstedt seit 2006', 'accent')}
      ${stat('13', 'Trainer', 'mit Turnier- und Bühnenerfahrung', 'stage')}
      ${stat('4,8★', 'bei Google', 'aus echten Bewertungen', 'stage')}
      ${stat('120', 'Gäste', 'passen auf unsere Tanzpartys', 'light')}
    </div>
    <div class="split-note">
      <div class="poster" style="--rot:-2deg" data-parallax="-40">${img('feet-sneaker-ballroom', 'Sneaker und Tanzschuhe nebeneinander auf dem Parkett')}</div>
      <div>
        <h3 class="t-h3">Tanzpartys im eigenen Saal</h3>
        <p class="t-body-l t-muted">Regelmäßig verwandeln wir die Schule in einen Ballsaal: Musik, Getränke, viel Platz. Hier wird das Gelernte ausprobiert – ganz ohne Prüfungsgefühl.</p>
        ${btn('Termine im Kursplan', 'kursplan.html', { style: 'on-dark' })}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('04 / 06', 'Probestunden'), 'Nächste Termine<br>für Einsteiger.', 'Zwei Probestunden sind gratis. Danach entscheidet ihr in Ruhe.')}
    <div class="slots-row">
      ${slot('Do 20:00 – 21:15', 'Welttanzprogramm 1', 'Einsteiger · Saal 2', 'paare')}
      ${slot('So 18:00 – 19:15', 'Welttanzprogramm 1', 'Einsteiger · Saal 1', 'paare')}
      ${slot('Mi 20:30 – 21:45', 'Welttanzprogramm 2', 'Fortgeschrittene · Saal 2', 'adults')}
    </div>
    <p class="t-caption t-muted section-foot">Beispielzeiten · aktuelle Termine im <a class="t-link" href="kursplan.html">Kursplan</a>.</p>
  </div>
</section>

<section class="section faq-section section--surface">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('05 / 06', 'FAQ')}
      <h2 class="t-h3" data-split>Gut zu wissen.</h2>
    </div>
    ${faq([
      ['Kann ich auch ohne Partner:in kommen?', 'Ja, sprich uns an. Wir führen eine Warteliste und vermitteln, wenn es passt.'],
      ['Was ziehe ich an?', 'Bequeme Kleidung und Schuhe mit glatter Sohle. Turnschuhe mit Gummisohle bremsen bei Drehungen.'],
      ['Wie lange dauert ein Kurs?', 'Ein Kurs hat acht Abende à 75 Minuten. Danach geht es mit der nächsten Stufe weiter.'],
      ['Was kostet ein Kurs?', 'Ab 89 € pro Person für acht Abende (Platzhalter-Preis). Die ersten zwei Probestunden sind kostenlos.'],
    ], { name: 'faq-paare' })}
  </div>
</section>

${ctaSection({
  label: '06 / 06 · Probestunde',
  title: 'Darf ich<br>bitten?',
  text: 'Zwei Probestunden gratis, ganz ohne Vertrag. Sucht euch einen Abend aus – wir übernehmen den Rest.',
  buttons: btn('Probestunde sichern', SITE.booking, { style: 'dark' }) + btn('Kursplan ansehen', 'kursplan.html', { style: 'secondary', icon: 'calendar' }),
  stickers: sticker('free', { rot: 12, style: 'right:4%;top:-6%' }),
  handNote: hand('Schuhe mit glatter Sohle!', { rot: -5, size: 'l', style: 'left:8%;bottom:12%' }),
})}`,
};
