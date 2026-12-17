const fs=require('node:fs')
const sharp=require('sharp')
const {load}=require('cheerio')
const {services,email}=require('./navigation.cjs')
const origin='https://humanospace.com'
const contact='/pages/contact-us/'
const published=['/',contact,...services.map(s=>s.url+'/')]

async function responsiveImages(){
  const folder='site/humanospace/'
  const images=fs.readdirSync(folder).filter(name=>/^servicio-.*\.jpg$/.test(name))
  images.push('cabina.webp','luna-giratoria.jpg')
  const sources=new Map()
  for(const file of images){
    const input=sharp(folder+file)
    const {width}=await input.metadata()
    const stem=file==='luna-giratoria.jpg'?'luna':file.split('.')[0]
    const variants=[]
    for(const size of [640,...(width>1280?[1120]:[]),width]){
      const path='/humanospace/'+stem+'-'+size+'.webp'
      await input.clone().resize(size).webp({quality:83}).toFile('site'+path)
      variants.push(path+' '+size+'w')
    }
    sources.set('/humanospace/'+file,variants.join(', '))
  }
  return sources
}

function optimizeImages($,sources){
  $('img').each((_,el)=>{
    const img=$(el),src=img.attr('src')||''
    if(sources.has(src))img.attr('srcset',sources.get(src))
    if(src.endsWith('luna-giratoria.jpg')){
      img.attr({width:1024,height:1024,sizes:'(max-width: 640px) 95vw, 850px',fetchpriority:'low'})
    }
    if(img.is('.agency-orb__cockpit-art, .hs-hero__visual img')){
      img.attr({fetchpriority:'high',loading:'eager'})
      if(!img.attr('sizes'))img.attr('sizes','(max-width: 900px) 92vw, 48vw')
    }else if(img.closest('footer, .hs-gravity, .agency-founders, .agency-flight, .hs-other-card').length){
      img.attr({loading:'lazy',decoding:'async'})
    }
  })
}

function metadata($,route){
  const url=origin+route
  const visible=published.includes(route)
  const service=services.find(s=>s.url+'/'===route)
  if(route===contact){
    $('title').text('Contacto y cotizaciones en Otavalo | Humanospace')
    $('meta[name=description]').attr('content','Cuéntanos sobre tu proyecto de diseño web, tienda online o marketing digital. Solicita una cotización al equipo de Humanospace en Otavalo, Ecuador.')
  }
  const title=$('title').text().trim()
  const description=$('meta[name=description]').attr('content')||title
  const image=origin+(service?.image||'/humanospace/panorama.jpg')
  $('html').attr('lang','es-EC')
  $('link[rel=canonical],meta[name=robots],meta[property^="og:"],meta[name^="twitter:"],meta[name=request-id],script[type="application/ld+json"]').remove()
  $('head').append($('<link>').attr({rel:'canonical',href:url}))
  const tags={
    robots:visible?'index,follow,max-image-preview:large':'noindex,follow',
    'og:site_name':'Humanospace','og:locale':'es_EC','og:type':'website','og:url':url,
    'og:title':title,'og:description':description,'og:image':image,
    'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image
  }
  for(const [key,content] of Object.entries(tags)){
    $('head').append($('<meta>').attr({[key.startsWith('og:')?'property':'name']:key,content}))
  }
  if(!visible)return
  const organization={'@type':'Organization','@id':origin+'/#organization',name:'Humanospace',url:origin+'/',email,
    logo:origin+'/humanospace/humano-space.svg',address:{'@type':'PostalAddress',addressLocality:'Otavalo',addressCountry:'EC'}}
  const entity=service?{'@type':'Service',name:service.name,provider:organization,url,description}:
    route===contact?{'@type':'ContactPage',name:title,url,about:organization}:organization
  const json=JSON.stringify({'@context':'https://schema.org',...entity}).replaceAll('<','\\u003c')
  $('head').append($('<script type="application/ld+json">').text(json))
}

async function publish(){
  const sources=await responsiveImages()
  for(const file of fs.readdirSync('site',{recursive:true}).filter(f=>f.endsWith('index.html'))){
    const route='/'+file.replaceAll('\\','/').slice(0,-10)
    const $=load(fs.readFileSync('site/'+file))
    metadata($,route)
    optimizeImages($,sources)
    fs.writeFileSync('site/'+file,$.html())
  }
  const urls=published.map(route=>'  <url><loc>'+origin+route+'</loc></url>')
  fs.writeFileSync('site/sitemap.xml',['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...urls,'</urlset>',''].join('\n'))
}
module.exports={publish}
