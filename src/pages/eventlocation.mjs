// Eventlocation / Raumvermietung — Figma 41:2226
import { SITE, icon, img, btn, eyebrow, sticker, hand, stat, faq, ctaSection, sectionHead } from '../lib.mjs';

const USES = [
  ['users', 'Geburtstage &amp; Jubiläen', 'Großer Saal, eigene Musik, Tanzfläche inklusive.'],
  ['sparkle', 'Firmenfeiern &amp; Workshops', 'Teamevent mit Tanz-Crashkurs? Machen wir.'],
  ['music', 'Proben &amp; Shootings', 'Spiegelwand, Schwingboden, Soundsystem.'],
  ['calendar', 'Hochzeiten im kleinen Kreis', 'Feiern dort, wo ihr den ersten Tanz geübt habt.'],
];

export default {
  slug: 'eventlocation',
  title: 'Eventlocation & Raumvermietung in Hannover – Tanzschule Amaro',
  description: 'Saal mieten in Hannover-Badenstedt: bis zu 120 Gäste, Schwingboden, Soundsystem, Parkplätze. Für Feiern, Firmenevents, Proben und Shootings.',
  stickyLabel: 'Saal anfragen',
  stickyHref: '#anfrage-saal',
  body: `
<section class="hero-page hero-page--wide" data-hero>
  <div class="container">
    ${eyebrow('01 / 05', 'Eventlocation · Raumvermietung')}
    <h1 class="t-h1 hero-page__title" data-split>Euer Fest.<br><span class="t-accent mark" style="--mrot:-1deg">Unser Saal.</span></h1>
    <div class="hero-page__row">
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Bis zu 120 Gäste, Schwingboden, Licht und Sound: Wenn bei uns kein Unterricht läuft, gehört der Saal euch. Mitten in Badenstedt, mit Parkplätzen vor der Tür.</p>
      <div class="btns" data-reveal>${btn('Saal anfragen', '#anfrage-saal')}${btn('Anrufen', SITE.phoneHref, { style: 'secondary', icon: 'phone' })}</div>
    </div>
  </div>
  <div class="container hero-page__wide-media">
    <div class="poster poster--frame" data-clip>${img('eventlocation-hall', 'Großer Saal der Tanzschule Amaro mit Lichterketten', { eager: true })}</div>
    ${sticker('google', { rot: 10, style: 'right:4%;top:-6%' })}
    ${hand('bis zu 120 Gäste!', { rot: -5, size: 'l', style: 'left:6%;bottom:-8%' })}
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead(eyebrow('02 / 05', 'Ausstattung'), 'Alles da,<br>was eine Feier braucht.')}
    <div class="stats stats--4">
      ${stat('120', 'Gäste', 'stehend, bis zu 80 an Tischen', 'accent')}
      ${stat('180', 'm² Saal', 'mit Schwingboden und Spiegelwand', 'light')}
      ${stat('2', 'Säle', 'großer Saal und Studio für kleinere Runden', 'light')}
      ${stat('40', 'Parkplätze', 'direkt am Centerplan', 'stage')}
    </div>
    <ul class="checks checks--grid">${['Professionelles Soundsystem &amp; Mikrofon', 'Lichtanlage mit Farbszenen', 'Garderobe &amp; Umkleiden', 'Tische und Stühle auf Wunsch', 'Getränke über Partner möglich', 'Barrierearm über Aufzug erreichbar'].map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section--surface">
  <div class="container">
    ${sectionHead(eyebrow('03 / 05', 'Anlässe'), 'Wofür unser<br>Saal gebucht wird.')}
    <div class="tiles tiles--4">
      ${USES.map(([ic, t, d], i) => `<article class="tile" style="--rot:${[-1, 1, -1, 1][i]}deg" data-reveal><span class="icon-circle icon-circle--cta">${icon(ic)}</span><h3 class="t-h5">${t}</h3><p class="t-body-s t-muted">${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section" id="anfrage-saal">
  <div class="container casting">
    <div class="casting__left">
      ${eyebrow('04 / 05', 'Anfrage')}
      <h2 class="t-h2" data-split>Datum sagen,<br>wir planen mit.</h2>
      <p class="t-body-l t-muted">Erzählt uns kurz, was ihr vorhabt. Wir schicken euch ein Angebot, meist innerhalb von zwei Werktagen.</p>
      <ul class="contact-list">
        <li>${icon('phone')}<a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li>${icon('mail')}<a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a></li>
        <li>${icon('map-pin')}${SITE.street}, ${SITE.city}</li>
      </ul>
    </div>
    <form class="form-card" data-form novalidate aria-labelledby="saal-title">
      <p class="t-label" id="saal-title">Saal anfragen</p>
      <div class="form-row">
        <div class="field"><label class="field__label" for="s-name">Name</label><input class="field__input" id="s-name" name="name" required autocomplete="name"><p class="field__help" data-error-text="Bitte gib deinen Namen ein."></p></div>
        <div class="field"><label class="field__label" for="s-mail">E-Mail</label><input class="field__input" id="s-mail" name="email" type="email" required autocomplete="email"><p class="field__help" data-error-text="Bitte gib eine gültige E-Mail-Adresse ein."></p></div>
      </div>
      <div class="form-row">
        <div class="field"><label class="field__label" for="s-date">Wunschdatum</label><input class="field__input" id="s-date" name="datum" type="date" required><p class="field__help" data-error-text="Bitte wähle ein Datum."></p></div>
        <div class="field"><label class="field__label" for="s-guests">Anzahl Gäste</label><input class="field__input" id="s-guests" name="gaeste" inputmode="numeric" pattern="[0-9]{1,3}" required placeholder="z. B. 60"><p class="field__help" data-error-text="Bitte gib eine Zahl bis 120 ein."></p></div>
      </div>
      <div class="field"><label class="field__label" for="s-msg">Was habt ihr vor?</label><textarea class="field__input" id="s-msg" name="nachricht" placeholder="Geburtstag, Firmenfeier, Probe …"></textarea><p class="field__help">Optional, hilft uns aber beim Angebot.</p></div>
      ${btn('Anfrage senden', '', { tagName: 'button', attrs: 'type="submit"', cls: 'btn--block' })}
      <div class="form-success" data-form-success hidden><span class="icon-circle icon-circle--cta">${icon('check')}</span><p class="t-h5">Danke! Eure Anfrage ist da.</p><p class="t-body-s t-muted">Wir melden uns mit einem Angebot. (Demo – es wurde nichts versendet.)</p></div>
    </form>
  </div>
</section>

<section class="section faq-section section--surface">
  <div class="container faq-section__grid">
    <div class="faq-section__intro">${eyebrow('05 / 05', 'FAQ')}<h2 class="t-h3" data-split>Gut zu wissen.</h2></div>
    ${faq([
      ['Wann ist der Saal frei?', 'Vor allem am Wochenende und abends nach dem Unterricht. Fragt einfach euer Wunschdatum an.'],
      ['Dürfen wir eigenes Catering mitbringen?', 'Ja, nach Absprache. Getränke können wir über unseren Partner organisieren.'],
      ['Gibt es eine Sperrstunde?', 'Musik bis 1 Uhr, danach heißt es leise aufräumen. Spätere Zeiten auf Anfrage.'],
      ['Was kostet die Miete?', 'Das hängt von Dauer, Tag und Ausstattung ab. Ihr bekommt ein individuelles Angebot.'],
    ], { name: 'faq-event' })}
  </div>
</section>`,
};
