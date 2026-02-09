/* ============================================
   ZENG ZHEQI — Portfolio
   Vanilla JavaScript — Micro-interactions
   ============================================ */

(function () {
  'use strict';

  // ——————————————————————————————
  // 1. CURSOR GLOW
  // ——————————————————————————————
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursorGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateCursorGlow);
  }
  animateCursorGlow();

  // Hide glow on touch devices
  if ('ontouchstart' in window) {
    if (cursorGlow) cursorGlow.style.display = 'none';
  }

  // ——————————————————————————————
  // 2. CARD SPOTLIGHT EFFECT
  // ——————————————————————————————
  const cards = document.querySelectorAll('.bento__card, .timeline__item');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });

  // ——————————————————————————————
  // 3. SCROLL REVEAL (IntersectionObserver)
  // ——————————————————————————————
  const revealElements = document.querySelectorAll('.reveal');
  const staggerElements = document.querySelectorAll('.stagger');

  const revealObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  revealElements.forEach((el) => revealObserver.observe(el));

  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('stagger--visible');
        staggerObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  staggerElements.forEach((el) => staggerObserver.observe(el));

  // ——————————————————————————————
  // 4. NAVBAR HIDE ON SCROLL
  // ——————————————————————————————
  const nav = document.getElementById('nav');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      nav.classList.add('nav--hidden');
    } else {
      nav.classList.remove('nav--hidden');
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  });

  // ——————————————————————————————
  // 5. MOBILE NAV TOGGLE
  // ——————————————————————————————
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('nav__links--open');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('nav__links--open');
      });
    });
  }

  // ——————————————————————————————
  // 6. SMOOTH SCROLL (anchor links)
  // ——————————————————————————————
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // ——————————————————————————————
  // 7. SKILL ITEMS — RANDOM SUBTLE ENTRANCE DELAY
  // ——————————————————————————————
  const skillItems = document.querySelectorAll('.skill-item');
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('.skill-item');
          items.forEach((item, index) => {
            item.style.transitionDelay = (index * 40) + 'ms';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  // Observe parent containers of skill items
  document.querySelectorAll('.skills-grid').forEach((grid) => {
    grid.querySelectorAll('.skill-item').forEach((item) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(12px)';
      item.style.transition = 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    });
    skillObserver.observe(grid);
  });

  // ——————————————————————————————
  // 8. CURRENT YEAR (footer)
  // ——————————————————————————————
  const yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // ——————————————————————————————
  // 9. PERFORMANCE — Reduce motion
  // ——————————————————————————————
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (prefersReducedMotion.matches) {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('reveal--visible');
    });
    document.querySelectorAll('.stagger').forEach((el) => {
      el.classList.add('stagger--visible');
    });
    if (cursorGlow) cursorGlow.style.display = 'none';
  }

})();
