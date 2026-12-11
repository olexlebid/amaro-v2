// Kindertanz & Hip-Hop — Figma 16:516 (desktop) / 84:474 (mobile)
import { SITE, icon, img, btn, eyebrow, sticker, hand, tag, scrollCue, stat, faq, courseCard, ctaSection, sectionHead } from '../lib.mjs';

const COURSES = [
  { g: '3-5', title: 'Kindertanz', age: '3–5 J.', text: 'Hüpfen, drehen, in Rollen schlüpfen: Hier lernen die Kleinsten spielerisch, was ihr Körper alles kann. Motorik, Rhythmus und Fantasie wachsen ganz nebenbei – keine langen Verträge, kein Druck.', when: 'Zeiten im Kursplan', image: 'kindertanz-scarves', alt: 'Kleine Kinder tanzen mit bunten Tüchern' },
  { g: '6-9', title: 'Hip-Hop Mini Kids', age: '6–9 J.', text: 'Die ersten Grooves, einfache Choreos und jede Menge Energie. Dein Kind lernt die Basics des Streetdance und merkt schnell: Zusammen tanzen macht doppelt so viel Spaß wie allein vorm Bildschirm.', when: 'Zeiten im Kursplan', image: 'kids-cypher', alt: 'Kinder feuern einen Breakdancer an' },
  { g: '10-12', title: 'Hip-Hop Kids', age: '10–12 J.', text: 'Jetzt wird’s ernst, aber auf die gute Art. Die Choreos werden anspruchsvoller, das Team wächst zusammen und die ersten Auftritte stehen an.', when: 'Do 16:45 · Fr 16:30', image: 'stage-crew-competition', alt: 'Junge Crew auf der Bühne' },
  { g: '13-18', title: 'Hip-Hop Teens', age: '13–18 J.', text: 'Dein Style. Deine Crew. Kraftvoller Streetdance, eigene Moves, Shows und Battles. Wer will, trainiert Richtung Wettkampf – wer einfach tanzen will, tanzt einfach.', when: 'Zeiten im Kursplan', image: 'hero-crew-jump', alt: 'Jugendliche springen beim Hip-Hop-Training' },
];

const BEATS = [
  ['Beat 1 · Ankommen', 'Hallo sagen', 'Komm zehn Minuten früher. Bequeme Kleidung, saubere Turnschuhe ohne abfärbende Sohle, Trinkflasche – mehr braucht’s nicht.', -1],
  ['Beat 2 · Aufwärmen', 'Aus Fremden wird eine Crew', 'Mit Spielen im Kreis tauen alle schnell auf. Kleine Gruppen, niemand muss allein vortanzen.', 1],
  ['Beat 3 · Erste Moves', 'Die erste Mini-Choreo', 'Schritt für Schritt, im Takt, zu Musik, die dein Kind kennt. Fehler? Gehören dazu.', -1],
  ['Beat 4 · Zeigen', 'Zeigen &amp; strahlen', 'Zum Schluss tanzen alle zusammen. Bei der Probestunde darfst du gern zuschauen.', 1],
];

export default {
  slug: 'kindertanz-hip-hop',
  title: 'Kindertanz & Hip-Hop in Hannover ab 3 Jahren – Tanzschule Amaro',
  description: 'Kindertanz und Hip-Hop für Kinder ab 3 Jahren und Jugendliche in Hannover-Badenstedt. ADTV-Pädagogen, kleine Gruppen, 2 Probestunden gratis.',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 06', 'Kindertanz &amp; Hip-Hop · ab 3 Jahren')}
      <h1 class="t-h1 hero-page__title" data-split>Erst wackeln,<br><span class="t-accent mark" style="--mrot:1deg">dann rocken.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Kindertanz und Hip-Hop für Kinder ab 3 Jahren und Jugendliche in Hannover-Badenstedt. Unterrichtet von lizenzierten ADTV-Pädagogen – ohne Leistungsdruck, mit ganz viel Spaß.</p>
      <div class="btns" data-reveal>${btn('Kostenlose Probestunde buchen')}${btn('Gruppe finden', '#gruppen', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>2 Probestunden gratis · keine langen Verträge bei den Kleinsten</p>
    </div>
    <div class="hero-page__visual hero-page__visual--duo">
      <div class="poster hero-page__p1" style="--rot:-4deg" data-tilt>${img('kindertanz-scarves', 'Kinder tanzen mit bunten Tüchern im hellen Saal', { eager: true })}</div>
      <div class="poster poster--frame hero-page__p2" style="--rot:7deg" data-parallax="-70">${img('kids-cypher', 'Kids Cypher: Kinder feuern einen Breakdancer an')}</div>
      ${sticker('free', { rot: -12, style: 'left:-6%;top:62%' })}
      ${sticker('adtv', { rot: 10, style: 'right:-4%;top:-8%' })}
      ${hand('hier wird gewackelt!', { rot: -5, style: 'left:8%;bottom:-10%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section" id="gruppen">
  <div class="container">
    ${sectionHead(eyebrow('02 / 06', 'Gruppen &amp; Alter'), 'Wie alt ist<br>dein Kind?', 'Tipp aufs Alter – wir zeigen dir sofort Gruppe, Tag und Uhrzeit. Ohne Anruf, ohne Suchen, auch um 22:30 vom Sofa aus.')}
    <div class="filterbar" role="group" aria-label="Gruppen nach Alter filtern" data-flip-filter="#kurse">
      <span class="t-mono filterbar__label">Filter</span>
      ${tag('Alle Gruppen', { selected: true, attrs: 'data-filter="all"' })}
      ${['3-5', '6-9', '10-12', '13-18'].map((g) => tag(g.replace('-', '–') + ' J.', { attrs: `data-filter="${g}"` })).join('')}
      <a class="tag" href="kursplan.html">Erwachsene</a>
    </div>
    <div class="course-list" id="kurse">
      ${COURSES.map((c) => courseCard({ ...c, trainer: 'ADTV-Team', price: 'ab 39 € / Monat*', attrs: `data-item data-groups="${c.g}"` })).join('')}
      <div class="empty-state" data-empty hidden><p class="t-h5">Für dieses Alter haben wir gerade keine Gruppe.</p><button class="btn btn--secondary" type="button" data-filter-reset><span class="btn__label">Filter zurücksetzen</span><span class="btn__circle">${icon('close')}</span></button></div>
    </div>
    <div class="strip">
      <div><p class="t-label t-muted">Und die Großen?</p><p class="t-h5">Hip-Hop Adult &amp; Hip-Hop Classic – nie zu spät für den ersten Groove.</p></div>
      ${btn('Kurse für Erwachsene', 'kursplan.html', { style: 'secondary' })}
    </div>
    <div class="plaque plaque--yellow">
      <span class="plaque__star" aria-hidden="true">${icon('sparkle')}</span>
      <div><p class="t-label">Gut zu wissen</p><p class="t-h5">Viele Krankenkassen bezuschussen unsere Kinder- und Jugendkurse – und sie sind mit dem Bildungspaket (BuT) kombinierbar.</p><p class="t-body-m t-muted">Sprich uns bei der Anmeldung einfach darauf an. Wir helfen dir gern beim Antrag.</p></div>
    </div>
    <p class="t-caption t-muted section-foot">*Platzhalter-Preis · Zeiten und Preise kommen live aus dem Kursplan.</p>
  </div>
</section>

<section class="section section--surface beats-section">
  <div class="container">
    ${eyebrow('03 / 06', 'Die Probestunde')}
    <div class="beats-section__head"><h2 class="t-h2" data-split>So läuft die<br>erste Stunde.</h2><p class="t-body-l t-muted" data-reveal>Vier Beats, eine Stunde, null Stress. So weißt du schon vorher, was dein Kind erwartet – und dein Kind auch.</p></div>
    <div class="beats">
      <svg class="beats__path scribble" viewBox="0 0 1312 220" preserveAspectRatio="none" aria-hidden="true" data-draw="scrub"><path d="M20 160 C 200 40, 330 40, 420 120 S 640 210, 760 110 S 1000 10, 1100 90 S 1260 170, 1300 60"/></svg>
      <ol class="beats__list">
        ${BEATS.map(([k, t, d, r], i) => `<li class="beat-card" style="--rot:${r}deg" data-reveal><span class="beat-card__dot t-h4">${i + 1}</span><p class="t-mono t-muted">${k}</p><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></li>`).join('')}
      </ol>
    </div>
    ${hand('danach entscheidet ihr in Ruhe!', { rot: -3, size: 'l', cls: 'hand--static beats-section__hand' })}
  </div>
</section>

<section class="section section--stage" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('04 / 06', 'Schule der Champions'), 'Von Badenstedt<br>bis aufs Siegertreppchen.', 'Dein Kind trainiert bei Leuten, die wissen, wie man von der ersten Probestunde bis zum großen Auftritt kommt. Ob es diesen Weg gehen will, entscheidet es selbst.')}
    <div class="bento bento--kids">
      <figure class="bento__img bento__img--tall" data-clip>${img('trophies-spotlight', 'Pokal-Regal im Spotlight')}<figcaption class="chip t-mono">Pokal-Regal, Saal 1</figcaption></figure>
      ${stat('18×', 'Deutscher Meister', 'Hip-Hop-Teams der Tanzschule Amaro', 'accent')}
      ${stat('EM', 'Bronze bei der EM', 'Hip-Hop-Formation, Europameisterschaft', 'stage')}
      ${stat('1. &amp; 4.', 'Bundesfinale Frankfurt', '„Tanzen in der Schule“ – Teams von Choreograf Samir Khan', 'stage')}
      <div class="stat stat--light bento__fun"><span class="icon-circle icon-circle--cta">${icon('trophy')}</span><p class="t-hand-m">Der Spaß kommt immer zuerst – die Pokale sind Bonus.</p></div>
    </div>
    <div class="row-foot">${btn('Unsere Trainer kennenlernen', 'team.html', { style: 'on-dark' })}<p class="t-mono t-muted">13 Trainer · ADTV-Tanzschule seit 2006</p></div>
  </div>
</section>

<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('05 / 06', 'Eltern-FAQ')}
      <h2 class="t-h3" data-split>Fragen, die uns Eltern oft stellen.</h2>
      <p class="t-body-m t-muted">Noch was offen? Ruf uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a> · Mo–Mi 16–18 &amp; 18:30–20 Uhr, Do–Fr 16–19 Uhr.</p>
      ${hand('wir beißen nicht, versprochen!', { rot: -3, cls: 'hand--static' })}
    </div>
    ${faq([
      ['Was soll mein Kind zur ersten Stunde anziehen?', 'Bequeme Kleidung, in der es sich gut bewegen kann, und saubere Turnschuhe ohne abfärbende Sohle. Mehr braucht es nicht.'],
      ['Wie läuft die Probestunde ab?', 'Ankommen, aufwärmen, erste Moves, zeigen: vier Beats, eine Stunde. Danach entscheidet ihr in Ruhe, ob die Gruppe passt.'],
      ['Darf ich beim Unterricht zuschauen?', 'Bei der Probestunde auf jeden Fall. Im regulären Training tanzen die Kinder meist lieber unter sich.'],
      ['Mein Kind ist eher schüchtern. Ist Tanzen trotzdem etwas für es?', 'Gerade dann. Niemand muss allein vortanzen, die Gruppen sind klein und das Selbstvertrauen wächst mit jeder Stunde.'],
      ['Was passiert bei verpassten Stunden?', 'Verpasste Stunden könnt ihr in Absprache in einer passenden Gruppe nachholen.'],
      ['Wird der Kurs finanziell gefördert?', 'Viele Krankenkassen bezuschussen Kinder- und Jugendkurse, außerdem sind sie mit dem Bildungspaket (BuT) kombinierbar.'],
    ], { name: 'faq-kids', variant: 'lines' })}
  </div>
</section>

${ctaSection({
  label: '06 / 06 · Probestunde',
  title: 'Die erste Stunde<br>geht auf uns.',
  text: 'Such dir oben die passende Gruppe aus, wähl einen Termin – und dein Kind steht diese Woche noch auf dem Parkett. Ohne Anruf, ohne Vertrag, ohne Risiko.',
  buttons: btn('Kostenlose Probestunde buchen', SITE.booking, { style: 'dark' }),
  stickers: sticker('free', { rot: 12, style: 'right:4%;top:-6%' }) + sticker('google', { rot: -10, style: 'left:5%;bottom:16%' }),
  handNote: hand('auf „4“ geht’s los!', { rot: -6, size: 'l', style: 'right:12%;bottom:12%' }),
})}`,
};
