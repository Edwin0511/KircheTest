/* ================================================================
   MAIN.JS  —  UI effects, scroll, interactions
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Sticky header ---- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');

  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  const closeNav = () => {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  // Close on overlay tap (tap outside nav links)
  mobileNav.addEventListener('click', e => {
    if (e.target === mobileNav) closeNav();
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeNav();
  });

  /* ---- Hero entrance animation ---- */
  const heroEls = document.querySelectorAll('.hero__eyebrow, .hero__display, .hero__parish, .hero__actions');
  // Small delay so page paint finishes first
  requestAnimationFrame(() => {
    setTimeout(() => {
      heroEls.forEach(el => el.classList.add('in'));
    }, 100);
  });

  /* ---- Scroll reveal via IntersectionObserver ---- */
  const revealClasses = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale', '.reveal-group'];
  const revealEls = document.querySelectorAll(revealClasses.join(', '));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => observer.observe(el));

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- Copy to clipboard ---- */
  window.copyValue = (text) => {
    const promise = navigator.clipboard
      ? navigator.clipboard.writeText(text)
      : Promise.reject();

    promise
      .then(() => showToast(currentLang === 'ru' ? `Скопировано: ${text}` : `Kopiert: ${text}`))
      .catch(() => {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(currentLang === 'ru' ? 'Скопировано' : 'Kopiert');
      });
  };

  /* ---- Toast notification ---- */
  let toastTimer;
  window.showToast = (msg) => {
    const toast = document.getElementById('toast');
    toast.querySelector('.toast-msg').textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
  };

  /* ---- Active nav link on scroll ---- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks  = document.querySelectorAll('.site-nav a[href^="#"], .mobile-nav a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => navObserver.observe(s));

  /* ---- Gallery image error fallback ---- */
  document.querySelectorAll('.gal-item img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const placeholder = img.parentElement.querySelector('.gal-placeholder');
      if (placeholder) placeholder.style.display = 'flex';
    });
  });

  /* ---- About image error fallback ---- */
  document.querySelectorAll('.about-img-wrap img').forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const placeholder = img.parentElement.querySelector('.about-img-placeholder');
      if (placeholder) placeholder.style.display = 'flex';
    });
  });

});
