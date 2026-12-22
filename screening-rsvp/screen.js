const find = selector => document.querySelector(selector)
const printButton = find('.print')
const image = printButton.querySelector('img')
function position(event) {
  const box = printButton.getBoundingClientRect()
  printButton.style.setProperty('--x', 100 * (event.clientX - box.left) / box.width + '%')
  printButton.style.setProperty('--y', 100 * (event.clientY - box.top) / box.height + '%')
}
function zoom(on) {
  printButton.setAttribute('aria-pressed', String(on))
  printButton.setAttribute('aria-label', (on ? 'Reduce' : 'Enlarge') + ' The Shanghai Cut poster')
  printButton.querySelector('span').textContent = on ? '−' : '+'
  if (on) {
    image.removeAttribute('srcset')
    image.src = 'the-shanghai-cut.png'
  }
}
printButton.addEventListener('click', event => {
  if (event.detail && event.target === image) position(event)
  else printButton.removeAttribute('style')
  zoom(printButton.getAttribute('aria-pressed') !== 'true')
})
printButton.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse' && printButton.getAttribute('aria-pressed') === 'true') position(event)
})
document.addEventListener('keydown', event => { if (event.key === 'Escape') zoom(false) })
const count = find('output')
let seats = 1
function adjust(change) {
  seats = Math.max(1, seats + change)
  count.value = seats
  find('#less').disabled = seats === 1
}
find('#more').onclick = () => adjust(1)
find('#less').onclick = () => adjust(-1)
const guest = find('#guest')
guest.oninput = () => guest.setCustomValidity('')
find('#request').onsubmit = event => {
  event.preventDefault()
  const name = guest.value.trim()
  if (!name) {
    guest.setCustomValidity('Please enter your name.')
    return guest.reportValidity()
  }
  const subject = 'The Shanghai Cut RSVP · February 7, 2027'
  const body = `Hi Margins,\n\nI’d like to request ${seats} ${seats === 1 ? 'seat' : 'seats'} for The Shanghai Cut on February 7 at 7 PM. Please let me know if you can confirm and where to go.\n\nThank you,\n${name}`
  find('#fallback').hidden = false
  location.href = 'mailto:margins.popup@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
const share = find('#share')
share.onclick = async () => {
  const url = 'https://margins.land/screening-rsvp/'
  try {
    await navigator.clipboard.writeText(url)
    share.textContent = 'Link copied'
    setTimeout(() => share.textContent = 'Copy screening link', 2200)
  } catch {
    window.prompt('Copy the screening link', url)
  }
}

// Start the film when the viewer reaches it. Respect manual pauses.
const teaser = find('.teaser video')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let visible = false
let manualPause = false
teaser.addEventListener('pause', () => {
  if (visible && !document.hidden) manualPause = true
})
teaser.addEventListener('play', () => { manualPause = false })
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= .25
  if (!visible) teaser.pause()
  else if (!motion.matches && !manualPause && teaser.muted) teaser.play().catch(() => {})
}, {threshold: [0, .25]}).observe(teaser)
find('#return').onclick = event => {
  event.preventDefault()
  find('.booking').open = true
  guest.focus({preventScroll:true})
  find('#request').scrollIntoView({block:'center', behavior:motion.matches ? 'instant' : 'smooth'})
}
