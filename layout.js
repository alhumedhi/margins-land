const stage = document.querySelector('.desktop')
function resize() {
  stage.style.setProperty('--scale', Math.min(1, document.documentElement.clientWidth / 1256))
}
resize()
window.addEventListener('resize', resize)
function library(open) {
  stage.classList.toggle('open', open)
  stage.querySelectorAll('.toggle').forEach(button => button.setAttribute('aria-expanded', open))
}
document.addEventListener('click', event => library(event.target.closest('.toggle') && !stage.classList.contains('open') ? true : false))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') library(false)
})
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => entry.target.classList.toggle('dim', !entry.isIntersecting))
}, { rootMargin: '0px 0px -15% 0px' })
stage.querySelectorAll('.reveal').forEach(block => observer.observe(block))
if (document.body.classList.contains('page5')) {
  function scrollColors() {
    const y = window.scrollY / Number(stage.style.getPropertyValue('--scale'))
    for (const [layer, start] of [['red',0],['green',480],['blue',1280]]) {
      stage.style.setProperty('--'+layer, Math.max(0, Math.min(1, (y-start)/600)))
    }
  }
  scrollColors()
  window.addEventListener('scroll', scrollColors, {passive:true})
  window.addEventListener('resize', scrollColors)
}
