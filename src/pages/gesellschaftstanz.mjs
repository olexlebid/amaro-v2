// Gesellschaftstanz für Paare — Figma "Gesellschaftstanz – Desktop" (32:1733) / Mobile (100:1520)
import { SITE, icon, img, btn, eyebrow, sticker, hand, slot, price, faq, ctaSection, sectionHead, scrollCue } from '../lib.mjs';

const DANCES_A = ['Discofox', 'Langsamer Walzer', 'Cha-Cha-Cha', 'Salsa', 'Tango', 'Rumba'];
const DANCES_B = ['Wiener Walzer', 'Jive', 'Foxtrott', 'Quickstep', 'Samba', 'Bachata'];
const LEVELS = [
  ['Stufe 1 · Schnellstart', 'Crashkurs', 'Schneller Einstieg vor dem Urlaub, der Familienfeier oder einfach so. Drei Abende, die ersten sicheren Schritte.', '3 × 75 Min'],
  ['Stufe 2 · Einsteiger', 'Grundkurs für Paare', 'Ihr fangt bei null an, gemeinsam. Die ersten Schritte in Standard und Latein, ohne Vergleich, ohne Druck.', 'Fester Kursstart'],
  ['Stufe 3 · Grundausbildung', 'Paarkurs', 'Die komplette Grundausbildung in Standard und Latein, in sieben Terminen, im eigenen Tempo als Paar.', '7 × 75 Min'],
  ['Stufe 4 · Fortgeschritten', 'Aufbaukurse', 'Ihr könnt schon tanzen? Hier kommen neue Figuren, mehr Musikalität und der Feinschliff dazu.', 'Einstieg unterjährig'],
  ['Stufe 5 · Club', 'Clubprogramm', 'Feste Woche, feste Gruppe, immer neue Feinheiten. Für Paare, die regelmäßig zusammen tanzen wollen.', 'Wöchentlich'],
];
const WEEK = [
  ['Montag', '19:30 – 20:45', 'Grundkurs', 'Beispielzeit · Saal 1'],
  ['Dienstag', '20:00 – 21:15', 'Paarkurs', 'Beispielzeit · Saal 2'],
  ['Mittwoch', '19:00 – 20:15', 'Aufbaukurs', 'Beispielzeit · Saal 1'],
  ['Donnerstag', '20:30 – 21:45', 'Clubprogramm', 'Beispielzeit · Saal 1'],
  ['Freitag', '19:00 – 20:15', 'Crashkurs', 'Beispiel-Termin · 3 Abende'],
];
const band = (list, cls, dir) => `<div class="band ${cls}" aria-hidden="true"><div class="marquee" data-marquee="${dir}"><div class="marquee__track">${[0, 1].map(() => `<div class="marquee__group">${list.map((d) => `<span>${d}</span><i>•</i>`).join('')}</div>`).join('')}</div></div></div>`;

export default {
  slug: 'gesellschaftstanz',
  title: 'Gesellschaftstanz für Paare in Hannover – Tanzschule Amaro',
  description: 'Gesellschaftstanz für Paare in Hannover-Badenstedt: Crashkurs, Grundkurs, Paarkurs, Aufbaukurse und Clubprogramm. Standard & Latein, zwei Probestunden gratis.',
  stickyLabel: 'Gemeinsame Probestunde buchen',
  body: `
<section class="hero-page hero-page--stack" data-hero>
  <div class="container">
    ${eyebrow('01 / 08', 'Gesellschaftstanz für Paare · Hannover-Badenstedt')}
    <h1 class="t-h1 hero-page__title" data-split>Euer perfektes Date,<br><span class="t-accent mark" style="--mrot:-1deg">jede Woche neu.</span></h1>
    <div class="hero-page__row2">
      <div>
        <p class="t-body-l t-muted hero-page__lead" data-reveal>Gesellschaftstanz für Paare in Hannover-Badenstedt. Bewegung, gute Gespräche und eine Atmosphäre, in der ihr euch von der ersten Minute an wohlfühlt.</p>
        <div class="btns" data-reveal>${btn('Gemeinsame Probestunde buchen')}</div>
        <p class="t-caption t-muted hero-page__note" data-reveal>Zwei Probestunden gratis · Standard &amp; Latein · ab dem ersten Schritt</p>
      </div>
      <div class="hero-page__wide-poster">
        <div class="poster" style="--rot:2deg" data-tilt>${img('couple-ballroom-evening', 'Lachendes Paar tanzt im Ballsaal', { eager: true })}</div>
        ${sticker('google', { rot: -12, style: 'left:-6%;bottom:-8%' })}
        ${hand('Handy bleibt heute in der Tasche.', { rot: -3, style: 'right:4%;bottom:-11%' })}
      </div>
    </div>
    ${sticker('free', { rot: 10, style: 'right:4%;top:2%' })}
  </div>
  ${scrollCue()}
</section>

<section class="section bands-section" aria-labelledby="stile">
  <div class="container">${eyebrow('02 / 08', 'Standard &amp; Latein')}<h2 id="stile" class="visually-hidden">Tanzstile: ${[...DANCES_A, ...DANCES_B].join(', ')}</h2></div>
  ${band(DANCES_A, 'band--yellow', 'left')}
  ${band(DANCES_B, 'band--dark', 'right')}
  <div class="container bands-section__foot">${hand('such euch euren Lieblingstanz aus!', { rot: -3, cls: 'hand--static' })}</div>
</section>

<section class="section section--surface">
  <div class="container">
    ${sectionHead(eyebrow('03 / 08', 'Kurse &amp; Formate'), 'Vom ersten Schritt<br>bis zum festen Tanzabend.', 'Fünf Stufen, ein Paar. Ihr steigt da ein, wo ihr gerade steht – und wechselt, wann ihr wollt.')}
    <div class="stairs">
      <p class="t-mono stairs__end">Fortgeschritten →</p>
      <svg class="stairs__path" viewBox="0 0 1312 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 290 H130 V230 H262 V170 H394 V110 H526 V50 H660" /></svg>
      <ol class="stairs__list">
        ${LEVELS.map(([k, t, d, chip], i) => `<li class="stair${i === 4 ? ' stair--club' : ''}" style="--i:${i}" data-reveal>
          <p class="t-mono stair__kicker">${k}</p><h3 class="t-h5">${t}</h3><p class="t-body-s">${d}</p><span class="stair__chip t-mono">${chip}</span>
        </li>`).join('')}
      </ol>
      <p class="t-mono stairs__start">← Einsteiger</p>
      ${hand('hier wird’s gesellig!', { rot: -4, style: 'right:4%;bottom:12%' })}
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('04 / 08', 'Kurszeiten &amp; Preise'), 'Ein fester Abend,<br>nur für euch beide.', 'Dienstreise? Kein Problem. Bei uns verfällt keine Stunde einfach so – ihr holt sie in Absprache in einer anderen Gruppe nach.')}
    <div class="week week--5 week--labels">
      ${WEEK.map(([d, t, n, m]) => `<div class="week__day"><p class="t-mono week__label">${d}</p>${slot(t, n, m, 'paare')}</div>`).join('')}
    </div>
    <div class="prices prices--3" data-prices>
      ${price({ title: 'Crashkurs', sub: '3 Termine à 75 Minuten · pro Paar', amount: '149 €*', text: 'Drei Abende, die ersten sicheren Schritte. Ideal vor dem Urlaub oder der Familienfeier.', cta: 'Probestunde buchen' })}
      ${price({ title: 'Paarkurs', sub: '7 Termine à 75 Minuten · pro Paar', amount: '289 €*', text: 'Die komplette Grundausbildung in Standard und Latein, im eigenen Tempo als Paar.', cta: 'Probestunde buchen', rec: true, badge: 'Beliebt bei Paaren' })}
      ${price({ title: 'Clubprogramm', sub: 'wöchentlich · pro Person', amount: 'ab 49 €*', text: 'Feste Woche, feste Gruppe, immer neue Feinheiten. Monatlich, ohne lange Bindung.', cta: 'Probestunde buchen' })}
    </div>
    <div class="prices__foot">
      <p class="t-caption t-muted">*Platzhalter-Preis · Zeiten sind Beispielzeiten – den aktuellen Plan findet ihr im <a class="t-link" href="kursplan.html">Kursplan</a>.</p>
      ${hand('verpasst? wird nachgeholt.', { rot: -3, cls: 'hand--static' })}
    </div>
  </div>
</section>

<section class="section section--stage" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('05 / 08', 'Tanzabende &amp; Praxis-Partys'), 'Üben oder feiern?<br>Ihr wisst es vorher.', 'Übt das Gelernte in entspannter Atmosphäre: mit guter Musik, eurem Lieblingsgetränk an der Bar und anderen Paaren, die genauso viel Spaß haben wie ihr. Unsere Tanzabende sind klar von den Kursstunden getrennt.')}
    <div class="versus">
      <article class="versus__card" style="--rot:2deg" data-reveal>
        <p class="t-mono t-muted">Wöchentlich · Kursstunde</p><h3 class="t-display versus__title">Üben.</h3>
        <ul class="versus__list">${['Trainer an eurer Seite', 'Neue Figuren, klarer Plan', '75 Minuten Fokus, null Vergleich'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
      </article>
      <span class="versus__or t-hand-m" aria-hidden="true">oder</span>
      <article class="versus__card versus__card--green" style="--rot:-3deg" data-reveal>
        <p class="t-mono">Regelmäßig · Tanzabend</p><h3 class="t-display versus__title">Feiern.</h3>
        <ul class="versus__list">${['Eure Lieblingsmusik, freies Tanzen', 'Ein Getränk an der Bar', 'Andere Paare, gleiche Freude'].map((t) => `<li>${icon('music')}${t}</li>`).join('')}</ul>
      </article>
    </div>
    <form class="newsletter" data-form novalidate>
      <span class="icon-circle icon-circle--yellow">${icon('calendar')}</span>
      <div><p class="t-h6">Der nächste Tanzabend wird gerade geplant.</p><p class="t-body-s t-muted">Tragt euch in unseren Newsletter ein, dann verpasst ihr keinen Termin.</p></div>
      <div class="field newsletter__field"><label class="field__label" for="nl-mail">E-Mail</label><input class="field__input" id="nl-mail" type="email" name="email" required autocomplete="email" placeholder="eure@mail.de"><p class="field__help" data-error-text="Bitte gebt eine gültige E-Mail-Adresse ein."></p></div>
      ${btn('Eintragen', '', { tagName: 'button', attrs: 'type="submit"' })}
      <div class="form-success" data-form-success hidden><p class="t-h6">Danke! Ihr hört von uns, sobald der Termin steht.</p><p class="t-caption t-muted">(Demo – es wurde nichts versendet.)</p></div>
    </form>
  </div>
</section>

<section class="section">
  <div class="container atmo">
    <figure class="atmo__media" data-clip>${img('eventlocation-hall', 'Der Saal der Tanzschule Amaro mit Bühne und Lichtern')}<figcaption class="chip chip--light t-mono">Unser Saal · Badenstedt</figcaption></figure>
    <div class="atmo__copy">
      ${eyebrow('06 / 08', 'Atmosphäre')}
      <h2 class="t-h3" data-split>Wohlfühlen von der Parkplatzsuche bis zur letzten Drehung.</h2>
      <div class="atmo__grid">
        ${[['parking', 'Parkplatz vor der Tür', 'Kostenlos, direkt am Eingang.'], ['sparkle', 'Klimatisierter Saal', 'Auch im Hochsommer angenehm.'], ['star', 'Professioneller Tanzboden', 'Gleitet richtig, dreht sich leicht.'], ['music', 'Gemütliche Barzone', 'Für die Pause zwischendurch.']].map(([ic, t, d]) => `<div class="atmo__tile" data-reveal><span class="icon-circle icon-circle--cta">${icon(ic)}</span><h3 class="t-h6">${t}</h3><p class="t-caption t-muted">${d}</p></div>`).join('')}
      </div>
      ${hand('Parkplatzsuche? Gestrichen.', { rot: -3, cls: 'hand--static' })}
    </div>
  </div>
</section>

<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('07 / 08', 'Paar-FAQ')}
      <h2 class="t-h3" data-split>Fragen, die uns Paare oft stellen</h2>
      <p class="t-body-s t-muted">Noch was offen? Ruft uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a>. Bürozeiten Mo–Mi 16–18 &amp; 18:30–20 Uhr, Do–Fr 16–19 Uhr.</p>
      ${hand('niemand wird vorgeführt. versprochen!', { rot: -3, cls: 'hand--static' })}
    </div>
    ${faq([
      ['Was passiert, wenn wir wegen einer Dienstreise einen Termin verpassen?', 'Kein Problem. Bei uns verfällt keine Stunde einfach so – ihr holt versäumte Termine in Absprache mit uns in einer anderen Gruppe nach.'],
      ['Was, wenn einer von uns schon tanzen kann und der andere nicht?', 'Dann startet ihr gemeinsam im Grundkurs oder Crashkurs. Wer schon tanzen kann, lernt dabei das Führen bzw. Folgen neu kennen – das macht beiden Spaß.'],
      ['In welchen Schuhen sollten wir kommen?', 'Bequeme Schuhe mit glatter Sohle. Turnschuhe mit Gummisohle bremsen bei Drehungen, Tanzschuhe braucht ihr am Anfang nicht.'],
      ['Können wir jederzeit einsteigen, oder nur zu Kursbeginn?', 'Grund- und Paarkurse haben feste Starttermine. In Aufbaukurse und das Clubprogramm steigt ihr auch unterjährig ein.'],
    ], { name: 'faq-paare', variant: 'lines' })}
  </div>
</section>

${ctaSection({
  label: '08 / 08 · Probestunde',
  variant: 'h1',
  title: 'Der schönste Termin<br>der Woche',
  accent: 'wartet auf euch.',
  text: 'Ob zum ersten Mal auf dem Parkett oder schon mit Erfahrung: eure gemeinsame Probestunde ist der Anfang.',
  buttons: btn('Gemeinsame Probestunde buchen', SITE.booking, { style: 'dark' }),
  stickers: sticker('google', { rot: -12, style: 'left:4%;bottom:10%' }) + sticker('free', { rot: 10, style: 'right:4%;top:40%' }),
  handNote: hand('Discofox? Auf die Eins!', { rot: -4, size: 'l', style: 'right:18%;bottom:2%' }),
})}`,
};
