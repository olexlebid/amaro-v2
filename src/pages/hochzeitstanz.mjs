// Hochzeitstanz — Figma 29:1413
import { SITE, icon, img, btn, eyebrow, sticker, hand, price, faq, testimonial, ctaSection, sectionHead } from '../lib.mjs';

const STEPS = [
  ['01', 'Kennenlernen', 'Ihr erzählt uns von eurem Song, eurem Kleid, eurem Saal. Wir hören zu und machen einen Plan.'],
  ['02', 'Grundschritt', 'Langsamer Walzer, Discofox oder Rumba: Wir finden den Tanz, der zu euch und eurer Musik passt.'],
  ['03', 'Eure Choreo', 'Drehungen, eine Hebefigur, wenn ihr wollt – und ein Ende, bei dem alle klatschen.'],
  ['04', 'Generalprobe', 'Mit Schuhen, mit Kleid, mit Musik in voller Länge. Damit am großen Tag nichts mehr überrascht.'],
];

export default {
  slug: 'hochzeitstanz',
  title: 'Hochzeitstanz-Kurs in Hannover – Tanzschule Amaro',
  description: 'Euer erster Tanz, entspannt vorbereitet: Privatstunden und Crashkurse für Brautpaare in Hannover-Badenstedt. Eigener Song, eigene Choreo, ADTV-Trainer.',
  stickyLabel: 'Hochzeitstanz anfragen',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 06', 'Hochzeitstanz · Privatstunden')}
      <h1 class="t-h1 hero-page__title" data-split>Euer erster Tanz.<br><span class="t-accent mark" style="--mrot:-1deg">Ohne Lampenfieber.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Alle Augen auf euch – und ihr wisst genau, was ihr tut. In wenigen Privatstunden studieren wir eure Choreo zu eurem Song ein. Auch wenn ihr noch nie getanzt habt.</p>
      <div class="btns" data-reveal>${btn('Wunschtermin anfragen')}${btn('Pakete ansehen', '#pakete', { style: 'secondary' })}</div>
      <ul class="facts" data-reveal>
        <li>${icon('music')}Euer eigener Song</li><li>${icon('calendar')}Termine auch abends &amp; am Wochenende</li><li>${icon('check')}ADTV-Trainer</li>
      </ul>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:-3deg" data-tilt>${img('wedding-first-dance', 'Brautpaar beim ersten Tanz unter Lichterketten', { eager: true })}</div>
      ${sticker('adtv', { rot: 10, style: 'right:-6%;top:-6%' })}
      ${sticker('google', { rot: -10, style: 'left:-8%;bottom:6%' })}
      ${hand('…und dann die Drehung!', { rot: -5, size: 'l', style: 'right:-2%;bottom:-12%' })}
    </div>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    ${sectionHead(eyebrow('02 / 06', 'So läuft’s'), 'Vier Schritte bis<br>zum Applaus.', 'Kein Kurs von der Stange: Jede Stunde gehört nur euch beiden. Ihr bestimmt das Tempo, wir den Takt.')}
    <ol class="beat-steps">
      ${STEPS.map(([n, t, d], i) => `<li class="beat-card" style="--rot:${[-2, 1, -1, 2][i]}deg" data-reveal><span class="beat-card__num t-h3">${n}</span><h3 class="t-h5">${t}</h3><p class="t-body-s t-muted">${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section" id="pakete">
  <div class="container">
    ${sectionHead(eyebrow('03 / 06', 'Pakete'), 'Für jedes Paar<br>das passende Paket.', 'Alle Preise gelten pro Paar. Musik, Saal und Trainer sind inklusive – Sekt bringt ihr selbst mit.')}
    <div class="prices prices--3" data-prices>
      ${price({ title: 'Crashkurs', sub: '2 Privatstunden à 45 Min.', amount: '149 €*', text: 'Für Paare mit wenig Zeit: ein klarer Grundschritt und ein sicheres Ende.' })}
      ${price({ title: 'Klassiker', sub: '4 Privatstunden à 45 Min.', amount: '279 €*', text: 'Eure eigene Choreo inklusive Drehungen und Generalprobe in Kleid und Schuhen.', rec: true })}
      ${price({ title: 'Showtanz', sub: '6 Privatstunden à 60 Min.', amount: '449 €*', text: 'Mit Musikschnitt, Medley oder Überraschungs-Wechsel mitten im Song.' })}
    </div>
    <p class="t-caption t-muted section-foot">*Platzhalter-Preise · Gutscheine für Hochzeitsgäste auf Anfrage.</p>
  </div>
</section>

<section class="section quotes">
  <div class="container">
    ${eyebrow('04 / 06', 'Brautpaare erzählen')}
    <h2 class="t-h2" data-split>Hinterher sagen alle<br>dasselbe.</h2>
    <div class="quotes__grid quotes__grid--2">
      ${testimonial('„Wir hatten zwei linke Füße und genau vier Wochen. Am Ende haben die Gäste eine Zugabe verlangt.“', 'JS', 'Julia &amp; Sven', 'Hochzeit 2025 · Platzhalter-Zitat', -2)}
      ${testimonial('„Die Generalprobe in Schuhen war Gold wert. Am Tag selbst waren wir einfach nur entspannt.“', 'AM', 'Aylin &amp; Marc', 'Hochzeit 2024 · Platzhalter-Zitat', 2)}
    </div>
  </div>
</section>

<section class="section faq-section section--surface">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('05 / 06', 'FAQ')}
      <h2 class="t-h3" data-split>Häufige Fragen<br>von Brautpaaren.</h2>
      <p class="t-body-m t-muted">Lieber persönlich? Ruf uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>
    </div>
    ${faq([
      ['Wie früh sollten wir anfangen?', 'Ideal sind sechs bis acht Wochen vor der Hochzeit. Mit dem Crashkurs geht es aber auch kurzfristig.'],
      ['Wir haben noch nie getanzt. Geht das trotzdem?', 'Genau dafür sind wir da. Die meisten Brautpaare starten bei null.'],
      ['Können wir unseren eigenen Song mitbringen?', 'Unbedingt. Wir bauen die Choreo auf eure Musik – und kürzen sie auf Wunsch.'],
      ['Darf ich im Brautkleid üben?', 'Gern, spätestens zur Generalprobe. Ein langer Rock tut es in den ersten Stunden auch.'],
    ], { name: 'faq-wedding' })}
  </div>
</section>

${ctaSection({
  label: '06 / 06 · Anfrage',
  title: 'Ja, wir<br>wollen tanzen.',
  text: 'Schreibt uns euer Hochzeitsdatum und euren Song – wir melden uns mit Terminvorschlägen.',
  buttons: btn('Wunschtermin anfragen', SITE.booking, { style: 'dark' }) + btn('WhatsApp schreiben', SITE.whatsapp, { style: 'secondary', icon: 'whatsapp' }),
  stickers: sticker('adtv', { rot: 12, style: 'right:4%;top:-6%' }),
  handNote: hand('Taschentücher nicht vergessen', { rot: -5, size: 'l', style: 'left:8%;bottom:12%' }),
})}`,
};
