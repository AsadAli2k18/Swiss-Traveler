/**
 * Swiss Traveler — Inner Pages JavaScript
 * Safe init with null checks (used on about, services, fleet, etc.)
 * index.html continues to use script.js unchanged.
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initMobileMenu();
  initScrollReveal();
  initCounters();
  initTestimonialSlider();
  initBookingForm();
  initContactForm();
  highlightCurrentPage();
});

function highlightCurrentPage() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initStickyNav() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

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

function initCounters() {
  const counters = document.querySelectorAll('.stats__num');
  const section = document.getElementById('stats');
  if (!counters.length || !section) return;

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

  observer.observe(section);
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target.toLocaleString();
  }

  requestAnimationFrame(tick);
}

function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsWrap = document.getElementById('testimonial-dots');
  const track = document.getElementById('testimonials-track');

  if (!slides.length || !prevBtn || !nextBtn || !dotsWrap) return;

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

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6000);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetTimer(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetTimer(); });
  timer = setInterval(() => goTo(current + 1), 6000);

  if (track) {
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
}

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

  const url = `https://wa.me/41766093281?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function openWhatsAppContact() {
  const get = id => (document.getElementById(id)?.value || '').trim();
  const message = [
    'New Contact Enquiry — Swiss Traveler',
    '',
    `Name: ${get('contact-name')}`,
    `Email: ${get('contact-email')}`,
    `Subject: ${get('contact-subject')}`,
    '',
    'Message:',
    get('contact-message')
  ].join('\n');

  const url = `https://wa.me/41766093281?text=${encodeURIComponent(message)}`;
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
    if (!input || !error) return true;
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
    if (!input) return;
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

function initContactForm() {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('contact-success');
  if (!form || !success) return;

  const rules = {
    'contact-name': v => v.trim().length >= 2 || 'Please enter your name.',
    'contact-email': v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    'contact-subject': v => v.trim().length >= 3 || 'Please enter a subject.',
    'contact-message': v => v.trim().length >= 10 || 'Message must be at least 10 characters.'
  };

  function validate(name) {
    const input = document.getElementById(name);
    const error = document.getElementById(`error-${name}`);
    if (!input || !error) return true;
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
    if (!input) return;
    input.addEventListener('blur', () => validate(name));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    success.hidden = true;
    const ok = Object.keys(rules).every(name => validate(name));
    if (ok) {
      openWhatsAppContact();
      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}
