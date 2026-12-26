// ===============================
// КНОПКА НАВЕРХ
// ===============================

const toTop = document.getElementById('toTop');

if (toTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
  });

  toTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,

      behavior: 'smooth',
    });
  });
}

// ===============================
// БУРГЕР
// ===============================

const burger = document.querySelector('.burger');
const menu = document.querySelector('.burger-menu');

if (burger && menu) {
  burger.addEventListener('click', () => {
    menu.classList.toggle('open');
  });
}

// ===============================
// ЗАКРЫТИЕ МЕНЮ ПОСЛЕ НАЖАТИЯ
// ===============================

const images = [...document.querySelectorAll('.gallery img')];

let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';

  overlay.innerHTML = `
        <button class="lightbox-prev">&#10094;</button>
        <img src="${images[index].src}">
        <button class="lightbox-next">&#10095;</button>
    `;

  document.body.appendChild(overlay);

  const img = overlay.querySelector('img');

  function show(i) {
    currentIndex = (i + images.length) % images.length;
    img.src = images[currentIndex].src;
  }

  overlay.querySelector('.lightbox-prev').onclick = (e) => {
    e.stopPropagation();
    show(currentIndex - 1);
  };

  overlay.querySelector('.lightbox-next').onclick = (e) => {
    e.stopPropagation();
    show(currentIndex + 1);
  };

  document.addEventListener('keydown', keyHandler);

  function keyHandler(e) {
    if (e.key === 'ArrowRight') show(currentIndex + 1);

    if (e.key === 'ArrowLeft') show(currentIndex - 1);

    if (e.key === 'Escape') close();
  }

  function close() {
    document.removeEventListener('keydown', keyHandler);

    overlay.remove();
  }

  overlay.onclick = close;

  img.onclick = (e) => e.stopPropagation();
}

images.forEach((img, index) => {
  img.addEventListener('click', () => openLightbox(index));
});

const overlay = document.getElementById('languageOverlay');

if (overlay) {
  const savedLanguage = localStorage.getItem('selectedLanguage');

  if (savedLanguage) {
    overlay.style.display = 'none';
  } else {
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.language-box button').forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;

      localStorage.setItem('selectedLanguage', lang);

      switch (lang) {
        case 'ua':
          window.location.href = 'women_ua.html';
          break;

        case 'ru':
          window.location.href = 'women.html';
          break;

        case 'en':
          window.location.href = 'women_en.html';
          break;

        case 'ro':
          window.location.href = 'women_ro.html';
          break;
      }
    });
  });
}

// ===============================
// ЗАКРЫТИЕ АККОРДЕОНА ПРИ ОТКРЫТИИ ДРУГОГО
// ===============================

document.querySelectorAll('.faq-item').forEach((item) => {
  item.addEventListener('toggle', function () {
    if (this.open) {
      document.querySelectorAll('.faq-item').forEach((other) => {
        if (other !== this) {
          other.open = false;
        }
      });
    }
  });
});

document.querySelectorAll('.burger-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelector('.burger-menu')?.classList.remove('open');
  });
});


// ===== PORTRAIT VIDEO CAROUSEL — RITUAL PAGES =====
document.querySelectorAll('.ritual-video-carousel').forEach((carousel) => {
  const track = carousel.querySelector('.ritual-video-track');
  const cards = Array.from(carousel.querySelectorAll('.ritual-video-card'));
  const videos = cards.map(card => card.querySelector('video')).filter(Boolean);
  const prev = carousel.querySelector('.ritual-video-prev');
  const next = carousel.querySelector('.ritual-video-next');
  if (!track || !cards.length) return;

  const updateCarouselArrows = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (prev) prev.disabled = track.scrollLeft <= 3;
    if (next) next.disabled = track.scrollLeft >= maxScroll - 3;
  };

  const moveTrack = (direction) => {
    const current = cards.reduce((best, card, index) => {
      const d = Math.abs((card.getBoundingClientRect().left + card.offsetWidth / 2) -
        (track.getBoundingClientRect().left + track.clientWidth / 2));
      return d < best.distance ? { index, distance: d } : best;
    }, { index: 0, distance: Infinity }).index;
    const target = cards[Math.max(0, Math.min(cards.length - 1, current + direction))];
    if (target) track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
      behavior: 'smooth'
    });
  };

  if (prev) prev.addEventListener('click', () => moveTrack(-1));
  if (next) next.addEventListener('click', () => moveTrack(1));
  track.addEventListener('scroll', updateCarouselArrows, { passive: true });
  window.addEventListener('resize', updateCarouselArrows);
  requestAnimationFrame(updateCarouselArrows);

  const labels = {
    ru: { close: 'Закрыть видео', previous: 'Предыдущее видео', next: 'Следующее видео', open: 'Открыть видео' },
    uk: { close: 'Закрити відео', previous: 'Попереднє відео', next: 'Наступне відео', open: 'Відкрити відео' },
    en: { close: 'Close video', previous: 'Previous video', next: 'Next video', open: 'Open video' },
    ro: { close: 'Închide videoclipul', previous: 'Videoclipul anterior', next: 'Videoclipul următor', open: 'Deschide videoclipul' }
  };
  const lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  const copy = labels[lang] || labels.en;

  const viewer = document.createElement('div');
  viewer.className = 'ritual-video-viewer';
  viewer.hidden = true;
  viewer.setAttribute('role', 'dialog');
  viewer.setAttribute('aria-modal', 'true');
  viewer.setAttribute('aria-label', 'Video');
  viewer.innerHTML = `
    <button class="ritual-viewer-close" type="button" aria-label="${copy.close}">×</button>
    <button class="ritual-viewer-arrow ritual-viewer-prev" type="button" aria-label="${copy.previous}">‹</button>
    <video class="ritual-viewer-video" controls playsinline preload="metadata"></video>
    <button class="ritual-viewer-arrow ritual-viewer-next" type="button" aria-label="${copy.next}">›</button>
  `;
  document.body.appendChild(viewer);

  const viewerVideo = viewer.querySelector('.ritual-viewer-video');
  const closeButton = viewer.querySelector('.ritual-viewer-close');
  const previousButton = viewer.querySelector('.ritual-viewer-prev');
  const nextButton = viewer.querySelector('.ritual-viewer-next');
  let activeIndex = 0;
  let touchStartX = 0;
  let previousBodyOverflow = '';

  const updateViewerArrows = () => {
    previousButton.disabled = activeIndex === 0;
    nextButton.disabled = activeIndex === videos.length - 1;
  };

  const showVideo = (index, shouldPlay = false) => {
    activeIndex = Math.max(0, Math.min(videos.length - 1, index));
    const source = videos[activeIndex].querySelector('source');
    const src = source ? source.src : videos[activeIndex].currentSrc || videos[activeIndex].src;
    viewerVideo.pause();
    viewerVideo.src = src;
    viewerVideo.load();
    updateViewerArrows();
    if (shouldPlay) {
      const playPromise = viewerVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
    }
  };

  const openViewer = (index) => {
    previousBodyOverflow = document.body.style.overflow;
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
    showVideo(index, false);
    closeButton.focus();
  };

  const closeViewer = () => {
    viewerVideo.pause();
    viewerVideo.removeAttribute('src');
    viewerVideo.load();
    viewer.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
  };

  const changeVideo = (direction) => {
    if ((direction < 0 && activeIndex === 0) ||
        (direction > 0 && activeIndex === videos.length - 1)) return;
    const wasPlaying = !viewerVideo.paused && !viewerVideo.ended;
    showVideo(activeIndex + direction, wasPlaying);
  };

  cards.forEach((card, index) => {
    const preview = videos[index];
    if (!preview) return;
    preview.removeAttribute('controls');
    preview.setAttribute('tabindex', '-1');
    preview.setAttribute('aria-hidden', 'true');
    preview.preload = 'metadata';
    preview.muted = true;
    preview.playsInline = true;
    preview.pause();

    const playButton = document.createElement('button');
    playButton.className = 'ritual-video-play';
    playButton.type = 'button';
    playButton.textContent = '▶';
    playButton.setAttribute('aria-label', copy.open);
    card.appendChild(playButton);

    const open = () => openViewer(index);
    card.addEventListener('click', open);
    playButton.addEventListener('click', (event) => {
      event.stopPropagation();
      open();
    });
  });

  closeButton.addEventListener('click', closeViewer);
  previousButton.addEventListener('click', () => changeVideo(-1));
  nextButton.addEventListener('click', () => changeVideo(1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) closeViewer();
  });
  document.addEventListener('keydown', event => {
    if (viewer.hidden) return;
    if (event.key === 'Escape') closeViewer();
    if (event.key === 'ArrowLeft') changeVideo(-1);
    if (event.key === 'ArrowRight') changeVideo(1);
  });
  viewer.addEventListener('touchstart', event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  viewer.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 55) changeVideo(delta < 0 ? 1 : -1);
  }, { passive: true });
});
