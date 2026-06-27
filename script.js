/* ============================================
   SVASTHI HEALTHCARE - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;

    // Scrolled state
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    const isOpen = navLinksContainer.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== VIDEO PLAY BUTTON =====
  const video = document.getElementById('clinic-video');
  const playOverlay = document.getElementById('video-play-overlay');
  const playBtn = document.getElementById('play-video-btn');

  if (video && playOverlay && playBtn) {
    playBtn.addEventListener('click', function () {
      playOverlay.classList.add('hidden');
      video.play();
    });

    playOverlay.addEventListener('click', function (e) {
      if (e.target === playOverlay) {
        playOverlay.classList.add('hidden');
        video.play();
      }
    });

    video.addEventListener('pause', function () {
      playOverlay.classList.remove('hidden');
    });

    video.addEventListener('ended', function () {
      playOverlay.classList.remove('hidden');
    });
  }

  // ===== REVIEWS SLIDER =====
  const track = document.getElementById('reviews-track');
  const dots = document.querySelectorAll('.rev-dot');
  const prevBtn = document.getElementById('rev-prev');
  const nextBtn = document.getElementById('rev-next');
  const totalCards = 5;
  let currentIndex = 0;
  let autoSlideTimer;

  function getVisibleCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1100) return 2;
    return 3;
  }

  function goToSlide(index) {
    const visible = getVisibleCards();
    const maxIndex = totalCards - visible;
    currentIndex = Math.max(0, Math.min(index, maxIndex));

    const cardWidth = track.firstElementChild
      ? track.firstElementChild.getBoundingClientRect().width + 24
      : 0;

    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    const visible = getVisibleCards();
    const maxIndex = totalCards - visible;
    goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }

  function startAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 4000);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      const visible = getVisibleCards();
      const maxIndex = totalCards - visible;
      goToSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
      startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoSlide();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoSlide();
    });
  });

  window.addEventListener('resize', () => goToSlide(currentIndex));
  startAutoSlide();

  // ===== APPOINTMENT FORM =====
  const form = document.getElementById('appt-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('btn-submit-form');

  if (form) {
    // Set min date to today
    const dateInput = document.getElementById('appt-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const name = document.getElementById('patient-name').value.trim();
      const phone = document.getElementById('patient-phone').value.trim();
      const service = document.getElementById('service-type').value;

      if (!name || !phone || !service) {
        shakeForm();
        return;
      }

      // Simulate submission
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation:spin 1s linear infinite">
          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-dasharray="50" stroke-dashoffset="25"/>
        </svg>
        Sending...
      `;

      setTimeout(() => {
        form.reset();
        submitBtn.style.display = 'none';
        formSuccess.style.display = 'flex';

        // WhatsApp redirect with booking info
        const msg = encodeURIComponent(
          `Hi Svasthi Healthcare! I'd like to book an appointment.\nName: ${name}\nPhone: ${phone}\nService: ${service}`
        );
        const waUrl = `https://wa.me/919620555925?text=${msg}`;

        setTimeout(() => {
          window.open(waUrl, '_blank');
        }, 1500);
      }, 1500);
    });
  }

  function shakeForm() {
    const card = document.getElementById('form-card');
    if (!card) return;
    card.style.animation = 'none';
    card.offsetHeight; // reflow
    card.style.animation = 'shake 0.5s ease';
    setTimeout(() => { card.style.animation = ''; }, 500);
  }

  // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add data-aos to elements
  const animateElements = [
    '.service-card',
    '.feature-item',
    '.why-point',
    '.gallery-item',
    '.review-card',
    '.contact-detail-item',
    '.about-text-side',
    '.about-image-side',
    '.why-content-col',
    '.why-image-col',
    '.video-wrapper'
  ];

  animateElements.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.setAttribute('data-aos', 'true');
      el.style.transitionDelay = `${i * 0.08}s`;
      observer.observe(el);
    });
  });

  // ===== COUNTER ANIMATION =====
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const update = () => {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start) + (element.dataset.suffix || '');
        requestAnimationFrame(update);
      } else {
        element.textContent = target + (element.dataset.suffix || '');
      }
    };

    requestAnimationFrame(update);
  }

  // Stats counter
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stats = entry.target.querySelectorAll('.stat-num');
        stats.forEach(stat => {
          const text = stat.textContent;
          const hasPlus = text.includes('+');
          const hasStar = text.includes('★');
          if (!hasStar) {
            const num = parseInt(text);
            if (!isNaN(num)) {
              stat.dataset.suffix = hasPlus ? '+' : '';
              animateCounter(stat, num);
            }
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsEl = document.getElementById('hero-stats');
  if (statsEl) statsObserver.observe(statsEl);

  // ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ===== GALLERY LIGHTBOX =====
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    item.addEventListener('click', function () {
      const img = this.querySelector('img');
      const caption = this.querySelector('.gallery-caption');
      if (!img) return;

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed; inset:0; background:rgba(0,0,0,0.92); z-index:9999;
        display:flex; flex-direction:column; align-items:center; justify-content:center;
        gap:16px; cursor:zoom-out; padding:24px; backdrop-filter:blur(8px);
        animation:fadeInUp 0.3s ease;
      `;

      const lightboxImg = document.createElement('img');
      lightboxImg.src = img.src;
      lightboxImg.style.cssText = `
        max-width:90vw; max-height:80vh; object-fit:contain;
        border-radius:16px; box-shadow:0 30px 80px rgba(0,0,0,0.5);
      `;

      const lightboxCaption = document.createElement('p');
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightboxCaption.style.cssText = `color:rgba(255,255,255,0.8); font-size:1rem; font-weight:600;`;

      overlay.appendChild(lightboxImg);
      overlay.appendChild(lightboxCaption);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      overlay.addEventListener('click', () => {
        overlay.remove();
        document.body.style.overflow = '';
      });

      document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
          overlay.remove();
          document.body.style.overflow = '';
          document.removeEventListener('keydown', escHandler);
        }
      });
    });
  });

  // ===== ADD SHAKE + SPIN KEYFRAMES DYNAMICALLY =====
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      20% { transform: translateX(-10px); }
      40% { transform: translateX(10px); }
      60% { transform: translateX(-6px); }
      80% { transform: translateX(6px); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  // ===== FLOATING BUTTONS VISIBILITY =====
  const floatingBtns = document.getElementById('floating-btns');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 300) {
      floatingBtns.style.opacity = '1';
      floatingBtns.style.transform = 'translateY(0)';
    } else {
      floatingBtns.style.opacity = '0';
      floatingBtns.style.transform = 'translateY(20px)';
    }
    lastScrollY = currentScrollY;
  }, { passive: true });

  floatingBtns.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  floatingBtns.style.opacity = '0';
  floatingBtns.style.transform = 'translateY(20px)';

});
