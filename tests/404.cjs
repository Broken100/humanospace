const {test}=require('node:test')
const assert=require('node:assert/strict')
const {once}=require('node:events')
const {chromium}=require('playwright')

test('La escena lunar de la 404 se adapta, atrae a dos astronautas y permite pausar',async t=>{
  const server=require('../server.cjs').listen(0,'127.0.0.1')
  t.after(()=>server.close())
  await once(server,'listening')
  const browser=await chromium.launch({channel:'chrome'})
  t.after(()=>browser.close())
  for(const [width,height] of [[1440,900],[390,844],[812,375]]){
    const page=await browser.newPage({viewport:{width,height},reducedMotion:'no-preference'})
    const response=await page.goto('http://127.0.0.1:'+server.address().port+'/ruta/inexistente/')
    assert.equal(response.status(),404)
    await page.evaluate(()=>document.fonts.ready)
    assert.equal(await page.locator('.astronaut').count(),2)
    assert.ok(await page.evaluate(()=>[...document.images].every(img=>img.naturalWidth>0)))
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    const moon=await page.locator('.moon').boundingBox()
    assert.ok(moon.width>=width && moon.height>=height)
    const pause=page.getByRole('button',{name:'Pausar animación'})
    await pause.click({timeout:2000})
    assert.ok(await page.evaluate(()=>document.getAnimations().every(a=>a.playState==='paused')))
    const movement=await page.evaluate(()=>{
      const center=document.querySelector('.orbit').getBoundingClientRect()
      return [...document.querySelectorAll('.astronaut')].map(img=>{
        const animation=img.getAnimations()[0]
        const distance=fraction=>{
          const {duration,iterationStart}=animation.effect.getTiming()
          animation.currentTime=duration*(1+fraction-iterationStart)
          const box=img.getBoundingClientRect()
          if(box.bottom>document.querySelector('h1').getBoundingClientRect().top)throw Error('El astronauta invade el título')
          return Math.hypot(box.x+box.width/2-center.x-center.width/2,box.y+box.height/2-center.y-center.height/2)
        }
        for(let i=0;i<50;i++)distance(i/50)
        return [distance(.08),distance(.88)]
      })
    })
    assert.ok(movement.every(([start,end])=>end<start*.5))
    await page.getByRole('button',{name:'Reanudar animación'}).click()
    assert.ok(await page.locator('.moon').evaluate(el=>el.getAnimations().some(a=>a.playState==='running')))
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(()=>document.getAnimations().every(a=>a.playState!=='running'))
    assert.equal(await page.locator('nav a').count(),2)
    await page.close()
  }
})
