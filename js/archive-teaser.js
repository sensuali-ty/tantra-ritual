// ===== PRIVATE ARCHIVE TEASER (consultation pages) =====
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
    }
  };
  const content = copy[language];
  if (!content) return;

  const dismissedKey = `tantraArchiveTeaserDismissed:${window.location.pathname}`;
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
    const firstTwoBlocks = Array.from(document.querySelectorAll('main > section')).slice(0, 2);
    const revealAt = firstTwoBlocks.length === 2
      ? firstTwoBlocks[1].offsetTop + firstTwoBlocks[1].offsetHeight
      : window.innerHeight * 2;

    if (window.scrollY < revealAt) return;
    showTeaser();
    window.removeEventListener('scroll', revealAfterScroll);
  };
  window.addEventListener('scroll', revealAfterScroll, { passive: true });
  revealAfterScroll();
})();
