/* =============================================
   PRAGMA ADVISORY — JAVASCRIPT

   TABLE OF CONTENTS
   1. STICKY NAV
   2. MOBILE MENU
   3. SMOOTH SCROLL + CLOSE MENU ON CLICK
   4. SCROLL REVEAL (IntersectionObserver)
   5. ACTIVE NAV LINK ON SCROLL
   6. CONTACT FORM (mailto fallback)
   ============================================= */


/* =============================================
   1. STICKY NAV
   ============================================= */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 40);
}, { passive: true });


/* =============================================
   2. MOBILE MENU
   ============================================= */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});


/* =============================================
   3. SMOOTH SCROLL + CLOSE MENU ON ANCHOR CLICK
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* =============================================
   4. SCROLL REVEAL
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* =============================================
   5. ACTIVE NAV LINK ON SCROLL
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('nav__link--active');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('nav__link--active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));


/* =============================================
   6. CONTACT FORM (mailto fallback)
   ============================================= */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName  = document.getElementById('lastName').value.trim();
  const email     = document.getElementById('email').value.trim();
  const firmSize  = document.getElementById('firmSize').value;
  const challenge = document.getElementById('challenge').value.trim();

  const subject = encodeURIComponent(`Inquiry from ${firstName} ${lastName} — Pragma Advisory`);
  const body    = encodeURIComponent(
    `Name: ${firstName} ${lastName}\nEmail: ${email}\nFirm Size: ${firmSize || 'Not specified'}\n\nChallenge / Message:\n${challenge}`
  );

  window.location.href = `mailto:jbs1295@gmail.com?subject=${subject}&body=${body}`;

  contactForm.style.opacity = '0.4';
  contactForm.style.pointerEvents = 'none';
  formSuccess.style.display = 'block';

  setTimeout(() => {
    contactForm.reset();
    contactForm.style.opacity = '1';
    contactForm.style.pointerEvents = 'auto';
    formSuccess.style.display = 'none';
  }, 5000);
});
