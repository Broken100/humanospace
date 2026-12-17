const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {load}=require('cheerio')
const {services}=require('../navigation.cjs')
const origin='https://humanospace.com'
const routes=['/','/pages/contact-us/',...services.map(s=>s.url+'/')]
const read=file=>fs.readFileSync('site/'+file,'utf8')

test('La página de error se sirve con estado 404 y enlaces absolutos',async t=>{
  assert.match(read('.htaccess'),/^ErrorDocument 404 \/404.html/m)
  const server=require('../server.cjs').listen(0,'127.0.0.1')
  t.after(()=>server.close())
  await require('node:events').once(server,'listening')
  const res=await fetch('http://127.0.0.1:'+server.address().port+'/ruta/incorrecta/')
  assert.equal(res.status,404)
  const $=load(await res.text())
  assert.match($('h1').text(),/página/i)
  assert.ok($('a[href="/"]').length)
  assert.match($('meta[name=robots]').attr('content'),/noindex/)
})

test('Solo las páginas comerciales completas se incluyen en el sitemap',()=>{
  const xml=load(read('sitemap.xml'),{xml:true})
  assert.deepEqual(xml('loc').map((i,e)=>xml(e).text()).get().sort(),routes.map(r=>origin+r).sort())
  assert.ok(read('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'))
  for(const file of fs.readdirSync('site',{recursive:true}).filter(p=>p.endsWith('index.html'))){
    const route='/'+file.replaceAll('\\','/').slice(0,-10)
    const $=load(read(file))
    assert.equal($('link[rel=canonical]').attr('href'),origin+route)
    assert.equal($('meta[property="og:url"]').attr('content'),origin+route)
    assert.equal($('meta[name=robots]').attr('content').startsWith('index,'),routes.includes(route),route)
    if(!routes.includes(route))continue
    assert.equal($('h1').length,1)
    assert.ok($('meta[name=description]').attr('content').length>50)
    assert.ok(JSON.parse($('script[type="application/ld+json"]').text())['@type'])
    assert.ok($('img[src*=luna-giratoria]').first().attr('srcset').includes('.webp'))
    if(route.includes('servicios')||route==='/'){
      const hero=$('.agency-orb__cockpit-art,.hs-hero__visual img').first()
      assert.equal(hero.attr('fetchpriority'),'high')
      assert.ok(hero.attr('srcset').includes('640w'))
    }
  }
})
