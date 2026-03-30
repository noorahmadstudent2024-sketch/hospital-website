// ── Common Utilities ────────────────────────────────────────────────────────

// Active nav link
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if(href === page || (page===''&&href==='index.html')) a.classList.add('active');
  });
})();

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
if(hamburger && mobileMenu){
  hamburger.addEventListener('click',()=>{
    mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
}

// Toast notifications
const Toast = {
  container: null,
  init(){
    this.container = document.getElementById('toast');
  },
  show(msg, type='info', duration=3500){
    if(!this.container) return;
    const el = document.createElement('div');
    const icons = {success:'✅',danger:'❌',info:'ℹ️',warning:'⚠️'};
    el.className = `toast-item ${type}`;
    el.innerHTML = `<span>${icons[type]||'ℹ️'}</span> ${msg}`;
    this.container.appendChild(el);
    requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
    setTimeout(()=>{
      el.classList.remove('show');
      setTimeout(()=>el.remove(), 400);
    }, duration);
  }
};
document.addEventListener('DOMContentLoaded',()=>Toast.init());

// Current date helpers
const DateUtil = {
  today: new Date(),
  format(d, fmt='long'){
    if(fmt==='short') return d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
    return d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  },
  addDays(d, n){ const r=new Date(d); r.setDate(r.getDate()+n); return r; }
};
