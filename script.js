const screens = [...document.querySelectorAll('.screen')];
function showScreen(id){
  screens.forEach(s => s.classList.toggle('active', s.id === id));
  window.scrollTo({top:0,behavior:'smooth'});
}
const passwordInput = document.getElementById('passwordInput');
const passwordMessage = document.getElementById('passwordMessage');
function checkPassword(){
  if(passwordInput.value === '1129'){
    passwordInput.value = '';
    passwordMessage.textContent = '';
    showScreen('approvedPage');
  }else{
    passwordInput.value = '';
    showScreen('wrongPage');
  }
}
document.getElementById('unlockButton').addEventListener('click',checkPassword);
passwordInput.addEventListener('keydown',e=>{if(e.key==='Enter')checkPassword();});
document.getElementById('tryAgainButton').addEventListener('click',()=>showScreen('passwordPage'));
document.getElementById('continueFromApproved').addEventListener('click',()=>showScreen('boxPage'));
document.getElementById('openBoxButton').addEventListener('click',()=>showScreen('openedBoxPage'));
document.getElementById('notebookHotspot').addEventListener('click',()=>showScreen('notebookPage'));
document.getElementById('cassetteHotspot').addEventListener('click',()=>showScreen('playlistPage'));
document.querySelectorAll('[data-back]').forEach(btn=>btn.addEventListener('click',()=>showScreen(btn.dataset.back)));

const letterButtons = document.getElementById('letterButtons');
window.monthLetters.forEach((letter,index)=>{
  const btn=document.createElement('button');
  btn.type='button';
  const ordinal = index===0?'st':index===1?'nd':index===2?'rd':'th';
  btn.textContent=`${index+1}${ordinal} letter — ${index===11?'First Anniversary':`Month ${index+1}`}`;
  btn.addEventListener('click',()=>{
    document.getElementById('letterTitle').textContent=letter.title;
    document.getElementById('letterGreeting').textContent=letter.greeting;
    const body=document.getElementById('letterBody');
    body.replaceChildren(...letter.body.split(/\n\n/).map(part=>{
      const p=document.createElement('p');p.textContent=part;return p;
    }));
    showScreen('letterPage');
  });
  letterButtons.appendChild(btn);
});
document.getElementById('backToLetters').addEventListener('click',()=>showScreen('notebookPage'));

const songs = [
  {title:'Kinakabahan',artist:'Lily',file:'kinakabahan.mp3'},
  {title:'Ikaw Ang Panalangin',artist:'',file:'ikaw-ang-panalangin.mp3'},
  {title:'Nothing',artist:'Bruno Major',file:'nothing.mp3'},
  {title:'Libu-Libong Buwan',artist:'',file:'libu-libong-buwan.mp3'},
  {title:'Aya',artist:'Earl Agustin',file:'aya.mp3'},
  {title:'Tahanan',artist:'El Manu',file:'tahanan.mp3'},
  {title:'Paniwalaan',artist:'LEYO (cover)',file:'paniwalaan.mp3'}
];
const songList=document.getElementById('songList');
const audio=document.getElementById('audioPlayer');
const nowPlaying=document.getElementById('nowPlaying');
songs.forEach((song,index)=>{
  const btn=document.createElement('button');
  btn.type='button';btn.className='song-row';
  btn.innerHTML=`<span class="number">${String(index+1).padStart(2,'0')}</span><span>${song.title}${song.artist?` — ${song.artist}`:''}</span>`;
  btn.addEventListener('click',()=>{
    audio.src=`assets/audio/${song.file}`;
    nowPlaying.textContent=`Now playing: ${song.title}${song.artist?` — ${song.artist}`:''}`;
    document.querySelectorAll('.song-row').forEach(x=>x.classList.remove('selected'));
    btn.classList.add('selected');
    audio.play().catch(()=>{});
  });
  songList.appendChild(btn);
});
