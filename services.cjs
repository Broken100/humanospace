const fs=require('node:fs')
const {load}=require('cheerio')
const {whatsapp,services,applyNavigation}=require('./navigation.cjs')
const {buildContactSection}=require('./contact.cjs')

const serviceDetails={
  'desarrollo-web':{
    seoTitle:'Desarrollo web a medida | Humanospace · Otavalo, Ecuador',
    seoDescription:'Sitios web rápidos, claros y adaptables a cualquier dispositivo, diseñados y desarrollados a medida por Humanospace en Otavalo, Ecuador.',
    eyebrow:'Servicio 01 · Arquitectura digital',
    headline:'Desarrollo web <em>de alto impacto</em>.',
    lead:'Construimos sitios web rápidos, ordenados y pensados para que tus visitantes entiendan tu propuesta de inmediato y te contacten sin fricción.',
    imageAlt:'Astronauta humanoide interactuando con interfaces y retículas de desarrollo web en el espacio',
    deliverables:[
      {icon:1,title:'Arquitectura y velocidad',text:'Páginas ligeras optimizadas para cargar en segundos desde móviles y conexiones reales.'},
      {icon:2,title:'Diseño adaptable completo',text:'Interfaz cuidada para teléfono, tableta y escritorio con jerarquía visual clara.'},
      {icon:5,title:'Integración con tus canales',text:'Conexión directa con WhatsApp, agendas, formularios seguros y mapas de ubicación.'},
      {icon:6,title:'Base preparada para escalar',text:'Código limpio, semántico y listo para crecer con nuevas secciones, idiomas o automatizaciones.'}
    ],
    phases:[
      ['Mapa del sitio','Definimos la estructura de páginas, mensajes clave y recorridos de contacto.'],
      ['Prototipo visual','Diseñamos la estética espacial o corporativa alineada con tu marca.'],
      ['Desarrollo frontend y backend','Programamos cada módulo, animación e integración con pruebas reales.'],
      ['Publicación y soporte','Configuramos dominio, certificado SSL, analítica básica y capacitación.']
    ],
    useCases:[
      {title:'Empresas de servicios',text:'Sitios claros que explican cada servicio y convierten visitas en solicitudes por WhatsApp.'},
      {title:'Páginas de lanzamiento',text:'Landing pages enfocadas en una campaña, producto o evento con métricas precisas.'},
      {title:'Portafolios y biosites',text:'Experiencias compactas y memorables para presentar marca personal o proyectos.'}
    ],
    faqs:[
      {q:'¿Cuánto tiempo toma desarrollar un sitio web?',a:'Una landing page enfocada suele estar lista en 2 a 3 semanas. Un sitio corporativo con varias secciones e integraciones toma entre 4 y 6 semanas según el material disponible.'},
      {q:'¿El sitio funciona bien en teléfonos móviles?',a:'Sí. Diseñamos primero pensando en pantallas móviles y comprobamos navegación, botones, tipografía y tiempos de carga en distintos tamaños.'},
      {q:'¿Puedo actualizar textos e imágenes más adelante?',a:'Sí. Te entregamos el sitio organizado y te explicamos cómo solicitar o aplicar actualizaciones sin depender de procesos complejos.'},
      {q:'¿Incluyen dominio y alojamiento?',a:'Podemos asesorarte para contratarlos a tu nombre o integrar el sitio en tu infraestructura actual para que mantengas el control total.'}
    ]
  },
  'ecommerce':{
    seoTitle:'Desarrollo Ecommerce y tiendas online | Humanospace · Otavalo, Ecuador',
    seoDescription:'Tiendas online a medida con catálogos claros, carrito optimizado y pagos locales e internacionales. Humanospace, Otavalo, Ecuador.',
    eyebrow:'Servicio 02 · Comercio electrónico',
    headline:'Tiendas online <em>listas para vender</em>.',
    lead:'Diseñamos experiencias de compra fluidas donde explorar el catálogo, elegir variantes y completar el pago resulta natural en cualquier pantalla.',
    imageAlt:'Astronauta humanoide rodeado de tarjetas holográficas de productos y anillos orbitales de ecommerce',
    deliverables:[
      {icon:0,title:'Catálogo y fichas persuasivas',text:'Presentación clara de productos, tallas, variantes, precios y disponibilidad.'},
      {icon:5,title:'Carrito y checkout sin fricción',text:'Reducimos pasos innecesarios para evitar abandonos en el momento del pago.'},
      {icon:3,title:'Pagos y envíos integrados',text:'Configuración de pasarelas locales e internacionales, transferencias y tarifas de envío.'},
      {icon:4,title:'Analítica de conversión',text:'Medición de productos más vistos, carritos iniciados y oportunidades de mejora.'}
    ],
    phases:[
      ['Auditoría de catálogo','Ordenamos categorías, atributos, fotografías y reglas de precios o promociones.'],
      ['Experiencia de compra','Diseñamos portada, colecciones, ficha de producto y carrito deslizable.'],
      ['Pagos, envíos y pruebas','Validamos pedidos de prueba, notificaciones, impuestos y métodos de pago.'],
      ['Lanzamiento y optimización','Acompañamos las primeras ventas y ajustamos detalles según datos reales.']
    ],
    useCases:[
      {title:'Marcas con catálogo propio',text:'Tiendas directas al consumidor con identidad visual diferenciada y foco en recompra.'},
      {title:'Negocios que venden por chat',text:'Paso ordenado de ventas manuales por WhatsApp a un catálogo digital autogestionable.'},
      {title:'Rediseño de tiendas lentas',text:'Optimización de estructura, velocidad y usabilidad en tiendas que ya reciben tráfico.'}
    ],
    faqs:[
      {q:'¿Qué plataformas utilizan para ecommerce?',a:'Elegimos la tecnología más conveniente para tu catálogo, volumen de pedidos e integraciones de pago en Ecuador o el exterior.'},
      {q:'¿Se pueden conectar pagos con tarjeta y transferencia?',a:'Sí. Integramos pasarelas compatibles con tarjetas de crédito/débito, botones de pago y flujos de confirmación por transferencia o WhatsApp.'},
      {q:'¿Pueden migrar productos desde otra tienda o Excel?',a:'Sí. Preparamos la importación estructurada de productos, imágenes, variantes y redirecciones para no perder posicionamiento.'},
      {q:'¿Cómo controlo mi inventario?',a:'Contarás con un panel claro para actualizar existencias, precios, pedidos y estados de envío.'}
    ]
  },
  'agentes-ia':{
    seoTitle:'Agentes de IA para negocios | Humanospace · Otavalo, Ecuador',
    seoDescription:'Agentes inteligentes que atienden consultas, califican clientes y agendan citas 24/7 conectados a tu web y WhatsApp.',
    eyebrow:'Servicio 03 · Automatización inteligente',
    headline:'Agentes de IA <em>que atienden por ti</em>.',
    lead:'Implementamos asistentes entrenados con la información real de tu negocio para responder al instante, agendar citas y derivar casos clave a tu equipo.',
    imageAlt:'Astronauta humanoide conectando con un núcleo luminoso de inteligencia artificial en el espacio',
    deliverables:[
      {icon:6,title:'Base de conocimiento propia',text:'Entrenamiento con tus servicios, precios referenciales, horarios y preguntas frecuentes.'},
      {icon:7,title:'Atención en web y WhatsApp',text:'Respuestas coherentes 24/7 en el canal donde tus clientes prefieren escribirte.'},
      {icon:5,title:'Reserva y captura de datos',text:'Recopilación ordenada de nombre, necesidad y horario antes de pasar la conversación.'},
      {icon:1,title:'Reglas y derivación humana',text:'Límites claros para que el agente escale a una persona cuando la consulta lo requiere.'}
    ],
    phases:[
      ['Mapeo de conversaciones','Analizamos las preguntas repetitivas y los objetivos de atención de tu equipo.'],
      ['Diseño de flujos y tono','Definimos personalidad, respuestas permitidas y reglas de seguridad de datos.'],
      ['Integración y pruebas','Conectamos el agente con tus canales, formularios o agenda y probamos casos límite.'],
      ['Monitoreo continuo','Revisamos conversaciones reales para afinar respuestas y ampliar cobertura.']
    ],
    useCases:[
      {title:'Clínicas, estudios y consultorios',text:'Resolución de dudas de servicios y pre-agendamiento de citas sin saturar recepción.'},
      {title:'Tiendas online',text:'Asistencia inmediata sobre tallas, stock, envíos y estado de pedidos.'},
      {title:'Equipos comerciales',text:'Calificación inicial de prospectos antes de asignar una llamada o cotización.'}
    ],
    faqs:[
      {q:'¿El agente inventa respuestas si no sabe algo?',a:'No. Configuramos límites estrictos para que responda solo con información verificada de tu negocio y derive a tu equipo si falta un dato.'},
      {q:'¿Puedo revisar lo que responde el agente?',a:'Sí. Antes de publicarlo validamos juntos baterías de preguntas reales y dejamos registro de las interacciones para mejora continua.'},
      {q:'¿Funciona fuera del horario de oficina?',a:'Sí. Atiende en segundos por la noche o fines de semana y deja listos los datos de contacto para el siguiente día.'},
      {q:'¿Se puede conectar con mi sitio web actual?',a:'Sí. Podemos integrarlo tanto en un sitio nuevo de Humanospace como en páginas o canales que ya tengas operando.'}
    ]
  },
  'marketing':{
    seoTitle:'Marketing digital estratégico | Humanospace · Otavalo, Ecuador',
    seoDescription:'Campañas digitales enfocadas en contactos y ventas reales, con medición transparente y creatividades alineadas a tu marca.',
    eyebrow:'Servicio 04 · Crecimiento medible',
    headline:'Marketing digital <em>con retorno claro</em>.',
    lead:'Planificamos campañas, mensajes y páginas de aterrizaje conectadas a métricas reales para atraer clientes calificados sin desperdiciar presupuesto.',
    imageAlt:'Astronauta humanoide rodeado de ondas de señal orbitales y curvas luminosas de crecimiento',
    deliverables:[
      {icon:3,title:'Estrategia por objetivos',text:'Definición de metas concretas: mensajes calificados, formularios o compras.'},
      {icon:2,title:'Creatividades y copys',text:'Piezas visuales y textos pensados para detener el scroll y explicar tu valor.'},
      {icon:4,title:'Pauta y embudos conectados',text:'Segmentación en buscadores y redes sociales dirigida a páginas optimizadas.'},
      {icon:5,title:'Reportes comprensibles',text:'Lectura mensual clara de inversión, coste por contacto y acciones para el siguiente ciclo.'}
    ],
    phases:[
      ['Diagnóstico comercial','Revisamos tu oferta, margen, público objetivo y resultados de campañas previas.'],
      ['Estructura de campaña','Preparamos audiencias, creatividades, eventos de medición y página de destino.'],
      ['Ejecución y pruebas A/B','Lanzamos variaciones controladas para detectar qué mensajes convierten mejor.'],
      ['Optimización mensual','Reasignamos inversión hacia los anuncios y canales con mejor desempeño.']
    ],
    useCases:[
      {title:'Lanzamiento de servicios locales',text:'Captación constante de clientes en Otavalo, Imbabura y todo Ecuador.'},
      {title:'Escalamiento de ecommerce',text:'Campañas de catálogo y retargeting para recuperar visitantes interesados.'},
      {title:'Validación de nuevas ofertas',text:'Pruebas rápidas de demanda antes de invertir en desarrollos mayores.'}
    ],
    faqs:[
      {q:'¿Cuánto debo invertir en pauta publicitaria?',a:'La inversión en anuncios se paga directo a las plataformas y se define según tu mercado y meta. Recomendamos iniciar con un presupuesto medible y escalar lo que funciona.'},
      {q:'¿Incluye el diseño de las piezas o anuncios?',a:'Sí. Diseñamos los formatos gráficos y redactamos los anuncios manteniendo la coherencia visual de tu marca.'},
      {q:'¿Cómo sé si las campañas generan clientes reales?',a:'Medimos clics a WhatsApp, envíos de formulario y conversiones en tu sitio para que no dependas solo de "me gusta".'},
      {q:'¿Puedo combinar marketing digital con SEO?',a:'Es la combinación ideal: las campañas generan flujo inmediato mientras el SEO construye tráfico orgánico sostenible.'}
    ]
  },
  'seo':{
    seoTitle:'Posicionamiento SEO técnico y de contenidos | Humanospace',
    seoDescription:'Optimización SEO técnica, de velocidad y contenidos para posicionar tu sitio web en Google y buscadores. Humanospace, Otavalo.',
    eyebrow:'Servicio 05 · Visibilidad orgánica',
    headline:'Posicionamiento SEO <em>sostenible</em>.',
    lead:'Optimizamos la estructura técnica, la velocidad y los contenidos de tu web para que quienes ya buscan lo que ofreces te encuentren primero.',
    imageAlt:'Astronauta humanoide observando una constelación de nodos de búsqueda y lentes ópticos en el espacio',
    deliverables:[
      {icon:4,title:'Auditoría técnica completa',text:'Corrección de rastreo, indexación, encabezados, enlaces rotos y Core Web Vitals.'},
      {icon:1,title:'Arquitectura de palabras clave',text:'Mapa de búsquedas reales de tus clientes organizado por intención y servicio.'},
      {icon:6,title:'SEO on-page y metadatos',text:'Títulos, descripciones, enlazado interno y datos estructurados bien implementados.'},
      {icon:3,title:'Seguimiento de posiciones',text:'Control de impresiones, clics orgánicos y páginas con mayor potencial de crecimiento.'}
    ],
    phases:[
      ['Rastreo inicial','Detectamos frenos técnicos, contenido duplicado y oportunidades rápidas.'],
      ['Investigación de demanda','Identificamos cómo buscan tus productos o servicios en tu zona o país.'],
      ['Implementación técnica y editorial','Aplicamos mejoras en código, velocidad, textos y jerarquía de páginas.'],
      ['Medición y expansión','Evaluamos evolución en Search Console y ampliamos contenidos estratégicos.']
    ],
    useCases:[
      {title:'Sitios invisibles en Google',text:'Webs bonitas que no reciben tráfico orgánico por falta de estructura y metadatos.'},
      {title:'Negocios locales y regionales',text:'Posicionamiento por ciudad o provincia para captar búsquedas con intención inmediata.'},
      {title:'Migraciones y rediseños',text:'Protección del tráfico existente mediante mapas de redirecciones y validación técnica.'}
    ],
    faqs:[
      {q:'¿En cuánto tiempo se ven resultados en SEO?',a:'Las correcciones técnicas y de indexación muestran señales en semanas; el posicionamiento competitivo suele consolidarse entre 3 y 6 meses.'},
      {q:'¿Garantizan el puesto número 1 en Google?',a:'Ninguna agencia seria puede prometer posiciones fijas porque el algoritmo cambia, pero sí garantizamos trabajo técnico verificable y crecimiento medible.'},
      {q:'¿Trabajan SEO en sitios que ya existen?',a:'Sí. Auditamos tu web actual y aplicamos las mejoras directamente o te entregamos el plan priorizado.'},
      {q:'¿Incluye optimización de velocidad?',a:'Sí. Revisamos imágenes, carga de scripts y estabilidad visual porque la velocidad impacta tanto al usuario como al posicionamiento.'}
    ]
  },
  'branding':{
    seoTitle:'Diseño y branding digital | Humanospace · Otavalo, Ecuador',
    seoDescription:'Identidad visual, logotipos, tipografía y sistemas gráficos digitales con carácter propio. Humanospace, Otavalo, Ecuador.',
    eyebrow:'Servicio 06 · Identidad visual',
    headline:'Diseño y branding <em>memorables</em>.',
    lead:'Construimos sistemas visuales coherentes —desde el logotipo hasta los componentes web— para que tu marca se reconozca al instante y transmita confianza.',
    imageAlt:'Astronauta humanoide esculpiendo prismas geométricos y retículas orbitales de identidad visual',
    deliverables:[
      {icon:2,title:'Logotipo e isotipo vectorial',text:'Marca principal, versiones reducidas y usos sobre fondos claros y oscuros.'},
      {icon:6,title:'Paleta, tipografía y estilo',text:'Reglas claras de color, fuentes y tratamiento visual para entorno digital e impreso.'},
      {icon:7,title:'Sistema de UI y componentes',text:'Botones, tarjetas, iconos y recursos listos para aplicar en web y redes sociales.'},
      {icon:5,title:'Manual de uso práctico',text:'Guía directa y editable para que cualquier miembro de tu equipo mantenga coherencia.'}
    ],
    phases:[
      ['Exploración de marca','Entendemos tu historia, diferenciadores, referentes y personalidad deseada.'],
      ['Conceptos visuales','Presentamos rutas creativas con aplicaciones reales sobre web y piezas sociales.'],
      ['Refinamiento del sistema','Ajustamos proporciones, contrastes, iconografía y variantes tipográficas.'],
      ['Entrega de archivos finales','Recibes SVG, PNG, guías de estilo y plantillas listas para producción.']
    ],
    useCases:[
      {title:'Marcas que nacen',text:'Identidad sólida desde el día uno para proyectar profesionalismo y diferenciarse.'},
      {title:'Rebranding digital',text:'Actualización de marcas tradicionales que necesitan verse actuales en pantallas modernas.'},
      {title:'Consistencia multi-canal',text:'Unificación estética entre sitio web, tienda online, presentaciones y redes sociales.'}
    ],
    faqs:[
      {q:'¿Puedo renovar mi estética sin cambiar mi logotipo actual?',a:'Sí. Podemos conservar tu logotipo y crear alrededor una paleta, tipografía y sistema visual moderno.'},
      {q:'¿En qué formatos entregan los archivos?',a:'Entregamos archivos vectoriales escalables (SVG/PDF) y exportaciones optimizadas para web y redes.'},
      {q:'¿Se incluye el diseño aplicado a la web?',a:'Sí. Podemos diseñar tanto el sistema de marca como las pantallas clave o conectar directamente con nuestro servicio de desarrollo web.'},
      {q:'¿Cuántas revisiones incluye el proceso?',a:'Trabajamos por entregas revisables en cada fase para afinar detalles contigo antes de cerrar los archivos finales.'}
    ]
  }
}

function renderServicePage(shellHtml,svc){
  const detail=serviceDetails[svc.id]
  const $=load(shellHtml)
  $('html').attr('lang','es')
  $('title').text(detail.seoTitle)
  $('meta[property="og:title"],meta[name="twitter:title"]').attr('content',detail.seoTitle)
  $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content',detail.seoDescription)
  $('meta[property="og:site_name"]').attr('content','Humanospace')
  $('meta[property="og:url"],meta[property^="og:image"]').remove()

  // Remove home-only assets and append shared subpage styles
  $('link[href="/humanospace/home.css"],link[href="/humanospace/logos.css"]').remove()
  $('script[src="/humanospace/home.js"],script[src="/humanospace/logos.js"]').remove()
  if(!$('link[href="/humanospace/pages.css"]').length){
    $('head').append('<link rel="stylesheet" href="/humanospace/pages.css">')
  }
  if(!$('link[href="/humanospace/contact.css"]').length){
    $('head').append('<link rel="stylesheet" href="/humanospace/contact.css">')
  }
  if(!$('script[src^="/humanospace/contact.js"]').length){
    $('head').append('<script defer src="/humanospace/contact.js?v=2"></script>')
  }

  $('body').addClass('hs-subpage')
  const main=$('main')
  const stars=main.children('.star-field, .star-field-far, script').clone()
  main.empty()

  const others=services.filter(s=>s.id!==svc.id)
  const deliverablesHtml=detail.deliverables.map(d=>`
    <article class="hs-card">
      <div class="hs-card__icon"><img src="/humanospace/i${d.icon}.svg" alt=""></div>
      <h3>${d.title}</h3>
      <p>${d.text}</p>
    </article>
  `).join('')

  const phasesHtml=detail.phases.map(([t,p],i)=>`
    <article class="hs-card">
      <span class="hs-card__num">FASE 0${i+1}</span>
      <h3>${t}</h3>
      <p>${p}</p>
    </article>
  `).join('')

  const casesHtml=detail.useCases.map(c=>`
    <article class="hs-card">
      <h3>${c.title}</h3>
      <p>${c.text}</p>
    </article>
  `).join('')

  const faqsHtml=detail.faqs.map((f,i)=>`
    <details class="agency-faq__item"${i===0?' open':''}>
      <summary>
        <h3>${f.q}</h3>
        <span aria-hidden="true">+</span>
      </summary>
      <div class="agency-faq__answer"><p>${f.a}</p></div>
    </details>
  `).join('')

  const othersHtml=others.map(o=>`
    <a class="hs-card hs-other-card" href="${o.url}">
      <div>
        <div class="hs-card__icon"><img src="/humanospace/i${o.icon}.svg" alt=""></div>
        <h3>${o.name}</h3>
        <p>${o.intro}</p>
      </div>
      <span class="hs-other-card__cta">Explorar servicio →</span>
    </a>
  `).join('')

  main.append(`
    <div class="hs-subpage-main">
      <div class="hs-wrap">
        <nav class="hs-breadcrumb" aria-label="Ruta de navegación">
          <a href="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <a href="/#servicios">Servicios</a>
          <span aria-hidden="true">/</span>
          <span>${svc.name}</span>
        </nav>

        <section class="hs-hero" aria-labelledby="hs-service-title">
          <div>
            <span class="hs-kicker"><img src="/humanospace/i${svc.icon}.svg" alt="">${detail.eyebrow}</span>
            <h1 class="hs-title" id="hs-service-title">${detail.headline}</h1>
            <p class="hs-lead">${detail.lead}</p>
            <div class="hs-hero__actions">
              <a class="button" href="${whatsapp}">Solicitar propuesta por WhatsApp</a>
              <a class="button-secondary" href="#entregables">Ver qué incluye</a>
            </div>
          </div>
          <div class="hs-hero__visual">
            <img src="${svc.image}" alt="${detail.imageAlt}" width="1200" height="900" decoding="async">
          </div>
        </section>

        <section class="hs-section" id="entregables" aria-labelledby="hs-entregables-title">
          <div class="hs-sec-head">
            <div>
              <p class="hs-sec-eyebrow">Alcance técnico y creativo</p>
              <h2 class="hs-sec-title" id="hs-entregables-title">Qué incluye <em>${svc.name.toLowerCase()}</em></h2>
            </div>
            <p class="hs-sec-sub">Cada entrega se diseña y verifica contigo para que funcione en condiciones reales desde el primer día.</p>
          </div>
          <div class="hs-grid-4">${deliverablesHtml}</div>
        </section>

        <section class="hs-section" aria-labelledby="hs-fases-title">
          <div class="hs-sec-head">
            <div>
              <p class="hs-sec-eyebrow">Órbita de trabajo</p>
              <h2 class="hs-sec-title" id="hs-fases-title">Cómo lo ejecutamos <em>paso a paso</em></h2>
            </div>
            <p class="hs-sec-sub">Un proceso claro y transparente de principio a fin, con avances revisables en cada etapa.</p>
          </div>
          <div class="hs-grid-4">${phasesHtml}</div>
        </section>

        <section class="hs-section" aria-labelledby="hs-casos-title">
          <div class="hs-sec-head">
            <div>
              <p class="hs-sec-eyebrow">Aplicaciones reales</p>
              <h2 class="hs-sec-title" id="hs-casos-title">Ideal para <em>tu proyecto</em></h2>
            </div>
          </div>
          <div class="hs-grid-3">${casesHtml}</div>
        </section>

        <section class="hs-section" aria-labelledby="hs-faq-title">
          <div class="hs-sec-head">
            <div>
              <p class="hs-sec-eyebrow">Dudas frecuentes</p>
              <h2 class="hs-sec-title" id="hs-faq-title">Preguntas sobre <em>${svc.name.toLowerCase()}</em></h2>
            </div>
          </div>
          <div class="hs-faq-list">${faqsHtml}</div>
        </section>

        <section class="hs-section" aria-labelledby="hs-otros-title">
          <div class="hs-sec-head">
            <div>
              <p class="hs-sec-eyebrow">Ecosistema Humanospace</p>
              <h2 class="hs-sec-title" id="hs-otros-title">Explora otros <em>servicios</em></h2>
            </div>
          </div>
          <div class="hs-grid-3">${othersHtml}</div>
        </section>

        ${buildContactSection({defaultService:svc.id})}
      </div>
    </div>
  `)

  main.append(stars)
  applyNavigation($,{isHome:false})
  return $.html()
}

module.exports=function generateServices(shellHtml){
  for(const svc of services){
    const html=renderServicePage(shellHtml,svc)
    fs.mkdirSync('site'+svc.url,{recursive:true})
    fs.writeFileSync('site'+svc.url+'/index.html',html)
  }
}
