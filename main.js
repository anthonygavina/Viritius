// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function updateNavbar() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// ========== MOBILE MENU ==========
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ========== SMOOTH ACTIVE NAV (optional enhancement) ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('text-gold-400');
        if (link.getAttribute('href') === `#${id}`) {
          // subtle active state could be added here
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav, { passive: true });

// ========== YEAR IN FOOTER ==========
document.getElementById('year').textContent = new Date().getFullYear();

// ========== CONTACT FORM ==========
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // For demo / static hosting: open mailto as reliable fallback
    // Replace form action with your Formspree / Getform / Basin endpoint for production
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const company = formData.get('company') || 'N/A';
    const message = formData.get('message');

    const subject = encodeURIComponent(`Viriatus Consulting enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\nMessage:\n${message}`
    );

    // Try Formspree first if configured, otherwise mailto
    const action = form.getAttribute('action');
    if (action && !action.includes('YOUR_FORM_ID')) {
      try {
        const res = await fetch(action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          btn.textContent = 'Message Sent ✓';
          btn.classList.add('bg-green-600');
          form.reset();
          setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
            btn.classList.remove('bg-green-600');
          }, 3000);
          return;
        }
      } catch (err) {
        console.warn('Form endpoint failed, falling back to mailto');
      }
    }

    // Fallback: mailto
    window.location.href = `mailto:anthonygavina@gmail.com?subject=${subject}&body=${body}`;
    btn.textContent = 'Opening email...';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    }, 2000);
  });
}

// ========== INTERSECTION OBSERVER FOR FADE-INS ==========
const observerOptions = {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .exp-card, .approach-item').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});
