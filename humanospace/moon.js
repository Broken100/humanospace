(()=>{
const layer=document.querySelector('.hs-ambient-moon')
const img=layer?.querySelector('img')
if(!layer||!img)return

let px=0,py=0,tx=0,ty=0,raf=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')

function paused(){
  return reduced.matches||document.documentElement.dataset.motion==='paused'
}

function update(){
  raf=0
  const max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
  const p=Math.min(1,Math.max(0,(scrollY||0)/max))
  tx+=(px-tx)*.08
  ty+=(py-ty)*.08
  const x=(Math.sin(p*Math.PI*1.35)*34-8+tx*18).toFixed(2)
  const y=(12+p*56+ty*14).toFixed(2)
  const scale=(.86+Math.sin(p*Math.PI)*.24).toFixed(3)
  const rot=(p*145).toFixed(2)
  img.style.setProperty('--moon-x',`${x}vw`)
  img.style.setProperty('--moon-y',`${y}vh`)
  img.style.setProperty('--moon-scale',scale)
  img.style.setProperty('--moon-rot',`${rot}deg`)
  if(!paused()&&(Math.abs(px-tx)>.005||Math.abs(py-ty)>.005)){
    raf=requestAnimationFrame(update)
  }
}

function schedule(){
  if(!raf)raf=requestAnimationFrame(update)
}

addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule,{passive:true})
addEventListener('pointermove',e=>{
  if(paused())return
  px=(e.clientX/Math.max(1,innerWidth)-.5)*2
  py=(e.clientY/Math.max(1,innerHeight)-.5)*2
  schedule()
},{passive:true})
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']})
schedule()
})()
