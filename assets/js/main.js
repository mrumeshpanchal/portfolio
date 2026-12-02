(() => {
  'use strict';
  const $ = (s, all) => (all ? [...document.querySelectorAll(s)] : document.querySelector(s));

  // Gallery lightbox (GLightbox)
  if (window.GLightbox) GLightbox({ selector: '.portfolio-lightbox' });

  // Mobile menu
  const btn = $('#menu-btn'), menu = $('#menu');
  if (btn && menu) {
    const set = (open) => { menu.classList.toggle('hidden', !open); btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', () => set(menu.classList.contains('hidden')));
    $('#menu a', true).forEach((a) => a.addEventListener('click', () => set(false)));
  }

  // Header shadow on scroll
  const header = $('#header');
  const toTop = $('#to-top');
  const onScroll = () => {
    header.classList.toggle('shadow-sm', window.scrollY > 10);
    const show = window.scrollY > 400;
    toTop.classList.toggle('opacity-0', !show);
    toTop.classList.toggle('pointer-events-none', !show);
    toTop.classList.toggle('translate-y-3', !show);
  };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Active nav link
  const links = $('.nav-link[href^="#"]', true);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.hash === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $('main section[id]', true).forEach((s) => io.observe(s));
  }

  // Refer / share
  const url = document.querySelector('link[rel=canonical]').href;
  const msg = $('#refer-text');
  const toast = (t) => { const n = $('#copy-status'); n.textContent = t; setTimeout(() => (n.textContent = ''), 2500); };
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); toast('Copied!'); } catch { toast('Copy failed - select the text and copy it manually.'); } };
  $('#copy-link')?.addEventListener('click', () => copy(url));
  $('#copy-msg')?.addEventListener('click', () => copy(msg.value));
  $('#native-share')?.addEventListener('click', () => {
    if (navigator.share) navigator.share({ title: document.title, text: msg.value, url }).catch(() => {});
    else copy(msg.value);
  });
  $('#wa-share')?.setAttribute('href', 'https://wa.me/?text=' + encodeURIComponent(msg.value));
  $('#li-share')?.setAttribute('href', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url));
  msg?.addEventListener('input', () => $('#wa-share').setAttribute('href', 'https://wa.me/?text=' + encodeURIComponent(msg.value)));

  // Contact form -> opens the visitor's email app with the message filled in
  $('#contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get('message')}\n\n- ${f.get('name')} (${f.get('email')})`;
    location.href = `mailto:${e.target.dataset.to}?subject=${encodeURIComponent('Project enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
  });

  // Timeline: line fills as you scroll, dots light up
  const tl = $('#timeline'), fill = $('#tl-progress'), items = $('.tl-item', true);
  if (tl) {
    const upd = () => {
      const r = tl.getBoundingClientRect(), mid = innerHeight * 0.6;
      fill.style.height = Math.max(0, Math.min(r.height, mid - r.top)) + 'px';
      items.forEach((it) => it.classList.toggle('on', it.getBoundingClientRect().top < mid));
    };
    upd(); window.addEventListener('scroll', upd, { passive: true });
  }

  // Reviews slider
  const calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rv = $('#rv-track');
  if (rv) {
    const slides = [...rv.children], dots = $('#rv-dots');
    const step = () => slides[0].offsetWidth + 20;
    const per = () => Math.max(1, Math.round(rv.clientWidth / step()));
    const pages = () => Math.max(1, slides.length - per() + 1);
    const cur = () => Math.min(Math.round(rv.scrollLeft / step()), pages() - 1);
    const go = (i) => rv.scrollTo({ left: i * step(), behavior: calmMotion ? 'auto' : 'smooth' });
    const mark = () => [...dots.children].forEach((b, i) => {
      const on = i === cur();
      b.classList.toggle('w-7', on); b.classList.toggle('bg-brand', on);
      b.classList.toggle('w-2.5', !on); b.classList.toggle('bg-ink/25', !on);
    });
    const build = () => {
      dots.innerHTML = '';
      for (let i = 0; i < pages(); i++) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'h-2.5 rounded-full transition-all'; b.setAttribute('aria-label', 'Go to review ' + (i + 1));
        b.addEventListener('click', () => go(i)); dots.appendChild(b);
      }
      mark();
    };
    const next = () => go(cur() >= pages() - 1 ? 0 : cur() + 1);
    $('#rv-next').addEventListener('click', next);
    $('#rv-prev').addEventListener('click', () => go(cur() <= 0 ? pages() - 1 : cur() - 1));
    rv.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') go(Math.max(0, cur() - 1)); });
    rv.addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', build); build();
    if (!calmMotion) {
      let t = setInterval(next, 6000);
      const box = rv.parentElement, stop = () => clearInterval(t), start = () => { stop(); t = setInterval(next, 6000); };
      ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => box.addEventListener(ev, stop, { passive: true }));
      ['mouseleave', 'focusout'].forEach((ev) => box.addEventListener(ev, start));
    }
  }
})();
