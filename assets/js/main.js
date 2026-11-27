(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = $('#site-toast');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  // Mobile navigation menu.
  const menuToggle = $('.menu-toggle');
  const primaryNav = $('#primary-nav');
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      const use = $('use', menuToggle);
      if (use) use.setAttribute('href', isOpen ? '#i-close' : '#i-menu');
    });

    $$('.nav-link, .nav-hire', primaryNav).forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
        const use = $('use', menuToggle);
        if (use) use.setAttribute('href', '#i-menu');
      });
    });

    document.addEventListener('click', event => {
      if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
        primaryNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
        const use = $('use', menuToggle);
        if (use) use.setAttribute('href', '#i-menu');
      }
    });
  }

  // Update current year automatically.
  const year = $('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Smooth section navigation and active navigation styling.
  const navLinks = $$('.primary-nav .nav-link[href^="#"]');
  const sections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
        });
      });
    }, { rootMargin: '-25% 0px -62% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }

  // The CV button avoids a broken download until your PDF has been added.
  const cvButton = $('[data-cv-button]');
  if (cvButton) {
    cvButton.addEventListener('click', event => {
      event.preventDefault();
      showToast('Add your CV PDF to assets/cv/Sarwar-Hossain-CV.pdf, then update this button in index.html.');
    });
  }

  // Social profile links are intentionally placeholders until the exact profile URLs are added.
  $$('[data-placeholder-link]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const platform = link.getAttribute('data-placeholder-link') || 'social';
      showToast(`Add your ${platform} profile URL to this link in index.html before publishing.`);
    });
  });

  // A mailto contact form works on static hosting without a server or database.
  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const subject = String(formData.get('subject') || '').trim() || `Website enquiry from ${name}`;
      const message = String(formData.get('message') || '').trim();
      const body = `Hello Sarwar,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
      const mailto = `mailto:devsarwar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      showToast('Opening your email app to complete the message.');
      window.location.href = mailto;
    });
  }

  // Testimonial controls: cycle all three cards on small screens, and subtly advance focus on wider screens.
  const testimonialCards = $$('.testimonial-card');
  const previousButton = $('.testimonial-prev');
  const nextButton = $('.testimonial-next');
  let testimonialIndex = 0;
  function updateTestimonials(step) {
    if (!testimonialCards.length) return;
    testimonialIndex = (testimonialIndex + step + testimonialCards.length) % testimonialCards.length;
    testimonialCards.forEach((card, index) => card.classList.toggle('is-current', index === testimonialIndex));
    // Wider layouts show the full trio; the selected item becomes the focus target for accessibility.
    if (window.matchMedia('(max-width: 600px)').matches) {
      testimonialCards[testimonialIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
  if (testimonialCards.length) testimonialCards[0].classList.add('is-current');
  if (previousButton) previousButton.addEventListener('click', () => updateTestimonials(-1));
  if (nextButton) nextButton.addEventListener('click', () => updateTestimonials(1));

  // Lightweight pointer glow on cards; omitted for touch and reduced-motion users.
  const finePointer = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (finePointer.matches) {
    $$('.project-card, .skill-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
      });
    });
  }
})();
