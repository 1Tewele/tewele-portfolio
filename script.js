/**
 * Tewele Brhane – Structural Engineer Portfolio
 * script.js — Main JavaScript
 * ============================================
 * Features:
 *  - Sticky navbar with scroll state
 *  - Active nav link highlighting
 *  - Mobile hamburger menu
 *  - Scroll-reveal animations
 *  - Animated skill bars
 *  - Project filtering
 *  - Contact form validation
 *  - Back-to-top button
 *  - Dynamic year in footer
 */

/* ── UTILITY: Wait for DOM ───────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // ── 1. DYNAMIC YEAR IN FOOTER ──────────────
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ── 2. NAVBAR: SCROLL STATE ─────────────────
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load


  // ── 3. NAVBAR: ACTIVE LINK HIGHLIGHT ────────
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 100; // offset for navbar height

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink, { passive: true });
  highlightActiveLink(); // run on load


  // ── 4. MOBILE MENU TOGGLE ───────────────────
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
    mobileMenu.setAttribute('aria-hidden', (!isOpen).toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', toggleMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', e => {
    if (
      mobileMenu.classList.contains('open') &&
      !navbar.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });


  // ── 5. SMOOTH SCROLLING (WITH NAVBAR OFFSET) ─
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  // ── 6. SCROLL-REVEAL ANIMATIONS ─────────────
  const animatedEls = document.querySelectorAll('[data-animate]');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || '0', 10);

        setTimeout(() => {
          el.classList.add('in-view');
        }, delay);

        // Once revealed, stop observing
        revealObserver.unobserve(el);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  animatedEls.forEach(el => revealObserver.observe(el));


  // ── 7. ANIMATED SKILL BARS ──────────────────
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('animated');
        skillObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));


  // ── 8. PROJECT FILTERING ─────────────────────
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category;

        if (filter === 'all' || category === filter) {
          // Show with animation
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'filterFadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Add the CSS animation for filtering dynamically
  if (!document.querySelector('#filter-animation-styles')) {
    const style = document.createElement('style');
    style.id = 'filter-animation-styles';
    style.textContent = `
      @keyframes filterFadeIn {
        from { opacity: 0; transform: scale(0.97) translateY(10px); }
        to   { opacity: 1; transform: scale(1)    translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }


  // ── 9. CONTACT FORM VALIDATION ───────────────
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setFieldError(field, message) {
    const errEl = field.closest('.form-group')?.querySelector('.form-error');
    field.classList.add('error');
    if (errEl) errEl.textContent = message;
  }

  function clearFieldError(field) {
    const errEl = field.closest('.form-group')?.querySelector('.form-error');
    field.classList.remove('error');
    if (errEl) errEl.textContent = '';
  }

  function validateForm(form) {
    let valid = true;
    const fields = form.querySelectorAll('[required]');

    fields.forEach(field => {
      clearFieldError(field);

      if (!field.value.trim()) {
        setFieldError(field, 'This field is required.');
        valid = false;
      } else if (field.type === 'email' && !validateEmail(field.value.trim())) {
        setFieldError(field, 'Please enter a valid email address.');
        valid = false;
      }
    });

    return valid;
  }

  // Clear error on input
  if (contactForm) {
    contactForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => clearFieldError(field));
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm(contactForm)) return;

      // Loading state
      const btnText = submitBtn.querySelector('span');
      const btnIcon = submitBtn.querySelector('i');
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = 'Sending...';
      if (btnIcon) btnIcon.className = 'fas fa-spinner fa-spin';

      // Simulate async send (replace with real API call, e.g. EmailJS or Formspree)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Success state
      submitBtn.style.display = 'none';
      if (formSuccess) {
        formSuccess.classList.add('visible');
        formSuccess.setAttribute('aria-live', 'polite');
      }
      contactForm.reset();

      // Reset after 5 seconds
      setTimeout(() => {
        submitBtn.style.display = '';
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Send Message';
        if (btnIcon) btnIcon.className = 'fas fa-paper-plane';
        if (formSuccess) formSuccess.classList.remove('visible');
      }, 5000);
    });
  }


  // ── 10. BACK TO TOP BUTTON ───────────────────
  const backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ── 11. HERO ELEMENT ENTRANCE ANIMATION ─────
  // Trigger hero elements with staggered delays on load
  const heroAnimatables = document.querySelectorAll('.hero [data-animate]');
  heroAnimatables.forEach((el, i) => {
    const delay = parseInt(el.dataset.delay || String(i * 100), 10);
    setTimeout(() => {
      el.classList.add('in-view');
    }, 200 + delay);
  });


  // ── 12. SECTION COUNTER ANIMATION ───────────
  // Animates number stats when they come into view
  function animateCounter(el, target, duration = 1500) {
    let start = 0;
    const startTime = performance.now();
    const isNumeric = !isNaN(parseFloat(target));
    if (!isNumeric) return; // skip non-numeric like "MSc"

    function tick(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * parseFloat(target));

      el.textContent = current + '+';

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target + '+';
      }
    }
    requestAnimationFrame(tick);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const value = el.textContent.replace('+', '').trim();
        if (!isNaN(parseFloat(value))) {
          animateCounter(el, value);
        }
        statsObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNums.forEach(num => statsObserver.observe(num));


  // ── 13. KEYBOARD ACCESSIBILITY ───────────────
  // Allow Enter/Space to activate filter buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  console.log('✅ Tewele Brhane Portfolio — Scripts loaded successfully.');
});
