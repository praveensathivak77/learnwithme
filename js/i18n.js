// LearnWithMe – i18n.js
const T = {
  en:{
    heroTitle:"Hello, What Do You Want To Learn?",
    heroSub:"Explore thousands of tutorials, courses, articles and historical stories",
    exploreTitle:"Explore Topics",trendingTitle:"Trending Articles",
    coursesTitle:"Featured Courses",dsa:"Data Structures & Algorithms",
    python:"Python",java:"Java",webdev:"Web Development",ml:"Machine Learning & AI",
    databases:"Databases",devops:"DevOps",stories:"Historical Stories",
    voice:"Voice",signin:"Sign In",register:"Register",enroll:"Enroll Now",
    viewAll:"View All →",footerTag:"Your All-in-One Learning Portal for Developers",
    searchPh:"Search tutorials, articles, topics..."
  },
  kn:{
    heroTitle:"ನಮಸ್ಕಾರ, ನೀವು ಏನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?",
    heroSub:"ಸಾವಿರಾರು ಟ್ಯುಟೋರಿಯಲ್‌ಗಳು, ಕೋರ್ಸ್‌ಗಳು ಮತ್ತು ಐತಿಹಾಸಿಕ ಕಥೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    exploreTitle:"ವಿಷಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",trendingTitle:"ಟ್ರೆಂಡಿಂಗ್ ಲೇಖನಗಳು",
    coursesTitle:"ವಿಶೇಷ ಕೋರ್ಸ್‌ಗಳು",dsa:"ಡೇಟಾ ರಚನೆಗಳು & ಅಲ್ಗಾರಿದಮ್‌ಗಳು",
    python:"ಪೈಥಾನ್",java:"ಜಾವಾ",webdev:"ವೆಬ್ ಅಭಿವೃದ್ಧಿ",ml:"ಮಶೀನ್ ಲರ್ನಿಂಗ್ & AI",
    databases:"ಡೇಟಾಬೇಸ್‌ಗಳು",devops:"ಡೆವ್‌ಒಪ್ಸ್",stories:"ಐತಿಹಾಸಿಕ ಕಥೆಗಳು",
    voice:"ಧ್ವನಿ",signin:"ಸೈನ್ ಇನ್",register:"ನೋಂದಣಿ",enroll:"ಈಗ ದಾಖಲಾಗಿ",
    viewAll:"ಎಲ್ಲವನ್ನೂ ನೋಡಿ →",footerTag:"ಡೆವಲಪರ್‌ಗಳಿಗೆ ಸರ್ವ-ಒಂದೇ ಕಲಿಕಾ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
    searchPh:"ವಿಷಯಗಳು, ಟ್ಯುಟೋರಿಯಲ್‌ಗಳನ್ನು ಹುಡುಕಿ..."
  },
  te:{
    heroTitle:"నమస్కారం, మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?",
    heroSub:"వేలాది ట్యుటోరియల్స్, కోర్సులు మరియు చారిత్రక కథలు అన్వేషించండి",
    exploreTitle:"విషయాలను అన్వేషించండి",trendingTitle:"ట్రెండింగ్ వ్యాసాలు",
    coursesTitle:"విశేష కోర్సులు",dsa:"డేటా స్ట్రక్చర్స్ & అల్గారిథమ్స్",
    python:"పైథాన్",java:"జావా",webdev:"వెబ్ డెవలప్‌మెంట్",ml:"మెషిన్ లర్నింగ్ & AI",
    databases:"డేటాబేస్లు",devops:"డెవ్‌ఆప్స్",stories:"చారిత్రక కథలు",
    voice:"వాయిస్",signin:"సైన్ ఇన్",register:"నమోదు",enroll:"ఇప్పుడే చేరండి",
    viewAll:"అన్నీ చూడండి →",footerTag:"డెవలపర్లకు ఆల్-ఇన్-వన్ లెర్నింగ్ పోర్టల్",
    searchPh:"విషయాలు, ట్యుటోరియల్స్ వెతకండి..."
  }
};

let currentLang='en';

function applyLang(lang){
  currentLang=lang;
  const t=T[lang];if(!t)return;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    if(t[k])el.textContent=t[k];
  });
  const si=document.getElementById('searchInput');
  if(si)si.placeholder=t.searchPh||'Search...';
  localStorage.setItem('lwm-lang',lang);
  const ll=document.getElementById('langLabel');
  if(ll){
    const opt=document.querySelector(`.ctrl-opt[data-lang="${lang}"]`);
    if(opt)ll.textContent=opt.dataset.label;
  }
  const fs=document.getElementById('ftLangSel');
  if(fs)fs.value=lang;
}

document.addEventListener('DOMContentLoaded',()=>{
  const saved=localStorage.getItem('lwm-lang')||'en';
  applyLang(saved);

  // Header language toggle
  const toggle=document.getElementById('langToggle');
  const menu=document.getElementById('langMenu');
  if(toggle&&menu){
    toggle.addEventListener('click',e=>{e.stopPropagation();menu.classList.toggle('open')});
    document.addEventListener('click',()=>menu.classList.remove('open'));
    menu.querySelectorAll('.ctrl-opt').forEach(opt=>{
      opt.addEventListener('click',()=>{
        menu.querySelectorAll('.ctrl-opt').forEach(o=>o.classList.remove('active'));
        opt.classList.add('active');
        applyLang(opt.dataset.lang);
        menu.classList.remove('open');
      });
    });
  }

  // Footer select
  const fs=document.getElementById('ftLangSel');
  if(fs){
    fs.addEventListener('change',e=>{
      applyLang(e.target.value);
      document.querySelectorAll('.ctrl-opt').forEach(o=>o.classList.toggle('active',o.dataset.lang===e.target.value));
    });
  }
});
