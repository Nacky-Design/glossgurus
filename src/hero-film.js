const compact = matchMedia('(max-width: 700px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export function initHeroFilm(hero) {
  const video = hero.querySelector('.hero-film');
  const toggle = hero.querySelector('.hero-film-toggle');
  const intro = document.querySelector('.intro');
  const connection = navigator.connection;
  const sources = [];
  let inView = false;
  let userPaused = false;
  let failed = false;

  function updateButton() {
    const playing = !video.paused;
    toggle.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', playing ? 'Поставить видео на паузу' : 'Воспроизвести видео');
  }

  function showPoster() {
    hero.removeAttribute('data-film-visible');
  }

  function mediaFailed() {
    failed = true;
    toggle.hidden = true;
    video.pause();
    showPoster();
  }

  function loadFilm() {
    const name = compact.matches ? 'm4-film-small' : 'm4-film';
    for (const [extension, type] of [['webm', 'video/webm; codecs="vp9"'], ['mp4', 'video/mp4']]) {
      const source = document.createElement('source');
      source.src = `/assets/hero/${name}.${extension}`;
      source.type = type;
      sources.push(source);
    }
    sources.at(-1).addEventListener('error', mediaFailed, { once: true });
    video.append(...sources);
  }

  function syncPlayback() {
    const allowMotion = !reducedMotion.matches && !connection?.saveData;
    toggle.hidden = !allowMotion || failed || sources.length === 0;
    if (!allowMotion) showPoster();
    if (!allowMotion || failed || !inView || document.hidden || !intro.hidden || userPaused) {
      video.pause();
      updateButton();
      return;
    }

    if (sources.length === 0) loadFilm();
    toggle.hidden = false;
    if (!video.paused) return;
    video.play().catch(error => {
      if (error.name === 'NotAllowedError') userPaused = true;
      else if (error.name !== 'AbortError') mediaFailed();
      updateButton();
    });
  }

  toggle.addEventListener('click', () => {
    userPaused = !video.paused;
    syncPlayback();
  });
  video.addEventListener('playing', () => hero.setAttribute('data-film-visible', ''));
  video.addEventListener('play', updateButton);
  video.addEventListener('pause', updateButton);
  video.addEventListener('error', mediaFailed);
  intro.addEventListener('introcomplete', syncPlayback);
  window.addEventListener('pageshow', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
  connection?.addEventListener('change', syncPlayback);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .15;
      syncPlayback();
    }, { threshold: .15 }).observe(hero);
  } else {
    inView = true;
    syncPlayback();
  }
}
