// LearnWithMe – voice.js
let currentUtt=null;
let isSpeaking=false;

const LANG_MAP={en:'en-IN',kn:'kn-IN',te:'te-IN'};

function speak(text){
  if(!window.speechSynthesis)return alert('TTS not supported in this browser.');
  stopSpeak();
  const u=new SpeechSynthesisUtterance(text);
  u.lang=LANG_MAP[currentLang]||'en-IN';
  u.rate=0.92;u.pitch=1;u.volume=1;
  u.onstart=()=>{isSpeaking=true;setVoiceBtn(true)};
  u.onend=u.onerror=()=>{isSpeaking=false;setVoiceBtn(false);clearAllSpeaking()};
  currentUtt=u;
  window.speechSynthesis.speak(u);
}
function stopSpeak(){
  window.speechSynthesis&&window.speechSynthesis.cancel();
  isSpeaking=false;setVoiceBtn(false);clearAllSpeaking();
}
function setVoiceBtn(on){
  const b=document.getElementById('voiceBtn');
  if(!b)return;
  b.classList.toggle('speaking',on);
  b.title=on?'Stop reading':'Read page aloud';
}
function clearAllSpeaking(){
  document.querySelectorAll('.rd-btn,.pg-voice,.s-voice').forEach(b=>b.classList.remove('speaking'));
}
function getPageText(){
  const h=document.querySelector('.hero-h1,.tut-main h1,.story-hero-text h1')?.textContent||'';
  const p=document.querySelector('.hero-p,.tut-main>p')?.textContent||'';
  const arts=Array.from(document.querySelectorAll('.art-title,.page-text-body p')).slice(0,4).map(e=>e.textContent).join('. ');
  return `${h}. ${p}. ${arts}`;
}

document.addEventListener('DOMContentLoaded',()=>{
  // Global voice button
  const vb=document.getElementById('voiceBtn');
  if(vb)vb.addEventListener('click',()=>isSpeaking?stopSpeak():speak(getPageText()));

  // Article read-aloud buttons
  document.querySelectorAll('.rd-btn').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.stopPropagation();
      const card=btn.closest('.art-card');if(!card)return;
      const t=card.querySelector('.art-title')?.textContent||'';
      const ex=card.querySelector('.art-excerpt')?.textContent||'';
      const sp=card.dataset.speak||'';
      if(btn.classList.contains('speaking')){stopSpeak();return}
      clearAllSpeaking();btn.classList.add('speaking');
      speak(`${t}. ${ex}. ${sp}`);
    });
  });

  // Page reader voice buttons
  document.querySelectorAll('.pg-voice').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(btn.classList.contains('speaking')){stopSpeak();return}
      const body=btn.closest('.page-reader')?.querySelector('.page-text-body');
      if(!body)return;
      clearAllSpeaking();btn.classList.add('speaking');
      speak(body.textContent);
    });
  });

  // Story modal voice
  const sv=document.getElementById('sVoice');
  if(sv)sv.addEventListener('click',()=>{
    const h=document.getElementById('sH')?.textContent||'';
    const p=document.getElementById('sP')?.textContent||'';
    speak(`${h}. ${p}`);
  });
});
