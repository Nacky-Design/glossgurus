export function initWorksVideo() {
  const works = document.querySelector('#works');
  const intro = document.querySelector('.intro');
  const film = works.querySelector('#works-film');
  if (!film) return;
  const slide = film.closest('.work-frame');
  const video = film.querySelector('video');
  if (matchMedia('(max-width: 900px)').matches) {
    const compactSource = document.createElement('source');
    compactSource.src = import.meta.env.BASE_URL + 'assets/works/glossgurus-mobile.mp4';
    compactSource.type = 'video/mp4';
    video.prepend(compactSource);
    video.load();
  }
  const fallbackSource = video.querySelector('source[src]:last-of-type');
  if (!video.hasAttribute('src') && !fallbackSource) return;

  const playButton = film.querySelector('[data-film-play]');
  const playIcon = playButton.querySelector('[data-film-play-icon]');
  const pauseIcon = playButton.querySelector('[data-film-pause-icon]');
  const seekButtons = film.querySelectorAll('[data-film-seek]');
  const soundButton = film.querySelector('[data-film-sound]');
  const progress = film.querySelector('.works-player-progress');
  const time = film.querySelector('.works-player-time');
  let inView = false;
  let pausedByUser = false;
  let viewportFrame;

  function play() {
    video.play().catch(() => updatePlayButton());
  }

  function updatePlayButton() {
    const paused = video.paused || video.ended;
    playButton.setAttribute('aria-label', paused ? 'Воспроизвести' : 'Пауза');
    playIcon.toggleAttribute('hidden', !paused);
    pauseIcon.toggleAttribute('hidden', paused);
  }

  function syncPlayback() {
    if (!inView || !slide.hasAttribute('data-active') || document.hidden || !intro.hidden) video.pause();
    else if (!pausedByUser && video.paused) play();
  }

  function syncViewport() {
    viewportFrame = undefined;
    const { top, bottom, height } = slide.getBoundingClientRect();
    if (!height) return;

    const viewport = window.innerHeight;
    const distance = Math.min(height * .88, viewport * .56);
    const opening = Math.max(0, Math.min(1, (viewport - top) / distance));
    film.style.setProperty('--works-opening', opening * opening * (3 - 2 * opening));

    // Separate entry and exit thresholds keep playback stable near the viewport edge.
    const visible = Math.min(bottom, viewport) - Math.max(top, 0);
    const threshold = Math.min(height, viewport) * (inView ? .24 : .45);
    const visibleEnough = visible >= threshold;
    if (visibleEnough === inView) {
      if (visible <= 0 && !video.paused) video.pause();
      return;
    }
    inView = visibleEnough;
    if (!inView) pausedByUser = false;
    syncPlayback();
  }

  function scheduleViewportSync() {
    if (viewportFrame === undefined) viewportFrame = requestAnimationFrame(syncViewport);
  }

  function formatTime(elapsed) {
    const seconds = Math.floor(elapsed);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function updatePosition() {
    const duration = video.duration;
    const seekable = Number.isFinite(duration) && duration > 0;
    progress.disabled = !seekable;
    for (const button of seekButtons) button.disabled = !seekable;
    if (!seekable) return;
    progress.max = duration;
    progress.value = video.currentTime;
    time.textContent = formatTime(video.currentTime);
    progress.setAttribute('aria-valuetext', `${time.textContent} из ${formatTime(duration)}`);
  }

  function seek(position) {
    if (!Number.isFinite(video.duration)) return;
    video.currentTime = Math.max(0, Math.min(video.duration, position));
    updatePosition();
  }

  for (const button of seekButtons) button.addEventListener('click', () => seek(video.currentTime + Number(button.dataset.filmSeek)));
  progress.addEventListener('input', () => seek(progress.valueAsNumber));
  soundButton.addEventListener('click', () => { video.muted = !video.muted; });
  video.addEventListener('volumechange', () => {
    soundButton.setAttribute('aria-label', video.muted ? 'Включить звук' : 'Выключить звук');
    soundButton.querySelector('[data-film-audible]').toggleAttribute('hidden', video.muted);
    soundButton.querySelector('[data-film-muted]').toggleAttribute('hidden', !video.muted);
  });
  playButton.addEventListener('click', () => {
    pausedByUser = !video.paused && !video.ended;
    if (pausedByUser) video.pause();
    else play();
  });
  for (const event of ['play', 'pause', 'ended']) video.addEventListener(event, updatePlayButton);
  for (const event of ['durationchange', 'timeupdate', 'seeked']) video.addEventListener(event, updatePosition);
  function showPhotoFallback() {
    if (slide.hasAttribute('data-active')) works.querySelector('[data-work-select="1"]').click();
  }
  video.addEventListener('error', showPhotoFallback);
  fallbackSource?.addEventListener('error', showPhotoFallback);

  window.addEventListener('scroll', scheduleViewportSync, { passive: true });
  window.addEventListener('resize', scheduleViewportSync);
  document.addEventListener('visibilitychange', syncPlayback);
  intro.addEventListener('introcomplete', syncPlayback, { once: true });
  document.fonts.ready.then(scheduleViewportSync);
  new MutationObserver(() => {
    film.inert = !slide.hasAttribute('data-active');
    syncPlayback();
  }).observe(slide, { attributes: true, attributeFilter: ['data-active'] });
  scheduleViewportSync();
}
