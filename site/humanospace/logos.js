const banner=document.querySelector('.hs-logos')
if(banner){
 let inView=false
 const update=()=>banner.classList.toggle('is-visible',inView&&!document.hidden)
 new IntersectionObserver(([entry])=>{
   inView=entry.isIntersecting
   update()
 }).observe(banner)
 document.addEventListener('visibilitychange',update)
}
