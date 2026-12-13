(()=>{const h=document.querySelector('.site-header');addEventListener('scroll',()=>h&&h.classList.toggle('scrolled',scrollY>10));
const t=document.querySelector('.menu-toggle'),n=document.querySelector('.nav');t&&t.addEventListener('click',()=>n.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');const f=c.dataset.f;document.querySelectorAll('[data-tier]').forEach(el=>{el.style.display=(f==='all'||el.dataset.tier===f)?'':'none'})}));
const f=document.querySelector('form.inq');if(f&&location.hostname.indexOf('thegoddessarmory.com')<0){f.addEventListener('submit',e=>{e.preventDefault();document.querySelector('.thanks').style.display='block';f.style.display='none'})}
})();
