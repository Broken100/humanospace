const {test}=require('node:test')
const assert=require('node:assert/strict')
const {spawn}=require('node:child_process')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {once}=require('node:events')
const {chromium}=require('playwright')

test('El sitio no dirige mensajes a la agencia anterior',()=>{
  for(const file of fs.readdirSync('site',{recursive:true}).filter(f=>f.endsWith('.html'))){
    const html=fs.readFileSync(path.join('site',file),'utf8')
    assert.ok(!/#mail-us|\(at\) binaery|@binaery\.com/i.test(html),file)
    if(html.includes('agency-quote__form'))assert.ok(html.includes('mailto:soporte@humanospace.com'))
  }
})

test('Envío directo, cotizaciones, validación y fallos del servidor',async t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hs-test-'))
  const host='127.0.0.1:18761', base='http://'+host
  const server=spawn(process.env.PHP_BINARY||'php',['-n','-d','sys_temp_dir="'+dir+'"','-d','disable_functions=mail','-S',host,'-t','site','tests/mail-router.php'])
  t.after(()=>server.kill())
  const [startup]=await once(server.stderr,'data')
  assert.match(startup.toString(),/started/)
  server.stderr.resume()
  const send=(data,origin=base)=>fetch(base+'/contacto.php',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(data)})
  const data={nombre:'Ana',contacto:'ana@example.org',servicios:['Ecommerce'],mensaje:'Nueva tienda'}
  assert.equal((await fetch(base+'/contacto.php')).status,405)
  assert.equal((await send(data,'https://example.org')).status,403)
  for(const change of [{nombre:[]},{contacto:'a@example.org\r\nBcc:otro@example.org'},{mensaje:'x'.repeat(5001)},{servicios:[]},{web:'bot'},{contacto:''}]){
    assert.equal((await send({...data,...change})).status,422)
  }
  const browser=await chromium.launch({channel:'chrome'})
  t.after(()=>browser.close())
  const page=await browser.newPage()
  page.setDefaultTimeout(5500)
  await page.route('**/*',r=>r.request().url().startsWith(base+'/')?r.continue():r.abort())
  const sent=()=>JSON.parse(fs.readFileSync(path.join(dir,'sent.json')))
  const submit=async(selector,status)=>{
    const response=page.waitForResponse(r=>r.url()===base+'/contacto.php')
    await page.locator(selector).click()
    assert.equal((await response).status(),status)
    await page.locator('[data-hs-contact-form] [role=status]').getByText(status===200?/enviado/i:/no se pudo/i).waitFor()
  }
  await page.goto(base+'/',{waitUntil:'domcontentloaded'})
  const form=page.locator('[data-hs-contact-form]')
  await form.locator('.hs-chip').first().click()
  for(const name of ['nombre','contacto','mensaje'])await form.locator('[name='+name+']').fill(data[name])
  await submit('[data-channel=email]',200)
  assert.match(sent().body,/Nueva tienda/)
  assert.match(JSON.stringify(sent().headers),/ana@example.org/)
  for(const slug of ['contact-us','migrate-to-shopify']){
    await page.goto(base+'/pages/'+slug+'/',{waitUntil:'domcontentloaded'})
    await form.locator('[name="contact[name]"]').fill('Ana')
    await form.locator('[name="contact[email]"]').fill('ana@example.org')
    await form.locator('.agency-quote__chip').first().click()
    await submit('.agency-quote__submit',200)
    assert.match(sent().body,/Ana/)
  }
  assert.equal((await send({...data,mensaje:'FORZAR_ERROR'})).status,503)
  assert.equal((await send({...data,contacto:'+593 999999999'})).status,200)
  assert.equal((await send(data)).status,429)
})
