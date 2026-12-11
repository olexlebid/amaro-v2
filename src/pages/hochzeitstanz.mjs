// Hochzeitstanz — Figma "Hochzeitstanz – Desktop" (29:1413) / Mobile (97:1218)
import { SITE, icon, img, btn, eyebrow, sticker, hand, stat, price, faq, testimonial, ctaSection, sectionHead, scrollCue } from '../lib.mjs';

const TIMELINE = [
  ['T – 12 Wochen', 'Song finden', 'Bringt zwei, drei Favoriten mit. Wir sagen euch ehrlich, welcher sich gut tanzen lässt.'],
  ['T – 10 Wochen', 'Erste Stunde', 'Grundschritt, Haltung, erste Drehung. Spätestens jetzt lacht ihr zusammen.'],
  ['T – 6 Wochen', 'Die Choreo steht', 'Eure Figuren sitzen. Wir schneiden den Song passgenau auf die Choreo.'],
  ['T – 1 Woche', 'Generalprobe', 'Einmal in Hochzeitsschuhen, beim langen Kleid mit Übungsrock. Dann sitzt jede Sekunde.'],
  ['Der große Tag', 'Euer erster Tanz', 'Alle Augen auf euch – und ihr wisst genau, was ihr tut.'],
];

export default {
  slug: 'hochzeitstanz',
  title: 'Hochzeitstanz in Hannover – Tanzschule Amaro',
  description: 'Euer Hochzeitstanz zu eurem Lieblingssong: Crashkurs, Hochzeitskurs, Privatstunden und Hochzeits-Paket mit Musikschnitt. ADTV-Tanzschule Amaro in Hannover-Badenstedt.',
  stickyLabel: 'Termin anfragen',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 07', 'Hochzeitstanz · Hannover')}
      <h1 class="t-h1 hero-page__title" data-split>Euer erster<br>Tanz.</h1>
      <p class="t-h3 hero-page__sub" data-reveal>Ohne Panik,<br><span class="mark" style="--mrot:-1deg">ohne Peinlichkeit.</span></p>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Wir choreografieren euren Hochzeitstanz zu eurem Lieblingssong. Auch wenn ihr noch nie zusammen getanzt habt – und auch wenn der große Tag schon bald ist.</p>
      <div class="btns" data-reveal>${btn('Termin anfragen')}${btn('Pakete ansehen', '#pakete', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>Unverbindlich. Ihr nennt uns euer Hochzeitsdatum, wir melden uns mit freien Terminen.</p>
    </div>
    <div class="hero-page__visual hero-page__visual--duo">
      <div class="poster hero-page__p1" style="--rot:3deg" data-tilt>${img('wedding-first-dance', 'Brautpaar beim ersten Tanz unter Lichterketten', { eager: true })}</div>
      <div class="poster poster--frame hero-page__p2" style="--rot:-4deg" data-parallax="-70">${img('feet-sneaker-ballroom', 'Sneaker und Tanzschuhe auf dem Parkett')}</div>
      ${sticker('adtv', { rot: 10, style: 'right:-4%;top:-8%' })}
      ${sticker('free', { rot: -10, big: '3 Mon.', small: 'reichen<br>locker', style: 'left:-8%;top:52%' })}
      ${hand('alle Augen auf euch!', { rot: -4, style: 'left:2%;bottom:-12%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--surface honest">
  <div class="container">
    ${eyebrow('02 / 07', 'Ehrlich gesagt')}
    <div class="honest__head">
      <h2 class="t-h2" data-split>„Wir können beide<br>nicht tanzen.“</h2>
      ${hand('– sagt fast jedes Paar bei Termin 1', { rot: -3, cls: 'hand--static honest__hand' })}
    </div>
    <div class="honest__cols">
      <p class="t-body-l" data-reveal>Das sagt fast jedes Paar beim ersten Termin. Drei Wochen später dreht ihr euch sicher durch die erste Figur, und keiner muss mehr auf die Füße schauen.</p>
      <p class="t-body-l t-muted" data-reveal>Ihr braucht kein Talent und keine Vorerfahrung. Ihr braucht euren Song, ein paar Termine und einen Trainer, der schon hunderte Paare auf den ersten Tanz vorbereitet hat.</p>
    </div>
    <div class="stats stats--3">
      ${stat('0', 'Vorerfahrung nötig', 'Die Choreo passt sich euch an, nicht umgekehrt.', 'plain')}
      ${stat('1 Song', 'eure Choreografie', 'Zu eurem Lieblingssong, abgestimmt auf Kleid und Location.', 'accent')}
      ${stat('20 J.', 'Paare auf dem Parkett', 'ADTV-Tanzschule in Hannover-Badenstedt, seit 2006.', 'plain')}
    </div>
  </div>
</section>

<section class="section" id="pakete">
  <div class="container">
    ${sectionHead(eyebrow('03 / 07', 'Hochzeits-Pakete'), 'Vier Wege zum<br>ersten Tanz.', 'Alle Preise stehen hier. Keine versteckten Kosten, keine Beratungshotline nötig.')}
    <div class="prices prices--4" data-prices>
      ${price({ title: 'Hochzeits-Crashkurs', sub: '3 Termine à 75 Minuten', amount: '180 €*', text: 'Die Basics von Langsamem Walzer oder Discofox, kompakt an drei Abenden. Für Paare kurz vor dem großen Tag.' })}
      ${price({ title: 'Hochzeitskurs', sub: '7 Termine à 75 Minuten', amount: '340 €*', text: 'Mehr Figuren, mehr Sicherheit, mehr Zeit zum Üben. Ihr tanzt nicht nur den Eröffnungstanz, sondern den ganzen Abend.' })}
      ${price({ title: 'Privatstunden', sub: '75 Minuten · nur ihr zwei', amount: '90 €*', text: 'Eure eigene Choreo zu eurem Song, abgestimmt auf Kleid, Location und euer Tempo. Termine nach eurem Kalender.', cta: 'Termine ansehen' })}
      ${price({ title: 'Hochzeits-Paket', sub: '3 Privatstunden à 75 Minuten', amount: '280 €*', text: 'Drei Privatstunden plus professioneller Musikschnitt. Wir kürzen und mischen euren Song passgenau zur Choreo.', cta: 'Termine ansehen', rec: true, badge: 'Musikschnitt inklusive' })}
    </div>
    <div class="prices__foot">
      <p class="t-caption t-muted">*Platzhalter-Preis – finale Preise folgen.</p>
      ${hand('unser Liebling – sitzt auf die Sekunde!', { rot: -3, cls: 'hand--static' })}
    </div>
    <div class="calendar-strip" data-reveal>
      <span class="icon-circle icon-circle--yellow">${icon('calendar')}</span>
      <div><h3 class="t-h5">Wann passt es euch?</h3><p class="t-body-s t-muted">Sucht euch direkt einen freien Termin aus. Der Kalender zeigt in Echtzeit, wann unsere Trainer Zeit haben – auch abends und am Wochenende.</p></div>
      <div class="calendar-strip__cta">${btn('Kalender laden', '', { tagName: 'button', style: 'dark', attrs: 'type="button" data-nimbus-consent' })}<p class="t-caption t-muted">Beim Klick werden Daten an Nimbus Cloud übertragen.</p></div>
    </div>
  </div>
</section>

<section class="section section--stage countdown" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('04 / 07', 'Countdown bis zur Hochzeit'), 'Drei Monate?<br>Reicht locker.', 'Ideal sind zwei bis drei Monate vor der Hochzeit. Aber auch vier Wochen reichen für den Crashkurs oder das Paket. Später Anfang ist besser als kein Anfang.')}
    <div class="wave">
      <svg class="wave__line scribble" viewBox="0 0 1312 120" preserveAspectRatio="none" aria-hidden="true" data-draw="scrub"><path d="M8 40 C 160 40, 200 110, 328 110 S 520 40, 656 40 S 860 110, 984 110 S 1180 40, 1304 40"/></svg>
      <ol class="wave__list">
        ${TIMELINE.map(([w, t, d], i) => `<li class="wave__item wave__item--${i % 2 ? 'down' : 'up'}${i === TIMELINE.length - 1 ? ' wave__item--end' : ''}" data-reveal>
          <span class="wave__dot" aria-hidden="true"></span>
          <p class="t-mono wave__when">${w}</p><h3 class="t-h5">${t}</h3><p class="t-body-s t-muted">${d}</p>
        </li>`).join('')}
      </ol>
      ${hand('auf die Sekunde!', { rot: -4, style: 'right:2%;top:58%;color:var(--accent-highlight)' })}
    </div>
  </div>
</section>

<section class="section section--surface weddings">
  <div class="container">
    ${sectionHead(eyebrow('05 / 07', 'Real Weddings'), 'Paare, die es<br>hinter sich haben.', 'Vom klassischen Walzer bis zur Überraschungs-Choreo mit Stilbruch: So sahen erste Tänze unserer Paare aus.')}
    <a class="video-card" href="mediathek.html#reel" data-cursor="Ansehen" data-clip>
      ${img('couple-ballroom-evening', 'Paar tanzt einen Langsamen Walzer')}
      <span class="chip chip--light t-mono video-card__chip">Beispielbild · Video folgt</span>
      <span class="play video-card__play">${icon('play')}</span>
      <span class="video-card__cap"><span class="t-h5">Langsamer Walzer mit Stilbruch</span><span class="t-caption">Laufzeit 1:24 · mit Einverständnis des Paares</span></span>
    </a>
    <div class="quotes__grid">
      ${testimonial('„Wir hatten echt Panik vor dem Tanz. Am Ende wollten wir gar nicht mehr runter von der Fläche.“', 'LJ', 'Lea &amp; Jonas', 'Hochzeits-Paket · Platzhalter-Zitat', -2)}
      ${testimonial('„Der Musikschnitt war Gold wert. Unser Song war plötzlich genau so lang wie unser Mut.“', 'ST', 'Sarah &amp; Tim', 'Privatstunden · Platzhalter-Zitat', 1)}
      ${testimonial('„Drei Abende Crashkurs, und unsere Gäste dachten, wir tanzen seit Jahren.“', 'NP', 'Nina &amp; Paul', 'Crashkurs · Platzhalter-Zitat', -1)}
    </div>
    <div class="weddings__foot">${hand('eure Geschichte als nächstes?', { rot: -3, cls: 'hand--static' })}</div>
  </div>
</section>

<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('06 / 07', 'Paar-FAQ')}
      <h2 class="t-h3" data-split>Was Paare uns vor dem ersten Termin fragen</h2>
      <p class="t-body-s t-muted">Noch was offen? Ruft uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a> oder schreibt an <a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a>.</p>
      ${hand('keine Frage ist zu klein!', { rot: -3, cls: 'hand--static' })}
    </div>
    ${faq([
      ['Wann sollten wir mit dem Üben anfangen?', 'Ideal sind zwei bis drei Monate vor der Hochzeit. Aber auch vier Wochen reichen für einen Crashkurs oder das Privatstunden-Paket. Später Anfang ist besser als kein Anfang.'],
      ['Wir haben noch keinen Song. Ist das ein Problem?', 'Überhaupt nicht. Bringt zwei, drei Favoriten mit – wir sagen euch ehrlich, welcher sich gut tanzen lässt, und helfen bei der Auswahl.'],
      ['Sollte ich in den Hochzeitsschuhen trainieren?', 'Spätestens bei der Generalprobe, ja. Davor reichen bequeme Schuhe mit glatter Sohle. Beim langen Kleid hilft ein Übungsrock.'],
      ['Können wir eine eigene Choreografie zu unserem Song bekommen?', 'Ja. In den Privatstunden und im Hochzeits-Paket entsteht eure eigene Choreo – abgestimmt auf Song, Kleid und Location.'],
      ['Was ist der Musikschnitt im Paket?', 'Wir kürzen und mischen euren Song passgenau zur Choreo, damit der Tanz genau dann endet, wenn ihr es wollt.'],
      ['Klappt das wirklich, wenn wir beide zwei linke Füße haben?', 'Ja. Die Choreo passt sich euch an, nicht umgekehrt. Fast alle Paare starten ohne Vorerfahrung.'],
    ], { name: 'faq-wedding', variant: 'lines' })}
  </div>
</section>

${ctaSection({
  label: '07 / 07 · Termin anfragen',
  title: 'Der Song steht.',
  sub: 'Der Rest ist unser Job.',
  text: 'Fragt jetzt euren Termin an – und der erste Tanz wird der entspannteste Punkt auf eurer Hochzeits-Checkliste.',
  count: [1, 2, 3],
  buttons: btn('Termin anfragen', SITE.booking, { style: 'dark' }),
  stickers: sticker('google', { rot: -12, style: 'left:4%;bottom:6%' }) + sticker('free', { rot: 10, big: '280 €*', small: 'inkl. Musik-<br>schnitt', style: 'right:4%;top:44%' }),
  handNote: hand('1, 2, 3 – Walzer!', { rot: -5, size: 'l', style: 'right:22%;bottom:2%' }),
})}`,
};
