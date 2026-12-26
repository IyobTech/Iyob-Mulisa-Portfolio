(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const translations = window.PORTFOLIO_TRANSLATIONS || {};
  let currentLanguage = localStorage.getItem('iyob-language') || 'en';
  if (!translations[currentLanguage]) currentLanguage = 'en';

  function applyLanguage(language) {
    const dictionary = translations[language] || translations.en;
    currentLanguage = language;
    document.documentElement.lang = language === 'am' ? 'am' : language === 'om' ? 'om' : 'en';
    document.documentElement.dir = 'ltr';
    $$('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    $$('.lang-btn').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    localStorage.setItem('iyob-language', language);
  }
  $$('.lang-btn').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
  applyLanguage(currentLanguage);

  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  function closeMenu() {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  });
  $$('#mainNav a').forEach(link => link.addEventListener('click', closeMenu));

  const musicPanel = $('#musicPanel');
  const musicToggle = $('#musicToggle');
  function setMusicPanel(open) {
    musicPanel.classList.toggle('open', open);
    musicPanel.setAttribute('aria-hidden', String(!open));
  }
  musicToggle.addEventListener('click', () => setMusicPanel(!musicPanel.classList.contains('open')));
  $('#musicClose').addEventListener('click', () => setMusicPanel(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      setMusicPanel(false);
      $('#lightbox').classList.remove('open');
      $('#lightbox').setAttribute('aria-hidden', 'true');
    }
  });

  const lightbox = $('#lightbox');
  $$('.gallery-tile').forEach(tile => tile.addEventListener('click', () => {
    const file = tile.dataset.gallery;
    const title = tile.querySelector('b')?.textContent || 'Original photograph';
    const image = new Image();
    image.onload = () => {
      const content = $('.lightbox-content');
      content.innerHTML = '';
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = title;
      img.style.cssText = 'max-width:min(80vw,900px);max-height:72vh;object-fit:contain;display:block;margin:auto';
      const caption = document.createElement('p');
      caption.textContent = title;
      content.append(img, caption);
    };
    image.onerror = () => {
      $('#lightboxTitle').textContent = title;
      $('.lightbox-content').innerHTML = '<span>IMAGE SLOT</span><h3 id="lightboxTitle"></h3><p></p>';
      $('#lightboxTitle').textContent = title;
      $('.lightbox-content p').textContent = (translations[currentLanguage] || translations.en).lightboxText || 'Add the original image to assets/images to display it here.';
    };
    image.src = './assets/images/' + file;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }));
  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: .12});
  $$('.reveal').forEach(element => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      $$('#mainNav a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + id));
    });
  }, {rootMargin: '-35% 0px -55% 0px'});
  $$('main section[id]').forEach(section => sectionObserver.observe(section));

  // A portrait is displayed only when the original user-provided file exists.
  const portrait = $('#heroPortrait');
  const portraitImage = new Image();
  portraitImage.onload = () => {
    portrait.innerHTML = '';
    portrait.style.background = 'none';
    portrait.style.border = '0';
    const img = document.createElement('img');
    img.src = portraitImage.src;
    img.alt = 'Portrait of Iyob Mulisa';
    img.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
    portrait.append(img);
  };
  portraitImage.src = './assets/images/iyob-portrait.jpg';
})();