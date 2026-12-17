function openService(hash){
  const item=document.getElementById(hash.slice(1))
  if(!item?.matches('details.agency-faq__item'))return
  item.open=true
  item.querySelector('summary').focus({preventScroll:true})
  item.scrollIntoView({block:'start'})
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]')
  if(link && link.hash===location.hash)openService(link.hash)
})
window.addEventListener('hashchange',()=>openService(location.hash))
openService(location.hash)
