// =============================================
//  مقارئ البيان - Enhancements JS
//  All 13 Interactive Features
// =============================================

// ======= 1. DARK MODE =======
function initDarkMode() {
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('maqari_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('maqari_theme', next);
    });
  }
}

// ======= 2. PROGRESS BAR =======
function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? scrollTop / docHeight : 0;
    bar.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ======= 3. STICKY DONATE BAR =======
function initStickyDonateBar() {
  const bar = document.getElementById('stickyDonateBar');
  if (!bar) return;

  const closeBtn = bar.querySelector('.close-bar');
  let closed = sessionStorage.getItem('sticky_bar_closed');

  window.addEventListener('scroll', () => {
    if (closed) return;
    bar.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      bar.classList.remove('visible');
      closed = true;
      sessionStorage.setItem('sticky_bar_closed', '1');
    });
  }
}

// ======= 4. LIVE DONATION COUNTER =======
let donationAmount = 48750;

function formatSAR(n) {
  return n.toLocaleString('ar-SA') + ' ريال';
}

function initLiveCounter() {
  const els = document.querySelectorAll('.live-amount');
  if (!els.length) return;

  // Simulate live donations every 8-15 seconds
  function addDonation() {
    const amounts = [50, 100, 100, 250, 500, 1000];
    donationAmount += amounts[Math.floor(Math.random() * amounts.length)];
    els.forEach(el => {
      el.style.transition = 'color 0.3s, transform 0.3s';
      el.style.transform = 'scale(1.15)';
      el.style.color = '#fbbf24';
      el.textContent = formatSAR(donationAmount);
      setTimeout(() => {
        el.style.transform = 'scale(1)';
        el.style.color = '';
      }, 300);
    });
    setTimeout(addDonation, 8000 + Math.random() * 7000);
  }

  els.forEach(el => { el.textContent = formatSAR(donationAmount); });
  setTimeout(addDonation, 5000);
}

// ======= 5. QURAN VERSES ROTATOR =======
const verses = [
  { ar: '﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾', ref: 'سورة الحجر: 9' },
  { ar: '﴿ وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ ﴾', ref: 'سورة القمر: 17' },
  { ar: '﴿ الَّذِينَ آتَيْنَاهُمُ الْكِتَابَ يَتْلُونَهُ حَقَّ تِلَاوَتِهِ ﴾', ref: 'سورة البقرة: 121' },
  { ar: '﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾', ref: 'سورة المزمل: 4' },
  { ar: '﴿ خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ ﴾', ref: 'صحيح البخاري' }
];

let verseIndex = 0;

function initVerseRotator() {
  const verseAr = document.getElementById('verseArabic');
  const verseRef = document.getElementById('verseRef');
  const dots = document.querySelectorAll('.verse-dot');
  if (!verseAr || !verseRef) return;

  function showVerse(idx) {
    verseAr.style.opacity = '0';
    verseRef.style.opacity = '0';
    setTimeout(() => {
      verseAr.textContent = verses[idx].ar;
      verseRef.textContent = verses[idx].ref;
      verseAr.style.opacity = '1';
      verseRef.style.opacity = '1';
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }, 400);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      verseIndex = i;
      showVerse(i);
    });
  });

  setInterval(() => {
    verseIndex = (verseIndex + 1) % verses.length;
    showVerse(verseIndex);
  }, 6000);
}

// ======= 6. WELCOME POPUP =======
function initWelcomePopup() {
  const overlay = document.getElementById('welcomeOverlay');
  if (!overlay) return;

  const seen = localStorage.getItem('maqari_welcome_seen');
  if (seen) { overlay.classList.add('hidden'); return; }

  // Show after 2.5s
  setTimeout(() => { overlay.classList.remove('hidden'); }, 2500);

  const closeBtn = overlay.querySelector('.welcome-close');
  const skipBtn = overlay.querySelector('.welcome-skip');
  const donateBtn = overlay.querySelector('.welcome-donate-btn');

  function close() {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.classList.add('hidden'), 400);
    localStorage.setItem('maqari_welcome_seen', '1');
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (skipBtn) skipBtn.addEventListener('click', close);
  if (donateBtn) donateBtn.addEventListener('click', () => { window.location.href = 'donate.html'; });

  // Amount selection
  overlay.querySelectorAll('.welcome-amount').forEach(btn => {
    btn.addEventListener('click', () => {
      overlay.querySelectorAll('.welcome-amount').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Close on backdrop click
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
}

// ======= 7. WHATSAPP BUBBLE =======
function initWhatsAppBubble() {
  const bubble = document.getElementById('whatsappBubble');
  if (!bubble) return;

  const tooltip = bubble.querySelector('.whatsapp-tooltip');
  if (tooltip) {
    setTimeout(() => {
      tooltip.style.animation = 'fadeIn 0.3s ease';
      setTimeout(() => { tooltip.style.display = 'none'; }, 4000);
    }, 3000);
  }
}

// ======= 8. SEARCH =======
const searchData = [
  { title: 'التعليم عن بُعد', desc: 'Online Learning Program', url: 'programs.html#online', icon: 'fa-laptop' },
  { title: 'الحلقات الحضورية', desc: 'In-Person Study Circles', url: 'programs.html#inperson', icon: 'fa-school' },
  { title: 'مشروع رمضان', desc: 'Ramadan Quran Project', url: 'programs.html#ramadan', icon: 'fa-moon' },
  { title: 'تبرع الآن', desc: 'Donate Now', url: 'donate.html', icon: 'fa-heart' },
  { title: 'التطوع', desc: 'Volunteer Portal', url: 'volunteer.html', icon: 'fa-hands-helping' },
  { title: 'الزكاة', desc: 'Zakat', url: 'donate.html#zakat', icon: 'fa-hand-holding-usd' },
  { title: 'عن الجمعية', desc: 'About Us', url: 'about.html', icon: 'fa-info-circle' },
  { title: 'مجلس الإدارة', desc: 'Board of Directors', url: 'about.html#board', icon: 'fa-users' },
  { title: 'الأخبار', desc: 'News & Media', url: 'news.html', icon: 'fa-newspaper' },
  { title: 'اتصل بنا', desc: 'Contact', url: 'contact.html', icon: 'fa-phone' },
  { title: 'الحوكمة', desc: 'Governance', url: 'governance.html', icon: 'fa-balance-scale' },
  { title: 'مكتبة الصور', desc: 'Photo Gallery', url: 'gallery.html', icon: 'fa-images' },
  { title: 'تسجيل طالب', desc: 'Student Registration', url: 'register.html', icon: 'fa-user-graduate' }
];

function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const openBtns = document.querySelectorAll('.btn-search-nav');
  const closeBtn = document.getElementById('searchCloseBtn');

  if (!overlay || !input) return;

  const open = () => overlay.classList.add('open') || input.focus();
  const close = () => overlay.classList.remove('open');

  openBtns.forEach(btn => btn.addEventListener('click', open));
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); open(); }
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!results) return;
    if (!q) { results.innerHTML = ''; return; }

    const found = searchData.filter(item =>
      item.title.includes(q) ||
      item.desc.toLowerCase().includes(q)
    );

    if (!found.length) {
      results.innerHTML = `<p style="text-align:center; color:var(--gray); font-size:0.88rem;">لا توجد نتائج لـ "${q}"</p>`;
      return;
    }

    results.innerHTML = found.map(item => `
      <a href="${item.url}" class="search-result-item">
        <i class="fas ${item.icon}"></i>
        <div>
          <div class="res-title">${item.title}</div>
          <div class="res-desc">${item.desc}</div>
        </div>
      </a>
    `).join('');
  });
}

// ======= 9. PARALLAX =======
function initParallax() {
  const visual = document.querySelector('.hero-visual');
  if (!visual || window.matchMedia('(max-width: 768px)').matches) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    visual.style.transform = `translateY(${scrollY * 0.25}px)`;
  }, { passive: true });
}

// ======= 10. SVG WAVES INJECTION =======
function injectWaveDividers() {
  const greenToWhite = `
    <div class="wave-divider" style="background:var(--primary);">
      <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" height="60">
        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="var(--white)"/>
      </svg>
    </div>`;

  const whiteToGreen = `
    <div class="wave-divider" style="background:var(--off-white);">
      <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" height="60">
        <path d="M0,0 C360,60 1080,0 1440,30 L1440,0 Z" fill="var(--primary)"/>
      </svg>
    </div>`;

  // Only inject on index page
  const statsSection = document.querySelector('.stats-section');
  const aboutSection = document.querySelector('.about-section');
  const programsSection = document.querySelector('.programs-section');

  if (statsSection && aboutSection) {
    const divider = document.createElement('div');
    divider.innerHTML = greenToWhite;
    statsSection.after(divider.firstElementChild);
  }
}

// ======= 11. GLASSMORPHISM STATS =======
function upgradeStatCards() {
  document.querySelectorAll('.stat-card').forEach(card => {
    card.classList.add('glass');
  });
}

// ======= 12. LAZY LOADING =======
function initLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });
    images.forEach(img => {
      img.classList.add('lazy');
      observer.observe(img);
    });
  }
}

// ======= 13. SCHEMA MARKUP =======
function injectSchema() {
  if (!document.querySelector('script[type="application/ld+json"]')) {
    const schema = {
      "@context": "https://schema.org",
      "@type": "NGO",
      "name": "جمعية مقارئ البيان لتعليم القرآن",
      "alternateName": "Maqari Al-Bayan",
      "url": "https://www.maqari-albayan.org.sa",
      "description": "جمعية خيرية سعودية معتمدة لتعليم القرآن الكريم للناطقين بغير العربية",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "SA",
        "addressLocality": "الرياض"
      },
      "telephone": "+966563435000",
      "email": "info@maqari-albayan.org.sa",
      "foundingDate": "2015",
      "areaServed": "Worldwide",
      "knowsLanguage": ["ar", "en", "fr", "ur", "id"]
    };
    const tag = document.createElement('script');
    tag.type = 'application/ld+json';
    tag.textContent = JSON.stringify(schema);
    document.head.appendChild(tag);
  }
}

// ======= AUDIO PLAYER =======
function initAudioPlayers() {
  document.querySelectorAll('.audio-play').forEach(btn => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      const isPlaying = icon.classList.contains('fa-pause');
      document.querySelectorAll('.audio-play i').forEach(i => {
        i.className = 'fas fa-play';
        i.closest('.audio-play').style.background = 'var(--primary)';
      });
      if (!isPlaying) {
        icon.className = 'fas fa-pause';
        btn.style.background = 'var(--gold-dark)';
      }
    });
  });
}

// ======= PROGRAM SELECTOR (Register page) =======
function initProgramSelector() {
  document.querySelectorAll('.program-select-item').forEach(item => {
    item.addEventListener('click', () => {
      item.closest('.program-select-grid')
        .querySelectorAll('.program-select-item')
        .forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
}

// ======= SHARE BUTTONS =======
function initShareButtons() {
  document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.share;
      const url = window.location.href;
      const text = 'تبرعت مع جمعية مقارئ البيان لتعليم القرآن! شاركني الأجر 🌿';

      if (type === 'x') {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
      } else if (type === 'wa') {
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
      } else if (type === 'copy') {
        navigator.clipboard.writeText(url).then(() => {
          btn.innerHTML = '<i class="fas fa-check"></i> تم النسخ!';
          setTimeout(() => { btn.innerHTML = '<i class="fas fa-link"></i> نسخ الرابط'; }, 2000);
        });
      }
    });
  });
}

// ======= THANKYOU PAGE CONFETTI =======
function initConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const particles = [];
  const colors = ['#047857', '#d97706', '#10b981', '#fbbf24', '#065f46'];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 1,
      spin: Math.random() * 0.2 - 0.1,
      angle: Math.random() * Math.PI * 2
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.speed;
      p.angle += p.spin;
      p.x += Math.sin(p.angle) * 1.5;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 2);
      ctx.restore();
    });
    frame++;
    if (frame < 300) requestAnimationFrame(animate);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  animate();
}

// ======= DELIGHTFUL ANIMATIONS =======
function initDelightfulAnimations() {
  // 1. Button Ripples
  document.querySelectorAll('.btn').forEach(btn => {
    btn.classList.add('btn-shine');
    btn.addEventListener('click', function(e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const circle = document.createElement('span');
      circle.classList.add('ripple');
      circle.style.left = x + 'px';
      circle.style.top = y + 'px';
      
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      circle.style.width = circle.style.height = diameter + 'px';
      circle.style.marginLeft = -(diameter / 2) + 'px';
      circle.style.marginTop = -(diameter / 2) + 'px';
      
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });

  // 2. Magic Particles in Hero
  const hero = document.querySelector('.hero');
  if (hero) {
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 5 + 3;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = (Math.random() * 4) + 's';
      particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
      hero.appendChild(particle);
    }
  }

  // 3. Spring Hover for cards
  document.querySelectorAll('.program-card, .news-card, .stat-card, .about-img-main').forEach(el => {
    el.classList.add('spring-card');
    el.classList.add('spring-in');
  });

  // 4. Staggered reveal observer
  if ('IntersectionObserver' in window) {
    const springObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, (index % 4) * 150); // Stagger
          springObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.spring-in').forEach(el => springObserver.observe(el));
  }
}

// ======= INITIALIZE ALL =======
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initProgressBar();
  initStickyDonateBar();
  initLiveCounter();
  initVerseRotator();
  initWelcomePopup();
  initWhatsAppBubble();
  initSearch();
  initParallax();
  injectWaveDividers();
  upgradeStatCards();
  initLazyLoading();
  injectSchema();
  initAudioPlayers();
  initProgramSelector();
  initShareButtons();
  initConfetti();
  initDelightfulAnimations();
});
