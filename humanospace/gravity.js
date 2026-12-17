for(const field of document.querySelectorAll('.hs-gravity')){
 const bodies=[...field.children].map((img,i)=>({
  img,x:0,y:0,vx:[29,-38,24,-29,-33][i],vy:[14,18,-27,19,-20][i],r:0
 }))
 let w,h,active,frame,previous
 function paint(b){
  b.img.style.transform='translate3d('+(b.x-b.r)+'px,'+(b.y-b.r)+'px,0) rotate('+Math.max(-22,Math.min(22,b.vx*.25))+'deg)'
 }
 function bounds(b){
  for(const [axis,v,max] of [['x','vx',w],['y','vy',h]]){
   if(b[axis]<b.r){b[axis]=b.r;b[v]=Math.abs(b[v])}
   if(b[axis]>max-b.r){b[axis]=max-b.r;b[v]=-Math.abs(b[v])}
  }
 }
 new ResizeObserver(()=>{
  const oldW=w,oldH=h
  w=field.clientWidth;h=field.clientHeight
  bodies.forEach((b,i)=>{
   b.r=Math.min(h*.26,w*.115)*([1,.62,.75,.62,1][i])
   b.x=oldW?b.x*w/oldW:w*(.13+i*.185)
   b.y=oldH?b.y*h/oldH:h*(i%2?.28:.65)
   b.img.style.width=b.img.style.height=b.r*2+'px'
   bounds(b);paint(b)
  })
 }).observe(field)
 function step(now){
  const dt=Math.min(.033,(now-previous)/1000||0)
  previous=now
  for(const b of bodies){
   if(b===active)continue
   b.x+=dt*b.vx;b.y+=dt*b.vy
   const speed=Math.hypot(b.vx,b.vy)
   if(speed>49){b.vx*=.987;b.vy*=.987}
  }
  for(let i=0;i<bodies.length;i++)for(const b of bodies.slice(i+1)){
   const a=bodies[i],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01
   const overlap=.88*(a.r+b.r)-d
   if(overlap<=0)continue
   const nx=dx/d,ny=dy/d
   const impulse=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)
   const factor=active===a||active===b?1:.5
   if(a!==active){a.x-=nx*overlap*factor;a.y-=ny*overlap*factor;a.vx-=nx*impulse;a.vy-=ny*impulse}
   if(b!==active){b.x+=nx*overlap*factor;b.y+=ny*overlap*factor;b.vx+=nx*impulse;b.vy+=ny*impulse}
  }
  for(const b of bodies){bounds(b);paint(b)}
  frame=requestAnimationFrame(step)
 }
 let visible=false
 function sync(){
  cancelAnimationFrame(frame)
  if(visible&&document.documentElement.dataset.motion!=='paused'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)frame=requestAnimationFrame(step)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(field)
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']})
 for(const b of bodies){
  let last,offsetX,offsetY
  b.img.onpointerdown=e=>{
   if(active)return
   active=b;last=e.timeStamp
   b.img.setPointerCapture(e.pointerId)
   offsetX=e.clientX-b.x;offsetY=e.clientY-b.y
  }
  b.img.onpointermove=e=>{
   if(active!==b||!b.img.hasPointerCapture(e.pointerId))return
   const x=e.clientX-offsetX,y=e.clientY-offsetY,dt=Math.max(12,e.timeStamp-last)
   const limit=v=>Math.max(-320,Math.min(320,v*1000/dt))
   b.vx=limit(x-b.x);b.vy=limit(y-b.y)
   b.x=x;b.y=y;last=e.timeStamp;bounds(b);paint(b)
  }
  b.img.onlostpointercapture=()=>{if(active===b)active=null}
 }
}
