/* ============================================
   FOLIO — script.js  (shared across all pages)
   ============================================ */

/* ── Custom Cursor ── */
const dot  = document.getElementById('curDot');
const ring = document.getElementById('curRing');
let mx = -200, my = -200, rx = -200, ry = -200;

if (dot && ring) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });
  (function loop() {
    rx += (mx - rx) * .1;
    ry += (my - ry) * .1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();
}

/* ── Masthead scroll solid ── */
const masthead = document.getElementById('masthead');
if (masthead) {
  window.addEventListener('scroll', () => {
    masthead.classList.toggle('solid', window.scrollY > 60);
  });
}

/* ── Active nav link ── */
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.masthead a, .drawer a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

/* ── Scroll Reveal ── */
new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), (i % 5) * 90);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })
.observe = (() => {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), (i % 5) * 90);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  return obs.observe.bind(obs);
})();

/* ── Mobile Drawer ── */
const hamburger = document.getElementById('hamburger');
const drawer    = document.getElementById('drawer');
const drawerClose = document.getElementById('drawerClose');

hamburger?.addEventListener('click', () => {
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden';
});
drawerClose?.addEventListener('click', closeDrawer);
drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
function closeDrawer() {
  drawer?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Portfolio Filter ── */
const filBtns = document.querySelectorAll('.fil');
const masonItems = document.querySelectorAll('.mason-item');
const countLabel = document.getElementById('countLabel');

function updateCount() {
  const visible = document.querySelectorAll('.mason-item:not(.hidden)').length;
  if (countLabel) countLabel.textContent = visible + ' Work' + (visible !== 1 ? 's' : '');
}

filBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    masonItems.forEach(item => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.cat !== f);
    });
    updateCount();
  });
});
updateCount();

/* ── Skill Bars ── */
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.width = e.target.dataset.w;
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.sk-fill').forEach(el => skillObs.observe(el));

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ── Contact Form ── */
const submitBtn = document.getElementById('submitBtn');
if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const fields  = document.querySelectorAll('.contact-form-wrap input, .contact-form-wrap textarea');
    const email   = document.querySelector('.contact-form-wrap input[type="email"]');
    let ok = true;

    fields.forEach(f => {
      if (!f.value.trim()) { f.style.borderBottomColor = '#c0392b'; ok = false; }
      else f.style.borderBottomColor = '';
    });

    if (!ok) { toast('Please fill in all required fields.', 'err'); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      toast('Please enter a valid email.', 'err'); return;
    }

    toast('Message sent! I\'ll be in touch soon.', 'ok');
    fields.forEach(f => f.value = '');
  });
}

function toast(msg, type) {
  document.querySelector('.toast-msg')?.remove();
  const t = document.createElement('div');
  t.className = 'toast-msg';
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', bottom: '2rem', right: '2rem',
    background: type === 'ok' ? 'var(--forest)' : '#a0392b',
    color: 'var(--cream)', padding: '1rem 1.8rem',
    fontFamily: "'Jost', sans-serif", fontSize: '.7rem',
    letterSpacing: '.12em', zIndex: '9999',
    opacity: '0', transform: 'translateY(18px)',
    transition: 'all .35s'
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    t.style.opacity = '1'; t.style.transform = 'translateY(0)';
  }));
  setTimeout(() => {
    t.style.opacity = '0'; t.style.transform = 'translateY(18px)';
    setTimeout(() => t.remove(), 350);
  }, 3800);
}
