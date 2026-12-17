const whatsapp='https://wa.me/593978875228'
const email='soporte@humanospace.com'

const services=[
  {
    id:'desarrollo-web',
    slug:'desarrollo-web',
    url:'/servicios/desarrollo-web',
    name:'Desarrollo web',
    icon:1,
    image:'/humanospace/servicio-desarrollo-web.jpg',
    intro:'Creamos sitios web que explican lo que haces y facilitan que te contacten desde cualquier dispositivo.',
    question:'¿Qué tipo de sitio web necesita mi negocio?',
    answer:'Si promocionas una oferta concreta, una página de campaña puede bastar. Si ofreces varios servicios, podemos organizar cada uno en su propia página y conectar el sitio con tu agenda o tus formularios.'
  },
  {
    id:'ecommerce',
    slug:'ecommerce',
    url:'/servicios/ecommerce',
    name:'Ecommerce',
    icon:0,
    image:'/humanospace/servicio-ecommerce.jpg',
    intro:'Diseñamos tiendas online con catálogos fáciles de explorar, pagos y opciones de envío.',
    question:'¿Pueden mejorar una tienda que ya está en línea?',
    answer:'Sí. Revisamos cómo encuentran tus clientes un producto, qué información necesitan y dónde abandonan la compra. Según lo que encontremos, ajustamos el catálogo, las fichas, el carrito o el proceso de pago.'
  },
  {
    id:'agentes-ia',
    slug:'agentes-ia',
    url:'/servicios/agentes-ia',
    name:'Agentes de IA',
    icon:6,
    image:'/humanospace/servicio-agentes-ia.jpg',
    intro:'Desarrollamos agentes que responden preguntas, agendan citas y derivan consultas a tu equipo.',
    question:'¿Cómo responde un agente de IA a mis clientes?',
    answer:'Partimos de la información de tu negocio y definimos contigo qué puede resolver. Por ejemplo, puede consultar horarios, recoger los datos de una solicitud y pedir ayuda a una persona cuando la consulta sale de su alcance.'
  },
  {
    id:'marketing',
    slug:'marketing-digital',
    url:'/servicios/marketing-digital',
    name:'Marketing digital',
    icon:3,
    image:'/humanospace/servicio-marketing-digital.jpg',
    intro:'Planificamos campañas y medimos qué anuncios y contenidos generan consultas o ventas.',
    question:'¿Cómo sabré si una campaña está funcionando?',
    answer:'Antes de lanzarla elegimos un objetivo medible, como recibir solicitudes de presupuesto. Comparamos los resultados y el coste por contacto de cada canal para decidir qué mensajes y formatos conviene mantener.'
  },
  {
    id:'seo',
    slug:'posicionamiento-seo',
    url:'/servicios/posicionamiento-seo',
    name:'Posicionamiento SEO',
    icon:4,
    image:'/humanospace/servicio-seo.jpg',
    intro:'Mejoramos el contenido, la estructura y la velocidad de tu web para que te encuentren en buscadores.',
    question:'¿Qué incluye el posicionamiento SEO?',
    answer:'Investigamos cómo buscan tus clientes los servicios que ofreces. Revisamos qué páginas pueden rastrear los buscadores, corregimos problemas técnicos y trabajamos los títulos, enlaces internos y contenidos de cada página.'
  },
  {
    id:'branding',
    slug:'diseno-y-branding',
    url:'/servicios/diseno-y-branding',
    name:'Diseño y branding',
    icon:2,
    image:'/humanospace/servicio-branding.jpg',
    intro:'Creamos logotipos, paletas de color y sistemas visuales que identifican tu marca en la web y en redes.',
    question:'¿Puedo trabajar el diseño sin cambiar mi logotipo?',
    answer:'Sí. Podemos conservar tu logotipo y definir cómo usar el color, la tipografía y las imágenes en tu web, campañas y redes. Si empiezas desde cero, también podemos crear la identidad completa.'
  }
]

function applyNavigation($,{isHome=false}={}){
  const prefix=isHome?'':'/'
  $('.agency-orb__top .agency__eyebrow,.agency-menu__note').text('Humanospace · Otavalo, Ecuador')
  $('.announcement-bar__text').text('Humanospace · Diseño y desarrollo web en Otavalo, Ecuador')
  $('footer .group-block-content rte-formatter p').first().text('Humanospace · Agencia digital en Otavalo, Ecuador.')
  $('.hs-logo').attr('alt','Humanospace')

  $('a[href^="/pages/our-work"]:not(.agency-menu__link), a.header-actions__fly, a.agency-menu__fly')
    .removeAttr('data-flight-link')
    .attr('href',prefix+'#servicios')
    .each((_,e)=>{
      $(e).contents().filter((_,node)=>node.type==='text').remove()
      $(e).append('Ver servicios')
    })

  const nav=[
    ['Servicios',prefix+'#servicios'],
    ['Diseños',prefix+'#referencias'],
    ['Humanospace',prefix+'#humanospace'],
    ['Proceso',prefix+'#proceso'],
    ['Preguntas frecuentes',prefix+'#preguntas']
  ]
  $('.agency-menu__link').each((i,e)=>{
    if(nav[i])$(e).attr('href',nav[i][1]).find('.agency-ink').text(nav[i][0])
  })

  const columns=[
    ['Servicios',services.map(s=>[s.name,s.url])],
    ['Empresa',[
      ['Diseños',prefix+'#referencias'],
      ['Biosites',prefix+'#biosites'],
      ['Humanospace',prefix+'#humanospace'],
      ['Proceso',prefix+'#proceso'],
      ['Preguntas frecuentes',prefix+'#preguntas']
    ]],
    ['Contacto',[
      ['Formulario de contacto',prefix+'#contacto'],
      ['WhatsApp',whatsapp],
      ['Correo electrónico','mailto:'+email],
      ['Presupuesto',prefix+'#presupuesto']
    ]]
  ]
  $('footer .menu__details').each((i,e)=>{
    const col=columns[i]
    if(!col)return
    const [heading,links]=col
    const menu=$(e)
    menu.find('.menu__heading__default').text(heading)
    menu.find('.menu__heading__accordion').contents().filter((_,n)=>n.type==='text').remove()
    menu.find('.menu__heading__accordion').prepend(heading)
    const list=menu.find('ul').empty()
    for(const [label,url] of links){
      list.append($('<li class="menu__item paragraph">').append($('<a>').attr('href',url).text(label)))
    }
  })

  $('footer .footer-ai').remove()
  $('footer a[href="/"]').filter((_,e)=>/humano\s*space/i.test($(e).text())).text('Humanospace')
  $('footer a[href="#mail-us"], footer a[href^="mailto:"]').first().closest('p').empty()
    .append($('<a>').attr('href','mailto:'+email).text(email),'<br>',
      $('<a>').attr('href',whatsapp).text('+593 97 887 5228'))

  const social=$('footer .social-icons__wrapper')
  social.find('a[href*="instagram.com"]').attr('href','https://www.instagram.com/humanospacedev/')
  const x=social.find('a[href*="x.com"]').attr({href:'https://x.com/humanospacedev','aria-label':'X'})
  x.find('span').text('X')
  if(!social.find('a[href*="facebook.com"]').length&&x.length){
    const facebook=x.parent().clone()
    facebook.find('a').attr({href:'https://www.facebook.com/humanospacedev/','aria-label':'Facebook'})
    facebook.find('span').text('Facebook')
    facebook.find('svg').attr('viewBox','0 0 24 24').html('<path fill="currentColor" d="M14 22v-9h3l.5-3.5H14V7q0-1.5 1.7-1.5H18V2.2Q16.8 2 15 2q-5 0-5 5v2.5H7V13h3v9z"/>')
    x.parent().before(facebook)
  }

  $('a[href="/pages/contact-us"], a.header-actions__cta, a.agency-menu__cta').attr('href',whatsapp)
  $('script:not([src])').filter((_,e)=>/\.mail-guard|data-call-float/.test($(e).text())).remove()
  $('[data-call-float]').remove()
}

module.exports={whatsapp,email,services,applyNavigation}
