(function () {
  const body = document.body;
  const backdrop = document.querySelector('[data-backdrop]');
  const drawer = document.querySelector('[data-drawer]');
  const burger = document.querySelector('[data-burger]');
  const drawerClose = document.querySelector('[data-drawer-close]');
  const langWraps = document.querySelectorAll('[data-lang-dropdown]');
  const privacyTriggers = document.querySelectorAll('[data-open-privacy]');
  const modal = document.querySelector('[data-privacy-modal]');
  const modalCloseButtons = document.querySelectorAll('[data-close-privacy]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('show');
    body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    if (!modal?.classList.contains('show')) {
      backdrop.classList.remove('show');
      body.style.overflow = '';
    }
  }

  function openModal() {
    if (!modal || !backdrop) return;
    modal.classList.add('show');
    backdrop.classList.add('show');
    body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal || !backdrop) return;
    modal.classList.remove('show');
    if (!drawer?.classList.contains('open')) {
      backdrop.classList.remove('show');
      body.style.overflow = '';
    }
  }

  burger?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);

  backdrop?.addEventListener('click', () => {
    closeDrawer();
    closeModal();
    langWraps.forEach((w) => w.classList.remove('open'));
  });

  privacyTriggers.forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));
  modalCloseButtons.forEach((btn) => btn.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
      langWraps.forEach((w) => w.classList.remove('open'));
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeDrawer();
      }
    });
  });

  langWraps.forEach((wrap) => {
    const toggle = wrap.querySelector('[data-lang-toggle]');
    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      langWraps.forEach((other) => {
        if (other !== wrap) other.classList.remove('open');
      });
      wrap.classList.toggle('open');
    });
  });

  document.addEventListener('click', (e) => {
    langWraps.forEach((wrap) => {
      if (!wrap.contains(e.target)) wrap.classList.remove('open');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  const counters = document.querySelectorAll('[data-counter]');
  const started = new Set();
  function animateCounter(el) {
    const target = Number(el.dataset.counter);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    let start = null;
    function frame(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !started.has(entry.target)) {
        started.add(entry.target);
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach((counter) => counterObserver.observe(counter));

  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = form.dataset.success || 'Demo submission received. Our team will contact you shortly.';
      }
    });
  });
})();
