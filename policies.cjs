const {whatsapp,email,applyNavigation}=require('./navigation.cjs')

const policyPages={
  '/policies/refund-policy':{
    title:'Política de reembolso | Humanospace · Otavalo, Ecuador',
    description:'Condiciones transparentes sobre anticipos, hitos, cancelaciones y reembolsos para servicios digitales de Humanospace.',
    eyebrow:'Documento legal · Políticas comerciales',
    heading:'Política de <em>reembolso</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'alcance',
        title:'1. Naturaleza de nuestros servicios digitales',
        html:`<p>Humanospace presta servicios digitales a medida —incluyendo desarrollo web, tiendas ecommerce, agentes de IA, marketing digital, posicionamiento SEO, diseño y branding— desde Otavalo, Ecuador. Al tratarse de horas de ingeniería, diseño y estrategia personalizadas para cada cliente, no manejamos devoluciones de productos físicos.</p>`
      },
      {
        id:'anticipos',
        title:'2. Anticipos y pagos por hitos',
        html:`<p>Todo proyecto inicia tras la aprobación de la propuesta económica y el pago del anticipo acordado (habitualmente el 50 % al inicio y el saldo por hitos o al cierre). Este anticipo reserva capacidad técnica de nuestro equipo y cubre las fases iniciales de diagnóstico, arquitectura y prototipado.</p>`
      },
      {
        id:'cancelacion-antes',
        title:'3. Cancelación antes de iniciar el trabajo',
        html:`<p>Si decides cancelar un proyecto antes de la reunión inicial de arranque y sin que el equipo haya comenzado tareas de investigación, diseño o configuración, reembolsaremos el 100 % del anticipo recibido, descontando únicamente las comisiones bancarias o de pasarela aplicables si existieran.</p>`
      },
      {
        id:'cancelacion-curso',
        title:'4. Cancelación durante la ejecución del proyecto',
        html:`<p>Si el proyecto se cancela una vez iniciado:</p>
        <ul>
          <li>Se liquidarán las horas y entregables efectivamente avanzados hasta la fecha de notificación por escrito.</li>
          <li>Si el monto pagado supera el valor del avance ejecutado, se devolverá la diferencia proporcional en un plazo máximo de 15 días hábiles.</li>
          <li>Se entregarán al cliente los archivos y avances correspondientes al trabajo ya cubierto.</li>
        </ul>`
      },
      {
        id:'recurrentes',
        title:'5. Planes mensuales y servicios recurrentes',
        html:`<p>Los planes continuos de soporte, marketing digital o SEO pueden cancelarse en cualquier momento avisando con al menos 7 días de anticipación antes del siguiente ciclo de facturación. Los periodos ya iniciados o ejecutados no son reembolsables de forma parcial.</p>`
      },
      {
        id:'terceros',
        title:'6. Costes externos y herramientas de terceros',
        html:`<p>Los pagos realizados en nombre del cliente por registros de dominio, servidores, licencias de software, plantillas, créditos de API o inversión directa en pauta publicitaria se rigen por las políticas de cada proveedor externo y no son reembolsables por Humanospace una vez emitidos.</p>`
      },
      {
        id:'solicitud',
        title:'7. Cómo solicitar una revisión o reembolso',
        html:`<p>Si tienes algún inconveniente con una entrega o requieres evaluar un reembolso, escríbenos directamente a <a href="mailto:${email}">${email}</a> o por <a href="${whatsapp}">WhatsApp (+593 97 887 5228)</a> indicando tu nombre, referencia del proyecto y el motivo. Respondemos cada solicitud en un máximo de 3 días hábiles.</p>`
      }
    ]
  },
  '/policies/privacy-policy':{
    title:'Política de privacidad | Humanospace · Otavalo, Ecuador',
    description:'Cómo recopila, utiliza y protege Humanospace tus datos personales conforme a la normativa aplicable y la LOPDP de Ecuador.',
    eyebrow:'Documento legal · Protección de datos',
    heading:'Política de <em>privacidad</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'responsable',
        title:'1. Responsable del tratamiento',
        html:`<p>El responsable del tratamiento de los datos personales recabados a través de este sitio y nuestros canales de contacto es <strong>Humanospace</strong>, agencia digital con sede en Otavalo, Imbabura, Ecuador.</p>
        <ul>
          <li>Correo electrónico de contacto: <a href="mailto:${email}">${email}</a></li>
          <li>Teléfono / WhatsApp: <a href="${whatsapp}">+593 97 887 5228</a></li>
        </ul>`
      },
      {
        id:'datos',
        title:'2. Datos que podemos recopilar',
        html:`<p>Recopilamos únicamente la información necesaria para comunicarnos contigo o prestar los servicios contratados:</p>
        <ul>
          <li><strong>Datos de contacto:</strong> nombre, correo electrónico, número de teléfono/WhatsApp, empresa o ciudad.</li>
          <li><strong>Datos de proyecto:</strong> información sobre tus objetivos web, marca, accesos autorizados o requerimientos técnicos que decidas compartirnos.</li>
          <li><strong>Preferencias técnicas locales:</strong> ajustes visuales o de accesibilidad guardados exclusivamente en tu navegador (<code>localStorage</code>).</li>
        </ul>`
      },
      {
        id:'finalidades',
        title:'3. Finalidades y base legal del tratamiento',
        html:`<p>Tratamos tus datos con base en tu consentimiento expreso, la gestión de medidas precontractuales y la ejecución de contratos de servicios conforme a la Ley Orgánica de Protección de Datos Personales (LOPDP) del Ecuador:</p>
        <ul>
          <li>Responder consultas, preparar cotizaciones y coordinar reuniones.</li>
          <li>Diseñar, desarrollar, entregar y dar soporte a los proyectos contratados.</li>
          <li>Emitir comprobantes, facturación y cumplir obligaciones legales aplicables.</li>
        </ul>`
      },
      {
        id:'comparticion',
        title:'4. No comercialización ni transferencia indebida',
        html:`<p>Humanospace <strong>no vende, alquila ni comercializa</strong> tu información personal con terceros. Únicamente compartimos datos cuando es estrictamente necesario para operar herramientas acordadas contigo (como alojamiento web o pasarelas contratadas por tu empresa) o por mandato legal de autoridad competente.</p>`
      },
      {
        id:'conservacion',
        title:'5. Conservación y seguridad de la información',
        html:`<p>Conservamos tus datos solo durante el tiempo necesario para atender tu solicitud, mantener la relación contractual y cumplir plazos legales contables o de garantía. Aplicamos buenas prácticas de seguridad, acceso restringido y cifrado en tránsito para resguardar la información recibida.</p>`
      },
      {
        id:'derechos',
        title:'6. Tus derechos como titular de datos',
        html:`<p>En cualquier momento puedes ejercer tus derechos de acceso, rectificación, actualización, eliminación, oposición, suspensión y portabilidad enviando un correo a <a href="mailto:${email}">${email}</a> con el asunto <em>"Derechos de privacidad"</em>. Atenderemos tu petición dentro de los plazos establecidos por la ley.</p>`
      }
    ]
  },
  '/policies/terms-of-service':{
    title:'Condiciones de servicio | Humanospace · Otavalo, Ecuador',
    description:'Términos que regulan el uso del sitio web y la contratación de servicios digitales con Humanospace.',
    eyebrow:'Documento legal · Marco contractual',
    heading:'Condiciones de <em>servicio</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'aceptacion',
        title:'1. Aceptación y objeto',
        html:`<p>Al navegar por este sitio web o contratar servicios con <strong>Humanospace</strong> (Otavalo, Ecuador), aceptas las presentes Condiciones de Servicio. El sitio tiene carácter informativo y comercial; cada proyecto contratado se regirá además por su propuesta técnica y económica específica.</p>`
      },
      {
        id:'servicios',
        title:'2. Alcance de los servicios y cotizaciones',
        html:`<p>Ofrecemos servicios de desarrollo web, ecommerce, agentes de IA, marketing digital, posicionamiento SEO, diseño y branding. Toda cotización emitida tiene una vigencia de 15 días calendario salvo indicación distinta, y detalla entregables, cronograma estimado e inversión.</p>`
      },
      {
        id:'obligaciones',
        title:'3. Colaboración e insumos del cliente',
        html:`<p>Para cumplir los plazos acordados, el cliente se compromete a proporcionar oportunamente textos, logotipos, fotografías, credenciales necesarias y aprobaciones en cada etapa. Los retrasos en la entrega de insumos o revisiones desplazan proporcionalmente las fechas de lanzamiento.</p>`
      },
      {
        id:'propiedad',
        title:'4. Propiedad intelectual',
        html:`<p>Una vez completado el pago total del proyecto, el cliente obtiene los derechos de uso y titularidad sobre los entregables finales desarrollados a medida para su marca. Humanospace conserva la titularidad sobre librerías base, utilidades genéricas o metodologías propias preexistentes, otorgando licencia de uso continua dentro del proyecto entregado.</p>`
      },
      {
        id:'confidencialidad',
        title:'5. Confidencialidad',
        html:`<p>Ambas partes mantendrán en estricta confidencialidad cualquier información comercial, estratégica, técnica o de accesos compartida durante la evaluación y ejecución del proyecto. Solo mostraremos trabajos publicados en nuestro portafolio cuando el cliente lo autorice o no exista restricción expresa.</p>`
      },
      {
        id:'responsabilidad',
        title:'6. Limitación de responsabilidad y terceros',
        html:`<p>Humanospace entrega los proyectos probados en navegadores y dispositivos estándar vigentes. No somos responsables por caídas, cambios de tarifas o fallos originados en servicios de terceros externos (alojamiento, dominios, APIs de IA o pasarelas de pago) ni por modificaciones realizadas por personas ajenas tras la entrega.</p>`
      },
      {
        id:'ley',
        title:'7. Legislación aplicable y contacto',
        html:`<p>Estas condiciones se interpretan conforme a las leyes de la República del Ecuador. Ante cualquier consulta o discrepancia, priorizamos la resolución directa y amistosa escribiendo a <a href="mailto:${email}">${email}</a> o por <a href="${whatsapp}">WhatsApp</a>.</p>`
      }
    ]
  },
  '/pages/cookies':{
    title:'Política de cookies | Humanospace · Otavalo, Ecuador',
    description:'Información clara sobre el uso de almacenamiento local y cookies técnicas en el sitio de Humanospace.',
    eyebrow:'Documento legal · Transparencia técnica',
    heading:'Política de <em>cookies</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'que-son',
        title:'1. Qué son las cookies y el almacenamiento local',
        html:`<p>Las cookies y el almacenamiento local (<code>localStorage</code> / <code>sessionStorage</code>) son pequeños registros que tu navegador guarda para recordar preferencias entre vistas y mejorar la experiencia sin pedirte configurar lo mismo en cada página.</p>`
      },
      {
        id:'uso-humanospace',
        title:'2. Cómo los utiliza Humanospace',
        html:`<p>Este sitio web prioriza tu privacidad: <strong>no cargamos píxeles publicitarios ni rastreadores de terceros de seguimiento entre sitios</strong>. Solo usamos almacenamiento local técnico en tu propio navegador cuando interactúas con funciones opcionales de la interfaz.</p>`
      },
      {
        id:'inventario',
        title:'3. Inventario de claves locales empleadas',
        html:`<p>A continuación detallamos los registros técnicos que el sitio puede guardar en tu dispositivo:</p>
        <div class="hs-table-wrap">
          <table class="hs-table">
            <thead>
              <tr><th>Clave</th><th>Finalidad</th><th>Tipo</th><th>Duración</th></tr>
            </thead>
            <tbody>
              <tr><td><code>hs-wordmark-v2</code></td><td>Guarda la variante de logotipo elegida en el panel <code>?diseno</code>.</td><td>Preferencia UI</td><td>Persistente local</td></tr>
              <tr><td><code>hs-buttons</code></td><td>Recuerda estilo de botones, radio de esquinas y color en el panel <code>?diseno</code>.</td><td>Preferencia UI</td><td>Persistente local</td></tr>
              <tr><td><code>agency-sound</code></td><td>Almacena si activaste o silenciaste efectos de sonido en el recorrido de etapas.</td><td>Preferencia UI</td><td>Persistente local</td></tr>
              <tr><td><code>hs-privacy-prefs</code></td><td>Registra tus preferencias guardadas desde el centro de privacidad.</td><td>Privacidad</td><td>Persistente local</td></tr>
              <tr><td><code>hs-flight-at</code></td><td>Conserva temporalmente el punto del recorrido de etapas dentro de la pestaña actual.</td><td>Sesión</td><td>Hasta cerrar pestaña</td></tr>
            </tbody>
          </table>
        </div>`
      },
      {
        id:'gestion',
        title:'4. Control y limpieza desde esta página o tu navegador',
        html:`<p>Puedes eliminar o bloquear cookies y almacenamiento local en cualquier momento desde la configuración de privacidad de Chrome, Firefox, Safari o Edge. También puedes limpiar nuestras preferencias locales de forma inmediata con el siguiente control:</p>
        <div class="hs-pref-box" data-hs-cookie-box>
          <strong>Preferencias guardadas en este navegador</strong>
          <p id="hs-cookie-summary" style="margin:.45rem 0 0;font-size:.93rem;color:rgba(222,232,248,.8)">Comprobando estado local...</p>
          <div class="hs-pref-actions">
            <button type="button" class="button" id="hs-cookie-reset">Restablecer preferencias locales</button>
          </div>
          <p class="hs-pref-status" id="hs-cookie-status" role="status"></p>
        </div>
        <script>
          (()=>{
            const keys=['hs-wordmark-v2','hs-buttons','agency-sound','hs-privacy-prefs'];
            const sum=document.getElementById('hs-cookie-summary');
            const st=document.getElementById('hs-cookie-status');
            const btn=document.getElementById('hs-cookie-reset');
            function refresh(){
              const active=keys.filter(k=>localStorage.getItem(k)!==null);
              sum.textContent=active.length?'Claves activas actualmente: '+active.join(', '):'No hay preferencias guardadas actualmente en tu navegador.';
            }
            refresh();
            btn?.addEventListener('click',()=>{
              keys.forEach(k=>localStorage.removeItem(k));
              sessionStorage.clear();
              refresh();
              st.textContent='Preferencias locales restablecidas correctamente.';
            });
          })();
        </script>`
      },
      {
        id:'contacto-cookies',
        title:'5. Consultas adicionales',
        html:`<p>Si deseas más detalles técnicos sobre el funcionamiento de este sitio, contáctanos en <a href="mailto:${email}">${email}</a>.</p>`
      }
    ]
  },
  '/pages/accessibility':{
    title:'Declaración de accesibilidad | Humanospace · Otavalo, Ecuador',
    description:'Compromiso de Humanospace con la accesibilidad digital WCAG 2.2 Nivel AA, controles de movimiento y canales de reporte.',
    eyebrow:'Documento legal · Inclusión digital',
    heading:'Declaración de <em>accesibilidad</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'compromiso',
        title:'1. Nuestro compromiso',
        html:`<p>En <strong>Humanospace</strong> creemos que la web debe ser comprensible, navegable y usable por todas las personas, independientemente de sus capacidades visuales, auditivas, motoras o cognitivas. Trabajamos tomando como referencia las Pautas de Accesibilidad para el Contenido Web (<strong>WCAG 2.2 Nivel AA</strong>).</p>`
      },
      {
        id:'medidas',
        title:'2. Medidas aplicadas en este sitio',
        html:`<ul>
          <li><strong>Control de movimiento:</strong> el sitio respeta la preferencia del sistema <code>prefers-reduced-motion</code> e incluye un botón visible para pausar animaciones en cualquier momento.</li>
          <li><strong>Navegación por teclado:</strong> menús, preguntas frecuentes, enlaces y controles de recorrido pueden operarse sin ratón usando <code>Tab</code>, <code>Enter</code>, flechas y <code>Esc</code>.</li>
          <li><strong>Semántica y lectores de pantalla:</strong> estructura jerárquica de encabezados, etiquetas <code>aria-label</code> descriptivas y textos alternativos en imágenes informativas.</li>
          <li><strong>Contraste y tipografía escalable:</strong> tamaños fluidos legibles y alto contraste entre textos y fondos espaciales oscuros.</li>
        </ul>`
      },
      {
        id:'compatibilidad',
        title:'3. Compatibilidad con tecnologías de apoyo',
        html:`<p>El sitio está diseñado para funcionar correctamente en versiones modernas de Chrome, Firefox, Safari y Edge tanto en escritorio como en dispositivos móviles, así como con lectores de pantalla habituales (NVDA, VoiceOver y TalkBack).</p>`
      },
      {
        id:'limitaciones',
        title:'4. Mejora continua y limitaciones conocidas',
        html:`<p>Algunas experiencias experimentales con gráficos 3D o animaciones de desplazamiento se desactivan o simplifican automáticamente cuando se activa la pausa de movimiento para evitar molestias vestibulares. Auditamos de forma periódica nuevas páginas para corregir cualquier barrera detectada.</p>`
      },
      {
        id:'reporte',
        title:'5. Canal para reportar dificultades de accesibilidad',
        html:`<p>Si encuentras algún contenido difícil de leer o navegar, o necesitas información en un formato alternativo, escríbenos a <a href="mailto:${email}">${email}</a> o por <a href="${whatsapp}">WhatsApp (+593 97 887 5228)</a> indicando la página y el problema observado para atenderlo con prioridad.</p>`
      }
    ]
  },
  '/pages/ccpa-opt-out':{
    title:'No vendas ni compartas mi información personal | Humanospace',
    description:'Centro de preferencias de privacidad y ejercicio de derechos sobre datos personales en Humanospace.',
    eyebrow:'Documento legal · Control de privacidad',
    heading:'No vendas ni compartas <em>mi información</em>',
    updated:'17 de diciembre de 2026',
    sections:[
      {
        id:'postura',
        title:'1. Postura de Humanospace sobre venta y compartición de datos',
        html:`<p><strong>Humanospace no vende ni comparte tu información personal</strong> con intermediarios de datos, redes publicitarias ni terceros para publicidad conductual entre contextos, tanto conforme a la Ley de Privacidad del Consumidor de California (CCPA/CPRA) como a la Ley Orgánica de Protección de Datos Personales (LOPDP) de Ecuador.</p>`
      },
      {
        id:'derechos-privacidad',
        title:'2. Tus derechos de exclusión y control',
        html:`<p>Incluso cuando no realizamos venta de datos, te ofrecemos control transparente para:</p>
        <ul>
          <li>Conocer qué información tuya conservamos a partir de consultas o proyectos.</li>
          <li>Solicitar la eliminación o rectificación de tus datos de contacto.</li>
          <li>Rechazar cualquier uso no esencial de datos o comunicaciones comerciales futuras.</li>
        </ul>`
      },
      {
        id:'preferencias-panel',
        title:'3. Preferencias de privacidad en este dispositivo',
        html:`<p>Puedes registrar tu preferencia explícita de exclusión y bloqueo de funciones opcionales directamente aquí (la preferencia se guarda de forma local en tu navegador):</p>
        <div class="hs-pref-box">
          <div class="hs-pref-row">
            <div>
              <strong>Almacenamiento técnico esencial</strong>
              <p style="margin:.2rem 0 0;font-size:.88rem;color:rgba(218,228,247,.72)">Necesario para respetar tus propias decisiones de privacidad y accesibilidad.</p>
            </div>
            <span style="color:#87efdf;font-size:.88rem">Siempre activo</span>
          </div>
          <div class="hs-pref-row">
            <label for="hs-optout-analytics" style="cursor:pointer">
              <strong>Bloquear medición opcional y personalización visual</strong>
              <span style="display:block;font-size:.88rem;color:rgba(218,228,247,.72)">Desactiva el guardado de preferencias opcionales no esenciales en este sitio.</span>
            </label>
            <input type="checkbox" id="hs-optout-analytics" style="width:20px;height:20px;accent-color:#87efdf;cursor:pointer">
          </div>
          <div class="hs-pref-actions">
            <button type="button" class="button" id="hs-save-privacy">Guardar preferencias</button>
          </div>
          <p class="hs-pref-status" id="hs-privacy-status" role="status"></p>
        </div>
        <script>
          (()=>{
            const key='hs-privacy-prefs';
            const chk=document.getElementById('hs-optout-analytics');
            const btn=document.getElementById('hs-save-privacy');
            const st=document.getElementById('hs-privacy-status');
            try{
              const saved=JSON.parse(localStorage.getItem(key)||'{}');
              if(chk&&typeof saved.optOut==='boolean')chk.checked=saved.optOut;
              if(saved.updatedAt&&st)st.textContent='Preferencia activa guardada el '+saved.updatedAt+'.';
            }catch{}
            btn?.addEventListener('click',()=>{
              const now=new Date().toLocaleDateString('es-EC');
              localStorage.setItem(key,JSON.stringify({optOut:!!chk?.checked,updatedAt:now}));
              if(st)st.textContent=chk?.checked
                ?'Exclusión registrada localmente ('+now+'). No se guardarán datos opcionales.'
                :'Preferencias actualizadas correctamente ('+now+').';
            });
          })();
        </script>`
      },
      {
        id:'solicitud-formal',
        title:'4. Solicitudes formales por correo o WhatsApp',
        html:`<p>Si deseas ejercer formalmente tu derecho de eliminación, acceso o no compartición sobre registros de consultas previas, contáctanos en <a href="mailto:${email}">${email}</a> con el asunto <em>"No vender ni compartir mi información"</em> o por <a href="${whatsapp}">WhatsApp (+593 97 887 5228)</a>.</p>`
      },
      {
        id:'enlaces-relacionados',
        title:'5. Documentos relacionados',
        html:`<p>Para información completa sobre tratamiento de datos y almacenamiento en el navegador, consulta nuestra <a href="/policies/privacy-policy">Política de privacidad</a> y nuestra <a href="/pages/cookies">Política de cookies</a>.</p>`
      }
    ]
  }
}

module.exports=function applyPolicyPage($,path){
  const cfg=policyPages[path]
  if(!cfg)return false
  $('html').attr('lang','es')
  $('title').text(cfg.title)
  $('meta[property="og:title"],meta[name="twitter:title"]').attr('content',cfg.title)
  $('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').attr('content',cfg.description)
  $('meta[property="og:site_name"]').attr('content','Humanospace')
  $('meta[property="og:url"],meta[property^="og:image"]').remove()

  if(!$('link[href="/humanospace/pages.css"]').length){
    $('head').append('<link rel="stylesheet" href="/humanospace/pages.css">')
  }
  $('body').addClass('hs-subpage')
  const main=$('main')
  const stars=main.children('.star-field, .star-field-far, script').clone()
  main.empty()

  const tocHtml=cfg.sections.map(s=>`<li><a href="#${s.id}">${s.title}</a></li>`).join('')
  const bodyHtml=cfg.sections.map(s=>`
    <section id="${s.id}" aria-labelledby="h-${s.id}">
      <h2 id="h-${s.id}">${s.title}</h2>
      ${s.html}
    </section>
  `).join('')

  main.append(`
    <div class="hs-subpage-main">
      <div class="hs-wrap hs-wrap--narrow">
        <nav class="hs-breadcrumb" aria-label="Ruta de navegación">
          <a href="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <span>Legal</span>
          <span aria-hidden="true">/</span>
          <span>${cfg.heading.replace(/<[^>]+>/g,'')}</span>
        </nav>

        <header class="hs-policy-header">
          <span class="hs-kicker">${cfg.eyebrow}</span>
          <h1 class="hs-title">${cfg.heading}</h1>
          <div class="hs-policy-meta">
            <span>Responsable: Humanospace · Otavalo, Ecuador</span>
            <span>Última actualización: ${cfg.updated}</span>
          </div>
        </header>

        <nav class="hs-policy-toc" aria-label="Contenido de este documento">
          <h2>Índice de secciones</h2>
          <ul>${tocHtml}</ul>
        </nav>

        <article class="hs-policy-body">
          ${bodyHtml}
        </article>
      </div>
    </div>
  `)

  main.append(stars)
  applyNavigation($,{isHome:false})
  return true
}
