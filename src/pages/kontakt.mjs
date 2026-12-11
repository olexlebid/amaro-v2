// Kontakt — Figma "Kontakt – Desktop" (65:3370, error 73:3575, success 74:3634) / Mobile (123:2873).
// One-card request form in three numbered steps (M16): live progress, error summary, success with summary + confetti.
import { SITE, icon, img, btn, eyebrow, sticker, hand, ctaSection, scrollCue } from '../lib.mjs';

const WANTS = ['Mein Kind zum Kindertanz anmelden', 'Als Paar zum Gesellschaftstanz', 'Unseren Hochzeitstanz vorbereiten', 'Den Saal mieten', 'Eine andere Frage stellen'];
const GROUPS = ['Kindertanz (3–5 J.)', 'Hip-Hop Mini Kids (6–9 J.)', 'Hip-Hop Kids (10–12 J.)', 'Hip-Hop Teens (13–18 J.)', 'Schülerkurs', 'Gesellschaftstanz', 'Hochzeitstanz', 'Masterclass &amp; Teams'];
const FLOW = [['Anliegen wählen', 'Kindertanz, Paartanz, Hochzeit, Saal oder etwas ganz anderes.'], ['Kontakt angeben', 'Name, Telefon, E-Mail – mehr brauchen wir nicht.'], ['Abschicken', 'Wir melden uns in der Regel innerhalb weniger Werktage.']];
const MAPS = 'https://www.openstreetmap.org/search?query=Badenstedter%20Str.%20132%2C%2030455%20Hannover';

export default {
  slug: 'kontakt',
  title: 'Kontakt – Tanzschule Amaro Hannover-Badenstedt',
  description: 'Anrufen, WhatsApp, E-Mail oder Anfrage in drei Schritten: Tanzschule Amaro, Badenstedter Str. 132 (Centerplan 26, 2. OG), 30455 Hannover. Kostenlose Parkplätze vor der Tür.',
  stickyLabel: 'Anrufen',
  stickyHref: SITE.phoneHref,
  body: `
<section class="hero-page" data-hero>
  <div class="container hero-page__grid hero-page__grid--copy-wide">
    <div class="hero-page__copy">
      ${eyebrow('01 / 05', 'Kontakt · Tanzschule Amaro')}
      <h1 class="t-h1 hero-page__title" data-split>Wir sind immer<br>für dich da.</h1>
      <p class="t-h3 hero-page__big" data-reveal><span class="mark mark--box" style="--mrot:-2deg">Lass uns sprechen!</span></p>
      <p class="t-body-l t-muted hero-page__lead" data-reveal>Ob Kursanmeldung, Raumanfrage oder eine ganz eigene Frage: Wähl einfach den Weg, der dir am liebsten ist.</p>
      <div class="btns" data-reveal>${btn('Jetzt anrufen', SITE.phoneHref, { icon: 'phone' })}${btn('WhatsApp öffnen', SITE.whatsapp, { style: 'secondary', icon: 'whatsapp' })}</div>
      <p class="t-caption t-muted hero-page__note" data-reveal>Oder <a class="t-link" href="#anfrage">direkt zum Formular</a> – drei Schritte, keine Minute.</p>
    </div>
    <div class="hero-page__visual chat-hero">
      <p class="chat-hero__status t-mono"><span class="dot"></span>Büro geöffnet · Beispielstatus</p>
      <div class="poster chat-hero__poster" style="--rot:4deg" data-tilt>${img('hero-crew-jump', 'Tänzerinnen und Tänzer springen im Saal', { eager: true })}</div>
      <div class="chat-bubble chat-bubble--in" data-reveal><p class="t-mono">Du · jetzt</p><p>Hi! Kann meine Tochter mal reinschnuppern?</p></div>
      <div class="chat-bubble chat-bubble--out" data-reveal><p class="t-mono">Amaro · gleich</p><p>Klar! Die ersten zwei Probestunden sind gratis.</p></div>
      <span class="chat-hero__typing" aria-hidden="true"><i></i><i></i><i></i></span>
      ${sticker('google', { rot: 10, style: 'right:-3%;top:-4%' })}
      ${hand('Wir beißen nicht – versprochen!', { rot: -3, style: 'left:20%;bottom:-10%' })}
    </div>
  </div>
  ${scrollCue()}
</section>

<section class="section section--surface">
  <div class="container">
    <div class="shead"><div>${eyebrow('02 / 05', 'Kontaktwege')}<h2 class="t-h2" data-split>Wähl deinen Weg.</h2></div><div>${hand('ruf ruhig auch mal einfach so an', { rot: -3, cls: 'hand--static' })}<p class="shead__lead t-body-m" data-reveal>Schnell per Telefon oder WhatsApp, ausführlich per Mail – oder persönlich zu den Bürozeiten. Wir sind für dich da.</p></div></div>
    <div class="ways">
      <a class="way way--green" href="${SITE.phoneHref}" data-reveal><span class="way__icon">${icon('phone')}</span><span class="pill-tag pill-tag--dark t-mono way__badge">Schnellster Weg</span><span class="t-mono way__label">Telefon</span><span class="t-h4">${SITE.phone}</span><span class="t-body-s">Ruf uns an – für alles, was schnell gehen soll.</span><span class="way__cta">Anrufen ${icon('arrow-right')}</span></a>
      <a class="way way--dark" href="${SITE.whatsapp}" rel="noopener" data-reveal><span class="way__icon">${icon('whatsapp')}</span><span class="t-mono way__label">WhatsApp</span><span class="t-h4">Schreib uns direkt</span><span class="t-body-s">Kurze Frage zwischendurch? Schick uns eine Nachricht – auch mit Sprachnachricht.</span><span class="way__cta">WhatsApp öffnen ${icon('arrow-right')}</span></a>
      <a class="way" href="mailto:${SITE.mail}" data-reveal><span class="way__icon">${icon('mail')}</span><span class="t-mono way__label">E-Mail</span><span class="t-h5">${SITE.mail}</span><span class="t-body-s t-muted">Für alles, was etwas mehr Zeit braucht. Wir melden uns in der Regel innerhalb weniger Werktage.</span><span class="way__cta">E-Mail schreiben ${icon('arrow-right')}</span></a>
    </div>
    <div class="ways ways--2">
      <div class="way" data-reveal><span class="way__icon way__icon--yellow">${icon('map-pin')}</span><span class="t-mono way__label">Adresse</span><address class="t-h5">ADTV-Tanzschule Amaro<br>${SITE.street}<br>(Centerplan 26, 2. OG)<br>${SITE.city}</address><span class="way__park t-caption">${icon('parking')} Kostenlose Parkplätze direkt vor der Tür</span><a class="way__cta" href="${MAPS}" rel="noopener" target="_blank">Route planen ${icon('arrow-right')}</a></div>
      <div class="way" data-reveal><span class="way__icon">${icon('clock')}</span><span class="t-mono way__label">Bürozeiten</span><p class="t-body-s t-muted">In diesen Zeiten erreichst du uns garantiert persönlich – für Anmeldungen, Verträge oder ein kurzes Gespräch.</p>
        <dl class="hours-table"><div><dt>Mo – Mi</dt><dd>16:00 – 18:00 &amp; 18:30 – 20:00</dd></div><div><dt>Do – Fr</dt><dd>16:00 – 19:00</dd></div><div><dt>Sa – So</dt><dd>geschlossen · Kurse laufen</dd></div></dl></div>
    </div>
  </div>
</section>

<section class="section" id="anfrage">
  <div class="container casting casting--wide">
    <div class="casting__left">
      ${eyebrow('03 / 05', 'Anfrage')}
      <h2 class="t-h2" data-split>Drei Schritte.<br>Eine Antwort.</h2>
      <p class="t-body-l t-muted casting__lead">Sag uns kurz, worum es geht – wir melden uns persönlich bei dir. Kein Callcenter, kein Ticket, sondern das Amaro-Team.</p>
      <ol class="steps steps--filled" data-req-flow>
        ${FLOW.map(([t, d], i) => `<li class="steps__item"><span class="steps__dot t-h6">${i + 1}</span><div><h3 class="t-h6">${t}</h3><p class="t-body-s t-muted">${d}</p></div></li>`).join('')}
      </ol>
      <p class="contact-line">${icon('phone')} Lieber persönlich? <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>
      <p class="hand t-hand-m hand--static" style="--rot:-2deg" data-req-hand>dauert wirklich keine Minute</p>
    </div>
    <form class="form-card form-card--white req" data-req novalidate aria-labelledby="req-title">
      <div class="form-card__head"><h3 class="t-h4" id="req-title">Deine Anfrage</h3><span class="price__badge t-mono" data-req-status>Schritt 1 von 3</span></div>
      <div class="req__progress" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="req__summary" role="alert" data-req-errors hidden><span class="req__bang" aria-hidden="true">!</span><div><p class="t-h6" data-req-errors-title>Fast geschafft – zwei Angaben fehlen noch.</p><p class="t-body-s" data-req-errors-text>Prüf kurz die markierten Felder. Alles andere haben wir uns gemerkt.</p></div></div>
      <div class="req__body">
        <fieldset class="req__step" data-req-step="1"><legend class="req__legend"><span class="req__num">1</span><span class="t-mono">Ich möchte …</span></legend>
          <div class="seg">${WANTS.map((t, i) => `<label class="seg__opt"><input type="radio" name="anliegen" value="${t}"${i === 0 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
        </fieldset>
        <fieldset class="req__step" data-req-step="2"><legend class="req__legend"><span class="req__num">2</span><span class="t-mono">Wie erreichen wir dich?</span></legend>
          <div class="form-row">
            <div class="field"><label class="field__label" for="r-name">Name</label><input class="field__input" id="r-name" name="name" required autocomplete="name" placeholder="Vor- und Nachname"><p class="field__help" data-error-text="Bitte gib deinen Namen ein."></p></div>
            <div class="field"><label class="field__label" for="r-tel">Telefon</label><input class="field__input" id="r-tel" name="telefon" type="tel" required autocomplete="tel" pattern="[0-9 +\\(\\)\\/\\-]{8,}" placeholder="0177 …"><p class="field__help" data-error-text="Die Nummer wirkt zu kurz.">Für einen kurzen Rückruf zu den Bürozeiten.</p></div>
          </div>
          <div class="form-row">
            <div class="field"><label class="field__label" for="r-mail">E-Mail</label><input class="field__input" id="r-mail" name="email" type="email" required autocomplete="email" pattern="[^@\\s]+@[^@\\s]+\\.[a-zA-Z]{2,}" placeholder="deine@mail.de"><p class="field__help" data-error-text="Hier fehlt noch die Endung, z. B. „.de“."></p></div>
            <div class="field"><label class="field__label" for="r-group">Wunschgruppe</label><select class="field__input" id="r-group" name="gruppe"><option value="">Schlagen wir dir vor</option>${GROUPS.map((g) => `<option>${g}</option>`).join('')}</select><p class="field__help"></p></div>
          </div>
        </fieldset>
        <fieldset class="req__step" data-req-step="3"><legend class="req__legend"><span class="req__num">3</span><span class="t-mono">Absenden</span></legend>
          <label class="check"><input type="checkbox" name="datenschutz" required data-req-consent><span>Ich habe die <a class="t-link" href="rechtliches.html#datenschutz">Datenschutzerklärung</a> gelesen und bin mit der Verarbeitung meiner Daten einverstanden.</span></label>
          <div class="form-card__submit">${btn('Anfrage senden', '', { tagName: 'button', attrs: 'type="submit" disabled aria-describedby="req-note" data-req-submit' })}<p class="t-caption t-muted" id="req-note" data-req-note>Aktiv, sobald du den Datenschutz bestätigt hast.</p></div>
        </fieldset>
      </div>
      <div class="req__success" data-req-success tabindex="-1" hidden>
        <span class="icon-circle icon-circle--cta req__check">${icon('check')}</span>
        <h3 class="t-h3"><span data-req-thanks>Danke!</span><br>Alles ist da.</h3>
        <p class="t-body-m t-muted">Wir melden uns in der Regel innerhalb weniger Werktage persönlich bei dir. (Demo – es wurde noch nichts versendet.)</p>
        <div class="req__recap"><p class="t-mono t-muted">Deine Angaben</p><dl data-req-recap></dl></div>
        <div class="btns">${btn('Kursplan ansehen', 'kursplan.html', { style: 'dark' })}${btn('Zur Startseite', 'index.html', { style: 'secondary' })}</div>
        <p class="t-caption t-muted">Eilig? Ruf uns an: <a class="t-link" href="${SITE.phoneHref}">${SITE.phone}</a></p>
      </div>
      <canvas class="confetti" data-confetti aria-hidden="true"></canvas>
    </form>
  </div>
</section>

<section class="section section--stage" data-theme="dark">
  <div class="container route">
    <div class="route__copy">
      ${eyebrow('04 / 05', 'Anfahrt')}
      <h2 class="t-h2" data-split>So findest du<br><span class="t-green">zu uns.</span></h2>
      <p class="t-body-l" data-reveal>ADTV-Tanzschule Amaro · ${SITE.street} (Centerplan 26, 2. OG) · ${SITE.city}</p>
      <ul class="route__ways">
        <li><span class="icon-circle">${icon('map-pin')}</span><div><h3 class="t-h6">Mit Bus oder Bahn</h3><p class="t-body-s">[Linie und Haltestelle folgen] – nur wenige Gehminuten von unserer Tür entfernt.</p><span class="pill-tag pill-tag--yellow t-mono">Platzhalter · Daten folgen</span></div></li>
        <li><span class="icon-circle">${icon('arrow-up-right')}</span><div><h3 class="t-h6">Mit dem Auto</h3><p class="t-body-s">Gut erreichbar über die Badenstedter Straße. [Hinweis zur Anfahrt folgt]</p><span class="pill-tag pill-tag--yellow t-mono">Platzhalter · Daten folgen</span></div></li>
      </ul>
      <div class="route__park"><span class="icon-circle">${icon('parking')}</span><div><h3 class="t-h6">Kein Parkplatz-Suchen.</h3><p class="t-body-s">Direkt vor unserer Tür wartet eine große kostenlose Parkfläche.</p></div></div>
    </div>
    <div class="route__map" data-map-consent>
      <svg class="route__streets" viewBox="0 0 600 520" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g stroke="currentColor" fill="none"><path d="M120 0V520M0 150H600M380 0V520M0 380H600M240 0L300 520M520 0V520" stroke-width="10" opacity=".35"/><path d="M0 300L600 180" stroke-width="26" opacity=".7"/></g></svg>
      <span class="route__pin" aria-hidden="true">${icon('map-pin')}</span>
      ${hand('2. OG – wir winken schon!', { rot: -4, style: 'left:30%;top:16%' })}
      <div class="route__consent">
        <p class="t-mono">Karte · OpenStreetMap</p>
        <h3 class="t-h5">Karte aktivieren</h3>
        <p class="t-body-s">Mit einem Klick lädst du Kartendaten von OpenStreetMap. Dabei wird deine IP-Adresse verarbeitet.</p>
        <div class="btns">${btn('Karte aktivieren', '', { tagName: 'button', icon: 'map-pin', attrs: 'type="button" data-map-load' })}${btn('Route in Maps öffnen', MAPS, { style: 'ondark', icon: 'arrow-up-right', attrs: 'target="_blank" rel="noopener"' })}</div>
      </div>
    </div>
  </div>
</section>

${ctaSection({
  label: '05 / 05 · Vorbeikommen',
  title: 'Lieber direkt<br>vorbeikommen?',
  variant: 'h1',
  text: 'Zwei Probestunden sind gratis – ohne Anmeldestress. Bring bequeme Schuhe mit, den Rest machen wir zusammen.',
  count: [],
  buttons: btn('Kostenlose Probestunde', SITE.booking, { style: 'dark' }) + btn('Kursplan ansehen', 'kursplan.html', { style: 'secondary' }),
  stickers: sticker('champion', { rot: 10, style: 'right:4%;top:-4%' }) + sticker('google', { rot: -10, style: 'left:6%;bottom:22%' }),
  handNote: hand('wir freuen uns auf dich!', { rot: -4, style: 'right:12%;bottom:4%' }),
})}`,
};
