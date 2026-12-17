(() => {
'use strict';
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
document.documentElement.classList.add('js-ready');
const more=()=>qa('.nav-more[open]');
document.addEventListener('click',e=>more().forEach(d=>{if(!d.contains(e.target))d.open=false}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')more().forEach(d=>{d.open=false;q('summary',d)?.focus()})});
qa('.carousel-controls button').forEach(b=>b.addEventListener('click',()=>{const rail=q('.project-rail',b.closest('.home-section'));if(!rail)return;const card=q('.feature-card',rail);if(!card)return;const step=card.getBoundingClientRect().width+18;const max=Math.max(0,rail.scrollWidth-rail.clientWidth);const dir=Number(b.dataset.slide);let next=dir>0?(rail.scrollLeft>=max-4?0:Math.min(max,rail.scrollLeft+step)):(rail.scrollLeft<=4?max:Math.max(0,rail.scrollLeft-step));rail.scrollTo({left:next,behavior:'auto'});}));
const search=q('#search'),count=q('#project-count'),empty=q('#no-projects'),cards=qa('.project-card'),filters=qa('[data-filter]');let filter='All';
function render(){let n=0;const term=(search?.value||'').trim().toLowerCase();cards.forEach(c=>{const show=(filter==='All'||c.dataset.category===filter)&&(c.dataset.search||c.textContent).toLowerCase().includes(term);c.hidden=!show;if(show)n++;});if(count)count.textContent=n+(n===1?' case study':' case studies');if(empty)empty.hidden=n!==0;}
filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;filters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});render();}));search?.addEventListener('input',render);
const slider=q('#allocation');if(slider){const update=()=>{const w=Number(slider.value),m=w/100*(-0.000788028962726059)+(1-w/100)*(-0.0005451955552390668);for(const [id,v] of [['weight-label',w+'%'],['tcs-weight',w+'%'],['itc-weight',(100-w)+'%'],['mean-return',(m*100).toFixed(4)+'%']]){const el=q('#'+id);if(el)el.textContent=v;}q('#allocation-bar')?.setAttribute('width',String(6*w));};slider.addEventListener('input',update);update();}
qa('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
})();