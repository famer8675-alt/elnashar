document.addEventListener('DOMContentLoaded', () => {
  // 1. Intro Splash Hide
  const intro = document.getElementById('introOverlay');
  setTimeout(() => {
    intro?.classList.add('hide');
  }, 2500);

  // 2. Scroll Progress & Parallax Organic Layers
  const progressBar = document.getElementById('scrollProgress');
  const layerSlow = document.getElementById('layerSlow');
  const layerFast = document.getElementById('layerFast');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (layerSlow) layerSlow.style.transform = `translate3d(0, ${scrollTop * -0.06}px, 0)`;
    if (layerFast) layerFast.style.transform = `translate3d(0, ${scrollTop * -0.13}px, 0)`;
  }, { passive: true });

  // 3. Staggered Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 4. Theme Switcher (Cyan <-> Gold)
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'gold' ? 'cyan' : 'gold';
    document.body.setAttribute('data-theme', next);
    showToast(next === 'gold' ? '✨ تم تفعيل الثيم الملكي الذهبي' : '🧪 تم تفعيل ثيم المعمل السيان');
  });

  // 5. Spotlight Hover Glow on Cards
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // 6. Subtle 3D Tilt on Desktop Cards
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.tilt').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${y * -6}deg) translateY(-2px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Magnetic Buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 7. Lightbox Gallery
  const galleryImgs = ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg'];
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    lbImg.src = galleryImgs[currentIndex];
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      openLightbox(Number(item.dataset.index || 0));
    });
  });

  document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.getElementById('lbPrev')?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
    lbImg.src = galleryImgs[currentIndex];
  });

  document.getElementById('lbNext')?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galleryImgs.length;
    lbImg.src = galleryImgs[currentIndex];
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
  });

  // 8. Copy Address Button
  const copyBtn = document.getElementById('copyAddressBtn');
  copyBtn?.addEventListener('click', async () => {
    const address = 'إيتاي البارود - شارع الزمراني - بجوار أ. وليد هندي';
    try {
      await navigator.clipboard.writeText(address);
      showToast('✅ تم نسخ العنوان — مستنيينك يا بطل!');
    } catch {
      showToast('📍 العنوان: إيتاي البارود - شارع الزمراني');
    }
  });

  // 9. Share Profile Button
  const shareBtn = document.getElementById('shareProfileBtn');
  shareBtn?.addEventListener('click', async () => {
    const shareData = {
      title: 'أ. محمود النشار | TechnoChemis',
      text: 'بروفايل الأستاذ محمود النشار — مدرس الكيمياء للمرحلة الثانوية بإيتاي البارود',
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('🔗 تم نسخ رابط البروفايل للمشاركة!');
      } catch {
        showToast('🔗 انسخ الرابط من المتصفح للمشاركة');
      }
    }
  });

  // 10. Toast Helper
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
});