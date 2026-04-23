// LearnWithMe – main.js
const SEARCH_DATA=[
  {t:"DSA Tutorial – Data Structures and Algorithms",c:"DSA",u:"pages/tutorials/dsa.html"},
  {t:"Python Tutorial – Complete Guide",c:"Python",u:"pages/tutorials/python.html"},
  {t:"Java Tutorial – Beginner to Advanced",c:"Java",u:"pages/tutorials/java.html"},
  {t:"Binary Search Algorithm",c:"DSA",u:"pages/tutorials/dsa.html"},
  {t:"Dynamic Programming – Full Guide",c:"DSA",u:"pages/tutorials/dsa.html"},
  {t:"React JS Tutorial",c:"Web Dev",u:"#"},
  {t:"Machine Learning Basics",c:"ML/AI",u:"#"},
  {t:"SQL Tutorial",c:"Database",u:"#"},
  {t:"Docker for Beginners",c:"DevOps",u:"#"},
  {t:"Mahabharata – The Epic War",c:"Story",u:"pages/stories/mahabharata.html"},
  {t:"Ramayana – Journey of Lord Rama",c:"Story",u:"pages/stories/ramayana.html"},
  {t:"Chhatrapati Shivaji Maharaj",c:"Story",u:"pages/stories/shivaji.html"},
  {t:"Life of Lord Krishna",c:"Story",u:"pages/stories/krishna.html"},
  {t:"Linked List Data Structure",c:"DSA",u:"pages/tutorials/dsa.html"},
  {t:"CSS Grid & Flexbox",c:"Web Dev",u:"#"},
];

document.addEventListener('DOMContentLoaded',()=>{
  // Sticky header shadow
  const hdr=document.getElementById('siteHeader');
  window.addEventListener('scroll',()=>{
    if(hdr)hdr.style.boxShadow=window.scrollY>4?'0 2px 16px rgba(0,0,0,.13)':'0 1px 4px rgba(0,0,0,.09)';
  },{passive:true});

  // Hamburger
  const ham=document.getElementById('hamburger');
  const nav=document.getElementById('mainNav');
  if(ham&&nav){
    ham.addEventListener('click',()=>{
      nav.classList.toggle('open');
      const spans=ham.querySelectorAll('span'),open=nav.classList.contains('open');
      spans[0].style.transform=open?'translateY(7px) rotate(45deg)':'';
      spans[1].style.opacity=open?'0':'1';
      spans[2].style.transform=open?'translateY(-7px) rotate(-45deg)':'';
    });
  }

  // Search
  const si=document.getElementById('searchInput');
  const sd=document.getElementById('searchDropdown');
  if(si&&sd){
    si.addEventListener('input',()=>{
      const q=si.value.trim().toLowerCase();
      if(q.length<2){sd.classList.remove('open');return}
      const res=SEARCH_DATA.filter(d=>d.t.toLowerCase().includes(q)||d.c.toLowerCase().includes(q)).slice(0,7);
      sd.innerHTML=res.length?res.map(r=>`
        <div class="sd-item" onclick="location='${r.u}'">
          <h4>${hl(r.t,q)}</h4><p>${r.c}</p>
        </div>`).join(''):'<div class="sd-item"><h4>No results found</h4></div>';
      sd.classList.add('open');
    });
    document.addEventListener('click',e=>{if(!si.closest('.search-wrap').contains(e.target))sd.classList.remove('open')});
    si.addEventListener('keydown',e=>{if(e.key==='Escape')sd.classList.remove('open')});
  }

  function hl(text,q){
    return text.replace(new RegExp(`(${q})`,'gi'),'<mark>$1</mark>');
  }

  // Scroll reveal
  const revEls=document.querySelectorAll('.art-card,.crs-card,.sp-card,.si-card,.page-reader');
  revEls.forEach(el=>el.classList.add('reveal'));
  const obs=new IntersectionObserver((entries)=>{
    entries.forEach((e,i)=>{
      if(e.isIntersecting){
        setTimeout(()=>e.target.classList.add('visible'),i*75);
        obs.unobserve(e.target);
      }
    });
  },{threshold:.1});
  revEls.forEach(el=>obs.observe(el));

  // Page reader navigation (story pages)
  initPageReader();
});

function initPageReader(){
  const pages=document.querySelectorAll('.page-reader');
  if(!pages.length)return;
  const dots=document.querySelectorAll('.pg-dot');
  let current=0;

  function showPage(idx){
    pages.forEach((p,i)=>{
      p.style.display=i===idx?'block':'none';
    });
    dots.forEach((d,i)=>{
      d.classList.toggle('current',i===idx);
      if(i<idx)d.classList.add('done');
      else d.classList.remove('done');
    });
    current=idx;
    window.scrollTo({top:document.querySelector('.story-body')?.offsetTop-120||0,behavior:'smooth'});
  }

  document.querySelectorAll('.pg-next').forEach(btn=>{
    btn.addEventListener('click',()=>{if(current<pages.length-1)showPage(current+1)});
  });
  document.querySelectorAll('.pg-prev').forEach(btn=>{
    btn.addEventListener('click',()=>{if(current>0)showPage(current-1)});
  });
  dots.forEach((d,i)=>d.addEventListener('click',()=>showPage(i)));
  showPage(0);
}
