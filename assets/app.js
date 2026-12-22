// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// animated counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;cio.unobserve(e.target);
  const end=+e.target.dataset.count,t0=performance.now(),dur=1600;
  const tick=t=>{const p=Math.min((t-t0)/dur,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// project filter + search
const cards=[...document.querySelectorAll('.card')],search=document.getElementById('search'),empty=document.getElementById('empty');
let active='الكل';
function apply(){
  const q=(search?.value||'').trim();let shown=0;
  cards.forEach(c=>{const ok=(active==='الكل'||c.dataset.cat===active)&&(!q||c.dataset.name.includes(q));c.style.display=ok?'':'none';if(ok)shown++});
  if(empty)empty.hidden=shown>0;
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(x=>x.classList.remove('on'));b.classList.add('on');active=b.dataset.filter;apply();
}));
search?.addEventListener('input',apply);
