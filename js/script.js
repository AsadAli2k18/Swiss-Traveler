/**
 * Swiss Traveler — Main JavaScript
 * Sticky nav · Mobile menu · Scroll animations
 * Counter animation · Testimonial slider · Form validation
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initCounters();
  initTestimonialSlider();
  initBookingForm();
  initHeroBooking();
});

/* --- Sticky Header & Active Nav --- */
function initStickyNav() {
  const header = document.getElementById('header');
  const links = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink(links);
  });
}

function updateActiveLink(links) {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 140;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}

/* --- Mobile Menu --- */
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = menu.querySelectorAll('a');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  function closeMenu() {
    menu.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/* --- Smooth Scroll --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const topbar = document.querySelector('.topbar');
      const offset = document.getElementById('header').offsetHeight +
                     (topbar ? topbar.offsetHeight : 0);
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* --- Intersection Observer Scroll Animations --- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal:not(.hero .reveal)');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* --- Animated Counters --- */
function initCounters() {
  const counters = document.querySelectorAll('.stats__num');
  let done = false;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !done) {
          done = true;
          counters.forEach(counter => animateCounter(counter));
        }
      });
    },
    { threshold: 0.4 }
  );

  const section = document.getElementById('stats');
  if (section) observer.observe(section);
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(tick);
}

/* --- Testimonial Slider --- */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsWrap = document.getElementById('testimonial-dots');

  if (!slides.length) return;

  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll('.testimonial-dot');

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });

  function startTimer() {
    timer = setInterval(() => goTo(current + 1), 6000);
  }

  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  startTimer();

  // Touch swipe
  const track = document.getElementById('testimonials-track');
  let touchX = 0;

  track.addEventListener('touchstart', e => {
    touchX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1);
      resetTimer();
    }
  }, { passive: true });
}

/* --- Hero Quick Booking --- */
function initHeroBooking() {
  const form = document.getElementById('hero-booking');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const pickup = document.getElementById('hero-pickup').value.trim();
    const dropoff = document.getElementById('hero-dropoff').value.trim();
    const date = document.getElementById('hero-pickup-date').value;

    if (!pickup || !dropoff || !date) {
      alert('Please fill in pickup, drop off, and pickup date.');
      return;
    }

    // Pre-fill main booking form and scroll
    document.getElementById('pickup').value = pickup;
    document.getElementById('destination').value = dropoff;
    document.getElementById('date').value = date;

    const dropDate = document.getElementById('hero-dropoff-date').value;
    if (dropDate) {
      document.getElementById('date').value = date;
    }

    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
}

/* --- Booking Form Validation --- */
const WHATSAPP_BOOKING_NUMBER = '41766093281';

function openWhatsAppBooking() {
  const get = id => (document.getElementById(id)?.value || '').trim();
  const vehicle = get('vehicle');
  const message = [
    'New Booking Request — Swiss Traveler',
    '',
    `Name: ${get('fullname')}`,
    `Email: ${get('email')}`,
    `Phone: ${get('phone')}`,
    `Pickup: ${get('pickup')}`,
    `Destination: ${get('destination')}`,
    `Date: ${get('date')}`,
    `Time: ${get('time')}`,
    `Vehicle: ${getVehicleLabel(vehicle)}`
  ].join('\n');

  const url = `https://wa.me/${WHATSAPP_BOOKING_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function initBookingForm() {
  const form = document.getElementById('booking-form');
  const success = document.getElementById('form-success');
  if (!form || !success) return;

  const rules = {
    fullname: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    phone: v => /^[\d\s+\-()]{7,20}$/.test(v) || 'Please enter a valid phone number.',
    pickup: v => v.trim().length >= 3 || 'Please enter a pickup location.',
    destination: v => v.trim().length >= 3 || 'Please enter a destination.',
    date: v => {
      if (!v) return 'Please select a date.';
      const d = new Date(v);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return d >= today || 'Date cannot be in the past.';
    },
    time: v => v !== '' || 'Please select a time.',
    vehicle: v => v !== '' || 'Please select a vehicle.'
  };

  function validate(name) {
    const input = document.getElementById(name);
    const error = document.getElementById(`error-${name}`);
    const result = rules[name](input.value);

    if (result === true) {
      input.classList.remove('error');
      error.textContent = '';
      return true;
    }

    input.classList.add('error');
    error.textContent = result;
    return false;
  }

  Object.keys(rules).forEach(name => {
    const input = document.getElementById(name);
    input.addEventListener('blur', () => validate(name));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validate(name);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    success.hidden = true;

    const ok = Object.keys(rules).every(name => validate(name));

    if (ok) {
      openWhatsAppBooking();
      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}
