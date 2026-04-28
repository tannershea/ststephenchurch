/* =========================================================
   St. Stephen Church — Interactivity
   ========================================================= */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setCurrentYear();
    setupNavbarScroll();
    setupMobileMenu();
    setupDropdowns();
    setupBackToTop();
    setupProgressBar();
    setupCountUpStats();
    setupLightbox();
    setupRevealOnScroll();
    setupSmoothAnchorClose();
  }

  // ---------- Year ----------
  function setCurrentYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
  }

  // ---------- Sticky Navbar Shadow ----------
  function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Mobile Menu ----------
  function setupMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('primaryNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMobileMenu();
    });

    function closeMobileMenu() {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    window.__closeMobileMenu = closeMobileMenu;
  }

  // ---------- Dropdowns ----------
  function setupDropdowns() {
    const items = document.querySelectorAll('.has-dropdown');
    items.forEach((item) => {
      const toggle = item.querySelector('.dropdown-toggle');
      if (!toggle) return;

      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isMobile = window.innerWidth <= 900;

        if (isMobile) {
          items.forEach((other) => { if (other !== item) other.classList.remove('is-open'); });
          item.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', item.classList.contains('is-open'));
        } else {
          item.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', item.classList.contains('is-open'));
        }
      });
    });

    // Close any open dropdown on outside click (desktop)
    document.addEventListener('click', (e) => {
      items.forEach((item) => {
        if (!item.contains(e.target)) {
          item.classList.remove('is-open');
          const t = item.querySelector('.dropdown-toggle');
          if (t) t.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // ---------- Smooth anchor + close mobile on click ----------
  function setupSmoothAnchorClose() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.__closeMobileMenu) window.__closeMobileMenu();
        document.querySelectorAll('.has-dropdown').forEach((d) => d.classList.remove('is-open'));
      });
    });
  }

  // ---------- Back to Top ----------
  function setupBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    const onScroll = () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Bishop's Appeal Progress Animation ----------
  function setupProgressBar() {
    const fill = document.querySelector('.progress__fill');
    if (!fill) return;
    const target = parseInt(fill.dataset.progress, 10) || 0;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fill.style.width = target + '%';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    observer.observe(fill);
  }

  // ---------- About: Count-Up Stats ----------
  function setupCountUpStats() {
    const numbers = document.querySelectorAll('.stat-card__number');
    if (!numbers.length) return;

    // Parse each number: store final text + numeric target + suffix
    numbers.forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+)(\D*)$/);
      if (match) {
        el.dataset.target = match[1];
        el.dataset.suffix = match[2] || '';
        el.dataset.final = raw;
        el.textContent = '0' + (match[2] || '');
      } else {
        el.dataset.skip = 'true';
        el.dataset.final = raw;
      }
    });

    if (!('IntersectionObserver' in window)) {
      numbers.forEach((el) => { el.textContent = el.dataset.final; });
      return;
    }

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = (el) => {
      if (el.dataset.skip === 'true') {
        el.textContent = el.dataset.final;
        return;
      }
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);
        const value = Math.round(target * eased);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = el.dataset.final;
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    numbers.forEach((el) => observer.observe(el));
  }

  // ---------- Lightbox / Image Zoom ----------
  function setupLightbox() {
    // Selectors of containers whose <img> children should be zoomable
    const containerSelectors = [
      '.hero__image-frame',
      '.outreach-card__img',
    ];

    const images = [];
    containerSelectors.forEach((sel) => {
      document.querySelectorAll(`${sel} img`).forEach((img) => images.push(img));
    });
    if (!images.length) return;

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const btnClose = document.getElementById('lightboxClose');
    const btnPrev = document.getElementById('lightboxPrev');
    const btnNext = document.getElementById('lightboxNext');
    if (!lightbox) return;

    let currentIndex = -1;

    // Build a metadata array (src + caption) and decorate originals
    const items = images.map((img, i) => {
      img.classList.add('zoomable');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `Open image: ${img.alt || 'photo'} (click to zoom)`);

      // Try to derive a caption from the surrounding figure or card
      let caption = img.alt || '';
      const figure = img.closest('figure');
      if (figure) {
        const fc = figure.querySelector('figcaption');
        if (fc) caption = fc.innerText.trim().replace(/\s+/g, ' ');
      } else if (img.closest('.hero__image')) {
        caption = 'St. Stephen Church · 6948 Main Street, Trumbull, CT';
      }

      const open = (e) => {
        if (e) e.preventDefault();
        openLightbox(i);
      };
      img.addEventListener('click', open);
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') open(e);
      });

      return { src: img.currentSrc || img.src, alt: img.alt || '', caption };
    });

    function openLightbox(index) {
      currentIndex = index;
      const item = items[currentIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
      lightboxCaption.textContent = item.caption;
      lightboxCounter.textContent = items.length > 1 ? `${currentIndex + 1} / ${items.length}` : '';
      btnPrev.classList.toggle('is-hidden', items.length <= 1);
      btnNext.classList.toggle('is-hidden', items.length <= 1);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      btnClose.focus({ preventScroll: true });
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      // Return focus to the originating image
      if (currentIndex >= 0 && images[currentIndex]) {
        images[currentIndex].focus({ preventScroll: true });
      }
      currentIndex = -1;
    }

    function navigate(delta) {
      if (currentIndex < 0) return;
      const next = (currentIndex + delta + items.length) % items.length;
      openLightbox(next);
    }

    btnClose.addEventListener('click', closeLightbox);
    btnPrev.addEventListener('click', () => navigate(-1));
    btnNext.addEventListener('click', () => navigate(1));

    // Click on the dim background (not the image / buttons / caption) closes
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    // Click on the image itself also closes (zoom-out cursor)
    lightboxImg.addEventListener('click', closeLightbox);

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') navigate(-1);
      else if (e.key === 'ArrowRight') navigate(1);
    });

    // Basic swipe on touch devices
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) navigate(dx > 0 ? -1 : 1);
    }, { passive: true });
  }

  // ---------- Reveal-on-scroll ----------
  function setupRevealOnScroll() {
    const targets = document.querySelectorAll(
      '.section__head, .section__intro, .section__visual, .stat-card, .mass-card, .sacrament-card, .ministry-card, .outreach-card, .staff-card, .announce-card, .ff-card, .appeal-card, .online-giving-card, .memory-card, .anniversary-event, .resource-card, .bulletin-card, .register-card, .financial-card, .safety-card, .contact-block'
    );

    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('visible'));
      return;
    }

    targets.forEach((t) => t.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // small staggered delay based on index
          const delay = (i % 4) * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    targets.forEach((t) => observer.observe(t));
  }
})();
