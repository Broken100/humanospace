const fs=require('fs')
const dir='/humanospace/'
const paths=[
 'M5 8h22l2 21H3L5 8ZM11 12V7a5 5 0 0 1 10 0v5',
 'M12 8l-8 8 8 8m8-16 8 8-8 8',
 'M5 23 22 6l5 5-17 17H5zM18 10l5 5',
 'M5 27V16m10 11V5m10 22V11',
 'M4 25 14 15l5 5L29 8M19 8h10v10',
 'M5 16h22M18 7l9 9-9 9',
 'M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3z',
 'M7 17v-2a9 9 0 0 1 18 0v8h-5v-8h5M7 15H3v8h5v-8M25 22q0 6-9 6'
]
paths.forEach((d,i)=>fs.writeFileSync('site'+dir+'i'+i+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="none" stroke="#ecfaff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/></svg>'))
function copy(s){
 return s.replace(/binaery(?!\.com)|humanospace/gi,'Humano Space')
 .replace(/Shopify(?:\s+(?:Plus|Gold|Partners?))?/gi,'ecommerce')
 .replace(/tiendas? (?:en |de )?ecommerce/gi,x=>x.toLowerCase().startsWith('tiendas')?'tiendas online':'tienda online')
 .replace(/ecommerce sitios diseñados y construidos/gi,'tiendas online diseñadas y desarrolladas')
 .replace(/DTC Strategy/g,'Estrategia de venta directa').replace(/Diseño & & UX/g,'Diseño y experiencia de usuario')
 .replace(/Nuestra baraja/g,'Presentación').replace(/Notas Dev/g,'Notas de desarrollo')
 .replace(/ecommerce (?:y|o) ecommerce/gi,'ecommerce').replace(/(?:socio|partner) (?:Gold )?de ecommerce/gi,'Especialista en ecommerce')
}
function logoBanner(){
 // Una sola fila con los logos reales: astronauta, Google y letras Humano Space (marcas.svg).
 const logos=[['humano','0 0 52 48'],['google','0 0 148 48'],['palabras','0 0 190 98']]
 const half=[...logos,...logos].map(([id,box])=>`<svg class="hs-logos__${id}" viewBox="${box}" aria-hidden="true"><use href="/humanospace/marcas.svg#${id}"></use></svg>`).join('')
 return `<div class="hs-logos__row"><div>${half}</div><div aria-hidden="true">${half}</div></div>`
}
module.exports=function visual($){
 function visit(e){
 if(['style','script','svg'].includes(e.name))return
 if(e.type==='text')e.data=copy(e.data)
 for(const k of ['alt','title','aria-label','placeholder','data-chapter','data-label','data-text'])if(e.attribs?.[k])e.attribs[k]=copy(e.attribs[k])
 e.children?.forEach(visit)
 }
 $('body,title').each((i,e)=>visit(e))
 $('meta[content]').filter((i,e)=>/description|title|site_name/.test(e.attribs.name||e.attribs.property||'')).each((i,e)=>e.attribs.content=copy(e.attribs.content))
 $('.hs-logo').attr({src:dir+'humano-space.svg',alt:'Humano Space'})
 const home=$('.agency-orb__title').length>0
 $('.agency-rslider__cred--tier strong').text('Ecommerce a medida')
 $('.agency-rslider__cred--tier small').text('Diseño, desarrollo y optimización de tiendas online')
 $('a[href*="shopify.pxf"],a[href*="shopify.com"]').each((i,e)=>$(e).closest('li').length?$(e).closest('li').remove():$(e).remove())
 $('a[href*="What+does"],a[href*="Binaery%3F"]').each((i,e)=>e.attribs.href=e.attribs.href.replace(/Binaery/g,'Humano%20Space').replace(/Shopify%20Plus/gi,'ecommerce'))
 $('.agency-logos--row').closest('.shopify-section').remove()
 $('[data-space-drift],.agency-flight__anchor,.agency-flight__mast,.agency-flight__arm,.agency-flight__puff,.agency-flight__bed-moon').remove()
 if(home){
   $('head').append('<link rel="stylesheet" href="/humanospace/logos.css"><script defer src="/humanospace/logos.js"></script>')
   $('.agency-logos').replaceWith($('<div class="hs-logos" role="img" aria-label="Logos de Humano Space y Google">').html(logoBanner()))
 }else{
   $('.agency-logos').html('<div class="hs-generic"><img class="agency-logos__image" src="/humanospace/logo.svg" alt="Logo"></div>')
 }
 $('.agency-sky').empty().append('<div class="hs-footer-moon" aria-hidden="true"><img src="'+dir+'luna-giratoria.jpg" alt="" decoding="async" loading="lazy"></div><div class="hs-gravity" aria-label="Tripulación de Humanospace">'+['founder-one-home-3d','crew-cat-one','perro','crew-cat-two','founder-two-home-3d'].map((file,i)=>'<img draggable="false" src="'+dir+file+'.webp" alt="'+['Astronauta flotando','Gato negro dormido','Perro blanco','Gato negro flotando','Astronauta con visor negro'][i]+'">').join('')+'</div>')
 $('.agency-flight__moon').each((i,e)=>{swap(e,'luna-giratoria.jpg');$(e).attr('alt','')})
 // Portada: sin luna de fondo; el cursor lleva la lupa (lupa.js).
 if(home){$('body > .hs-ambient-moon').remove()}else if(!$('body > .hs-ambient-moon').length){$('body').prepend('<div class="hs-ambient-moon" aria-hidden="true"><img src="'+dir+'luna-giratoria.jpg" alt="" decoding="async"></div>')}
 $('.agency-menu__ship,.agency-fire,.agency-float-art,.agency-flight__ship,.agency-flight__puff,.agency-flight__fleck,.agency-thrust-craft,.space-drift__thing,.agency-float-art__fire,.agency-menu__ship-img').remove()
 function swap(e,file){
 $(e).removeAttr('srcset').removeAttr('data-srcset').removeAttr('data-src').attr('src',dir+file)
 }
 $('.agency-faq__art,img[src*="binaery-contact-pair"],img[src*="binaery-pair-"],img[src*="binaery-faq-telescope"]').each((i,e)=>{
 $(e).replaceWith('<div class="agency-faq__art hs-pair" aria-hidden="true"><img src="'+dir+'founder-one-home-3d.webp" alt=""><img src="'+dir+'founder-two-home-3d.webp" alt=""></div>')
 })
 $('img[src*="binaery-star-felt"]').each((i,e)=>{
 swap(e,'remolino.jpg')
 $(e).attr('alt','').closest('.agency-founders__star-felt').addClass('hs-vortex')
 })
 $('.agency-orb__badge-icon,.agency-rslider__tier-icon,.agency-cards__craft-art,.agency-cards__row-ship,.agency-flight-open__icon,.header-actions__fly-icon,.agency-process__patch,.agency-flight__patch,.agency-manifest-pod').each((i,e)=>{
 const cls=e.attribs.class
 const idx=/badge|tier/.test(cls)?(home?1:0):/fly|open/.test(cls)?5:$(e).index()
 swap(e,'i'+(/craft-art|row-ship|patch/.test(cls)?i%8:Math.max(0,idx)%8)+'.svg')
 $(e).attr('alt','').addClass('hs-line')
 })
 $('img').each((i,e)=>{
 const src=e.attribs.src||''
 if(/binaery-(rocket|ship-crew|space-rock|raider|satellite|story-rocket|deck-liftoff|fleet2|story-crew|space-baby|crew-baby|story-baby|smoke-|launch-)|badge-.*shopify/i.test(src))$(e).remove()
 })
 if(!home) $('.agency-faq__item').each((i,e)=>{
 const item=$(e),q=item.find('h3'),answer=item.find('.agency-faq__answer')
 if(/socio|partner|especialista en ecommerce/i.test(q.text())&&/ecommerce/i.test(q.text())){
 q.text('¿Con qué plataformas de ecommerce trabajan?')
 answer.html('<p>Elegimos la plataforma según tu catálogo, tus medios de pago y las herramientas que ya usas. También podemos mejorar tu tienda actual.</p>')
 }
 if(/migrar mi tienda a ecommerce/i.test(q.text()))q.text('¿Pueden migrar mi tienda a otra plataforma?')
 if(/ADA y WCAG/.test(q.text()))q.text('¿Pueden mejorar la accesibilidad de mi tienda?')
 const faq=[
 [/^¿Qué hace Humano Space/i,'¿Qué hace Humano Space?','Somos una agencia de ecommerce en Otavalo, Ecuador. Diseñamos tiendas online, integramos pagos y envíos, y analizamos el recorrido de compra para encontrar dónde se pierden ventas.'],
 [/^¿Dónde está Humano Space/i,'¿Dónde está Humano Space?','Nuestra sede está en Otavalo, Ecuador. Trabajamos a distancia con marcas de distintas zonas horarias.'],
 [/Cuánto cuesta trabajar con Humano Space/i,'¿Cuánto cuesta trabajar con Humano Space?','Depende del catálogo, las integraciones y el alcance del diseño. Puedes consultar los planes mensuales en la sección de precios o pedirnos un presupuesto para un proyecto puntual.'],
 [/Humano Space hace optimización/i,'¿Cómo mejoran la conversión?','Revisamos el recorrido desde el primer clic hasta el pago. Probamos cambios en las páginas de producto, el carrito y la forma de comprar, y medimos su efecto en las ventas.'],
 [/Pueden migrar mi tienda a otra plataforma/i,'¿Pueden migrar mi tienda a otra plataforma?','Sí. Revisamos tu catálogo, los pedidos y las integraciones, planificamos las redirecciones y comprobamos los pagos antes de publicar la nueva tienda.'],
 [/Pueden mejorar la accesibilidad/i,'¿Pueden mejorar la accesibilidad de mi tienda?','Sí. Revisamos el contraste, la navegación con teclado y los formularios de compra según las pautas WCAG 2.2 AA. Después corregimos las barreras que encontramos.']
 ].find(([pattern])=>pattern.test(q.text()))
 if(faq){q.text(faq[1]);answer.empty().append($('<p>').text(faq[2]))}
 })
 $('work-reel').attr('data-speed-phone','1')
 $('work-reel video').each((i,e)=>{
 for(const attr of ['src','webm','hevc']){
 $(e).attr('data-'+attr,dir+'panorama.mp4').attr('data-'+attr+'-mobile',dir+'vertical.mp4')
 }
 $(e).attr({'data-poster':dir+'panorama.jpg','data-poster-mobile':dir+'vertical.jpg?v=1','aria-label':'Tres tiendas online diseñadas por Humano Space'})
 })
 $('script:not([src])').each((i,e)=>{
 const s=$(e).text()
 if(s.includes('Play the reel'))$(e).text(s.replaceAll('Play the reel','Reproducir vídeo').replaceAll('Pause the reel','Pausar vídeo'))
 })
 $('head').append('<link rel="stylesheet" href="/humanospace/visual.css"><script defer src="/humanospace/gravity.js"></script><script defer src="/humanospace/'+(home?'lupa':'moon')+'.js"></script>')
 if(home)require('./homepage.cjs')($)
}
