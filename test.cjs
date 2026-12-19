const fs=require('node:fs'),assert=require('node:assert/strict'),{load}=require('cheerio')
const $=load(fs.readFileSync('site/index.html'))
for(const variant of ['titulo','minusculas','geist']){
 const logo=fs.readFileSync('site/humanospace/orbita-'+variant+'.svg','utf8')
 assert.ok(logo.includes('aria-label="humanospace"') && logo.includes('<ellipse'))
 assert.doesNotMatch(logo,/<text\b/)
}
assert.equal($('.hs-head').first().attr('src'),'/humanospace/humano-space.svg')
assert.equal($('.hs-foot').first().attr('src'),'/humanospace/humano-space.svg')
assert.equal($('.hs-gravity img').length,5)
assert.equal($('.hs-gravity img[src*="cat"]').length,2)
const rows=$('.hs-logos .hs-logos__row')
assert.equal(rows.length,1,'una sola fila de logos')
const groups=rows.children()
assert.equal(groups.length,2)
assert.equal(groups.first().html(),groups.last().html())
assert.equal(groups.last().attr('aria-hidden'),'true')
const marcas=new Set(groups.first().find('use').map((_,e)=>$(e).attr('href')).get())
assert.deepEqual([...marcas].sort(),['/humanospace/marcas.svg#google','/humanospace/marcas.svg#humano','/humanospace/marcas.svg#palabras'])
assert.equal($('.hs-logos use[href*="lettering"]').length,0)
const sprite=load(fs.readFileSync('site/humanospace/marcas.svg'),{xml:true})
assert.equal(sprite('symbol').length,3)
for(const ref of marcas)assert.equal(sprite('symbol#'+ref.split('#')[1]).length,1,ref)
assert.equal($('work-reel video').attr('data-src'),'/humanospace/panorama.mp4')
assert.equal($('img[src*="faq-pair"],img[src*="rocket"],img[src*="space-rock"]').length,0)
assert.match($('.agency-orb').text(),/Otavalo, Ecuador/)
const hero=$('.agency-orb')
assert.equal(hero.find('.agency-orb__title').text(),'Tu sitio web a medida.')
assert.equal(hero.find('.agency-orb__badge span').text(),'Diseño y desarrollo web')
assert.doesNotMatch(hero.find('.agency-orb__top,.agency-orb__lead,.agency-orb__badge').text(),/ecommerce|tiendas online|vende más/i)
assert.match($('title').text(),/diseño y desarrollo web/i)

const services=['Desarrollo web','Ecommerce','Agentes de IA','Marketing digital','Posicionamiento SEO','Diseño y branding']
const serviceUrls=[
 '/servicios/desarrollo-web',
 '/servicios/ecommerce',
 '/servicios/agentes-ia',
 '/servicios/marketing-digital',
 '/servicios/posicionamiento-seo',
 '/servicios/diseno-y-branding'
]
const cards=$('.agency-cards__item')
assert.deepEqual(cards.find('h3').map((_,e)=>$(e).text().trim()).get(),services)
const footerServices=$('footer .menu__details').first().find('a')
assert.deepEqual(footerServices.map((_,e)=>$(e).text()).get(),services)
cards.each((i,e)=>{
 const card=$(e),ref=card.find('a').attr('href')
 assert.equal(card.find('.agency-cards__number').text(),String(i+1).padStart(2,'0'))
 assert.equal(ref,serviceUrls[i])
 assert.equal(ref,footerServices.eq(i).attr('href'))
 assert.ok(fs.existsSync('site'+ref+'/index.html'),ref)
})
assert.equal(new Set(cards.find('a').map((_,e)=>e.attribs.href).get()).size,6)

// Galería sin botón "Ver diseños móviles", remolino y sección Biosites
assert.equal($('.agency-drift__button').length,0)
assert.equal($('.agency-founders__bhole img').attr('src'),'/humanospace/remolino.jpg')
assert.equal($('img[src*="binaery-star-felt"]').length,0)
assert.ok(fs.existsSync('site/humanospace/remolino.jpg'))
assert.equal($('#biosites').length,1)
assert.equal($('#biosites').closest('[data-chapter]').attr('data-chapter'),'Biosites')
assert.equal($('#biosites .agency__title').text(),'Biosites a medida.')
assert.equal($('#biosites .agency-case-gallery__grid > li').length,24)

// Sin agency-glass.js en portada
assert.doesNotMatch(fs.readFileSync('site/index.html','utf8'),/agency-glass\.js/)

// Etapas del proyecto sincronizadas y guía de entrada
assert.deepEqual($('.agency-flight__jump-name').map((_,e)=>$(e).text().trim()).get(),$('.agency-process__name').map((_,e)=>$(e).text().trim()).get())
assert.deepEqual($('.agency-flight__text').map((_,e)=>$(e).text()).get(),$('.agency-process__text').map((_,e)=>$(e).text()).get())
assert.equal($('.agency-flight__end-desc').length,1)
assert.equal($('.agency-flight__guide').length,1)
assert.equal($('.agency-flight__end-form').attr('href'),'#contacto')

// Luna giratoria en footer y capa envolvente
assert.ok(fs.existsSync('site/humanospace/luna-giratoria.jpg'))
assert.equal($('.hs-footer-moon img').attr('src'),'/humanospace/luna-giratoria.jpg')
assert.equal($('.hs-ambient-moon img').attr('src'),'/humanospace/luna-giratoria.jpg')

// Formulario de contacto basado en servicios antes del footer
assert.equal($('main #contacto [data-hs-contact-form]').length,1)
assert.equal($('main #contacto input[name="servicios"]').length,6)
assert.equal($('main #contacto button[data-channel="whatsapp"]').length,1)
assert.equal($('main #contacto button[data-channel="email"]').length,1)
assert.ok($('main > *:last').prevAll('#contacto').length>=0 && $('main #contacto').length===1)

for(const url of ['mailto:soporte@humanospace.com','https://wa.me/593978875228','https://www.instagram.com/humanospacedev/','https://www.facebook.com/humanospacedev/','https://x.com/humanospacedev']){
 assert.ok($('footer a[href="'+url+'"]').length,url)
}
assert.equal($('.header-actions__cta').attr('href'),'https://wa.me/593978875228')
assert.equal($('.header-actions__fly').attr('href'),'#servicios')
assert.equal($('.agency-menu__link[href="#referencias"]').text().trim().replace(/^02\s*/,''),'Diseños')
assert.equal($('footer a[href="/"]').text().trim(),'Humanospace')
assert.equal($('.agency-cards .agency__title em').text(),'servicios.')
assert.equal($('a[href*="binaery"],.mail-guard,[data-call-float]').length,0)
assert.doesNotMatch($('body').text(),/Austin, Texas|ShopifyAnalytics/)
assert.ok($('work-reel').length)
$('script,style').remove()
assert.doesNotMatch($('body').text(),/Ehsan|Angie|NASA JPL|binaery|Clutch/i)
assert.doesNotMatch($('body').text(),/agencia (?:de )?ecommerce/i)
assert.doesNotMatch($('body').text(),/shopify/i)

// Verificar las 6 subpáginas de servicios
for(const url of serviceUrls){
 const html=fs.readFileSync('site'+url+'/index.html','utf8')
 assert.doesNotMatch(html,/agency-glass\.js/)
 const $s=load(html)
 assert.match($s('title').text(),/Humanospace/i)
 assert.equal($s('h1').length,1,url)
 const heroImg=$s('.hs-hero__visual img').attr('src')
 assert.ok(heroImg&&heroImg.startsWith('/humanospace/servicio-')&&fs.existsSync('site'+heroImg),heroImg)
 assert.ok($s('.hs-other-card').length>=5,url)
 assert.equal($s('main #contacto [data-hs-contact-form]').length,1,url)
 assert.equal($s('main #contacto input[name="servicios"]:checked').length,1,url)
 assert.equal($s('footer a[href="/"]').text().trim(),'Humanospace')
}

// Verificar las 6 páginas de políticas completas
for(const p of ['/policies/refund-policy','/policies/privacy-policy','/policies/terms-of-service','/pages/cookies','/pages/accessibility','/pages/ccpa-opt-out']){
 const html=fs.readFileSync('site'+p+'/index.html','utf8')
 assert.doesNotMatch(html,/agency-glass\.js/)
 const $p=load(html)
 assert.match($p('title').text(),/Humanospace/i,p)
 assert.ok($p('.hs-policy-body h2').length>=5,p+' debe tener >= 5 secciones')
 assert.equal($p('.policy-rocket').length,0,p)
 $p('script,style').remove()
 assert.doesNotMatch($p('body').text(),/Bibería|Binalery|Binaery|Austin/i,p)
}
for(const path of ['/pages/our-work','/pages/contact-us','/pages/services','/pages/about-binaery','/pages/binaery-pricing']) assert.ok(fs.existsSync('site'+path+'/index.html'),path)

// Submarca QR.humanospace en todas las páginas con cabecera
{
 const {PANEL}=require('./submarca.cjs')
 const pages=fs.readdirSync('site',{recursive:true}).map(f=>'site/'+String(f).split(require('path').sep).join('/')).filter(f=>f.endsWith('.html')&&!f.includes('/cdn/'))
 let con=0
 for(const f of pages){
  const p=load(fs.readFileSync(f))
  if(!p('header-actions').length)continue
  con++
  for(const s of ['.hs-qr','.agency-menu__qr','.hs-qr-foot'])assert.equal(p(s).length,1,f+' '+s)
  assert.equal(p('a[href="'+PANEL+'"]').length,3,f)
 }
 assert.ok(con>=50)
}
