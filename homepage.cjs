const {whatsapp,services,applyNavigation}=require('./navigation.cjs')
const {buildContactSection}=require('./contact.cjs')

function buildServices($){
  const section=$('.agency-cards').attr('id','servicios')
  section.find('.agency__eyebrow').text('Qué hacemos en Humanospace')
  section.find('.agency__title').html('Nuestros <em>servicios.</em>')
  section.find('.agency__head-aside a').attr('href',whatsapp).text('Cuéntanos tu idea')
  const list=section.find('.agency-cards__list')
  const template=list.children('li').first().clone()
  list.empty()
  services.forEach(({name,intro,icon,url},i)=>{
    const item=template.clone().attr('data-ship',String(i+1))
    item.find('.agency-cards__number').text(String(i+1).padStart(2,'0'))
    item.find('.agency-cards__name').text(name)
    item.find('.agency-cards__text').text(intro)
    item.find('img').attr('src','/humanospace/i'+icon+'.svg')
    item.find('a').attr('href',url).find('.visually-hidden').text(': '+name)
    list.append(item)
  })
  const questions=[
    {id:'empresa',question:'¿Qué hace Humanospace?',answer:'Somos una agencia digital de Otavalo, Ecuador. Desarrollamos sitios web, tiendas online y agentes de IA. También trabajamos en marketing digital, posicionamiento SEO, diseño y branding.'},
    ...services,
    {id:'presupuesto',question:'¿Cómo solicito un presupuesto?',answer:'Cuéntanos qué quieres conseguir, qué tienes ya en marcha y cuándo te gustaría lanzarlo. Con eso podemos definir el alcance y preparar una propuesta.'}
  ]
  $('.agency-faq').attr('id','preguntas')
  $('.agency-faq__head .agency__eyebrow').text('Antes de empezar')
  $('.agency-faq__item').each((i,e)=>{
    const {id,question,answer}=questions[i]
    const item=$(e).attr('id',id)
    item.find('h3').text(question)
    item.find('.agency-faq__answer').empty().append($('<p>').text(answer))
  })
  $('#presupuesto .agency-faq__answer').append($('<a>').attr('href',whatsapp).text('Pedir presupuesto por WhatsApp'))
}

function buildCompany($){
  $('[id$="__operators"],[id$="__reviews"],[id$="__art_rocket"],[id$="__art_satellite"]').filter('.shopify-section').remove()
  $('.agency-founders').attr('id','humanospace')
  $('.agency-founders').closest('[data-chapter]').attr('data-chapter','Humanospace')
  $('.agency-founders__tag,.agency-founders__people').remove()
  $('.agency-founders__caption').text('Otavalo, Ecuador')
  $('.agency-founders__words .agency__eyebrow').text('Somos Humanospace')
  $('.agency-founders__title').html('Diseño y tecnología <em>para tu negocio</em>.')
  $('.agency-founders__text').html(
    '<p>En Humanospace empezamos por entender cómo llegan tus clientes y qué necesitan para dar el siguiente paso.</p>'+
    '<p>Si recibes consultas por WhatsApp, por ejemplo, podemos diseñar una página que explique tus servicios, atraer visitas con SEO y conectar un agente de IA que ayude a reservar una cita.</p>')
  $('.agency-founders__button').attr('href',whatsapp).text('Hablar por WhatsApp')

  const steps=[
    ['Primera conversación','Cuéntanos a quién quieres llegar, qué has probado y qué te gustaría mejorar.'],
    ['Diagnóstico','Revisamos tu marca, tus canales y las preguntas que hacen tus clientes.'],
    ['Propuesta','Acordamos qué vamos a entregar, cuánto costará y en qué plazos.'],
    ['Diseño','Preparamos una primera versión para que puedas revisar la idea y proponer ajustes.'],
    ['Desarrollo','Construimos las páginas, integraciones o campañas que necesita tu proyecto.'],
    ['Pruebas','Comprobamos cada recorrido, desde la primera visita hasta el contacto o la compra.'],
    ['Lanzamiento','Publicamos el proyecto y comprobamos que puedas gestionar lo que necesitas.'],
    ['Seguimiento','Revisamos los resultados contigo y priorizamos las siguientes mejoras.']
  ]
  $('.agency-process').attr('id','proceso').find('.agency__lead p').text('Definimos contigo el alcance y revisamos cada entrega antes de avanzar.')
  for(const [row,title,text] of [
    ['.agency-process__step','.agency-process__name','.agency-process__text'],
    ['.agency-flight__pad--step','.agency-flight__name','.agency-flight__text']
  ]){
    $(row).each((i,e)=>{
      $(e).find(title).text(steps[i][0])
      $(e).find(text).text(steps[i][1])
    })
  }
  $('.agency-flight__jump-name').each((i,e)=>{
    if(steps[i])$(e).text(steps[i][0])
  })
  const endSign=$('.agency-flight__end .agency-flight__sign--end')
  endSign.find('.agency-flight__name').text('¿Hablamos de tu proyecto?')
  if(!endSign.find('.agency-flight__end-desc').length){
    endSign.find('.agency-flight__end-link').before('<p class="agency-flight__end-desc">Cuéntanos tu idea y te preparamos una propuesta a medida desde Otavalo, Ecuador.</p>')
  }
  endSign.find('.agency-flight__end-link').attr('href',whatsapp)
  if(!endSign.find('.agency-flight__end-form').length){
    endSign.find('.agency-flight__end-link').after('<a class="agency__mono agency-flight__end-form" href="#contacto" data-flight-close="">O escríbenos en el formulario</a>')
  }
  $('.agency-flight__hint').text('Desplázate hacia abajo para recorrer las 8 etapas · Pulsa Esc para salir')
  if(!$('.agency-flight__guide').length){
    $('.agency-flight__fog').after('<div class="agency-flight__guide" data-flight-guide aria-live="polite"><span class="agency__mono agency-flight__guide-kicker">Compuerta lista para despegar</span><p class="agency-flight__guide-text">Desplázate hacia abajo para abrir la compuerta y empezar a navegar</p><span class="agency-flight__guide-bar" aria-hidden="true"><span class="agency-flight__guide-fill"></span></span><span class="agency-flight__guide-arrow" aria-hidden="true">↓</span></div>')
  }
}

function buildExamples($){
  $('[id$="__reel"] h2').text('Tres prototipos en 30 segundos')
  $('work-reel video').attr('aria-label','Tres prototipos de tiendas online')
  $('.agency-drift__head').attr('id','referencias')
  $('.agency-drift__title').html('Referencias de <em>diseño</em>.')
  $('.agency-drift__text').text('Explora distintas formas de presentar productos, contar una historia y guiar una compra.')
  $('.agency-drift__button').remove()
  $('a.agency-drift__item').each((_,e)=>{e.name='span';$(e).removeAttr('href')})
  $('.agency-case-gallery').attr('id','biosites').closest('[data-chapter]').attr('data-chapter','Biosites')
  // Capítulos de la barra lateral para las últimas secciones y espaciado galería → Humanospace
  $('#proceso').closest('.section').attr('data-chapter','Proceso')
  $('#preguntas').closest('.section').attr('data-chapter','Preguntas')
  const tight=(sel,prop,value)=>{const e=$(sel).closest('[data-chapter]');e.attr('style',(e.attr('style')||'').replace(new RegExp('(--padding-block-'+prop+': max\\(1\\.25rem, calc\\(var\\(--spacing-scale\\) \\* )[\\d.]+rem'),'$1'+value+'rem'))}
  tight('.agency-drift','end','2.5')
  tight('.agency-founders','start','3.5')
  $('.agency-case-gallery__rule span').first().text('Referencias de diseño')
  $('.agency-case-gallery .agency__title').html('<em>Biosites</em> a medida.')
  $('.agency-case-gallery__grid').attr('aria-label','Referencias de biosites')
}

module.exports=function homepage($){
  const title='Humanospace | Diseño y desarrollo web en Otavalo, Ecuador'
  const description='Humanospace ofrece desarrollo web, ecommerce, agentes de IA, marketing digital, posicionamiento SEO, diseño y branding desde Otavalo, Ecuador.'
  $('title').text(title)
  $('meta[property="og:title"],meta[name="twitter:title"]').attr('content',title)
  $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content',description)
  $('meta[property="og:site_name"]').attr('content','Humanospace')
  $('meta[property="og:url"],meta[property^="og:image"]').remove()
  $('.agency-orb__title').html('Tu sitio web <em>a medida</em>.')
  $('.agency-orb__lead p').text('Diseñamos tu marca y creamos tu web o tienda online. Con marketing, SEO y agentes de IA te ayudamos a atraer y atender clientes.')
  $('.agency-orb__badge span').text('Diseño y desarrollo web')
  buildServices($)
  buildCompany($)
  buildExamples($)
  if(!$('main #contacto').length){
    const star=$('main > .star-field').first()
    if(star.length)star.before(buildContactSection())
    else $('main').append(buildContactSection())
  }
  applyNavigation($,{isHome:true})
  $('head').append('<link rel="stylesheet" href="/humanospace/home.css"><link rel="stylesheet" href="/humanospace/contact.css"><script defer src="/humanospace/home.js"></script><script defer src="/humanospace/contact.js"></script>')
}
