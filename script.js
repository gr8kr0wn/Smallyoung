'use strict';

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ── CUSTOM CURSOR ──────────────────────────────
(function initCursor() {
  const cursor = $('#cursor');
  const dot    = $('#cursorDot');
  if (!cursor || !dot) return;

  let mx = -100, my = -100;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  const interactives = 'a, button, .skill-row, .project-item, .social-link';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactives)) cursor.classList.add('expanded');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactives)) cursor.classList.remove('expanded');
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    dot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    dot.style.opacity = '1';
  });
})();

// ── NAVBAR ─────────────────────────────────────
(function initNavbar() {
  const nav = $('#navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ── MOBILE MENU ────────────────────────────────
(function initMobileMenu() {
  const btn   = $('#menuBtn');
  const menu  = $('#mobileMenu');
  const links = $$('.mobile-nav-link');
  if (!btn || !menu) return;

  let open = false;

  function toggle(state) {
    open = state;
    menu.classList.toggle('open', open);
    const spans = $$('span', btn);
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(4px, 6px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(4px, -6px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
    document.body.style.overflow = open ? 'hidden' : '';
  }

  btn.addEventListener('click', () => toggle(!open));
  links.forEach(l => l.addEventListener('click', () => toggle(false)));
})();

// ── SCROLL REVEAL ──────────────────────────────
(function initScrollReveal() {
  const targets = $$('.reveal-up, .reveal-left, .reveal-right, .reveal-fade');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(el => obs.observe(el));
})();

// ── ROLE CYCLER ────────────────────────────────
(function initRoleCycler() {
  const el = $('#roleCycler');
  if (!el) return;

  const roles = [
    'Community Manager',
    'Trader',
    'Growth Strategist',
    'KOL',
    'Content Creator',
    'Project Ambassador',
  ];
  let idx = 0;

  setInterval(() => {
    el.style.opacity = '0';
    setTimeout(() => {
      idx = (idx + 1) % roles.length;
      el.textContent = roles[idx];
      el.style.opacity = '1';
    }, 400);
  }, 2400);
})();

// ── STATS COUNTER ──────────────────────────────
(function initStats() {
  const nums = $$('[data-count]');
  if (!nums.length) return;

  const strip = $('.stats-strip');
  if (!strip) return;

  let fired = false;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !fired) {
      fired = true;
      nums.forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        const start  = performance.now();
        const dur    = 1400;
        function step(now) {
          const t = Math.min((now - start) / dur, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(ease * target);
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = target;
        }
        requestAnimationFrame(step);
      });
      obs.disconnect();
    }
  }, { threshold: 0.6 });
  obs.observe(strip);
})();

// ── ACTIVE NAV ─────────────────────────────────
(function initActiveNav() {
  const sections = $$('section[id]');
  const links    = $$('[data-nav]');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => {
          l.style.color = l.getAttribute('href') === `#${id}` ? 'var(--gold-light)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => obs.observe(s));
})();

// ── PARALLAX PFP ───────────────────────────────
(function initParallax() {
  const pfp = $('.pfp-container');
  if (!pfp) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          pfp.style.transform = `translateY(${y * 0.08}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

// ── PFP FALLBACK ────────────────────────────────
(function initPfpFallback() {
  const img = $('#pfpImg');
  if (!img) return;
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const wrap = img.parentElement;
    const div  = document.createElement('div');
    div.style.cssText = `
      width:100%;aspect-ratio:1;
      background:linear-gradient(135deg,#1a1008,#0a0a0a);
      display:flex;align-items:center;justify-content:center;
      font-family:'Bebas Neue',sans-serif;font-size:80px;
      color:#C9982A;letter-spacing:4px;
      clip-path:polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,24px 100%,0 calc(100% - 24px));
    `;
    div.textContent = 'SY';
    wrap.insertBefore(div, img.nextSibling);
  });
})();

console.log('%c SMALLYOUNG — Web3 Operator ', 'color:#E8B84B;background:#0a0a0a;font-size:14px;font-weight:bold;letter-spacing:3px;padding:8px 16px;');
