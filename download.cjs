const fs=require('fs'),{load}=require('cheerio')
const origin='https://www.binaery.com'
const home=fs.readFileSync('reference.html','utf8')
const jobs=new Map()
function scan(html){
 for(let url of html.replaceAll('\\/','/').replaceAll('&amp;','&').match(/\/cdn\/(?:shop\/|fonts\/)[^\s"'()<>\\,]+/g)||[]){
 const {pathname,searchParams}=new URL(url,origin)
 if(!/\.\w{2,5}$/.test(pathname)||pathname.includes('..'))continue
 const key=pathname+(pathname.endsWith('/styles.css')?searchParams.get('subset')||'':'')
 if(!jobs.has(key)||Number(searchParams.get('width'))>Number(new URL(jobs.get(key),origin).searchParams.get('width')))jobs.set(key,url)
 }
}
async function pool(list,fn,n=8){
 await Promise.all(Array.from({length:n},async()=>{while(list.length){const item=list.shift()
 for(let i=0;i<3;i++)try{await fn(item);break}catch(e){if(i==2)console.log('failed',item.toString().slice(0,115),e.message,e.cause?.message)}}}))
}
async function get(url,file){
 if(fs.existsSync(file))return
 const response=await fetch(origin+url,{signal:AbortSignal.timeout(60000)})
 if(!response.ok)throw Error(response.status)
 const bytes=Buffer.from(await response.arrayBuffer())
 fs.mkdirSync(require('path').dirname(file),{recursive:true})
 fs.writeFileSync(file,bytes)
}
const cssName=url=>'styles-'+require('crypto').createHash('sha1').update(url).digest('hex').slice(0,10)+'.css'
module.exports={cssName}
if(require.main===module)(async()=>{
 const $=load(home)
 const paths=new Set($('a[href^="/"]').map((i,e)=>e.attribs.href.split(/[?#]/)[0]).get().filter(x=>/^\/(pages|collections|products|blogs|policies)\/[\w-]+$/.test(x)))
 scan(home)
 await pool([...paths],async path=>{
 const file='cache'+path+'.html'
 await get(path,file)
 scan(fs.readFileSync(file,'utf8'))
 })
 console.log(paths.size,jobs.size)
 await pool([...jobs],async ([key,url])=>{
 const file='site'+(key.includes('/compiled_assets/styles.css')?key.split('styles.css')[0]+cssName(url):key)
 await get(url,file)
 },12)
 console.log('done')
})()
