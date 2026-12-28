/* ==========================================================================
   Profe Mafe — Interactividad Estilo Umang Academy
   Hero Slider, Galería 2-up, Selector de Materias, Constructor WhatsApp, FAQ
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '573241739855';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Header sticky, ScrollSpy y botón volver arriba
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let scrollTicking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 32);
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', y > 460);

    const probe = y + 150;
    let activeHash = '#inicio';
    for (const sec of navSections) {
      if (probe >= sec.offsetTop && probe < sec.offsetTop + sec.offsetHeight) {
        activeHash = `#${sec.id}`;
        break;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === activeHash);
    });

    scrollTicking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        requestAnimationFrame(onScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Menú móvil
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobileMenu() {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.classList.toggle('is-open', !open);
      mobileDrawer.setAttribute('aria-hidden', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Slider (fade + flechas rosadas + reproducción automática)
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let currentSlide = 0;
  let sliderTimer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoSlide();
    sliderTimer = setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  function stopAutoSlide() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (heroPrev) {
    heroPrev.addEventListener('click', () => {
      showSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (heroNext) {
    heroNext.addEventListener('click', () => {
      showSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  startAutoSlide();

  /* ------------------------------------------------------------------------
     4. Galería 2-up con marcos rosados + Selector interactivo de Materias
     ------------------------------------------------------------------------ */
  const galleryCards = Array.from(document.querySelectorAll('#galleryTrack .pink-frame-card'));
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  let galleryPage = 0;

  function renderGallery() {
    if (!galleryCards.length) return;
    const perPage = window.innerWidth <= 680 ? 1 : 2;
    const totalPages = Math.ceil(galleryCards.length / perPage);
    galleryPage = ((galleryPage % totalPages) + totalPages) % totalPages;

    const start = galleryPage * perPage;
    const end = start + perPage;
    galleryCards.forEach((card, i) => {
      card.classList.toggle('is-hidden-slide', i < start || i >= end);
    });
  }

  if (galleryPrev) {
    galleryPrev.addEventListener('click', () => {
      galleryPage -= 1;
      renderGallery();
    });
  }

  if (galleryNext) {
    galleryNext.addEventListener('click', () => {
      galleryPage += 1;
      renderGallery();
    });
  }

  window.addEventListener('resize', renderGallery);
  renderGallery();

  // Tabs de materias (Química, Física, Matemáticas)
  const subjectPills = Array.from(document.querySelectorAll('.subject-pill'));
  const subjectPanels = Array.from(document.querySelectorAll('.subject-panel'));

  function activateSubject(key) {
    subjectPills.forEach((pill) => {
      const active = pill.dataset.subject === key;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    subjectPanels.forEach((panel) => {
      const active = panel.id === `panel-${key}`;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  subjectPills.forEach((pill) => {
    pill.addEventListener('click', () => activateSubject(pill.dataset.subject));
  });

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const subj = card.dataset.gallerySubject;
      if (subj) activateSubject(subj);
    });
  });

  document.querySelectorAll('[data-jump-subject]').forEach((el) => {
    el.addEventListener('click', () => {
      const subj = el.dataset.jumpSubject;
      if (subj) activateSubject(subj);
    });
  });

  /* ------------------------------------------------------------------------
     5. Animaciones de revelado al hacer scroll + Contadores
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseInt(entry.target.dataset.revealDelay || '0', 10);
            if (delay > 0) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealNodes.forEach((n) => obs.observe(n));
  } else {
    revealNodes.forEach((n) => n.classList.add('is-revealed'));
  }

  const counters = document.querySelectorAll('.counter');
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || '0', 10);
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 1000;
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const cObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    counters.forEach((c) => cObs.observe(c));
  } else {
    counters.forEach((c) => (c.textContent = c.dataset.target || '0'));
  }

  /* ------------------------------------------------------------------------
     6. Acordeón de Preguntas Frecuentes
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (opening) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Configurador Interactivo de Clase + WhatsApp
     ------------------------------------------------------------------------ */
  const builderForm = document.getElementById('whatsappBuilderForm');
  const summarySubject = document.getElementById('summarySubject');
  const summaryLevel = document.getElementById('summaryLevel');
  const summaryService = document.getElementById('summaryService');
  const summarySchedule = document.getElementById('summarySchedule');
  const previewText = document.getElementById('whatsappPreviewText');
  const submitLink = document.getElementById('whatsappSubmitLink');
  const studentNameInput = document.getElementById('studentName');
  const studentZoneInput = document.getElementById('studentZone');

  const state = {
    subjects: ['Química'],
    level: 'Bachillerato (6.° a 9.°)',
    service: 'Refuerzo académico',
    schedule: 'Tarde'
  };

  function updateWhatsAppBuilder() {
    const subjectStr = state.subjects.join(', ');
    const nameVal = (studentNameInput?.value || '').trim();
    const zoneVal = (studentZoneInput?.value || '').trim();

    if (summarySubject) summarySubject.textContent = subjectStr;
    if (summaryLevel) summaryLevel.textContent = state.level;
    if (summaryService) summaryService.textContent = state.service;
    if (summarySchedule) summarySchedule.textContent = state.schedule;

    const greeting = nameVal ? `Hola Profe Mafe, soy ${nameVal}. ` : 'Hola Profe Mafe, ';
    const extraDetail = zoneVal ? ` Detalle adicional: ${zoneVal}.` : '';
    const message = `${greeting}Me gustaría solicitar clases particulares a domicilio de ${subjectStr} para nivel ${state.level}. Necesito apoyo en: ${state.service}. Jornada preferida: ${state.schedule}.${extraDetail} ¿Qué disponibilidad tienes?`;

    if (previewText) previewText.textContent = message;
    if (submitLink) {
      submitLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }
  }

  if (builderForm) {
    builderForm.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;

      const group = chip.dataset.group;
      const value = chip.dataset.value;

      if (group === 'subject') {
        const exists = state.subjects.includes(value);
        if (exists && state.subjects.length === 1) return;
        if (exists) {
          state.subjects = state.subjects.filter((s) => s !== value);
          chip.classList.remove('is-selected');
        } else {
          state.subjects.push(value);
          chip.classList.add('is-selected');
        }
      } else if (group === 'level' || group === 'service' || group === 'schedule') {
        state[group] = value;
        builderForm
          .querySelectorAll(`.chip[data-group="${group}"]`)
          .forEach((btn) => btn.classList.toggle('is-selected', btn === chip));
      }

      updateWhatsAppBuilder();
    });

    [studentNameInput, studentZoneInput].forEach((input) => {
      if (input) input.addEventListener('input', updateWhatsAppBuilder);
    });

    updateWhatsAppBuilder();
  }

  /* ------------------------------------------------------------------------
     8. Consulta rápida desde el footer (WhatsApp) + Año actual
     ------------------------------------------------------------------------ */
  const footerQuickForm = document.getElementById('footerQuickForm');
  const footerQuickMsg = document.getElementById('footerQuickMsg');

  if (footerQuickForm) {
    footerQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const custom = (footerQuickMsg?.value || '').trim();
      const text = custom
        ? `Hola Profe Mafe, quisiera consultar sobre: ${custom}`
        : 'Hola Profe Mafe, quisiera más información sobre las clases particulares a domicilio.';
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
