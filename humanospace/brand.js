(()=>{
const key='hs-wordmark-v2'
const variants=['humano-space','orbita-titulo','orbita-minusculas']
let current=localStorage.getItem(key)
if(!variants.includes(current))current=variants[0]
const picker=document.createElement('details')
picker.id='hs-picker'
picker.innerHTML='<summary>Identidad y botones</summary>'
const root=document.documentElement
const settings=JSON.parse(localStorage.getItem('hs-buttons')||'{}')
function styleButtons(){
 root.dataset.hsLook=settings.look||'glass'
 root.style.setProperty('--hs-accent',settings.accent||'#87efdf')
 if(settings.shape&&settings.shape!=='auto'){
  root.dataset.hsShape=settings.shape
  root.style.setProperty('--hs-radius',settings.shape+'px')
 }else delete root.dataset.hsShape
}
styleButtons()
function draw(){
 const icon=document.documentElement.hasAttribute('data-logo-icon')
 document.querySelectorAll('.hs-logo').forEach(img=>{
 const file=icon&&img.classList.contains('hs-head')?'orbita':current
 img.src='/humanospace/'+file+'.svg'
 })
 Array.from(picker.querySelectorAll('button')).forEach((b,i)=>b.setAttribute('aria-pressed',String(variants[i]===current)))
}
if(new URLSearchParams(location.search).has('diseno')){
 picker.open=innerWidth>700
 ;['Humano Space · Redondeada','Space Grotesk · Mayúsculas','Space Grotesk · Minúsculas'].forEach((name,i)=>{
 const button=document.createElement('button')
 button.innerHTML='<img alt="" src="/humanospace/'+variants[i]+'.svg">'+name
 button.onclick=()=>{current=variants[i];localStorage.setItem(key,current);draw()}
 picker.append(button)
 })
 picker.insertAdjacentHTML('beforeend','<label>Botones<select name="look"><option value="glass">Cristal fragmentado</option><option value="solid">Relleno</option><option value="line">Contorno</option></select></label><label>Esquinas<select name="shape"><option value="auto">Originales</option><option value="3">Rectas</option><option value="12">Suaves</option><option value="99">Píldora</option></select></label><label>Color<input type="color" name="accent" value="#87efdf"></label>')
 picker.querySelectorAll('select,input').forEach(control=>{
  control.value=settings[control.name]||control.value
  control.oninput=()=>{
   settings[control.name]=control.value
   if(control.name==='accent'&&root.dataset.hsLook==='glass'){
    picker.querySelector('select').value=settings.look='line'
   }
   localStorage.setItem('hs-buttons',JSON.stringify(settings))
   styleButtons()
  }
 })
 const preview=document.createElement('a')
 preview.href=location.pathname
 preview.textContent='Ver sin panel'
 picker.append(preview)
 document.body.append(picker)
}
draw()
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-logo-icon']})
})()
