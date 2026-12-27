const player=document.querySelector('article figure')
const video=player.querySelector('video')
const toggle=player.querySelector('#toggle')
const sound=player.querySelector('#sound')
const expand=player.querySelector('#expand')
const seek=player.querySelector('input')
function syncPlayer(){
  toggle.textContent=video.paused?'Play':'Pause'
  sound.textContent=video.muted?'Sound on':'Mute'
  seek.max=video.duration||90
  seek.value=video.currentTime
  seek.style.setProperty('--progress',100*video.currentTime/seek.max+'%')
}
for(const event of ['play','pause','volumechange','loadedmetadata','timeupdate']) video.addEventListener(event,syncPlayer)
toggle.onclick=video.onclick=()=>video.paused?video.play().catch(syncPlayer):video.pause()
sound.onclick=()=>{video.muted=!video.muted}
seek.oninput=()=>{video.currentTime=Number(seek.value)}
expand.hidden=!document.fullscreenEnabled&&!video.webkitEnterFullscreen
expand.onclick=()=>{
  if(document.fullscreenElement)document.exitFullscreen()
  else if(document.fullscreenEnabled)player.requestFullscreen()
  else video.webkitEnterFullscreen()
}
document.addEventListener('fullscreenchange',()=>expand.setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen'))
video.controls=false
player.querySelector('figcaption').hidden=false
syncPlayer()
