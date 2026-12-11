// Masterclass & Teams — fully dark page. Figma 24:1123 / 90:949
import { SITE, icon, img, btn, eyebrow, sticker, hand, stat, faq, sectionHead } from '../lib.mjs';

const REEL = [
  ['stage-crew-competition', 'Bundesfinale · Frankfurt', 'Auf die Bühne, alles geben.', -3, true],
  ['hero-crew-jump', 'Training · Saal 1', 'Jede Woche. Jede Zählzeit.', 2],
  ['kids-cypher', 'Cypher · Nachwuchs', 'Hier fängt jede Crew an.', -2],
  ['trophies-spotlight', 'Backstage · Pokale', '18× Deutscher Meister.', 3],
  ['coach-silhouette', 'Coaching · Feedback', 'Feedback, bis es sitzt.', -1],
];
const EVENTS = [
  ['SA', 'Choreo Intensive', 'Gastchoreograf:in folgt · Saal 1', '35 €*'],
  ['SO', 'Hip-Hop Foundations', 'Coach-Team Amaro · Saal 1', '29 €*'],
  ['SA', 'Battle Prep', 'Coach-Team Amaro · Saal 1', '35 €*'],
];
const STEPS = [
  ['Bewerbung schicken', 'Zwei Sätze zu dir, gern ein Video-Link.'],
  ['Casting-Termin', 'Wir melden uns mit dem nächsten Termin.'],
  ['Probetraining mit der Crew', 'Musikalität, Lerntempo, Einsatz – mehr zählt nicht.'],
  ['Willkommen im Team', 'Ab jetzt verbindlich dabei, 2–3× pro Woche.'],
];

export default {
  slug: 'masterclass',
  dark: true,
  title: 'Masterclass & Hip-Hop-Teams in Hannover – Tanzschule Amaro',
  description: 'Intensivtraining, Wettkampf-Choreografien und Coaches mit Titeln: 18× Deutscher Meister, Bronze bei der EM. Offene Masterclasses und Casting für die Teams.',
  stickyLabel: 'Fürs Team bewerben',
  stickyHref: '#casting',
  body: `
<section class="hero-page hero-page--dark hero-page--mc" data-theme="dark" data-hero>
  <div class="container hero-page__grid">
    <div class="hero-page__copy">
      ${eyebrow('01 / 08', 'Masterclass · Teams · Wettkampf')}
      <h1 class="t-h1 hero-page__title" data-split>Hier endet das Hobby.<br><span class="t-accent hero-page__green">Hier beginnt das Team.</span></h1>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Intensivtraining, Choreografien auf Wettkampfniveau und Coaches, die selbst auf dem Siegertreppchen standen: 18× Deutscher Meister, Bronze bei der Europameisterschaft.</p>
      <div class="btns" data-reveal>${btn('Aktuelle Masterclasses', '#termine')}${btn('Fürs Team bewerben', '#casting', { style: 'on-dark' })}</div>
      <p class="t-mono t-muted hero-page__note" data-reveal>Kein Vitamin B · nur dein Können</p>
    </div>
    <div class="hero-page__visual hero-page__visual--single">
      <div class="poster hero-page__p1" style="--rot:-3deg" data-tilt>${img('stage-crew-competition', 'Hip-Hop-Crew auf der Bühne im grünen Spotlight', { eager: true })}</div>
      ${sticker('champion', { rot: -12, style: 'left:-8%;bottom:8%' })}
      ${hand('dein Name auf dem nächsten Pokal?', { rot: -4, style: 'right:0;bottom:-12%' })}
    </div>
  </div>
</section>

<section class="section" data-theme="dark">
  <div class="container">
    ${sectionHead(eyebrow('02 / 08', 'Dein Einstieg'), 'Zwei Wege rein.<br>Beide über den Tanzboden.')}
    <div class="paths">
      <article class="path-card" data-reveal>
        <div class="path-card__media" data-clip>${img('hero-crew-jump', 'Teilnehmende einer offenen Masterclass springen im Saal')}</div>
        <p class="t-mono path-card__kicker">Weg 01 · Offen für alle</p>
        <h3 class="t-h3">Offene Masterclasses</h3>
        <p class="t-body-m t-muted">Intensivworkshops mit unseren Coaches und Gastchoreograf:innen. Perfekt, um dein Level zu testen und neue Styles mitzunehmen.</p>
        <ul class="checks">${['Ein Termin, ein Ticket', 'Keine Mitgliedschaft nötig', 'Neue Styles, neue Leute'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        ${btn('Masterclasses ansehen', '#termine')}
      </article>
      <article class="path-card" data-reveal>
        <div class="path-card__media" data-clip>${img('coach-silhouette', 'Silhouette einer Tänzerin vor dem Fenster')}</div>
        <p class="t-mono path-card__kicker">Weg 02 · Übers Casting</p>
        <h3 class="t-h3">Die Teams</h3>
        <p class="t-body-m t-muted">Unsere Wettkampfformationen trainieren zwei- bis dreimal pro Woche und bereiten sich auf Turniere wie das Bundesfinale „Tanzen in der Schule“ vor.</p>
        <ul class="checks">${['2–3× Training pro Woche', 'Turniere &amp; Shows', 'Einstieg nur übers Casting'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
        ${btn('Fürs Team bewerben', '#casting', { style: 'on-dark' })}
      </article>
    </div>
  </div>
</section>

<section class="section track-section track-section--dark" data-theme="dark" data-track>
  <div class="track-section__ghost t-mega" aria-hidden="true" data-ghost><span class="is-on">Ungefiltert.</span></div>
  <div class="container">
    <div class="track-section__head">
      <div>${eyebrow('03 / 08', 'Crew-Reel')}<h2 class="t-h2" data-split>Sieh selbst,<br>worüber wir reden.</h2><p class="t-body-l t-muted">Auftritte, Turniere, Backstage. Ungefiltert.</p></div>
      <p class="track-section__counter" aria-hidden="true"><span class="t-h3" data-track-count>01</span><span class="t-h6 t-muted"> / 05</span></p>
    </div>
    <div class="track-section__progress" aria-hidden="true"><span data-track-progress></span></div>
  </div>
  <div class="track" data-track-viewport>
    <ul class="track__list" data-track-list>
      ${REEL.map(([im, k, t, r, consent]) => `<li><article class="reel-card" style="--rot:${r}deg" data-tilt>
        ${img(im, t.replace(/\.$/, ''))}
        <div class="reel-card__cap"><p class="t-mono">${k}</p><h3 class="t-h6">${t}</h3></div>
        ${consent
          ? `<div class="reel-card__consent">${btn('Video laden', '', { tagName: 'button', icon: 'play', attrs: 'type="button" data-consent-video' })}<p class="t-caption">Beim Klick werden Daten an YouTube übertragen.</p></div>`
          : `<button class="play reel-card__play" type="button" aria-label="Video „${t}“ abspielen" data-reel-play>${icon('play')}</button>`}
      </article></li>`).join('')}
    </ul>
  </div>
  <div class="container"><p class="track-section__hint t-mono">Scrollen oder ziehen ${icon('arrow-right')}</p></div>
</section>

<section class="section" data-theme="dark">
  <div class="container">
    ${sectionHead(eyebrow('04 / 08', 'Die Bilanz'), 'Zahlen, die man<br>nicht wegtanzt.', 'Trainier mit denen, die schon gewonnen haben. Platz 1 &amp; 4 beim Bundesfinale „Tanzen in der Schule“ in Frankfurt – mit den Teams von Choreograf Samir Khan.')}
    <div class="stats stats--4">
      ${stat('18×', 'Deutscher Meister', 'Hip-Hop-Teams der Tanzschule Amaro', 'accent')}
      ${stat('20+', 'Jahre Erfahrung', 'ADTV-Standard seit 2006 in Badenstedt', 'stage')}
      ${stat('EM', 'Bronze bei der EM', 'Hip-Hop-Formation, Europameisterschaft', 'stage')}
      ${stat('2–3×', 'Training pro Woche', 'auf Wettkampfniveau, vor Turnieren öfter', 'light')}
    </div>
    <ul class="cloud" aria-label="Turniere">${[['Bundesfinale', 't-h3'], ['Frankfurt', 't-h5'], ['Europameisterschaft', 't-h4'], ['Norddeutsche Meisterschaft', 't-h5']].map(([w, c]) => `<li class="${c}${c === 't-h5' ? ' cloud__small' : ''}" data-cloud>${w}</li>`).join('')}</ul>
  </div>
</section>

<section class="section" id="termine" data-theme="dark">
  <div class="container">
    ${sectionHead(eyebrow('05 / 08', 'Termine'), 'Nächste Masterclasses.', 'Plätze sind begrenzt, Tickets gibt’s direkt hier. Wer zuerst bucht, tanzt.')}
    <div class="events">
      ${EVENTS.map(([d, t, m, p]) => `<article class="event-card" data-reveal>
        <div class="event-card__date"><span class="event-card__badge"><span class="t-mono">${d}</span><span class="t-h6">TT.MM.</span></span><span class="t-mono t-muted">Beispiel-Termin</span></div>
        <h3 class="t-h4">${t}</h3>
        <p class="event-card__meta t-body-s t-muted">${icon('users')}${m}</p>
        <div class="event-card__foot"><span class="t-h5">${p}</span>${btn('Ticket sichern', SITE.booking, { cls: 'btn--sm' })}</div>
      </article>`).join('')}
    </div>
    <div class="empty-inline">
      <span class="icon-circle icon-circle--stage">${icon('calendar')}</span>
      <div><p class="t-mono t-muted">Falls gerade nichts geplant ist</p><p class="t-body-m">Gerade ist keine offene Masterclass geplant? Folge uns auf Instagram oder bewirb dich direkt fürs Team – dann verpasst du nichts.</p></div>
      ${btn('Auf Instagram folgen', 'https://www.instagram.com/', { style: 'on-dark', icon: 'instagram' })}
    </div>
    <p class="t-caption t-muted section-foot">*Platzhalter-Preis · Termine kommen live aus Nimbus/CMS.</p>
  </div>
</section>

<section class="section" id="casting" data-theme="dark">
  <div class="container casting">
    <div class="casting__left">
      ${eyebrow('06 / 08', 'Casting')}
      <h2 class="t-h2" data-split>Du willst ins Team?<br>Zeig’s uns.</h2>
      <p class="t-body-l t-muted">Wir suchen keine fertigen Profis. Wir suchen Leute, die einmal öfter aufstehen, als sie hinfallen. Alter, Style und Vorerfahrung sind zweitrangig – Trainingsbereitschaft nicht.</p>
      <ol class="steps" data-steps>
        ${STEPS.map(([t, d], i) => `<li class="steps__item"><span class="steps__dot t-h6">${i + 1}</span><div><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></div></li>`).join('')}
      </ol>
      <div class="member" id="mitglieder">
        <div><h3 class="t-h5">Schon im Team?</h3><p class="t-body-s t-muted">Trainingsvideos, Turnierpläne, Elternformulare und Extra-Proben im Mitgliederbereich.</p></div>
        ${btn('Zum Mitgliederportal', '#mitglieder', { style: 'on-dark', attrs: 'aria-disabled="true" title="Mitgliederportal folgt"' })}
      </div>
    </div>
    <form class="form-card form-card--dark" data-form novalidate aria-labelledby="casting-title">
      <p class="t-label" id="casting-title">Bewerbung zum Casting</p>
      <div class="field"><label class="field__label" for="c-name">Name</label><input class="field__input" id="c-name" name="name" required autocomplete="name" placeholder="Vor- und Nachname"><p class="field__help" data-error-text="Bitte gib deinen Namen ein."></p></div>
      <div class="field"><label class="field__label" for="c-age">Alter</label><input class="field__input" id="c-age" name="alter" required inputmode="numeric" pattern="[0-9]{1,2}" placeholder="z. B. 17"><p class="field__help" data-error-text="Bitte gib dein Alter als Zahl ein."></p></div>
      <div class="field"><label class="field__label" for="c-ig">Instagram / TikTok (optional)</label><input class="field__input" id="c-ig" name="social" placeholder="@dein_handle"><p class="field__help">Damit wir sehen, wie du dich bewegst.</p></div>
      <div class="field"><label class="field__label" for="c-exp">Tanzerfahrung in 2 Sätzen</label><textarea class="field__input" id="c-exp" name="erfahrung" required placeholder="Seit wann, welcher Style, welche Crew?"></textarea><p class="field__help" data-error-text="Erzähl uns kurz von dir."></p></div>
      <div class="field"><label class="field__label" for="c-video">Video-Link (optional)</label><input class="field__input" id="c-video" name="video" type="url" placeholder="youtube.com/…"><p class="field__help" data-error-text="Bitte gib einen gültigen Link ein (mit https://)."></p></div>
      ${btn('Bewerbung abschicken', '', { tagName: 'button', attrs: 'type="submit"', cls: 'btn--block' })}
      <p class="t-caption t-muted">Deine Daten landen direkt in unserem System und werden nicht weitergegeben. Antwort kommt meist innerhalb weniger Tage.</p>
      <div class="form-success" data-form-success hidden><span class="icon-circle icon-circle--cta">${icon('check')}</span><p class="t-h5">Danke! Deine Bewerbung ist da.</p><p class="t-body-s t-muted">Wir melden uns mit dem nächsten Casting-Termin. (Demo – es wurde nichts versendet.)</p></div>
    </form>
  </div>
</section>

<section class="section faq-section" data-theme="dark">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">
      ${eyebrow('07 / 08', 'FAQ')}
      <h2 class="t-h3" data-split>Kurz beantwortet.</h2>
      <p class="t-body-m t-muted">Noch Fragen? Schreib uns: <a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a></p>
    </div>
    ${faq([
      ['Brauche ich Wettkampferfahrung fürs Casting?', 'Nein. Wir schauen auf Musikalität, Lerntempo und Einsatz. Alles andere bringen wir dir bei.'],
      ['Kann ich eine offene Masterclass besuchen, ohne Mitglied zu sein?', 'Ja. Offene Masterclasses sind für alle – ein Termin, ein Ticket, keine Mitgliedschaft.'],
      ['Wie oft trainieren die Teams?', 'Zwei- bis dreimal pro Woche, vor Turnieren auch öfter.'],
      ['Ab welchem Alter kann ich mich bewerben?', 'Das hängt vom Team ab. Schreib uns dein Alter in die Bewerbung, wir sagen dir, welche Crew passt.'],
    ], { name: 'faq-mc', variant: 'lines' })}
  </div>
</section>

<section class="section cta-dark" data-theme="dark">
  <div class="container cta-dark__inner">
    <div class="poster cta-dark__img" style="--rot:6deg" data-parallax="-60">${img('trophies-spotlight', 'Pokal im Spotlight')}</div>
    <p class="t-mono cta__label">08 / 08 · Bewerbung zum Casting</p>
    <h2 class="t-h1" data-split>Der nächste Pokal<br><span class="t-accent hero-page__green">hat noch keinen Namen drauf.</span></h2>
    <p class="t-body-l t-muted cta__text">Buch dir eine Masterclass oder bewirb dich fürs Team. Kein Vitamin B – nur dein Können.</p>
    <div class="btns">${btn('Bewerbung zum Casting', '#casting')}${btn('Masterclasses ansehen', '#termine', { style: 'on-dark' })}</div>
    ${sticker('champion', { rot: -12, style: 'left:2%;top:8%' })}
    ${hand('vielleicht ja deiner.', { rot: -5, size: 'l', style: 'right:20%;bottom:6%' })}
  </div>
</section>`,
};
