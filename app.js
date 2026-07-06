// theme
(function(){
  const s = localStorage.getItem('theme');
  if(s==='dark' || (!s && matchMedia('(prefers-color-scheme: dark)').matches))
    document.documentElement.setAttribute('data-theme','dark');
})();
function toggleTheme(){
  const d = document.documentElement.getAttribute('data-theme')==='dark';
  document.documentElement.setAttribute('data-theme', d?'light':'dark');
  localStorage.setItem('theme', d?'light':'dark');
}
// language
function applyLang(l){
  document.documentElement.lang = l;
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.textContent = l==='tr' ? (el.dataset.tr||el.dataset.en) : el.dataset.en;
  });
  document.querySelectorAll('[data-en-html]').forEach(el=>{
    el.innerHTML = l==='tr' ? (el.dataset.trHtml||el.dataset.enHtml) : el.dataset.enHtml;
  });
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active', b.dataset.lang===l));
  localStorage.setItem('lang', l);
}
function setLang(l){ applyLang(l); }

document.addEventListener('DOMContentLoaded',()=>{
  applyLang(localStorage.getItem('lang')||'en');

  // reveal on scroll
  const io = new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // hero carousel
  const slides = document.querySelectorAll('.hero-slides img');
  const dots = document.querySelectorAll('.hero-dots button');
  let i=0;
  function go(n){ i=n; slides.forEach((s,k)=>s.classList.toggle('active',k===i)); dots.forEach((d,k)=>d.classList.toggle('active',k===i)); }
  dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
  if(slides.length) setInterval(()=>go((i+1)%slides.length), 3000);

  // hero mouse parallax
  const hero = document.querySelector('.hero');
  const imgLayer = document.querySelector('.hero-slides');
  const textLayer = document.querySelector('.hero-card');
  if(hero && imgLayer){
    let raf=0, tx=0, ty=0;
    hero.addEventListener('mousemove', (e)=>{
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left)/r.width - 0.5;
      ty = (e.clientY - r.top)/r.height - 0.5;
      if(raf) return;
      raf = requestAnimationFrame(()=>{
        raf = 0;
        imgLayer.style.transform = `scale(1.08) translate3d(${tx*-24}px, ${ty*-24}px, 0)`;
        if(textLayer) textLayer.style.transform = `translate3d(${tx*14}px, ${ty*10}px, 0)`;
      });
    });
    hero.addEventListener('mouseleave', ()=>{
      imgLayer.style.transform = 'scale(1.05) translate3d(0,0,0)';
      if(textLayer) textLayer.style.transform = 'translate3d(0,0,0)';
    });
  }

  // filter
  const chips = document.querySelectorAll('.filter-bar .chip');
  chips.forEach(c=>c.addEventListener('click',()=>{
    chips.forEach(x=>x.classList.remove('active')); c.classList.add('active');
    const cat = c.dataset.cat;
    document.querySelectorAll('[data-prod]').forEach(p=>{
      p.style.display = (cat==='All'||p.dataset.prod===cat)?'':'none';
    });
  }));
});
