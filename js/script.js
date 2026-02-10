/**
 * Portfolio - Vanilla JS
 * Theme, navigation, animations, particles, form, EmailJS
 */

(function () {
  'use strict';

  // ========== CONFIG (Edit EmailJS IDs at emailjs.com) ==========
  // Template variables used: {{from_name}}, {{from_email}}, {{message}}
  const EMAILJS_CONFIG = {
    serviceID: 'YOUR_SERVICE_ID',
    templateID: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY'
  };

  // ========== DOM Refs ==========
  const body = document.body;
  const loader = document.getElementById('loader');
  const nav = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const typingEl = document.getElementById('typing-text');
  const contactForm = document.getElementById('contact-form');
  const backToTop = document.getElementById('back-to-top');
  const testimonialsTrack = document.getElementById('testimonials-track');
  const testimonialsDots = document.getElementById('testimonials-dots');
  const particleCanvas = document.getElementById('particle-canvas');
  const glowCursor = document.getElementById('glow-cursor');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');

  // ========== SCROLL PROGRESS BAR (top of page) ==========
  function updateScrollProgress() {
    if (!scrollProgressBar) return;
    const winScroll = document.documentElement.scrollTop || body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = height > 0 ? (winScroll / height) * 100 : 0;
    scrollProgressBar.style.width = percent + '%';
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('load', updateScrollProgress);

  // ========== THEME TOGGLE + LOCALSTORAGE ==========
  const THEME_KEY = 'portfolio-theme';
  const getStoredTheme = () => localStorage.getItem(THEME_KEY) || 'light';
  const setStoredTheme = (theme) => localStorage.setItem(THEME_KEY, theme);

  function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    setStoredTheme(theme);
  }

  function initTheme() {
    const theme = getStoredTheme();
    applyTheme(theme);
  }

  function toggleTheme() {
    const current = body.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  initTheme();

  // ========== LOADING SCREEN ==========
  function hideLoader() {
    if (loader) {
      loader.classList.add('hidden');
    }
  }

  window.addEventListener('load', () => {
    setTimeout(hideLoader, 800);
  });

  // ========== MOBILE HAMBURGER MENU ==========
  function openMenu() {
    navMenu.classList.add('active');
    navToggle.classList.add('active');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    body.style.overflow = '';
  }

  function toggleMenu() {
    if (navMenu.classList.contains('active')) closeMenu();
    else openMenu();
  }

  if (navToggle) navToggle.addEventListener('click', toggleMenu);

  // Close menu when clicking a nav link
  document.querySelectorAll('.nav-menu a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // ========== SMOOTH SCROLL (fallback for anchor links) ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ========== TYPING ANIMATION ==========
  const ROLES = ['Data Analysis', 'AI Engineer', 'ML Engineer', 'Data Scientist', 'Data Analyst'];
  const TYPING_SPEED = 140;
  const DELETING_SPEED = 120;
  const PAUSE_AT_END = 1800;
  const PAUSE_AT_START = 600;

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimeout;

  function typeRole() {
    clearTimeout(typingTimeout);
    if (!typingEl) return;
    const role = ROLES[roleIndex];
    if (isDeleting) {
      typingEl.textContent = role.slice(0, charIndex - 1);
      charIndex--;
      typingTimeout = setTimeout(typeRole, DELETING_SPEED);
    } else {
      typingEl.textContent = role.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === role.length) {
        isDeleting = true;
        typingTimeout = setTimeout(typeRole, PAUSE_AT_END);
        return;
      }
      typingTimeout = setTimeout(typeRole, TYPING_SPEED);
    }
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
      typingTimeout = setTimeout(typeRole, PAUSE_AT_START);
    }
  }

  if (typingEl) setTimeout(typeRole, 500);

  // ========== NAVBAR SCROLL (blur / shadow) ==========
  function onScrollNav() {
    if (!nav) return;
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }

  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  // ========== SCROLL REVEAL (AOS-like) ==========
  const aosElements = document.querySelectorAll('[data-aos]');
  const observerOptions = { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.1 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-visible');
      }
    });
  }, observerOptions);

  aosElements.forEach(el => observer.observe(el));

  // ========== ANIMATED COUNTERS ==========
  const counterEls = document.querySelectorAll('.counter-value');
  const COUNTER_DURATION = 2000;
  const COUNTER_FPS = 60;

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const suffix = el.nextElementSibling && el.nextElementSibling.classList.contains('counter-suffix') ? el.nextElementSibling.textContent : '';
    const start = 0;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / COUNTER_DURATION, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(start + (target - start) * easeOut);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counterEls.forEach(el => counterObserver.observe(el));

  // ========== SKILL BARS ANIMATION ==========
  const skillFills = document.querySelectorAll('.skill-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const level = fill.getAttribute('data-level') || 0;
        fill.style.setProperty('--level', level + '%');
        fill.classList.add('animated');
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(el => skillObserver.observe(el));

  // Update skill percent labels
  document.querySelectorAll('.skill-item').forEach(item => {

  const fill = item.querySelector('.skill-fill');
  const percentEl = item.querySelector('.skill-percent');

  if (!fill || !percentEl) return;

  const target =
    parseInt(fill.getAttribute('data-level'), 10) || 0;

  const observer = new IntersectionObserver(entries => {

    if (!entries[0].isIntersecting) return;

    let start = 0;
    const duration = 1500;
    const startTime = performance.now();

    function animate(now) {

      const elapsed = now - startTime;
      const progress =
        Math.min(elapsed / duration, 1);

      // Ease out
      const ease =
        1 - Math.pow(1 - progress, 3);

      const value =
        Math.floor(start + (target - start) * ease);

      // 🔥 Sync both
      percentEl.textContent = value + '%';
      fill.style.width = value + '%';

      if (progress < 1)
        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
    observer.disconnect();

  }, { threshold: 0.3 });

  observer.observe(item);
  });

  // ========== PROJECT FILTERING ==========
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ========== TESTIMONIALS SLIDER (auto swap) ==========
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const totalSlides = testimonialCards.length;
  let currentSlide = 0;
  const SLIDER_INTERVAL = 4000;
  let sliderTimer = null;

  function createDots() {
    if (!testimonialsDots || totalSlides === 0) return;
    testimonialsDots.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      dot.addEventListener('click', () => goToSlide(i));
      testimonialsDots.appendChild(dot);
    }
  }

  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    if (testimonialsTrack && totalSlides > 0) {
      testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    if (testimonialsDots) {
      testimonialsDots.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
    }
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function startSliderTimer() {
    if (sliderTimer) clearInterval(sliderTimer);
    sliderTimer = setInterval(nextSlide, SLIDER_INTERVAL);
  }

  createDots();
  startSliderTimer();

  // Pause on hover, resume on leave
  const sliderWrap = document.querySelector('.testimonials-slider');
  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', () => {
      if (sliderTimer) clearInterval(sliderTimer);
      sliderTimer = null;
    });
    sliderWrap.addEventListener('mouseleave', startSliderTimer);
  }

  // ========== BACK TO TOP ==========
  function onScrollBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) backToTop.classList.remove('hidden');
    else backToTop.classList.add('hidden');
  }

  window.addEventListener('scroll', onScrollBackToTop, { passive: true });
  onScrollBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ========== FOOTER YEAR ==========
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ========== FORM VALIDATION ==========
  function showError(id, message) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = message;
      el.style.display = message ? 'block' : 'none';
    }
  }

  function validateForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let valid = true;

    showError('name-error', '');
    showError('email-error', '');
    showError('message-error', '');

    if (!name || !name.value.trim()) {
      showError('name-error', 'Name is required');
      valid = false;
    }
    if (!email || !email.value.trim()) {
      showError('email-error', 'Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showError('email-error', 'Please enter a valid email');
      valid = false;
    }
    if (!message || !message.value.trim()) {
      showError('message-error', 'Message is required');
      valid = false;
    }
    return valid;
  }

  // ========== EMAILJS INTEGRATION ==========
  function loadEmailJS(callback) {
    if (window.emailjs) {
      callback();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    script.async = true;
    script.onload = () => {
      if (window.emailjs) {
        window.emailjs.init(EMAILJS_CONFIG.publicKey);
        callback();
      }
    };
    document.head.appendChild(script);
  }

  if (contactForm) contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : 'Send';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    const send = () => {
      window.emailjs.send(
        EMAILJS_CONFIG.serviceID,
        EMAILJS_CONFIG.templateID,
        {
          from_name: document.getElementById('name').value,
          from_email: document.getElementById('email').value,
          message: document.getElementById('message').value
        }
      ).then(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sent!';
        }
        contactForm.reset();
        showError('name-error', '');
        showError('email-error', '');
        showError('message-error', '');
        setTimeout(() => { if (submitBtn) submitBtn.textContent = originalText; }, 3000);
      }).catch(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        showError('message-error', 'Failed to send. Check EmailJS config or try again.');
      });
    };

    if (EMAILJS_CONFIG.serviceID === 'YOUR_SERVICE_ID' || !EMAILJS_CONFIG.publicKey) {
      // Demo mode: no EmailJS configured
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sent! (demo)';
        }
        contactForm.reset();
        setTimeout(() => { if (submitBtn) submitBtn.textContent = originalText; }, 2000);
      }, 800);
      return;
    }

    loadEmailJS(send);
  });

  if (contactForm) contactForm.addEventListener('reset', () => {
    showError('name-error', '');
    showError('email-error', '');
    showError('message-error', '');
  });

  // ========== PARTICLE CANVAS BACKGROUND ==========
  let particles = [];
  const PARTICLE_COUNT = 80;
  let mouseX = 0;
  let mouseY = 0;
  let animationId;

  function getComputedColor() {
    const style = getComputedStyle(body);
    const accent = style.getPropertyValue('--accent').trim() || '#6366f1';
    return accent;
  }

  function initParticles() {
    if (!particleCanvas) return;
    const ctx = particleCanvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    function resize() {
      particleCanvas.width = window.innerWidth * dpr;
      particleCanvas.height = window.innerHeight * dpr;
      particleCanvas.style.width = window.innerWidth + 'px';
      particleCanvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          r: Math.random() * 2 + 0.5
        });
      }
    }

    window.addEventListener('resize', resize);
    resize();

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function hexToRgba(hex, a) {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      if (!result) return `rgba(99, 102, 241, ${a})`;
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `rgba(${r},${g},${b},${a})`;
    }

    function animate() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const color = getComputedColor();
      const accentRgba = hexToRgba(color, 0.5);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Mouse repel / attract (subtle)
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          p.vx -= (dx / dist) * force * 0.02;
          p.vy -= (dy / dist) * force * 0.02;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = accentRgba;
        ctx.fill();
      });

      // Draw lines between close particles
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = hexToRgba(color, 0.15 * (1 - d / 120));
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();
  }

  initParticles();

  // ========== GLOW CURSOR (optional, desktop only) ==========
  if (glowCursor && !('ontouchstart' in window)) {
    let cursorX = 0;
    let cursorY = 0;
    let glowX = 0;
    let glowY = 0;
    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    });
    function followGlow() {
      glowX += (cursorX - glowX) * 0.08;
      glowY += (cursorY - glowY) * 0.08;
      glowCursor.style.left = glowX + 'px';
      glowCursor.style.top = glowY + 'px';
      requestAnimationFrame(followGlow);
    }
    followGlow();
  } else if (glowCursor) {
    glowCursor.style.display = 'none';
  }

  // ========== DOWNLOAD CV (placeholder) ==========
  const downloadCv = document.getElementById('download-cv');
  if (downloadCv) {
    downloadCv.addEventListener('click', (e) => {
      const href = downloadCv.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        alert('Add your CV file link to the "Download CV" button href in index.html');
      }
    });
  }
})();
