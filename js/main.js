// IntersectionObserver para animações com fade-in escalonado
const observerOptions = {threshold:0.1,rootMargin:'0px 0px -40px 0px'};
const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
const el = entry.target;
const delay = parseInt(el.dataset.delay) || 0;
setTimeout(()=>{el.classList.add('visible')},delay);
observer.unobserve(el);
}
});
},observerOptions);
document.querySelectorAll('.service-card,.process-step,.portfolio-card,.diff-card').forEach(el=>observer.observe(el));

// Hero parallax sutil no gradiente ao scroll
window.addEventListener('scroll',()=>{
const hero = document.getElementById('hero');
const scrolled = window.pageYOffset;
if(scrolled < window.innerHeight){
hero.style.backgroundPosition = `50% ${40 + scrolled * 0.03}%`;
}
});

// Service Worker Registration
if('serviceWorker' in navigator){
navigator.serviceWorker.register('/sw.js').catch(()=>{});
}

// Offline detection
window.addEventListener('offline',()=>{document.getElementById('offline-banner').classList.add('show')});
window.addEventListener('online',()=>{document.getElementById('offline-banner').classList.remove('show')});
