/* =========================================================
   FORMAR WOMEN EMPOWERMENT PROJECT — script.js
   Handles: loader, sticky nav, mobile menu, scroll reveals,
   the vine-divider draw-in, animated counters, amount
   selector, and (placeholder) form validation/submission.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hidden'), 250);
  });
  // Fallback in case 'load' already fired or is slow to trigger
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------- Sticky header ---------- */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Back to top visibility
    if (window.scrollY > 600) backToTop.removeAttribute('hidden');
    else backToTop.setAttribute('hidden', '');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile hamburger menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    if (isOpen) {
      mobileNav.setAttribute('hidden', '');
    } else {
      mobileNav.removeAttribute('hidden');
    }
    hamburger.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  });

  // Close mobile menu when a link is tapped
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.setAttribute('hidden', '');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open menu');
    });
  });

  /* ---------- Scroll reveal + vine dividers ---------- */
  const revealEls = document.querySelectorAll('.reveal, .vine-divider');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated stat counters ---------- */
  const counters = document.querySelectorAll('.stat-number');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + suffix;
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Donation amount buttons ---------- */
  const amountBtns = document.querySelectorAll('.amount-btn');
  const customAmount = document.getElementById('customAmount');
  let selectedAmount = null;

  amountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      amountBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedAmount = btn.getAttribute('data-amount');
      customAmount.value = '';
    });
  });

  customAmount.addEventListener('input', () => {
    if (customAmount.value) {
      amountBtns.forEach(b => b.classList.remove('active'));
      selectedAmount = null;
    }
  });

  /* ---------- Generic form handling (no backend yet) ---------- */
  function handleFormSubmit(formEl, statusEl, { successMessage, buildSummary }) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!formEl.checkValidity()) {
        formEl.reportValidity();
        statusEl.textContent = 'Please fill in all required fields.';
        statusEl.className = 'form-status error';
        return;
      }

      // Placeholder: no backend / payment gateway connected yet.
      statusEl.textContent = successMessage;
      statusEl.className = 'form-status success';

      if (buildSummary) buildSummary();

      formEl.reset();
      amountBtns.forEach(b => b.classList.remove('active'));
    });
  }

  handleFormSubmit(
    document.getElementById('donateForm'),
    document.getElementById('donateStatus'),
    {
      successMessage: 'Thank you! Your donation details have been captured — secure payment integration is coming soon.',
      buildSummary: () => {
        const amount = selectedAmount || customAmount.value || '0';
        console.log('Donation preview submitted for amount: R' + amount);
      }
    }
  );

  handleFormSubmit(
    document.getElementById('volunteerForm'),
    document.getElementById('volunteerStatus'),
    { successMessage: "Thank you for applying! We'll be in touch soon about how you can get involved." }
  );

  handleFormSubmit(
    document.getElementById('contactForm'),
    document.getElementById('contactStatus'),
    { successMessage: "Thanks for reaching out! We'll respond to your message shortly." }
  );

  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
