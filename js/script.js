// ===== BURGER MENU =====

const burger = document.querySelector('.burger');
const nav = document.querySelector('nav ul');

if (burger) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
  });
}

// ===== FAQ =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Закрываем все FAQ
    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('active');

      const otherAnswer = otherItem.querySelector('.faq-answer');
      otherAnswer.style.display = 'none';
    });

    // Если текущий был закрыт — открываем его
    if (!isActive) {
      item.classList.add('active');
      answer.style.display = 'block';
    }
  });
});
// ===== GALLERY LIGHTBOX =====

// const galleryImages = document.querySelectorAll('.gallery img');

// let currentIndex = 0;

// const lightbox = document.createElement('div');
// lightbox.classList.add('lightbox');

// const lightboxImg = document.createElement('img');

// lightbox.appendChild(lightboxImg);

// document.body.appendChild(lightbox);

// galleryImages.forEach((img, index) => {
//   img.addEventListener('click', () => {
//     lightbox.style.display = 'flex';
//     lightboxImg.src = img.src;

//     currentIndex = index;
//   });
// });

// lightbox.addEventListener('click', () => {
//   lightbox.style.display = 'none';
// });

// ===== PREMIUM GALLERY LIGHTBOX =====

const galleryImages = document.querySelectorAll('.gallery img');

if (galleryImages.length > 0) {
  let currentIndex = 0;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';

  const lightboxImg = document.createElement('img');

  const closeBtn = document.createElement('button');
  closeBtn.className = 'lightbox-close';
  closeBtn.innerHTML = '×';

  const prevBtn = document.createElement('button');
  prevBtn.className = 'lightbox-prev';
  prevBtn.innerHTML = '‹';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'lightbox-next';
  nextBtn.innerHTML = '›';

  const counter = document.createElement('div');
  counter.className = 'lightbox-counter';

  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(closeBtn);
  lightbox.appendChild(prevBtn);
  lightbox.appendChild(nextBtn);
  lightbox.appendChild(counter);
  document.body.appendChild(lightbox);

  function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = galleryImages[currentIndex].src;
    counter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    currentIndex =
      (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentIndex);
  }

  galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => openLightbox(index));
  });

  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('active')) return;

    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowRight') showNext();
    if (event.key === 'ArrowLeft') showPrev();
  });
}

// ===== SCROLL ANIMATION =====

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

sections.forEach((section) => {
  section.classList.add('hidden');

  observer.observe(section);
});

// ===== SCROLL TO TOP =====

const toTop = document.createElement('div');

toTop.innerText = '↑';

toTop.classList.add('to-top');

document.body.appendChild(toTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    toTop.style.display = 'flex';
  } else {
    toTop.style.display = 'none';
  }
});

toTop.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// ===== LANGUAGE OVERLAY =====

const languageOverlay = document.getElementById('languageOverlay');
const languageButtons = document.querySelectorAll('.language-btn');

if (languageOverlay && languageButtons.length > 0) {
  const selectedLanguage = localStorage.getItem('selectedLanguage');

  if (selectedLanguage) {
    languageOverlay.classList.add('hidden');
  } else {
    document.body.style.overflow = 'hidden';
  }

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;

      localStorage.setItem('selectedLanguage', lang);

      languageOverlay.classList.add('hidden');

      document.body.style.overflow = '';

      /*
        Когда будут отдельные языковые страницы,
        сюда можно будет добавить переходы:
      */
      if (lang === 'ua') window.location.href = 'index_ua.html';
      if (lang === 'ru') window.location.href = 'index.html';
      if (lang === 'en') window.location.href = 'index_en.html';
      if (lang === 'ro') window.location.href = 'index_ro.html';
      if (lang === 'es') window.location.href = 'index_es.html';
    });
  });
}

// ===== ВРЕМЕННО ВЫКЛЮЧИТЬ ЯЗЫКИ =====

// const disabledLanguages = ['ro', 'es'];
const disabledLanguages = ['es'];

document
  .querySelectorAll(' a[href*="_es.html"]')
  // a[href*="_ro.html"],
  .forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      alert('This language version will be available soon.');
    });

    link.style.opacity = '0.35';
    link.style.pointerEvents = 'auto';
  });

document.querySelectorAll('.language-btn').forEach((button) => {
  const lang = button.dataset.lang;

  if (disabledLanguages.includes(lang)) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
      alert('This language version will be available soon.');
    });

    button.style.opacity = '0.35';
  }
});


// ===== PRIVATE ARCHIVE TEASER (ritual pages only) =====
(() => {
  const language = document.body.dataset.archivePromo;
  const copy = {
    ru: {
      title: 'Закрытый телеграм архив',
      description: 'Коллекция видео и фотографий, где можно полюбоваться нашей парой без табу и пикселей.',
      button: 'Подробнее', link: 'Архив', close: 'Закрыть', url: 'archive_ru.html'
    },
    uk: {
      title: 'Закритий телеграм архів',
      description: 'Колекція відео та фотографій, де можна поспостерігати за нашою парою без табу та пікселів.',
      button: 'Детальніше', link: 'Архів', close: 'Закрити', url: 'archive_ua.html'
    },
    en: {
      title: 'Private Telegram archive',
      description: 'A collection of videos and photos where you can admire our couple without taboos and pixels.',
      button: 'Learn more', link: 'Archive', close: 'Close', url: 'archive_en.html'
    },
    ro: {
      title: 'Arhivă Telegram închisă',
      description: 'O colecție de videoclipuri și fotografii unde puteți admira cuplul nostru fără tabuuri sau pixeli.',
      button: 'Mai multe detalii', link: 'Arhivă', close: 'Închide', url: 'archive_ro.html'
    }
  };

  const content = copy[language];
  if (!content) return;

  const dismissedKey = 'tantraArchiveTeaserDismissed';
  const teaser = document.createElement('section');
  teaser.className = 'archive-teaser';
  teaser.hidden = true;
  teaser.setAttribute('role', 'dialog');
  teaser.setAttribute('aria-label', content.title);

  const kicker = document.createElement('div');
  kicker.className = 'archive-teaser-kicker';
  kicker.textContent = 'private archive';

  const title = document.createElement('h2');
  title.textContent = content.title;

  const description = document.createElement('p');
  description.textContent = content.description;

  const link = document.createElement('a');
  link.className = 'archive-teaser-link';
  link.href = content.url;
  link.textContent = content.button;

  const close = document.createElement('button');
  close.className = 'archive-teaser-close';
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', content.close);

  teaser.append(kicker, title, description, link, close);

  const trigger = document.createElement('button');
  trigger.className = 'archive-teaser-trigger';
  trigger.type = 'button';
  trigger.textContent = content.link;
  trigger.hidden = true;
  trigger.setAttribute('aria-label', content.title);

  document.body.append(teaser, trigger);

  const showTeaser = () => {
    teaser.hidden = false;
    trigger.hidden = true;
  };

  const hideTeaser = () => {
    teaser.hidden = true;
    trigger.hidden = false;
    sessionStorage.setItem(dismissedKey, '1');
  };

  close.addEventListener('click', hideTeaser);
  trigger.addEventListener('click', showTeaser);

  if (sessionStorage.getItem(dismissedKey) === '1') {
    trigger.hidden = false;
    return;
  }

  const revealAfterScroll = () => {
    if (window.scrollY < 240) return;
    showTeaser();
    window.removeEventListener('scroll', revealAfterScroll);
  };

  window.addEventListener('scroll', revealAfterScroll, { passive: true });
  revealAfterScroll();
})();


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
    preview.preload = 'auto';
    preview.muted = true;
    preview.playsInline = true;
    preview.pause();

    // Load and decode a visible frame from later in the clip for the thumbnail.
    const seekPreviewFrame = () => {
      if (!Number.isFinite(preview.duration) || preview.duration <= 0) return;
      const previewTime = Math.min(8, Math.max(0, preview.duration * 0.7));
      const stopOnFrame = () => {
        preview.pause();
        preview.removeEventListener('seeked', stopOnFrame);
      };
      preview.addEventListener('seeked', stopOnFrame);
      try {
        preview.currentTime = previewTime;
      } catch (_) {
        preview.removeEventListener('seeked', stopOnFrame);
      }
    };
    preview.addEventListener('loadedmetadata', seekPreviewFrame, { once: true });
    if (preview.readyState >= 1) seekPreviewFrame();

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
