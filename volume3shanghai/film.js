const scenes=document.querySelector('#scenes')
const motion=document.querySelector('#motion')
const modal=document.querySelector('dialog')
const trailer=modal.querySelector('video')
let resume=false
function animateScenes(){scenes.play().catch(()=>{motion.textContent='Play motion'})}
scenes.onplay=()=>motion.textContent='Pause motion'
scenes.onpause=()=>motion.textContent='Play motion'
motion.onclick=()=>scenes.paused?animateScenes():scenes.pause()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)animateScenes()
document.querySelector('#watch').onclick=()=>{
  resume=!scenes.paused
  scenes.pause()
  modal.showModal()
  trailer.play().catch(()=>trailer.focus())
}
document.querySelector('#close').onclick=()=>modal.close()
modal.onclose=()=>{
  trailer.pause()
  if(resume)animateScenes()
}
