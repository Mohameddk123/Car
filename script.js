// ===== NAVBAR: Transparent → Solid on Scroll =====
const navbar = document.querySelector('.navbar');

if (navbar) {
  // On inner pages (no hero), always solid
  const hasHero = document.querySelector('.hero') || document.querySelector('.detail-hero');
  if (!hasHero) {
    navbar.classList.add('solid');
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ===== NAVBAR HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

function openMenu() {
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.add('active');
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger) hamburger.addEventListener('click', openMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMenu);

// Close on backdrop click
if (mobileMenu) {
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) closeMenu();
  });
}

// Close on nav link click
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

// ===== SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scrollTop');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== FADE IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.fade-in');

if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => observer.observe(el));
}

// ===== BOOKING FORM → WhatsApp =====
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const phone   = document.getElementById('phone').value.trim();
    const pickup  = document.getElementById('pickup').value;
    const returnD = document.getElementById('return').value;
    const message = document.getElementById('message').value.trim();
    const carName = document.getElementById('carName')
      ? document.getElementById('carName').value
      : '';

    if (!name || !phone || !pickup || !returnD) {
      // Highlight empty fields
      [{ id: 'name', val: name }, { id: 'phone', val: phone },
       { id: 'pickup', val: pickup }, { id: 'return', val: returnD }]
        .forEach(({ id, val }) => {
          const el = document.getElementById(id);
          if (!val && el) {
            el.style.borderColor = '#ff5f00';
            el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
          }
        });
      return;
    }

    const text = `Hello, I want to rent *${carName}*.\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n📅 Pickup: ${pickup}\n📅 Return: ${returnD}\n💬 Message: ${message || 'No additional notes'}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/905355798871?text=${encoded}`, '_blank');
  });
}
