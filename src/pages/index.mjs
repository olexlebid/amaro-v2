// Startseite — Figma "Home – Desktop" (11:2) / "Home – Mobile" (78:2)
import { SITE, icon, img, btn, eyebrow, sticker, hand, tag, scrollCue, stat, faq, testimonial, sectionHead } from '../lib.mjs';

const AGES = [
  { id: '3-5', label: '3–5 J.', title: 'Kindertanz', age: '3–5 J.', text: 'Hüpfen, drehen, in Rollen schlüpfen: Hier lernen die Kleinsten spielerisch, was ihr Körper alles kann. Motorik, Rhythmus und Fantasie wachsen ganz nebenbei.', when: 'Fr 15:00', trainer: 'ADTV-Team', price: 'ab 39 € / Monat*', image: 'kindertanz-scarves', href: 'kindertanz-hip-hop.html' },
  { id: '6-9', label: '6–9 J.', title: 'Hip-Hop Mini Kids', age: '6–9 J.', text: 'Die ersten Grooves, einfache Choreografien und jede Menge Energie. Hier lernen Kinder die Basics des Streetdance und merken schnell: Zusammen tanzen macht doppelt so viel Spaß wie allein vorm Bildschirm.', when: 'Do 16:45 · Fr 16:30', trainer: 'Samir Khan', price: 'ab 39 € / Monat*', image: 'kids-cypher', href: 'hip-hop-mini-kids.html' },
  { id: '10-12', label: '10–12 J.', title: 'Hip-Hop Kids', age: '10–12 J.', text: 'Jetzt wird’s ernst, aber auf die gute Art. Die Choreos werden anspruchsvoller, das Team wächst zusammen und die ersten Auftritte stehen an.', when: 'Mi 15:30 · Do 17:00', trainer: 'ADTV-Team', price: 'ab 39 € / Monat*', image: 'stage-crew-competition', href: 'kindertanz-hip-hop.html' },
  { id: '13-18', label: '13–18 J.', title: 'Hip-Hop Teens', age: '13–18 J.', text: 'Dein Style. Deine Crew. Kraftvoller Streetdance, eigene Moves, Shows und Battles. Wer will, trainiert Richtung Wettkampf – wer einfach tanzen will, tanzt einfach.', when: 'Fr 18:00', trainer: 'ADTV-Team', price: 'ab 39 € / Monat*', image: 'hero-crew-jump', href: 'kindertanz-hip-hop.html' },
  { id: 'adults', label: 'Erwachsene', title: 'Hip-Hop Adults', age: 'ab 18 J.', text: 'Hip-Hop Adult & Hip-Hop Classic – nie zu spät für den ersten Groove. Feierabend, Musik an, Kopf aus.', when: 'Mo 19:00 · Do 19:30', trainer: 'ADTV-Team', price: 'ab 39 € / Monat*', image: 'coach-silhouette', href: 'kursplan.html' },
  { id: 'paare', label: 'Paare', title: 'Gesellschaftstanz', age: 'Paare', text: 'Euer perfektes Date, jede Woche neu: Standard und Latein vom ersten Schritt bis zum festen Tanzabend – in einer Atmosphäre, in der ihr euch sofort wohlfühlt.', when: 'Mo–Do ab 19:00', trainer: 'Martin Priebe', price: 'ab 149 € / Paar*', image: 'couple-ballroom-evening', href: 'gesellschaftstanz.html' },
];

const PROGRAMS = [
  ['01 · ab 3 Jahren', 'Kindertanz &amp; Hip-Hop', 'Mini Kids · Kids · Junioren', 'kids-cypher', 'Kinder im Kreis feuern einen Breakdancer an', 'kindertanz-hip-hop.html', -3, 'Hip-Hop'],
  ['02 · Teams &amp; Wettkampf', 'Masterclass', 'Intensives · Castings · Teams', 'stage-crew-competition', 'Hip-Hop-Crew im Bühnenlicht', 'masterclass.html', 4, 'Teams'],
  ['03 · Für Paare', 'Hochzeitstanz', 'Crashkurs · Privatstunden', 'wedding-first-dance', 'Brautpaar beim ersten Tanz unter Lichterketten', 'hochzeitstanz.html', -2, 'Walzer'],
  ['04 · Jede Woche ein Date', 'Gesellschaftstanz', 'Standard · Latein · Club', 'couple-ballroom-evening', 'Lachendes Paar tanzt im Ballsaal', 'gesellschaftstanz.html', 5, 'Discofox'],
  ['05 · Ab der 8. Klasse', 'Schülerkurse', 'Grundkurs · Bronze · Abiball', 'schueler-discofox', 'Jugendliche tanzen Discofox', 'schuelerkurse.html', -4, 'Abiball'],
];

const REVIEWS = [
  ['„Wir haben unseren Hochzeitstanz bei Martin gelernt und möchten uns von Herzen bedanken. Er ist ein wirklich großartiger Tanzlehrer.“', 'LM', 'Lisa M.', 'Hochzeitstanz · Google'],
  ['„Bei der Tanzschule Amaro haben wir nicht nur Spaß beim Tanzen, wir haben auch viele neue Freunde kennengelernt!“', 'AA', 'Annalena &amp; Amelie', 'Hip-Hop · Google'],
  ['„Spaß steht natürlich an erster Stelle – aber meine Tochter ist selbstsicherer und mutiger durch das Tanzen geworden. Danke!“', 'NE', 'Nicole &amp; Emilie', 'Kindertanz · Google'],
  ['„Hervorragende Tanzschule! Die Tanzschule Amaro hat in Hannover einen Ruf, der in nichts nachsteht.“', 'YD', 'Yu D.', 'Hip-Hop · Google'],
];

const GALLERY = [
  ['kindertanz-scarves', 'Kinder tanzen mit bunten Tüchern'],
  ['stage-crew-competition', 'Crew auf der Wettkampfbühne'],
  ['wedding-first-dance', 'Erster Tanz eines Brautpaars'],
  ['couple-ballroom-evening', 'Paar beim Gesellschaftstanz'],
  ['schueler-discofox', 'Schülerkurs beim Discofox'],
  ['kids-cypher', 'Kids Cypher im Saal'],
  ['hero-crew-jump', 'Hip-Hop-Gruppe springt im Saal'],
];

const reviewRow = (list, dir) => `
  <div class="marquee" data-marquee="${dir}">
    <div class="marquee__track">
      ${[0, 1].map((k) => `<div class="marquee__group"${k ? ' aria-hidden="true"' : ''}>${list.map((r, i) => testimonial(r[0], r[1], r[2], r[3], i % 2 ? 1 : -1)).join('')}</div>`).join('')}
    </div>
  </div>`;

export default {
  slug: 'index',
  title: 'Tanzschule Amaro Hannover – Kindertanz, Hip-Hop, Paartanz & Hochzeitstanz',
  description: 'ADTV-Tanzschule Amaro in Hannover-Badenstedt seit 2006: Kindertanz, Hip-Hop, Masterclass, Hochzeitstanz, Gesellschaftstanz und Schülerkurse. 2 Probestunden gratis.',
  body: `
<!-- 01 Hero – Wordmark-Bühne (M02) -->
<section class="hero-home" data-hero-home>
  <h1 class="visually-hidden">Tanzschule Amaro – Willkommen in unserer Tanzfamilie</h1>
  <div class="hero-home__stage">
    <div class="hero-home__wordmark" data-wordmark>
      <video class="hero-home__video" autoplay muted loop playsinline preload="auto" poster="video/amaro-reel-poster.jpg" data-hero-video aria-hidden="true">
        <source src="video/amaro-reel.webm" type="video/webm">
        <source src="video/amaro-reel.mp4" type="video/mp4">
      </video>
    </div>
    <div class="poster hero-home__dancer" style="--rot:-5deg" data-tilt data-parallax="-60">${img('cutout-dancer-hoodie', 'Tänzer im grünen Hoodie im Sprung', { eager: true })}</div>
    ${sticker('champion', { rot: -14, style: 'left:2.8%;top:51.5%' })}
    ${sticker('google', { rot: 10, style: 'left:76.4%;top:54.5%' })}
    <div class="hero-home__note">
      <svg class="scribble hero-home__arrow" viewBox="0 0 100 40" aria-hidden="true" data-draw><path d="M2 36 C 30 28, 60 18, 96 6"/></svg>
      ${hand('das bist bald du!', { rot: -6, size: 'l', cls: 'hand--static' })}
    </div>
  </div>
  <div class="container hero-home__bottom">
    <div>
      ${eyebrow('01 / 08', 'ADTV-Tanzschule · Hannover-Badenstedt · seit 2006')}
      <p class="t-h2 hero-home__title" data-split aria-hidden="true">Willkommen in<br>unserer Tanzfamilie.</p>
    </div>
    <div class="hero-home__ctas">
      <div class="btns">${btn('Kurs finden', '#alter', { style: 'secondary' })}${btn('Kostenlose Probestunde')}</div>
      <p class="t-caption t-muted">2 Probestunden gratis · keine Vertragsbindung bei den Kleinsten</p>
    </div>
  </div>
  <button class="video-toggle" type="button" data-video-toggle aria-label="Video pausieren">${icon('pause')}</button>
  ${scrollCue()}
</section>

<!-- 02 Altersnavigator -->
<section class="section age-nav" id="alter">
  <div class="container">
    ${sectionHead(eyebrow('02 / 08', 'Wie alt ist dein Kind? Oder du?'), 'Für jedes Alter<br>der richtige Takt.', 'Wähl das Alter, wir zeigen dir sofort Gruppe, Tag und Uhrzeit. Ohne Anruf, ohne Suchen.')}
    <div class="beat-ruler" role="group" aria-label="Alter wählen" data-age-ruler>
      <div class="beat-ruler__line" aria-hidden="true"><span data-ruler-fill></span></div>
      ${AGES.map((a, i) => `<div class="beat-ruler__stop"><span class="beat-ruler__tick" aria-hidden="true"></span>${tag(a.label, { selected: i === 1, attrs: `data-age="${a.id}"` })}</div>`).join('')}
    </div>
    <div class="age-nav__card" data-age-card aria-live="polite"></div>
    <script type="application/json" data-age-data>${JSON.stringify(AGES)}</script>
    <p class="t-caption t-muted age-nav__foot">*Platzhalter-Preis · Zeiten sind Beispielzeiten, der Live-Plan folgt.</p>
  </div>
</section>

<!-- 03 Manifest (M04 Ink-Fill) -->
<section class="section manifesto" data-manifesto>
  <div class="container">
    <div class="manifesto__eb">${eyebrow('03 / 08', 'Das ist Amaro')}</div>
    <p class="manifesto__text t-h3" data-ink>
      Bei uns tauscht dein Kind <span class="pill" data-pill>${img('kindertanz-scarves', '')}</span> Bildschirmzeit gegen Bühnenzeit – mit viel Spaß, ein bisschen Ehrgeiz <span class="pill" data-pill>${img('feet-sneaker-ballroom', '')}</span> und Trainern, die selbst schon auf <span class="pill" data-pill>${img('trophies-spotlight', '')}</span> internationalen Parketts standen.
    </p>
    <p class="manifesto__sig t-hand-m">— Martin &amp; Romeleen Priebe, Gründer</p>
  </div>
</section>

<!-- 04 Programme – Pinned Poster Track (M05) -->
<section class="section track-section" data-track>
  <div class="track-section__ghost t-mega" aria-hidden="true" data-ghost>${PROGRAMS.map((p, i) => `<span${i === 0 ? ' class="is-on"' : ''}>${p[7]}</span>`).join('')}</div>
  <div class="container">
    <div class="track-section__head">
      <div>${eyebrow('04 / 08', 'Tanzangebot')}<h2 class="t-h2" data-split>Fünf Wege<br>aufs Parkett.</h2></div>
      <p class="track-section__counter" aria-hidden="true"><span class="t-h3" data-track-count>01</span><span class="t-h5 t-muted"> / 05</span></p>
    </div>
    <div class="track-section__progress" aria-hidden="true"><span data-track-progress></span></div>
  </div>
  <div class="track" data-track-viewport>
    <ul class="track__list" data-track-list>
      ${PROGRAMS.map(([k, t, s, im, alt, href, rot]) => `<li><a class="pcard" href="${href}" style="--rot:${rot}deg" data-tilt data-cursor="Ansehen">
        <div class="pcard__media">${img(im, alt)}</div>
        <div class="pcard__body"><p class="pcard__kicker t-mono">${k}</p><h3 class="pcard__title">${t}</h3><div class="pcard__foot"><span>${s}</span><span class="pcard__arrow">${icon('arrow-up-right')}</span></div></div>
      </a></li>`).join('')}
    </ul>
  </div>
  <div class="container"><p class="track-section__hint t-mono">Scroll oder ziehen ${icon('arrow-right')}</p></div>
</section>

<!-- 05 Bühne – Erfolge (dark) -->
<section class="section section--stage stage-bento" data-theme="dark" data-curtain>
  <div class="container">
    ${sectionHead(eyebrow('05 / 08', 'Schule der Champions'), 'Pokale im Regal.<br>Familie im Saal.', 'Seit 2006 steht in Badenstedt jede Woche dieselbe Fläche bereit. Vierjährige im Kindertanz, Jugendliche auf dem Weg zur Meisterschaft, Paare drei Wochen vor der Hochzeit.', { cls: 't-h1' })}
    <div class="bento">
      <figure class="bento__img bento__img--trophy" data-clip>${img('trophies-spotlight', 'Pokale und Medaillen im Spotlight')}<figcaption class="chip t-mono">Pokal-Regal, Saal 1</figcaption></figure>
      ${stat('18×', 'Deutscher Meister', 'Hip-Hop-Teams unter Choreograf Samir Khan, Bundesfinale „Tanzen in der Schule“', 'accent')}
      ${stat('2×', 'Bronze bei der EM', 'Ekaterina Draganova, Standard &amp; Latein', 'stage')}
      ${stat('20+', 'Jahre Erfahrung', 'Martin Priebe unterrichtet seit über 20 Jahren nach ADTV-Standard', 'stage')}
      ${stat('Seoul', '1MILLION Masterclass', 'Weiterbildung im legendären Studio, jeden Sommer', 'light')}
      <a class="bento__img bento__img--video" href="mediathek.html#reel" data-cursor="Ansehen">${img('stage-crew-competition', 'Tänzer der Wettkampf-Crew auf der Bühne')}<span class="play">${icon('play')}</span><span class="visually-hidden">Bühnen-Video in der Mediathek ansehen</span></a>
    </div>
    <ul class="cloud" aria-label="Turniere, Orte und Crews">
      ${[['Bundesfinale', 1], ['Frankfurt'], ['Norddeutsche Meisterschaft'], ['IDO', 1], ['TAF Germany'], ['Europameisterschaft'], ['Seoul', 1], ['Hannover'], ['Whazz up'], ['Bionic', 1], ['Sharksbite'], ['The Boss']].map(([w, big]) => `<li class="${big ? 't-h3' : 't-h5 cloud__small'}" data-cloud>${w}</li>`).join('')}
    </ul>
  </div>
</section>

<!-- 06 Team – Das Team seid Ihr -->
<section class="section team-teaser">
  <div class="container team-teaser__grid">
    <div class="team-teaser__text">
      ${eyebrow('06 / 08', 'Über uns')}
      <h2 class="t-h1 team-teaser__title" data-split>Das Team<br>seid <span class="circled">Ihr.<svg class="scribble" viewBox="0 0 200 110" aria-hidden="true" data-draw><path d="M150 18 C 110 2, 30 8, 12 48 C -2 82, 60 104, 120 98 C 178 92, 196 60, 186 36 C 178 18, 150 10, 120 14"/></svg></span></h2>
      <p class="t-body-l t-muted" data-reveal>Diesen Satz meinen wir ernst. Martin und Romeleen Priebe führen die Schule, 13 Trainerinnen und Trainer stehen jede Woche im Saal. Aber die Atmosphäre macht ihr: Kinder, Eltern, Paare und Teams.</p>
      <div class="btns">${btn('Unser Team', 'team.html', { style: 'dark' })}</div>
    </div>
    <div class="collage" aria-hidden="true">
      <div class="poster poster--frame collage__a" style="--rot:-6deg" data-parallax="-40">${img('kindertanz-scarves', '')}</div>
      <div class="poster poster--frame collage__b" style="--rot:5deg" data-parallax="-90">${img('coach-silhouette', '')}</div>
      <div class="poster poster--frame collage__c" style="--rot:3deg" data-parallax="-20">${img('feet-sneaker-ballroom', '')}</div>
      <div class="collage__tag t-label" style="--rot:-8deg" data-sticker>13 Trainer · 1 Familie</div>
    </div>
  </div>
</section>

<!-- 07 Galerie – 3D-Zylinder (three.js) -->
<section class="section gallery3d" data-gallery3d>
  <div class="container gallery3d__head">
    ${eyebrow('07 / 08', 'Galerie')}
    <h2 class="t-h3" data-split>So sieht ein Dienstag bei uns aus.</h2>
  </div>
  <div class="gallery3d__stage" data-cursor="Ziehen">
    <canvas class="gallery3d__canvas" data-gallery-canvas aria-hidden="true"></canvas>
    <ul class="gallery3d__fallback" data-gallery-fallback>
      ${GALLERY.map(([n, a]) => `<li>${img(n, a)}</li>`).join('')}
    </ul>
  </div>
  <div class="container gallery3d__foot">
    <a class="textlink gallery3d__ig" href="mediathek.html">${icon('instagram')} Auf Instagram folgen</a>
  </div>
</section>

<!-- 08 Kundenstimmen – Marquee (M09) -->
<section class="section reviews">
  <div class="container reviews__head">
    <div>${eyebrow('08 / 08', 'Kundenstimmen')}<h2 class="t-h2" data-split>4,8 von 5. Sagen nicht wir.</h2></div>
    <a class="reviews__google" href="https://www.google.com/maps/search/Tanzschule+Amaro+Hannover" rel="noopener"><span class="reviews__stars" aria-hidden="true">${icon('star').repeat(5)}</span>Alle Bewertungen auf Google ${icon('arrow-up-right')}</a>
  </div>
  ${reviewRow(REVIEWS, 'right')}
  ${reviewRow([REVIEWS[2], REVIEWS[3], REVIEWS[0], REVIEWS[1]], 'left')}
</section>

<!-- Zähl einmal mit – Press & Hold (M10) -->
<section class="section section--cta hold" data-hold>
  <div class="container hold__inner">
    <div class="hold__copy" data-hold-copy>
      <p class="t-mono">Mitmachen</p>
      <h2 class="t-display" data-split>Zähl einmal mit.</h2>
      <p class="t-body-l">Der erste Schritt ist der schwerste. Halte gedrückt – wir zählen dich ein.</p>
    </div>
    <div class="hold__control">
      <button class="hold__btn" type="button" data-hold-btn aria-describedby="hold-help">
        <svg class="hold__ring" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="104" class="hold__track"/><circle cx="110" cy="110" r="104" class="hold__fill" data-hold-ring/></svg>
        <span class="hold__num t-display" data-hold-num aria-hidden="true">5</span>
        <span class="hold__label t-mono">Gedrückt halten</span>
      </button>
      <p id="hold-help" class="visually-hidden">Halte die Taste gedrückt oder drücke Leertaste, bis 8 gezählt ist. Danach öffnet sich die Anmeldung.</p>
      <div class="hold__beats countin" aria-hidden="true" data-hold-beats><span>5</span><span>6</span><span>7</span><span>8</span></div>
    </div>
    <div class="hold__done" data-hold-done hidden>
      <p class="t-mono">Eingezählt!</p>
      <h2 class="t-h1">Auf die Acht – du bist dabei.</h2>
      <p class="t-body-l">Such dir jetzt deine Gruppe aus. Die ersten zwei Probestunden gehen auf uns.</p>
      <div class="btns">${btn('Probestunde wählen', SITE.booking, { style: 'dark' })}${btn('Kursplan ansehen', 'kursplan.html', { style: 'secondary' })}</div>
    </div>
    ${sticker('free', { rot: 12, style: 'right:-2%;top:-14%' })}
    <p class="hold__alt t-body-s">Lieber klassisch? <a class="t-link-dark" href="${SITE.booking}">Formular öffnen →</a></p>
  </div>
  <canvas class="confetti" data-confetti aria-hidden="true"></canvas>
</section>

<!-- FAQ -->
<section class="section faq-section">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('FAQ', 'Häufige Fragen')}
      <h2 class="t-h2" data-split>Noch Fragen?</h2>
      <p class="t-body-m t-muted">Oder schreib uns direkt auf WhatsApp – wir antworten meist am selben Tag.</p>
      <div class="btns">${btn('WhatsApp öffnen', SITE.whatsapp, { style: 'secondary', icon: 'whatsapp' })}</div>
    </div>
    ${faq([
      ['Was soll ich zur ersten Probestunde anziehen?', 'Bequeme Kleidung und Sportschuhe reichen völlig. Für Kinder empfehlen wir Turnschuhe ohne dunkle Sohle, die den Boden nicht markieren.'],
      ['Dürfen Eltern beim Unterricht zuschauen?', 'Bei der Probestunde darfst du gern zuschauen. Danach tanzen die Kinder meist lieber unter sich – das macht sie mutiger.'],
      ['Brauche ich für den Paartanzkurs einen festen Partner?', 'Für Paarkurse meldet ihr euch zu zweit an. Schülerkurse kannst du auch allein buchen – wir sorgen für einen fairen Partnerwechsel.'],
      ['Wie läuft die Anmeldung ab?', 'Gruppe aussuchen, Probestunde wählen, vorbeikommen. Wenn es passt, meldest du dich direkt bei uns im Büro oder online an.'],
      ['Sind die Kurse mit dem Bildungspaket (BuT) kombinierbar?', 'Ja, unsere Kinder- und Jugendkurse sind mit dem Bildungspaket kombinierbar. Sprich uns bei der Anmeldung einfach darauf an.'],
    ], { name: 'faq-home' })}
  </div>
</section>`,
  extraScripts: '<script type="module" src="js/gallery3d.min.js"></script>',
};
