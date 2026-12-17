// La copia local no procesa pagos ni envía información personal.
document.addEventListener('submit',event=>{
 if(event.target?.matches?.('[data-hs-contact-form]'))return
 event.preventDefault()
 event.stopImmediatePropagation()
 const form=event.target
 let status=form.querySelector('[data-demo-status]')
 if(!status){
   status=document.createElement('p')
   status.dataset.demoStatus=''
   status.setAttribute('role','status')
   form.append(status)
 }
 status.textContent='Vista previa local. No se han enviado los datos.'
 status.scrollIntoView({block:'nearest'})
},true)

