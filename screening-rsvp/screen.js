const find = selector => document.querySelector(selector)
const clasps = document.querySelectorAll('.clasp')
const frames = document.querySelectorAll('.frames img')
let selected = -1
function reveal(index) {
  frames.forEach((frame,i) => frame.classList.toggle('active', i === index))
}
function selectFrame(index) {
  selected = index
  clasps.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)))
  reveal(index)
}
clasps.forEach((button,i) => {
  button.onpointerenter = e => { if (selected === -1 && e.pointerType === 'mouse') reveal(i) }
  button.onpointerleave = () => reveal(selected)
  button.onclick = () => selectFrame(selected === i ? -1 : i)
})
document.addEventListener('click', e => { if (!e.target.closest('.clasp')) selectFrame(-1) })
document.addEventListener('keydown', e => { if (e.key === 'Escape') selectFrame(-1) })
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
