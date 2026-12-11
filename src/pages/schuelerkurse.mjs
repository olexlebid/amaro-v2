// Schülerkurse (Tanzkurs ab 8. Klasse + Abschlussball) — Figma 35:2000
import { SITE, icon, img, btn, eyebrow, sticker, hand, price, faq, ctaSection, sectionHead } from '../lib.mjs';

const TIMELINE = [
  ['Woche 1–3', 'Die Basics', 'Discofox, Langsamer Walzer, Cha-Cha-Cha. Danach kann man schon auf jeder Party mitmachen.'],
  ['Woche 4–6', 'Mehr Tänze', 'Foxtrott, Rumba, Jive – und die erste Drehung, die wirklich klappt.'],
  ['Woche 7–9', 'Mittelball', 'Die Generalprobe: Eltern sind eingeladen, es gibt Musik, Getränke und ein Foto für die Familie.'],
  ['Woche 10', 'Abschlussball', 'Anzug, Kleid, großer Auftritt. Der Abend, an den sich alle noch Jahre später erinnern.'],
];

export default {
  slug: 'schuelerkurse',
  title: 'Schülerkurse & Abschlussball in Hannover – Tanzschule Amaro',
  description: 'Der klassische Tanzkurs ab der 8. Klasse in Hannover-Badenstedt: zehn Wochen, Mittelball und Abschlussball. Mit Freunden anmelden, ohne Partner:in möglich.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 06', 'Schülerkurse · ab 8. Klasse')}
      <h1 class="t-h1 hero-page__title" data-split>Zehn Wochen.<br><span class="t-accent mark" style="--mrot:-1deg">Ein Ball.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Der Tanzkurs, über den die ganze Klasse redet: Discofox, Walzer, Cha-Cha-Cha – und am Ende der Abschlussball. Melde dich mit deinen Freunden an, Partner:in brauchst du nicht.</p>
      <div class="btns" data-reveal>${btn('Platz sichern')}${btn('Ablauf ansehen', '#ablauf', { style: 'secondary' })}</div>
      <ul class="facts" data-reveal>
        <li>${icon('users')}Mit Freunden anmelden</li><li>${icon('star')}2 Probestunden gratis</li><li>${icon('trophy')}Abschlussball inklusive</li>
      </ul>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:-3deg" data-tilt>${img('schueler-discofox', 'Jugendliche tanzen Discofox im Tanzsaal', { eager: true })}</div>
      ${sticker('free', { rot: 12, style: 'right:-6%;top:-6%' })}
      ${sticker('adtv', { rot: -10, style: 'left:-8%;bottom:6%' })}
      ${hand('auch ohne Partner:in!', { rot: -5, size: 'l', style: 'right:0;bottom:-12%' })}
    </div>
  </div>
</section>

<section class="section section--surface" id="ablauf">
  <div class="container">
    ${sectionHead(eyebrow('02 / 06', 'Ablauf'), 'Von null<br>auf Ballsaal.', 'Ein Abend pro Woche, 90 Minuten. Nach zehn Wochen tanzt du sicher durch jede Feier – vom Abiball bis zur Hochzeit deiner Cousine.')}
    <ol class="timeline" data-timeline>
      ${TIMELINE.map(([w, t, d]) => `<li class="timeline__item" data-reveal><span class="timeline__dot" aria-hidden="true"></span><p class="t-mono timeline__when">${w}</p><h3 class="t-h4">${t}</h3><p class="t-body-m t-muted">${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container ball">
    <div class="ball__media poster" style="--rot:2deg" data-parallax="-40">${img('eventlocation-hall', 'Festlich dekorierter Saal der Tanzschule Amaro')}</div>
    <div class="ball__copy">
      ${eyebrow('03 / 06', 'Der Abschlussball')}
      <h2 class="t-h2" data-split>Dein großer<br>Auftritt.</h2>
      <p class="t-body-l t-muted">Familie, Freunde, Fotograf: Der Abschlussball findet in unserem eigenen Saal statt, mit Platz für bis zu 120 Gäste. Eltern bekommen Tickets direkt bei uns.</p>
      <ul class="checks">${['Ballprogramm mit Showeinlagen', 'Eintritt für Teilnehmende inklusive', 'Fotos zum Mitnehmen'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    ${sectionHead(eyebrow('04 / 06', 'Preise'), 'Ein Preis.<br>Alles drin.')}
    <div class="prices prices--2" data-prices>
      ${price({ title: 'Schülerkurs', sub: '10 Abende à 90 Min.', amount: '119 €*', text: 'Pro Person, inklusive Mittelball und Abschlussball.', cta: 'Platz sichern', rec: true, badge: 'Klassiker' })}
      ${price({ title: 'Folgekurs', sub: '8 Abende à 90 Min.', amount: '99 €*', text: 'Für alle, die nach dem Ball weitertanzen wollen – mit neuen Tänzen und Figuren.', cta: 'Anfragen' })}
    </div>
    <p class="t-caption t-muted section-foot">*Platzhalter-Preise · Geschwister- und Gruppenrabatt auf Anfrage.</p>
  </div>
</section>

<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('05 / 06', 'FAQ')}
      <h2 class="t-h3" data-split>Fragen von Schülern<br>und Eltern.</h2>
    </div>
    ${faq([
      ['Muss ich mit Partner:in kommen?', 'Nein. Wir tauschen regelmäßig die Paare, so lernt jede:r mit allen zu tanzen.'],
      ['Wann starten die nächsten Kurse?', 'Neue Kurse starten nach den Sommer- und Herbstferien. Die genauen Termine stehen im Kursplan.'],
      ['Was ziehe ich zum Abschlussball an?', 'Anzug oder Kleid. Turnschuhe bitte zu Hause lassen – Schuhe mit glatter Sohle sind ideal.'],
      ['Können Eltern zuschauen?', 'Beim Mittelball und beim Abschlussball unbedingt. In den normalen Stunden lieber nicht, versprochen.'],
    ], { name: 'faq-schueler' })}
  </div>
</section>

${ctaSection({
  label: '06 / 06 · Anmeldung',
  title: 'Sag’s deiner<br>Klasse.',
  text: 'Melde dich mit deinen Freunden an. Die ersten zwei Stunden sind gratis – danach entscheidet ihr.',
  buttons: btn('Platz sichern', SITE.booking, { style: 'dark' }) + btn('Kursplan ansehen', 'kursplan.html', { style: 'secondary', icon: 'calendar' }),
  stickers: sticker('free', { rot: 12, style: 'right:4%;top:-6%' }),
  handNote: hand('Ballkleid schon gefunden?', { rot: -5, size: 'l', style: 'left:8%;bottom:12%' }),
})}`,
};
