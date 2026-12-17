const fs=require('node:fs')
const root='site/humanospace/'
const mark='<circle cx="26" cy="13" r="6"/><path d="M10 20Q26 28 42 20L44 25Q30 29 30 44H22Q22 29 8 25Z"/><ellipse cx="26" cy="26" rx="26" ry="9" transform="rotate(-32 26 26)" fill="none" stroke="currentColor" stroke-width="2.5"/>'

const fontkit=require('fontkit')
const icon='<g fill="currentColor">'+mark+'</g>'
const start='<svg xmlns="http://www.w3.org/2000/svg" color="white" role="img" aria-label="humanospace" viewBox="0 0 '
fs.writeFileSync(root+'orbita.svg',start+'52 52">'+icon+'</svg>')
function wordmark(variant,family,word,tracking){
 const directory='site/cdn/fonts/'+family+'/'
 const filename=fs.readdirSync(directory).find(name=>name.includes('_n7.')&&name.endsWith('.woff2'))
 const font=fontkit.openSync(directory+filename)
 const run=font.layout(word)
 const scale=36/font.unitsPerEm
 const baseline=26+(run.bbox.maxY+run.bbox.minY)*scale/2
 let x=61
 const letters=run.glyphs.map((glyph,i)=>{
   const transform='translate('+x.toFixed(3)+' '+baseline+') scale('+scale+' '+(-scale)+')'
   x+=run.positions[i].xAdvance*scale+tracking*36
   return '<path fill="currentColor" transform="'+transform+'" d="'+glyph.path.toSVG()+'"/>'
 }).join('')
 const width=Math.ceil(x-tracking*36+2)
 fs.writeFileSync(root+'orbita-'+variant+'.svg',start+width+' 52">'+icon+letters+'</svg>')
}
wordmark('titulo','space_grotesk','HUMANOSPACE',-.045)
wordmark('minusculas','space_grotesk','humanospace',-.035)
wordmark('geist','geist','humanospace',-.04)
module.exports=function brand($){
 $('agency-space[data-one]').remove()
 $('svg.bl-logo,img[src*="Binaery_logo_Shopify"]').each((i,e)=>{
 const header=$(e).hasClass('bl-logo')
 $(e).replaceWith('<img class="hs-logo '+(header?'hs-head':'hs-foot')+'" alt="humanospace" src="/humanospace/orbita-titulo.svg">')
 })
 $('img').each((i,e)=>{
 const src=e.attribs.src||''
 const name=src.match(/binaery-(crew-(?:cat-)?(?:one|two|baby)|founder-(?:one|two)-home-3d|home-cockpit|(?:deck-crew|face)-[a-z]+)\.webp/i)?.[1]
 if(!name)return
 const file=name==='home-cockpit'?'cabina':/^(deck-crew|face)-/.test(name)?(/ehsan|roman|adriana|ryan/.test(name)?'saludo':'equipo'):name
 $(e).removeAttr('srcset').removeAttr('data-srcset').removeAttr('data-src').attr('src','/humanospace/'+file+'.webp')
 if(file==='cabina')$(e).attr('alt','Dos astronautas vestidos de blanco con visores negros en la cabina de humanospace')
 if(file.startsWith('crew-cat'))$(e).attr('alt','Gato negro con traje espacial blanco')
 })
 $('link[href*="binaery-home-cockpit.webp"],link[rel="icon"]').remove()
 $('head').append('<link rel="icon" href="/humanospace/orbita.svg"><link rel="stylesheet" href="/humanospace/brand.css"><script defer src="/humanospace/brand.js"></script>')
 $('title,body').each((i,e)=>rename(e))
 require('./visual.cjs')($)
 function rename(e){
 if(['style','script','svg'].includes(e.name))return
 if(e.type==='text')e.data=e.data.replace(/\bbinaery\b(?!\.com)/gi,'humanospace')
 for(const key of ['aria-label','alt','title'])if(e.attribs?.[key])e.attribs[key]=e.attribs[key].replace(/\bbinaery\b/gi,'humanospace')
 e.children?.forEach(rename)
 }
}
