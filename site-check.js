
let count=0;
function openLetter(){document.getElementById('letter').style.display='flex'}
function closeLetter(){document.getElementById('letter').style.display='none'}
function hearts(e){for(let i=0;i<18;i++){let x=document.createElement('span');x.className='float';x.textContent='♥';x.style.left=(e.clientX+Math.random()*100-50)+'px';x.style.top=e.clientY+'px';x.style.color='#ff9fba';x.style.fontSize=(16+Math.random()*20)+'px';document.body.appendChild(x);setTimeout(()=>x.remove(),3600)}}
function sendHeart(e){count++;document.getElementById('counter').textContent=count+' hearts sent';let m=['Awww, one for me! ❤️','Sending you a big hug, bebu!','I love you more! 💗','Another heart, another kiss!','You make me smile.'];document.getElementById('reply').textContent=m[(count-1)%m.length];hearts(e)}
function finalSurprise(){alert('If I had to choose all over again, I would still choose you. Happy Monthsary, Bebu. I love you! ❤️')}

// Control the embedded official Palagi music video.
let musicOn=false;
function sendYouTubeCommand(func){
 const player=document.getElementById('ourSongPlayer');
 if(player && player.contentWindow){player.contentWindow.postMessage(JSON.stringify({event:'command',func:func,args:[]}), '*');}
}
function setMusicLabel(){
 const label=musicOn?'Ⅱ Pause our song':'♫ Play our song';
 ['musicToggle','mainMusicToggle'].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=label});
 const art=document.getElementById('musicArt');if(art)art.classList.toggle('playing',musicOn);
}
function toggleMusic(){
 musicOn=!musicOn;
 sendYouTubeCommand(musicOn?'playVideo':'pauseVideo');
 setMusicLabel();
}

// Reveal each section and memory as it enters the screen.
const revealTargets=document.querySelectorAll('section:not(.hero),.featured-love,.polaroid,.song-panel,.panel,.reason,video');
revealTargets.forEach((el,index)=>{el.classList.add('reveal');if(el.classList.contains('reason'))el.style.transitionDelay=(index%4)*70+'ms'});
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}});
 },{threshold:.14,rootMargin:'0px 0px -45px 0px'});
 revealTargets.forEach(el=>revealObserver.observe(el));
}else{revealTargets.forEach(el=>el.classList.add('is-visible'))}
// A gentle heart burst when Bebu taps her featured portrait.
document.querySelectorAll('.hero-portrait,.featured-love img').forEach(photo=>photo.addEventListener('click',e=>hearts(e)));
