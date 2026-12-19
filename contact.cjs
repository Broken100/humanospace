const {services,whatsapp,email}=require('./navigation.cjs')

function buildContactSection({defaultService=''}={}){
  const chipsHtml=services.map(s=>`
    <label class="hs-chip">
      <input type="checkbox" name="servicios" value="${s.name}" data-service-id="${s.id}"${s.id===defaultService?' checked':''}>
      <span>${s.name}</span>
    </label>
  `).join('')

  return `
  <section class="hs-contact" id="contacto" data-chapter="Contacto" aria-labelledby="hs-contact-title">
    <div class="hs-contact__grid">
      <div class="hs-contact__info">
        <p class="hs-contact__eyebrow">Contacto directo</p>
        <h2 class="hs-contact__title" id="hs-contact-title">Cuéntanos sobre <em>tu proyecto</em>.</h2>
        <p class="hs-contact__lead">Elige los servicios que te interesan, escribe brevemente tu idea y envía tu mensaje directo a nuestro WhatsApp o correo de soporte.</p>
        <div class="hs-contact__meta">
          <a class="hs-contact__link" href="${whatsapp}">
            <span>WhatsApp directo</span>
            <strong>+593 97 887 5228</strong>
          </a>
          <a class="hs-contact__link" href="mailto:${email}">
            <span>Correo de soporte</span>
            <strong>${email}</strong>
          </a>
          <div class="hs-contact__link">
            <span>Ubicación</span>
            <strong>Otavalo, Ecuador</strong>
          </div>
        </div>
      </div>

      <form class="hs-contact__form" method="post" data-hs-contact-form data-whatsapp="${whatsapp}" data-email="${email}" novalidate>
        <input name="web" hidden tabindex="-1" autocomplete="off">
        <fieldset class="hs-contact__fieldset">
          <legend>Servicios de interés</legend>
          <div class="hs-contact__chips">${chipsHtml}</div>
        </fieldset>

        <div class="hs-contact__row">
          <label class="hs-field">
            <span>Tu nombre *</span>
            <input type="text" name="nombre" required autocomplete="name" placeholder="Ej. Camila Andrade">
          </label>
          <label class="hs-field">
            <span>Empresa o marca</span>
            <input type="text" name="empresa" autocomplete="organization" placeholder="Nombre de tu negocio (opcional)">
          </label>
        </div>

        <label class="hs-field">
          <span>Tu correo o WhatsApp (obligatorio si envías por correo)</span>
          <input type="text" name="contacto" placeholder="tu@correo.com o +593...">
        </label>

        <label class="hs-field">
          <span>Detalles del proyecto *</span>
          <textarea name="mensaje" rows="4" required placeholder="Cuéntanos qué quieres construir, tus tiempos estimados o cualquier duda sobre los servicios seleccionados."></textarea>
        </label>

        <div class="hs-contact__actions">
          <button type="submit" class="button" data-channel="whatsapp">Enviar por WhatsApp</button>
          <button type="button" class="button-secondary" data-channel="email">Enviar por correo electrónico</button>
        </div>

        <p class="hs-contact__status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`
}

function connectEmail($){
  $('a[href="#mail-us"]').attr('href','mailto:'+email).text(email)
  $('script:not([src])').filter((_,el)=>/\.mail-guard|binaery-quote-draft/.test($(el).text())).remove()
  const quote=$('form.agency-quote__form')
  if(quote.length){
    quote.attr('data-hs-contact-form','').attr('data-quote','')
    quote.find('input[type=hidden]').remove()
    quote.append('<input name="web" hidden tabindex="-1" autocomplete="off"><p class="hs-contact__status" role="status" aria-live="polite"></p>')
    $('head').append('<script defer src="/humanospace/contact.js"></script>')
  }
  $('script[src="/humanospace/contact.js"]').attr('src','/humanospace/contact.js?v=2')
}

module.exports={buildContactSection,connectEmail}
