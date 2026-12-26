// Flash comparison
document.querySelectorAll('.compare').forEach(c=>{const i=c.querySelector('input');const set=()=>c.style.setProperty('--at',i.value+'%');i.addEventListener('input',set);set()});
// Camera picker
(()=>{const src=document.getElementById('models');if(!src)return;
const models=JSON.parse(src.textContent),tabs=[...document.querySelectorAll('[role=tab]')],panel=document.getElementById('cam'),img=panel.querySelector('img'),dir=img.getAttribute('src').replace(/[^/]+$/,'');
const cell=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
function show(k,focus){const m=models[k];tabs.forEach((t,i)=>{t.setAttribute('aria-selected',i===k);t.tabIndex=i===k?0:-1});if(focus)tabs[k].focus();
 tabs[k].scrollIntoView({block:'nearest',inline:'nearest'});panel.setAttribute('aria-labelledby','t'+k);
 panel.querySelector('.model').textContent=m.m;panel.querySelector('h3').textContent=m.n;panel.querySelector('.line').textContent=m.d;
 const body=panel.querySelector('tbody');body.replaceChildren(...m.s.map(([a,b])=>{const r=document.createElement('tr');const h=cell('th',a);h.scope='row';r.append(h,cell('td',b));return r}));
 const next=new Image();next.onload=()=>{img.style.opacity=0;setTimeout(()=>{img.src=next.src;img.style.opacity=1},140)};next.src=dir+m.id+'.webp'}
tabs.forEach((t,k)=>{t.addEventListener('click',()=>show(k));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show((k+d+tabs.length)%tabs.length,true)}})});
})();
