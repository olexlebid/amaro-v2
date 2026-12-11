// Schülerkurse — Figma "Schülerkurse – Desktop" (35:2000) / Mobile (103:1772)
import { SITE, icon, img, btn, eyebrow, sticker, hand, price, faq, ctaSection, sectionHead, scrollCue } from '../lib.mjs';

const ACTS = [
  ['Akt 1 · Die erste Stunde', 'Schwitzige Hände, viel Gelächter.', 'Alle starten bei null. Nach der ersten Runde Grundschritt ist das Eis gebrochen.', 2],
  ['Akt 2 · Mittendrin', 'Der Discofox sitzt. Die Gruppe auch.', 'Dazwischen Discos, Mottopartys und Übungsabende – mit Leuten, die du vorher nicht kanntest.', -2],
  ['Akt 3 · Der große Abend', 'Du tanzt. Deine Eltern filmen.', 'Abschlussball oder Abiball: Du weißt genau, was du tust – und alle anderen auch.', 1],
];
const STEPS = [
  ['01', 'Stufe 1', 'Grundkurs', 'Die ersten Schritte, einfache Rhythmen, dein Einstieg in die Welt des Gesellschaftstanzes.', 'light', 2],
  ['02', 'Stufe 2', 'Fortgeschritten', 'Neue Figuren, mehr Sicherheit, mehr Style auf dem Parkett.', 'strong', -2],
  ['03', 'Stufe 3', 'Bronzekurs', 'Die Vorbereitung auf dein erstes offizielles Tanzdiplom: die Bronzeprüfung.', 'yellow', 2],
  ['04', 'Stufe 4', 'Clubtanz', 'Für alle, die weitermachen wollen: ein fester Klub für Absolventen, die regelmäßig zusammen trainieren.', 'green', -3],
];

export default {
  slug: 'schuelerkurse',
  title: 'Tanzkurse für Schüler in Hannover – Tanzschule Amaro',
  description: 'Tanzkurse für Schüler ab der 8. Klasse in Hannover-Badenstedt: Grundkurs bis Bronzediplom, Discos, Mottopartys und Abiball. Allein oder zu zweit anmelden, mit BuT kombinierbar.',
  stickyLabel: 'Jetzt Schnupperkurs sichern!',
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 07', 'Schülerkurse · ab der 8. Klasse')}
      <h1 class="t-h1 hero-page__title" data-split>Tanzen. <span class="chip t-mono hero-page__age">13–18 J.</span><br>Quatschen.<br><span class="t-accent">Erinnerungen</span><br><span class="t-accent mark" style="--mrot:-1deg">sammeln.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Tanzkurse für Schüler in Hannover-Badenstedt. Wir bringen dir moderne Tänze und Tanz-Etikette bei – in einer Gruppe mit Leuten in deinem Alter.</p>
      <div class="btns" data-reveal>${btn('Jetzt Schnupperkurs sichern!')}${btn('Infos für Eltern', '#eltern', { style: 'secondary' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>Ab der 8. Klasse · allein oder zu zweit anmelden · mit BuT kombinierbar</p>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:3deg" data-tilt>${img('schueler-discofox', 'Jugendliche tanzen Discofox im Saal', { eager: true })}</div>
      ${sticker('free', { rot: 10, style: 'right:-4%;top:-6%' })}
      <p class="bubble bubble--light" style="left:-6%;bottom:22%;--rot:4deg">${icon('users')}Wer tanzt mit wem?</p>
      <p class="bubble bubble--green" style="right:-2%;bottom:10%;--rot:-4deg">Egal – wir wechseln eh durch!</p>
      ${hand('Abiball, wir kommen!', { rot: 4, style: 'right:0;bottom:-10%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--stage ballstory" data-theme="dark">
  <div class="container">
    ${eyebrow('02 / 07', 'Die Abschlussball-Story')}
    <h2 class="t-h2 ballstory__title" data-split>Der Abend, über den ihr<br>in zehn Jahren noch redet.</h2>
    <div class="curtain" data-curtain-open>
      <figure class="curtain__media">${img('eventlocation-hall', 'Der Saal der Tanzschule Amaro als Abschlussball-Location')}<figcaption class="chip chip--light t-mono">Unser Saal · Abschlussball-Location</figcaption></figure>
      <span class="curtain__side curtain__side--l" aria-hidden="true"></span><span class="curtain__side curtain__side--r" aria-hidden="true"></span>
      ${hand('Vorhang auf.', { rot: -4, size: 'l', style: 'left:3%;bottom:8%;color:var(--text-primary)' })}
    </div>
    <ol class="acts">
      ${ACTS.map(([k, t, d, r], i) => `<li class="act${i === 2 ? ' act--yellow' : ''}" style="--rot:${r}deg" data-reveal><p class="t-mono act__kicker">${k}</p><h3 class="t-h5">${t}</h3><p class="t-body-s">${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('03 / 07', 'Kursaufbau'), 'Dein Weg<br>zum Tanzdiplom.', 'Vier Stufen, eine Gruppe, die mitwächst. Du startest bei null – und hörst auf, wann du willst. Oder gar nicht.')}
    <ol class="diploma">
      ${STEPS.map(([n, k, t, d, c, r]) => `<li class="diploma__card diploma__card--${c}" style="--rot:${r}deg" data-reveal><span class="diploma__num">${n}</span><p class="t-mono">${k}</p><h3 class="t-h5">${t}</h3><p class="t-body-s">${d}</p></li>`).join('')}
      <li class="diploma__badge t-mono" aria-hidden="true">Tanz-<br>diplom</li>
    </ol>
    <div class="diploma__foot">${hand('Bronze = dein erstes Diplom!', { rot: 3, cls: 'hand--static' })}</div>
  </div>
</section>

<section class="section section--surface">
  <div class="container events-split">
    <div>
      ${eyebrow('04 / 07', 'Schüler-Events')}
      <h2 class="t-h2" data-split>Mehr als nur<br>Unterricht.</h2>
      <p class="t-body-l t-muted events-split__lead" data-reveal>Discos, Mottopartys, Übungsabende und der große Abiball: Bei uns hört Tanzen nicht mit der letzten Kursstunde auf.</p>
      <ul class="pills-row">
        <li class="pill-tag pill-tag--green">Discos</li><li class="pill-tag pill-tag--yellow">Mottopartys</li><li class="pill-tag pill-tag--dark">Übungsabende</li><li class="pill-tag">Abiball</li>
      </ul>
    </div>
    <div class="events-split__right">
      <div class="stat stat--accent" data-stat><div class="stat__num"><span data-count="200">200</span>+</div><div class="stat__label">Kinder &amp; Jugendliche auf der Bühne</div><p class="stat__text">Shows gemeinsam mit der IGS Linden – alle zeigen, was sie gelernt haben.</p></div>
      <div class="event-empty">
        <p class="t-mono t-muted">Eventkalender</p>
        <span class="icon-circle icon-circle--yellow">${icon('calendar')}</span>
        <h3 class="t-h5">Die nächste Party steht noch nicht fest.</h3>
        <p class="t-body-s t-muted">Schau bald wieder rein oder folge uns auf Instagram.</p>
        ${btn('Instagram', 'https://www.instagram.com/', { style: 'secondary', icon: 'arrow-right', cls: 'btn--sm' })}
      </div>
    </div>
  </div>
</section>

<section class="section" id="eltern">
  <div class="container">
    ${sectionHead(eyebrow('05 / 07', 'Für Eltern'), 'Zwei Wege,<br>ein Kurs.', 'Hier sprechen wir mit Mama und Papa: klare Bedingungen, keine Kündigungsfallen, kein Kleingedrucktes.')}
    <div class="parents">
      ${price({ title: 'Schülerkurs Komplett', sub: 'einmalig · kompletter Kurs', amount: '149 €*', text: 'Ein Kurs, ein Preis, ein Ende. Du zahlst einmal und musst nichts kündigen – der Kurs endet mit dem letzten Termin.', cta: 'Preise &amp; Termine', href: 'kursplan.html', rec: true, badge: 'Kein Kündigen nötig' })}
      ${price({ title: 'Schülerkurs Flex', sub: 'monatlich · nach der Grundlaufzeit', amount: '39 €*', text: 'Monatlich flexibel: Nach der Grundlaufzeit entscheidest du jeden Monat neu – weitermachen oder aufhören.', cta: 'Preise &amp; Termine', href: 'kursplan.html' })}
      <ul class="parents__facts">
        ${[['users', 'Allein anmelden? Klar.', 'Wir sorgen im Kurs für einen fairen Wechsel der Partner.'], ['sparkle', 'Tanz-Etikette inklusive', 'Vom Auffordern bis zum Abiball-Walzer.'], ['check', 'Mit BuT kombinierbar', 'Sprecht uns bei der Anmeldung einfach darauf an.']].map(([ic, t, d]) => `<li data-reveal><span class="icon-circle icon-circle--cta">${icon(ic)}</span><div><h3 class="t-h6">${t}</h3><p class="t-caption t-muted">${d}</p></div></li>`).join('')}
      </ul>
    </div>
    <p class="t-caption t-muted section-foot">*Platzhalter-Preis · „Komplett“ und „Flex“ sind Arbeitstitel, finale Tarifnamen und Preise folgen.</p>
  </div>
</section>

<section class="section faq-section section--surface">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('06 / 07', 'Schüler- &amp; Eltern-FAQ')}
      <h2 class="t-h3" data-split>Fragen, die uns Schüler und Eltern oft stellen</h2>
      <p class="t-body-s t-muted">Noch was offen? Ruf uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a> oder schreib an <a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a>.</p>
      ${hand('niemand hat einen Vorsprung!', { rot: -3, cls: 'hand--static' })}
    </div>
    ${faq([
      ['Muss ich mit einem Partner oder einer Partnerin kommen?', 'Nein, du kannst dich auch allein anmelden. Wir sorgen während des Kurses für einen fairen Wechsel der Partner.'],
      ['Was zieht man zum Abiball an?', 'Anzug oder Kleid – und Schuhe mit glatter Sohle, in denen du gut drehen kannst. Wir geben dir vorher Tipps im Kurs.'],
      ['Ich habe noch nie getanzt. Passt der Kurs trotzdem zu mir?', 'Ja. Im Grundkurs starten alle bei null, niemand hat einen Vorsprung.'],
      ['Ist der Kurs mit dem Bildungspaket (BuT) kombinierbar?', 'Ja. Sprecht uns bei der Anmeldung einfach darauf an, wir helfen beim Antrag.'],
    ], { name: 'faq-schueler', variant: 'lines' })}
  </div>
</section>

${ctaSection({
  label: '07 / 07 · Schnupperkurs',
  variant: 'h1',
  title: 'Bereit für deinen',
  accent: 'ersten Tanzabend?',
  text: 'Schnupperkurs sichern, Leute kennenlernen – und in ein paar Wochen bewegst du dich ganz selbstverständlich über den Boden.',
  count: [5, 6, 7, 8],
  buttons: btn('Jetzt Schnupperkurs sichern!', SITE.booking, { style: 'dark' }),
  stickers: sticker('google', { rot: -12, style: 'left:4%;bottom:10%' }) + sticker('free', { rot: 10, style: 'right:4%;top:40%' }),
  handNote: hand('bring deine Leute mit!', { rot: -4, size: 'l', style: 'right:14%;bottom:4%' }),
})}`,
};
