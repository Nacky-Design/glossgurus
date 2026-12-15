const compact = matchMedia('(max-width: 700px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export function initHeroFilm(hero) {
  const video = hero.querySelector('.hero-film');
  const intro = document.querySelector('.intro');
  const connection = navigator.connection;
  let inView = false;
  let failed = false;

  function showPoster() {
    hero.removeAttribute('data-film-visible');
  }

  function mediaFailed() {
    failed = true;
    video.pause();
    showPoster();
  }

  function loadFilm() {
    const sources = [];
    const name = compact.matches ? 'm4-film-small' : 'm4-film';
    for (const [extension, type] of [['webm', 'video/webm; codecs="vp9"'], ['mp4', 'video/mp4']]) {
      const source = document.createElement('source');
      source.src = `${import.meta.env.BASE_URL}assets/hero/${name}.${extension}`;
      source.type = type;
      sources.push(source);
    }
    sources.at(-1).addEventListener('error', mediaFailed, { once: true });
    video.append(...sources);
  }

  function syncPlayback() {
    const allowMotion = !reducedMotion.matches && !connection?.saveData;
    if (!allowMotion) showPoster();
    if (!allowMotion || failed || !inView || document.hidden || !intro.hidden) {
      video.pause();
      return;
    }

    if (video.childElementCount === 0) loadFilm();
    if (!video.paused) return;
    video.play().catch(error => {
      if (error.name !== 'AbortError') mediaFailed();
    });
  }

  video.addEventListener('playing', () => hero.setAttribute('data-film-visible', ''));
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
