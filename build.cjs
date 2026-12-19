const fs=require('fs'),{load}=require('cheerio'),{cssName}=require('./download.cjs')
const read=f=>fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):{}
const es={...read('spanish.json'),...read('manual.json')}
const texts=new Set()
function tr(raw){
 const key=raw.trim().replace(/\s+/g,' ')
 if(!/[a-zA-Z]{2}/.test(key)||/^https?:|^[^ ]+@|^\/|^\{\{/.test(key))return raw
 texts.add(key)
 const value=(es[key]||key).replace(/([.?!])\.+$/,'$1').replace(/(.{1,50}?)\1{4,}.*$/,'$1').replace(/( de la Comunidad Europea| deción de la| desactivación de la).*$/,'')
 return raw.replace(raw.trim(),()=>value)
}
const paths=['',...fs.readdirSync('cache',{recursive:true}).filter(x=>x.endsWith('.html')).map(x=>'/'+x.replaceAll('\\','/').slice(0,-5))]
for(const path of paths){
 const $=load(fs.readFileSync(path?'cache'+path+'.html':'reference.html'))
 $('html').attr('lang','es')
 $('script').each((i,e)=>{
 const src=e.attribs.src||'',s=$(e).text().trim()
 if(path==='/pages/deck'&&!src){$(e).remove();return}
 if(e.attribs.type==='importmap'){
   $(e).text(s.replace('https://cdn.shopify.com/storefront/standard-events.js','/standard-events.js'))
   return
 }
 if(e.attribs.type==='application/ld+json'||(src?!src.includes('/cdn/shop/t/')||src.includes('page-view-event'):i===0||i===6||i>=17&&i<=40&&!s.includes('agencyLater')&&!s.includes('const Theme =')||/ShopifyAnalytics|wpmLoader|__TREKKIE|chatDrawer|storefront\/|accessToken|shopify\.com\/extensions|webmcp|Shopify\.shop|agency-glass\.js/.test(s)))$(e).remove()
 })
 $('link').each((i,e)=>{if(!/\/cdn\/(shop\/|fonts\/)/.test(e.attribs.href))$(e).remove()})
 $('meta[name*=shopify],meta[name=checkout-api-token],noscript,iframe[src*=googletagmanager]').remove()
 $('head').prepend('<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="connect-src \'self\' data: blob:; form-action \'none\'; script-src \'self\' \'unsafe-inline\' blob:; frame-src \'self\'"><script>window.Shopify={routes:{root:\'/\'},locale:"es",currency:{active:"USD"}};</script>')
 function translateNode(e){
   if(['script','style','svg'].includes(e.name))return
   if(e.type==='text')e.data=tr(e.data)
   for(const attr of ['alt','title','aria-label','placeholder','data-label','data-text','data-chapter']){
     if(e.attribs?.[attr])e.attribs[attr]=tr(e.attribs[attr])
   }
   e.children?.forEach(translateNode)
 }
 $('body,title').each((i,e)=>translateNode(e))
 $('head').append('<script src="/demo.js"></script>')
 if(!path)$('head').append('<style>@media(max-width:600px){.agency-orb h1{font-size:10.65vw!important}.agency-orb__lead p{max-width:76vw;margin-inline:auto}.agency-orb h1 em{white-space:nowrap}}</style>')
 $('input[name="authenticity_token"],input[name="form_key"]').remove()
 $('form').attr('action','#')
 $('a[href*="What+does+Binaery"]').each((i,e)=>{
   e.attribs.href=e.attribs.href.split('What+does')[0]+encodeURIComponent('¿Qué hace Binaery? Resume en español los servicios y proyectos de esta agencia Shopify Plus de Otavalo, Ecuador.')
 })
 $('meta[name=description],meta[property="og:title"],meta[property="og:description"]').each((i,e)=>e.attribs.content=tr(e.attribs.content||''))
 $('a[href^="/"]').each((i,e)=>{const href=e.attribs.href.split(/[?#]/)[0];if(/^\/(blogs|pages|collections|policies|products)\//.test(href)&&!paths.includes(href))e.attribs.href='https://www.binaery.com'+e.attribs.href})
 $('link[href*="compiled_assets/styles.css"]').each((i,e)=>{const url=e.attribs.href.split('www.binaery.com').pop();e.attribs.href=url.split('styles.css')[0]+cssName(url)})
 require('./humanospace.cjs')($)
 require('./policies.cjs')($,path)
 require('./contact.cjs').connectEmail($)
 require('./submarca.cjs')($)
 let html=$.html().replaceAll('\\/\\/www.binaery.com\\/cdn','\\/cdn').replace(/(?:https?:)?\/\/www\.binaery\.com\/cdn\//g,'/cdn/')
 .replace(/Austin%2C\+Texas/g,'Otavalo%2C+Ecuador').replace(/Austin(?:, (?:Texas|TX|Tejas))?/g,'Otavalo, Ecuador')
 html=html.replaceAll('en-US','es-EC').replaceAll('America/Chicago','America/Guayaquil')
 .replaceAll('Reserve room for the stars before the app draws them','Reserva espacio para las estrellas')
 .replaceAll('The picture arrives as a link, not an image','La imagen llega como enlace')
 .replaceAll('only in the description','solo en la descripción')
 fs.mkdirSync('site'+path,{recursive:true})
 fs.writeFileSync('site'+path+'/index.html',html)
}
require('./services.cjs')(fs.readFileSync('site/index.html','utf8'))
require('./seo.cjs').publish().catch(error=>{console.error(error);process.exitCode=1})
fs.writeFileSync('texts.json',JSON.stringify([...texts],null,2))
console.log(paths.length,texts.size)

