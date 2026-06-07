/* ============================================================
   SHALLOW PHINS CHARTERS — main.js
   Scroll reveals · Nav state · Parallax · Mobile menu · Year
   ============================================================ */

(function () {
  'use strict';

  /* ---- NAV: scroll state ---- */
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  function onScroll() {
    const y = window.scrollY;
    if (y > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- NAV: mobile menu ---- */
  const toggle = document.querySelector('.nav__toggle');
  const links  = document.querySelector('.nav__links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });
  }

  /* ---- HERO: subtle scale-in on load ---- */
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('load', function () {
      hero.classList.add('loaded');
    });
    // Fallback if load already fired
    if (document.readyState === 'complete') {
      hero.classList.add('loaded');
    }
  }

  /* ---- SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Stagger siblings in the same parent
            const siblings = Array.from(
              entry.target.parentElement.querySelectorAll('.reveal:not(.in-view)')
            );
            const idx = siblings.indexOf(entry.target);
            const delay = Math.min(idx * 90, 360);

            setTimeout(function () {
              entry.target.classList.add('in-view');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    revealEls.forEach(function (el) {
      el.classList.add('in-view');
    });
  }

  /* ---- PARALLAX: full-bleed image ---- */
  const fullbleedImg = document.querySelector('.fullbleed__img');

  if (fullbleedImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    function parallaxFullbleed() {
      const rect = fullbleedImg.closest('.fullbleed').getBoundingClientRect();
      const vh   = window.innerHeight;
      if (rect.bottom < 0 || rect.top > vh) return;

      const progress = (vh - rect.top) / (vh + rect.height);
      const offset   = (progress - 0.5) * 60; // ±30px travel
      fullbleedImg.style.transform = 'translateY(' + offset.toFixed(2) + 'px)';
    }

    window.addEventListener('scroll', parallaxFullbleed, { passive: true });
    parallaxFullbleed();
  }

  /* ---- SMOOTH ANCHOR SCROLL (for older browsers) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = nav ? nav.offsetHeight : 0;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---- FOOTER YEAR ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---- FORM: basic validation feedback ---- */
  const form = document.querySelector('.book__form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name  = form.querySelector('#name');
      const email = form.querySelector('#email');
      let valid   = true;

      [name, email].forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (valid) {
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Message Sent — Capt. Ryan Will Be In Touch';
        btn.disabled = true;
        btn.style.opacity = '0.7';
      }
    });
  }

})();
