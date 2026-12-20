const compact = matchMedia('(max-width: 700px), (max-width: 1000px) and (pointer: coarse)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const formats = { mp4: 'video/mp4', webm: 'video/webm; codecs="vp9"' };

function filmName() {
  return compact.matches ? 'm4-film-mobile' : 'm4-film';
}

function fillFrameEdge(video, edge) {
  const context = edge.getContext('2d');
  if (!context) return;

  function paint() {
    const width = edge.clientWidth;
    const height = edge.clientHeight;
    if (!width || !height || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;

    const scale = Math.max(width / video.videoWidth, video.clientHeight / video.videoHeight);
    const sourceWidth = width / scale;
    const sourceHeight = height / scale;
    if (edge.width !== width || edge.height !== height) {
      edge.width = width;
      edge.height = height;
    }
    // Mirror the pixels at the top of the visible frame into the space behind the header.
    context.setTransform(1, 0, 0, -1, 0, height);
    context.drawImage(video, (video.videoWidth - sourceWidth) / 2, 0, sourceWidth, sourceHeight, 0, 0, width, height);
  }

  if ('requestVideoFrameCallback' in video) {
    function frame() {
      paint();
      video.requestVideoFrameCallback(frame);
    }
    video.requestVideoFrameCallback(frame);
  } else {
    video.addEventListener('timeupdate', paint);
  }
  new ResizeObserver(paint).observe(edge);
}

export function initHeroFilm(hero) {
  const video = hero.querySelector('.hero-film');
  fillFrameEdge(video, hero.querySelector('.hero-frame-edge'));
  const intro = document.querySelector('.intro');
  const connection = navigator.connection;
  let inView = false;
  let filmUnavailable = false;
  let loadedFilm;

  function mediaFailed() {
    filmUnavailable = true;
    video.pause();
    hero.removeAttribute('data-film-visible');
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
    filmUnavailable = false;
    loadedFilm = name;
    hero.removeAttribute('data-film-visible');
    video.preload = 'auto';
    video.replaceChildren(...sources);
    video.load();
  }

  function playFilm() {
    video.muted = true;
    const name = loadedFilm;
    video.play().catch(error => {
      if (error.name === 'AbortError' || name !== loadedFilm) return;
      if (error.name === 'NotAllowedError') {
        hero.removeAttribute('data-film-visible');
      } else {
        mediaFailed();
      }
    });
  }

  function syncPlayback() {
    const allowMotion = !reducedMotion.matches && !connection?.saveData;
    if (!allowMotion) hero.removeAttribute('data-film-visible');
    if (!allowMotion || !inView || document.hidden) {
      video.pause();
      return;
    }

    const name = filmName();
    if (loadedFilm !== name) loadFilm(name);
    if (intro.hidden && video.paused && !filmUnavailable) playFilm();
  }

  video.addEventListener('playing', () => hero.setAttribute('data-film-visible', ''));
  video.addEventListener('error', mediaFailed);
  intro.addEventListener('introcomplete', syncPlayback);
  window.addEventListener('pageshow', syncPlayback);
  window.addEventListener('online', () => {
    if (!filmUnavailable) return;
    loadedFilm = undefined;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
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
