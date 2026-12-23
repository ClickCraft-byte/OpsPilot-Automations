(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navLinks.classList.toggle('open', !isOpen);
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  // Reveal sections as they enter the viewport. A fallback keeps content visible.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const backTop = document.querySelector('.back-top');
  const updateBackTop = () => backTop?.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateBackTop, { passive: true });
  updateBackTop();

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  // This is a mailto hand-off, not a server-backed form or data collection service.
  const form = document.querySelector('#contactForm');
  const feedback = document.querySelector('#formFeedback');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const business = String(data.get('business') || '').trim();
      const task = String(data.get('task') || '').trim();
      const subject = encodeURIComponent(`Automation enquiry from ${name}`);
      const body = encodeURIComponent(
        `Hello OpsPilot,\\n\\nI'd like to discuss a business automation.\\n\\nName: ${name}\\nEmail: ${email}\\nBusiness: ${business || 'Not provided'}\\n\\nWhat I'd like to automate:\\n${task}\\n\\nPlease get in touch.`
      );
      if (feedback) feedback.textContent = 'Opening your email app. Review the message and press Send to contact us.';
      window.location.href = `mailto:YOUR_EMAIL_HERE@example.com?subject=${subject}&body=${body}`;
    });
  }
})();