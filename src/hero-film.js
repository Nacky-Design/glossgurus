const compact = matchMedia('(max-width: 700px), (max-width: 1000px) and (pointer: coarse)');
const portrait = matchMedia('(max-width: 700px) and (orientation: portrait)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const formats = { mp4: 'video/mp4', webm: 'video/webm; codecs="vp9"' };

function filmName() {
  if (portrait.matches) return 'm4-film-portrait';
  return compact.matches ? 'm4-film-mobile' : 'm4-film';
}

export function initHeroFilm(hero) {
  const video = hero.querySelector('.hero-film');
  const playButton = hero.querySelector('.hero-play');
  const intro = document.querySelector('.intro');
  const connection = navigator.connection;
  let inView = false;
  let startedByUser = false;
  let waitingForTap = false;
  let reloadRequired = false;
  let playButtonTimer;
  let loadedFilm;

  function offerPlay() {
    clearTimeout(playButtonTimer);
    playButton.hidden = false;
  }

  function mediaFailed() {
    reloadRequired = true;
    waitingForTap = true;
    video.pause();
    hero.removeAttribute('data-film-visible');
    playButton.textContent = 'Повторить запуск';
    offerPlay();
  }

  function loadFilm(name) {
    const extensions = compact.matches ? ['mp4', 'webm'] : ['webm', 'mp4'];
    const sources = extensions.map(extension => {
      const source = document.createElement('source');
      source.src = `${import.meta.env.BASE_URL}assets/hero/${name}.${extension}`;
      source.type = formats[extension];
      return source;
    });
    sources.at(-1).addEventListener('error', mediaFailed, { once: true });
    loadedFilm = name;
    hero.removeAttribute('data-film-visible');
    video.preload = compact.matches ? 'auto' : 'none';
    video.replaceChildren(...sources);
    video.load();
  }

  function playFilm() {
    video.muted = true;
    clearTimeout(playButtonTimer);
    playButtonTimer = setTimeout(offerPlay, 3000);
    video.play().catch(error => {
      if (error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') {
        waitingForTap = true;
        offerPlay();
      } else {
        mediaFailed();
      }
    });
  }

  function syncPlayback() {
    const allowMotion = startedByUser || (!reducedMotion.matches && !connection?.saveData);
    if (!allowMotion) {
      hero.removeAttribute('data-film-visible');
      offerPlay();
    }
    if (!allowMotion || waitingForTap || !inView || document.hidden) {
      clearTimeout(playButtonTimer);
      video.pause();
      return;
    }

    const name = filmName();
    if (loadedFilm !== name && (compact.matches || intro.hidden)) loadFilm(name);
    if (intro.hidden && video.paused) playFilm();
  }

  playButton.addEventListener('click', () => {
    startedByUser = true;
    waitingForTap = false;
    const name = filmName();
    if (reloadRequired || loadedFilm !== name) {
      reloadRequired = false;
      loadFilm(name);
    }
    playFilm();
  });
  video.addEventListener('playing', () => {
    clearTimeout(playButtonTimer);
    playButton.hidden = true;
    hero.setAttribute('data-film-visible', '');
  });
  video.addEventListener('error', mediaFailed);
  intro.addEventListener('introcomplete', syncPlayback);
  window.addEventListener('pageshow', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  portrait.addEventListener('change', syncPlayback);
  compact.addEventListener('change', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
  connection?.addEventListener('change', syncPlayback);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .15;
      syncPlayback();
    }, { threshold: .15 }).observe(hero.querySelector('.hero-frame'));
  } else {
    inView = true;
    syncPlayback();
  }
}
