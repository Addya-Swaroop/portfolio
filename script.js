/* ===================================================
   PORTFOLIO — script.js
   =================================================== */

/* ── Navbar: scroll style + active link ── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  highlightActiveLink();
});

function highlightActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const top    = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav__links a[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < bottom) {
        document.querySelectorAll('.nav__links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

/* ── Mobile hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav__links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Smooth scroll for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Scroll reveal animation ── */
function initReveal() {
  const elements = document.querySelectorAll(
    '.section-label, .section-title, .about__grid > *, ' +
    '.skill-card, .project-card, .contact__form, .contact__info, ' +
    '.hero__content, .hero__photo-wrap, .contact__sub'
  );

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // stagger delay based on position among siblings
    const delay = (i % 4) * 80;
    el.style.transitionDelay = `${delay}ms`;
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
}

/* ── Contact form ── */
function initContactForm() {
  const form   = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic validation
    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.style.color = '#ff6b6b';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Please enter a valid email.';
      status.style.color = '#ff6b6b';
      return;
    }

    // Simulate sending (replace with real API/EmailJS/Formspree call)
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1500)); // simulated delay

    status.textContent = "✓ Message sent! I'll get back to you soon.";
    status.style.color = 'var(--clr-accent)';
    form.reset();
    btn.textContent = 'Send Message →';
    btn.disabled = false;

    /* ── HOW TO WIRE A REAL FORM ──────────────────────────
       Option A — Formspree (free tier available):
         1. Sign up at https://formspree.io
         2. Create a form, get your endpoint URL
         3. Replace the simulation above with:

           const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
             method: 'POST',
             headers: { 'Accept': 'application/json' },
             body: new FormData(form)
           });
           if (res.ok) { ... success ... } else { ... error ... }

       Option B — EmailJS (client-side, no backend):
         1. Sign up at https://emailjs.com
         2. Add their SDK: <script src="...emailjs..."></script>
         3. Call:  emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', form)
    ─────────────────────────────────────────────────────── */
  });
}

/* ── Typed text effect in hero (optional) ── */
function initTyped() {
  const roles = [
    'bachelors CSE 1st year',
    'Aspiring Graphic Designer',
    'Front End Development',
    'Problem Solver',
  ];
  const el = document.querySelector('.hero__role');
  if (!el) return;

  let roleIndex = 0;
  let charIndex = 0;
  let deleting  = false;
  const typingSpeed   = 80;
  const deletingSpeed = 40;
  const pauseTime     = 2000;

  function type() {
    const current = roles[roleIndex];

    if (!deleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, pauseTime);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(type, deleting ? deletingSpeed : typingSpeed);
  }

  type();
}

/* ── Active nav link CSS ── */
const style = document.createElement('style');
style.textContent = `.nav__links a.active { color: var(--clr-text); }
.nav__links a.active::after { width: 100%; }`;
document.head.appendChild(style);

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initContactForm();
  initTyped();
});
