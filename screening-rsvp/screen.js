const find = selector => document.querySelector(selector)
const count = find('output')
let seats = 1
function adjust(change) {
  seats = Math.min(3, Math.max(1, seats + change))
  count.value = seats
  find('#less').disabled = seats === 1
  find('#more').disabled = seats === 3
}
find('#more').onclick = () => adjust(1)
find('#less').onclick = () => adjust(-1)
const guest = find('#guest')
guest.oninput = () => guest.setCustomValidity('')
find('#request').onsubmit = event => {
  event.preventDefault()
  const email = guest.value.trim()
  if (!email) {
    guest.setCustomValidity('Please enter your email.')
    return guest.reportValidity()
  }
  const subject = 'The Shanghai Cut RSVP · February 6, 2027'
  const body = `Hi Margins,\n\nI’d like to request ${seats} ${seats === 1 ? 'seat' : 'seats'} for The Shanghai Cut on February 6 at 4 PM ET. Please let me know if you can confirm and where to go.\n\nContact: ${email}`
  find('#fallback').hidden = false
  location.href = 'mailto:margins.popup@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
const reel = find('.reel')
const video = find('.reel video')
const sound = find('#sound')
const expand = find('#expand')
function updateSound(){
  const audible = !video.muted && !video.paused
  sound.classList.toggle('audible', audible)
  sound.setAttribute('aria-label', audible ? 'Mute teaser' : 'Turn sound on')
}
for(const event of ['playing','pause','volumechange']) video.addEventListener(event,updateSound)
async function start(){
  try { await video.play() }
  catch {
    video.muted = true
    await video.play().catch(()=>{})
  }
  updateSound()
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) start()
sound.onclick = () => {
  video.muted = !video.paused && !video.muted
  start()
}
function syncSize(){
  const large = document.fullscreenElement === reel || reel.classList.contains('large')
  expand.classList.toggle('expanded',large)
  expand.setAttribute('aria-label',large ? 'Close expanded teaser' : 'Expand teaser')
}
expand.onclick = async () => {
  if(document.fullscreenElement === reel) await document.exitFullscreen()
  else if(reel.classList.contains('large')) reel.classList.remove('large')
  else {
    if(video.paused) start()
    try { await reel.requestFullscreen() }
    catch { reel.classList.add('large') }
  }
  syncSize()
}
document.addEventListener('fullscreenchange',syncSize)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){reel.classList.remove('large');syncSize()}
})
