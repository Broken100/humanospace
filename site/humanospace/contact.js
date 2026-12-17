(()=>{
const hints={
  'desarrollo-web':'Cuéntanos qué tipo de sitio web necesitas, secciones clave y si ya tienes dominio o referencias.',
  'ecommerce':'Cuéntanos cuántos productos tienes, cómo te gustaría cobrar y si necesitas envíos o migración.',
  'agentes-ia':'Cuéntanos qué consultas repetitivas quieres automatizar y en qué canales atiende tu negocio.',
  'marketing':'Cuéntanos cuál es tu objetivo principal (mensajes, ventas o lanzamientos) y tu mercado.',
  'seo':'Compártenos la dirección de tu web actual o los servicios por los que quieres aparecer en Google.',
  'branding':'Cuéntanos si empiezas tu marca desde cero o si quieres renovar tu identidad visual actual.'
}

function initForm(form){
  const status=form.querySelector('.hs-contact__status')
  const messageEl=form.querySelector('textarea[name="mensaje"]')
  const nameEl=form.querySelector('input[name="nombre"]')
  const companyEl=form.querySelector('input[name="empresa"]')
  const contactEl=form.querySelector('input[name="contacto"]')
  const quote=form.hasAttribute('data-quote')
  const emailBtn=form.querySelector(quote?'.agency-quote__submit':'[data-channel="email"]')

  function selected(){
    return [...form.querySelectorAll('input[name="servicios"]:checked')]
  }

  function syncPlaceholder(){
    const first=selected()[0]?.dataset.serviceId
    if(messageEl&&first&&hints[first])messageEl.placeholder=hints[first]
  }
  form.addEventListener('change',syncPlaceholder)
  syncPlaceholder()

  function showError(msg,focusEl){
    if(status){
      status.classList.add('is-error')
      status.textContent=msg
    }
    focusEl?.focus()
  }

  function quotePayload(){
    const value=key=>form.elements.namedItem('contact['+key+']')?.value.trim()||''
    const label=input=>input.closest('label').textContent.trim()
    const services=[...form.querySelectorAll('input[type=checkbox]:checked')].map(label)
    return {
      nombre:value('name'),contacto:value('email'),telefono:value('phone'),
      empresa:value('Company'),tienda:value('Store URL'),visitas:value('Monthly visitors'),
      presupuesto:value('Budget'),referencia:value('Heard about us via'),
      servicios:services.length?services:['Cotización general'],
      mensaje:value('body')||'Solicito una cotización.'
    }
  }

  function buildPayload(){
    if(quote)return quotePayload()
    const chosen=selected().map(i=>i.value)
    if(!chosen.length){
      showError('Selecciona al menos un servicio para preparar tu mensaje.',form.querySelector('input[name="servicios"]'))
      return null
    }
    const nombre=nameEl?.value.trim()||''
    if(!nombre){
      showError('Por favor ingresa tu nombre.',nameEl)
      return null
    }
    const mensaje=messageEl?.value.trim()||''
    if(!mensaje){
      showError('Cuéntanos brevemente los detalles de tu proyecto.',messageEl)
      return null
    }

    const empresa=companyEl?.value.trim()||''
    const contacto=contactEl?.value.trim()||''
    return {nombre,empresa,contacto,mensaje,servicios:chosen}
  }

  function sendWhatsApp({nombre,empresa,contacto,mensaje,servicios:chosen}){
    const lines=[
      `Hola Humanospace, quiero consultar sobre: ${chosen.join(', ')}.`,
      `Nombre: ${nombre}`
    ]
    if(empresa)lines.push(`Empresa o marca: ${empresa}`)
    if(contacto)lines.push(`Contacto: ${contacto}`)
    lines.push('','Detalles del proyecto:',mensaje)

    const body=lines.join('\n')
    const baseWa=form.dataset.whatsapp||'https://wa.me/593978875228'
    const url=`${baseWa}?text=${encodeURIComponent(body)}`
    if(status){
      status.classList.remove('is-error')
      status.innerHTML=''
      const link=document.createElement('a')
      link.href=url
      link.target='_blank'
      link.rel='noopener noreferrer'
      link.textContent='Abrir ahora'
      status.append('Abriendo WhatsApp con tu mensaje listo. ',link)
    }
    window.open(url,'_blank','noopener,noreferrer')
  }

  async function sendEmail(){
    if(emailBtn.disabled)return
    const data=buildPayload()
    if(!data)return
    if(!data.contacto)return showError('Indica tu correo o número de WhatsApp para que podamos responderte.',contactEl)
    data.web=form.elements.web.value
    emailBtn.disabled=true
    status.classList.remove('is-error')
    status.textContent='Enviando tu consulta…'
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),20000)
    try{
      const response=await fetch('/contacto.php',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(data),signal:controller.signal
      })
      if(response.status===429)return showError('Hay demasiados envíos. Inténtalo de nuevo en diez minutos.')
      if(response.status===422)return showError('Revisa tus datos, el correo o teléfono y la extensión del mensaje.')
      if(!response.ok || (await response.json()).ok!==true)throw Error()
      status.textContent='Mensaje enviado. Gracias por contactar con Humanospace.'
      form.reset()
      syncPlaceholder()
    }catch{
      showError('No se pudo confirmar el envío. Inténtalo de nuevo o escribe a soporte@humanospace.com.')
    }finally{
      clearTimeout(timeout)
      emailBtn.disabled=false
    }
  }

  form.addEventListener('submit',event=>{
    event.preventDefault()
    if(quote)return sendEmail()
    const data=buildPayload()
    if(data)sendWhatsApp(data)
  })
  if(!quote)emailBtn.addEventListener('click',sendEmail)
}

document.querySelectorAll('[data-hs-contact-form]').forEach(initForm)
})()
