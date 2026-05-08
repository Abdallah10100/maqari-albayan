// =============================================
//  مقارئ البيان - Main JavaScript
//  Bilingual Arabic / English Website
// =============================================

// ======= LANGUAGE SWITCHER =======
const translations = {
  ar: {
    tagline: "جمعية خيرية سعودية معتمدة",
    hero_title: "مقارئ البيان",
    hero_subtitle: "لتعليم القرآن للناطقين بغير العربية",
    hero_badge: "جمعية خيرية معتمدة • المملكة العربية السعودية",
    hero_text: "نُيسِّر تعلم كتاب الله لأبناء العالم بلغاتهم المتعددة، عبر برامج تعليمية متكاملة ومعلمين متخصصين في تحفيظ القرآن الكريم وتجويده.",
    donate_btn: "تبرع الآن",
    learn_more: "اعرف المزيد",
    stat_students: "طالب مستفيد",
    stat_teachers: "معلم ومعلمة",
    stat_countries: "دولة حول العالم",
    stat_circles: "حلقة قرآنية",
    nav_projects: "متجر التبرع الإلكتروني",
  },
  en: {
    tagline: "Accredited Saudi Charity Organization",
    hero_title: "Maqari Al-Bayan",
    hero_subtitle: "Quran Education for Non-Arabic Speakers",
    hero_badge: "Accredited Charity • Saudi Arabia",
    hero_text: "We facilitate the learning of the Holy Quran for people worldwide in their native languages, through comprehensive educational programs and specialized teachers.",
    donate_btn: "Donate Now",
    learn_more: "Learn More",
    stat_students: "Students Benefited",
    stat_teachers: "Male & Female Teachers",
    stat_countries: "Countries Worldwide",
    stat_circles: "Quran Study Circles",
  }
};

let currentLang = 'ar';

function switchLang(lang) {
  currentLang = lang;
  const html = document.documentElement;
  
  if (lang === 'en') {
    html.setAttribute('dir', 'ltr');
    html.setAttribute('lang', 'en');
    document.body.classList.add('lang-en');
  } else {
    html.setAttribute('dir', 'rtl');
    html.setAttribute('lang', 'ar');
    document.body.classList.remove('lang-en');
  }

  document.querySelectorAll('.lang-switcher button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.dataset.translate;
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  localStorage.setItem('maqari_lang', lang);
}

// ======= NAVBAR SCROLL =======
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      toggle.classList.toggle('active');
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('open');
        toggle.classList.remove('active');
      }
    });
  }
}

// ======= SCROLL TO TOP =======
function initScrollTop() {
  const btn = document.querySelector('.scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ======= COUNTER ANIMATION =======
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString('ar-SA') + suffix;
      return;
    }
    el.textContent = Math.floor(current).toLocaleString('ar-SA') + suffix;
    requestAnimationFrame(update);
  };

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

// ======= FADE IN ANIMATION =======
function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

// ======= DONATE AMOUNT SELECTION =======
function initDonateAmounts() {
  document.querySelectorAll('.donate-amount').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.donate-amount').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const input = document.querySelector('.donate-custom input');
      if (input) input.value = btn.dataset.amount || btn.textContent.replace(/[^\d]/g, '');
    });
  });
}

// ======= ACTIVE NAV LINK =======
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ======= PARTNERS SCROLL =======
function initPartnersScroll() {
  const track = document.querySelector('.partners-track');
  if (!track) return;
  // Duplicate items for infinite scroll
  const items = track.innerHTML;
  track.innerHTML = items + items;
}

// ======= CONTACT FORM =======
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = currentLang === 'ar' ? '✓ تم الإرسال بنجاح' : '✓ Sent Successfully';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

// ======= VOLUNTEER FORM =======
function initVolunteerForm() {
  const form = document.querySelector('.vol-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = currentLang === 'ar' ? '✓ تم تسجيل طلبك' : '✓ Request Submitted';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

// ======= DONATE FORM =======
function initDonateForm() {
  const btn = document.querySelector('.donate-custom button');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const input = document.querySelector('.donate-custom input');
    const amount = input ? input.value.trim() : '';
    if (!amount || isNaN(amount) || parseInt(amount) <= 0) {
      input && (input.style.borderColor = '#ef4444');
      setTimeout(() => input && (input.style.borderColor = ''), 2000);
      return;
    }
    const originalText = btn.textContent;
    btn.textContent = currentLang === 'ar' ? 'شكراً ♥' : 'Thank You ♥';
    setTimeout(() => { btn.textContent = originalText; }, 3000);
  });
}

// ======= LIGHTBOX GALLERY =======
function initGallery() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;

      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed; inset:0; background:rgba(0,0,0,0.9);
        z-index:9999; display:flex; align-items:center; justify-content:center;
        cursor:pointer; animation: fadeIn 0.3s ease;
      `;

      const image = document.createElement('img');
      image.src = img.src;
      image.style.cssText = `max-width:90vw; max-height:90vh; object-fit:contain; border-radius:12px;`;

      overlay.appendChild(image);
      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      overlay.addEventListener('click', () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
      });
    });
  });
}

// ======= INITIALIZE =======
document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('maqari_lang') || 'ar';
  switchLang(savedLang);

  initNavbar();
  initScrollTop();
  initCounters();
  initFadeIn();
  initDonateAmounts();
  initActiveNav();
  initPartnersScroll();
  initContactForm();
  initVolunteerForm();
  initDonateForm();
  initGallery();

  document.querySelectorAll('.lang-switcher button').forEach(btn => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });
});
