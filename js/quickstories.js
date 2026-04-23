// LearnWithMe – quickstories.js (header modal quick tips)
const QS=[
  {cat:"💡 DSA Tip",h:"What is Big O Notation?",p:"Big O describes algorithm complexity. O(1) is constant, O(log n) is logarithmic, O(n) is linear, O(n²) is quadratic. Always aim for lowest complexity to write efficient code."},
  {cat:"🔥 Python Fact",h:"Python is #1 Language in 2026",p:"Python has topped the TIOBE Index for 4 years running. Its simplicity and vast libraries for AI, ML and Data Science make it indispensable for every developer."},
  {cat:"📚 Concept",h:"Recursion Explained",p:"Recursion is when a function calls itself to solve smaller instances of the same problem. Every recursive function must have a base case to stop infinite calls. Stack memory is consumed per call."},
  {cat:"🏛️ History",h:"The Mahabharata",p:"The Mahabharata is one of the two major Sanskrit epics of ancient India. It narrates the Kurukshetra War between the Pandavas and Kauravas. It contains 100,000 verses — the longest poem ever written!"},
  {cat:"⚡ Web Dev Tip",h:"CSS Grid vs Flexbox",p:"Use Flexbox for 1-dimensional layouts (rows or columns). Use CSS Grid for 2-dimensional layouts (rows AND columns). Both work together — Grid for page layout, Flexbox for components inside."},
  {cat:"🌟 Career",h:"How to Crack Tech Interviews",p:"Practice 3 DSA problems daily. Focus on Arrays, Trees, DP and Graphs. Know Big O for every solution. Study system design basics. Companies like Google and Amazon weigh DSA heavily."}
];
let qsi=0,qsTimer=null;

function openQS(){
  const ov=document.getElementById('storyOverlay');
  if(!ov)return;ov.classList.add('open');
  loadQS(0);buildQSDots();startQSTimer();
}
function closeQS(){
  const ov=document.getElementById('storyOverlay');
  if(ov)ov.classList.remove('open');
  clearTimeout(qsTimer);stopSpeak&&stopSpeak();
}
function loadQS(i){
  qsi=i;const s=QS[i];if(!s)return;
  document.getElementById('sCat').textContent=s.cat;
  document.getElementById('sH').textContent=s.h;
  document.getElementById('sP').textContent=s.p;
  updateQSDots(i);resetQSProg();
}
function buildQSDots(){
  const c=document.getElementById('sDots');if(!c)return;
  c.innerHTML='';
  QS.forEach((_,i)=>{
    const d=document.createElement('div');
    d.className='s-dot'+(i===0?' active':'');
    d.onclick=()=>{clearTimeout(qsTimer);loadQS(i);startQSTimer()};
    c.appendChild(d);
  });
}
function updateQSDots(i){document.querySelectorAll('.s-dot').forEach((d,j)=>d.classList.toggle('active',j===i))}
function resetQSProg(){
  const p=document.getElementById('sProg');if(!p)return;
  p.style.transition='none';p.style.width='0%';
  setTimeout(()=>{p.style.transition='width 5.5s linear';p.style.width='100%'},50);
}
function startQSTimer(){clearTimeout(qsTimer);qsTimer=setTimeout(()=>{loadQS((qsi+1)%QS.length);startQSTimer()},5800)}

document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('storyBtn')?.addEventListener('click',openQS);
  document.getElementById('sClose')?.addEventListener('click',closeQS);
  document.getElementById('storyOverlay')?.addEventListener('click',e=>{if(e.target.id==='storyOverlay')closeQS()});
  document.getElementById('sNext')?.addEventListener('click',()=>{clearTimeout(qsTimer);loadQS((qsi+1)%QS.length);startQSTimer()});
  document.getElementById('sPrev')?.addEventListener('click',()=>{clearTimeout(qsTimer);loadQS((qsi-1+QS.length)%QS.length);startQSTimer()});
  document.addEventListener('keydown',e=>{
    const ov=document.getElementById('storyOverlay');
    if(!ov?.classList.contains('open'))return;
    if(e.key==='ArrowRight'){clearTimeout(qsTimer);loadQS((qsi+1)%QS.length);startQSTimer()}
    if(e.key==='ArrowLeft'){clearTimeout(qsTimer);loadQS((qsi-1+QS.length)%QS.length);startQSTimer()}
    if(e.key==='Escape')closeQS();
  });
});
