// Kontakt — Figma 65:3370 (+ error 73:3611, success 74:3670). 3-step booking form (M16) with confetti on success.
import { SITE, icon, btn, eyebrow, sticker, hand, tag } from '../lib.mjs';

const COURSES = ['Kindertanz (3–5 J.)', 'Hip-Hop Mini Kids (6–9 J.)', 'Hip-Hop Kids (10–12 J.)', 'Hip-Hop Teens (13–18 J.)', 'Schülerkurs', 'Gesellschaftstanz', 'Hochzeitstanz', 'Masterclass &amp; Teams'];
const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

export default {
  slug: 'kontakt',
  title: 'Kontakt & Probestunde – Tanzschule Amaro Hannover',
  description: 'Probestunde anfragen, anrufen oder vorbeikommen: Tanzschule Amaro, Badenstedter Str. 132, 30455 Hannover. Telefon +49 177 2998096.',
  stickyLabel: 'Anrufen',
  stickyHref: SITE.phoneHref,
  body: `
<section class="hero-page hero-page--compact" data-hero>
  <div class="container">
    ${eyebrow('01 / 03', 'Kontakt')}
    <h1 class="t-h1 hero-page__title" data-split>Drei Klicks<br><span class="t-accent mark" style="--mrot:-1deg">bis zum ersten Tanz.</span></h1>
    <p class="t-body-l t-muted hero-page__lead" data-reveal>Kurs wählen, Tag wählen, Kontakt da lassen. Wir melden uns innerhalb von 24 Stunden – meistens schneller.</p>
  </div>
</section>

<section class="section contact" id="anfrage">
  <div class="container contact__grid">
    <form class="form-card booking" data-booking novalidate aria-labelledby="booking-title">
      <div class="booking__head">
        <p class="t-label" id="booking-title">Probestunde anfragen</p>
        <ol class="booking__steps t-mono" aria-label="Fortschritt">
          <li class="is-on" data-step-dot="1"><span>1</span> Kurs</li><li data-step-dot="2"><span>2</span> Tag</li><li data-step-dot="3"><span>3</span> Kontakt</li>
        </ol>
      </div>

      <fieldset class="booking__step" data-step="1">
        <legend class="t-h4">Welcher Kurs?</legend>
        <div class="choice-grid">${COURSES.map((c, i) => `<label class="choice"><input type="radio" name="kurs" value="${c.replace(/&amp;/g, '&')}" ${i === 0 ? 'required' : ''}><span>${c}</span></label>`).join('')}</div>
        <p class="field__help field__help--group" data-error-text="Bitte wähle einen Kurs aus."></p>
        <div class="booking__nav">${btn('Weiter', '', { tagName: 'button', attrs: 'type="button" data-step-next' })}</div>
      </fieldset>

      <fieldset class="booking__step" data-step="2" hidden>
        <legend class="t-h4">Welcher Tag passt?</legend>
        <p class="t-body-s t-muted">Mehrfachauswahl möglich. Wir schlagen dir die passende Uhrzeit vor.</p>
        <div class="choice-grid choice-grid--days">${DAYS.map((d) => `<label class="choice choice--day"><input type="checkbox" name="tage" value="${d}"><span>${d}</span></label>`).join('')}</div>
        <p class="field__help field__help--group" data-error-text="Bitte wähle mindestens einen Tag."></p>
        <div class="booking__nav">${btn('Zurück', '', { tagName: 'button', style: 'secondary', icon: '', attrs: 'type="button" data-step-prev' })}${btn('Weiter', '', { tagName: 'button', attrs: 'type="button" data-step-next' })}</div>
      </fieldset>

      <fieldset class="booking__step" data-step="3" hidden>
        <legend class="t-h4">Wie erreichen wir dich?</legend>
        <div class="form-row">
          <div class="field"><label class="field__label" for="k-name">Name</label><input class="field__input" id="k-name" name="name" required autocomplete="name" placeholder="Vor- und Nachname"><p class="field__help" data-error-text="Bitte gib deinen Namen ein."></p></div>
          <div class="field"><label class="field__label" for="k-child">Name des Kindes (optional)</label><input class="field__input" id="k-child" name="kind" placeholder="Falls für dein Kind"><p class="field__help">Nur bei Kinder- und Teenkursen.</p></div>
        </div>
        <div class="form-row">
          <div class="field"><label class="field__label" for="k-mail">E-Mail</label><input class="field__input" id="k-mail" name="email" type="email" required autocomplete="email" placeholder="name@beispiel.de"><p class="field__help" data-error-text="Bitte gib eine gültige E-Mail-Adresse ein."></p></div>
          <div class="field"><label class="field__label" for="k-tel">Telefon</label><input class="field__input" id="k-tel" name="telefon" type="tel" required autocomplete="tel" pattern="[0-9 +()/-]{6,}" placeholder="0511 …"><p class="field__help" data-error-text="Bitte gib eine Telefonnummer ein."></p></div>
        </div>
        <label class="check"><input type="checkbox" name="datenschutz" required><span>Ich habe die <a class="t-link" href="rechtliches.html#datenschutz">Datenschutzerklärung</a> gelesen und bin einverstanden, dass ihr mich zur Probestunde kontaktiert.</span></label>
        <p class="field__help field__help--group" data-error-text="Bitte bestätige die Datenschutzerklärung."></p>
        <div class="booking__nav">${btn('Zurück', '', { tagName: 'button', style: 'secondary', icon: '', attrs: 'type="button" data-step-prev' })}${btn('Anfrage senden', '', { tagName: 'button', attrs: 'type="submit"' })}</div>
      </fieldset>

      <div class="booking__error" role="alert" data-booking-error hidden>${icon('close')}<p class="t-body-s">Da fehlt noch etwas. Bitte prüfe die markierten Felder.</p></div>

      <div class="form-success booking__success" data-form-success tabindex="-1" hidden>
        <span class="icon-circle icon-circle--cta">${icon('check')}</span>
        <p class="t-h3">Du bist dabei!</p>
        <p class="t-body-m t-muted">Danke für deine Anfrage. Wir melden uns innerhalb von 24 Stunden mit deinem Termin. (Demo – es wurde nichts versendet.)</p>
        ${btn('Zurück zur Startseite', 'index.html', { style: 'secondary' })}
      </div>
      <canvas class="confetti" data-confetti aria-hidden="true"></canvas>
    </form>

    <aside class="contact__aside">
      <div class="contact-card">
        <h2 class="t-h5">Lieber direkt?</h2>
        <ul class="contact-list">
          <li>${icon('phone')}<a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></li>
          <li>${icon('whatsapp')}<a class="t-link" href="${SITE.whatsapp}">WhatsApp schreiben</a></li>
          <li>${icon('mail')}<a class="t-link" href="mailto:${SITE.mail}">${SITE.mail}</a></li>
        </ul>
      </div>
      <div class="contact-card">
        <h2 class="t-h5">Büro-Zeiten</h2>
        <dl class="hours t-body-s"><div><dt>Mo – Mi</dt><dd>16–18 &amp; 18:30–20 Uhr</dd></div><div><dt>Do – Fr</dt><dd>16–19 Uhr</dd></div></dl>
      </div>
      <div class="contact-card">
        <h2 class="t-h5">So findest du uns</h2>
        <p class="t-body-s">${SITE.street}<br>Centerplan 26, 2. OG<br>${SITE.city}</p>
        <p class="t-body-s t-muted">${icon('parking')} Kostenlose Parkplätze am Centerplan · Stadtbahn 9, Haltestelle Badenstedt</p>
        <div class="map-consent" data-map-consent>
          <p class="t-caption">Die Karte wird von Google Maps geladen. Dabei werden Daten an Google übertragen.</p>
          ${btn('Karte laden', '', { tagName: 'button', style: 'secondary', icon: 'map-pin', cls: 'btn--sm', attrs: 'type="button" data-map-load' })}
          <a class="textlink" href="https://www.google.com/maps/search/?api=1&amp;query=Badenstedter+Str.+132+30455+Hannover" rel="noopener" target="_blank">In Google Maps öffnen ${icon('arrow-up-right')}</a>
        </div>
      </div>
      ${sticker('free', { rot: 10, style: 'right:-4%;top:-4%' })}
      ${hand('wir freuen uns auf dich!', { rot: -5, style: 'left:4%;bottom:-6%' })}
    </aside>
  </div>
</section>`,
};
