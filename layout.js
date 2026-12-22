const stage = document.querySelector('.desktop')
function resize() {
  stage?.style.setProperty('--scale', Math.min(1, document.documentElement.clientWidth / 1256))
}
resize()
window.addEventListener('resize', resize)
const library = document.querySelector('.mast details')
document.addEventListener('click', event => {
  if (!library.contains(event.target)) library.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && library.open) {
    library.open = false
    library.querySelector('summary').focus()
  }
})
const film = document.querySelector('.page1 video')
if (film) {
  const button = document.querySelector('.playback')
  function sync() {
    button.textContent = film.paused ? '▶' : 'Ⅱ'
    button.setAttribute('aria-label', (film.paused ? 'Play' : 'Pause') + ' background video')
  }
  film.addEventListener('play', sync)
  film.addEventListener('pause', sync)
  button.addEventListener('click', () => film.paused ? film.play() : film.pause())
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    film.autoplay = false
    film.pause()
  }
  sync()
}
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => entry.target.classList.toggle('dim', !entry.isIntersecting))
}, { rootMargin: '0px 0px -15% 0px' })
stage?.querySelectorAll('.reveal').forEach(block => observer.observe(block))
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

if (film && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  film.addEventListener('timeupdate', () => {
    film.classList.toggle('ending', film.duration - film.currentTime < .45)
  })
}
library.addEventListener('focusout', event => {
  if (event.relatedTarget && !library.contains(event.relatedTarget)) library.open = false
})
