const gallery = document.querySelector('#works');
const track = gallery.querySelector('#work-track');
const gesture = gallery.querySelector('.works-gesture');
const cursor = gallery.querySelector('.works-cursor');
const tabs = gallery.querySelector('.works-tabs');
const count = gallery.querySelector('#work-count');
const film = gallery.querySelector('#works-film-template');

const photoPath = import.meta.env.BASE_URL + 'assets/photos/';
const slides = [
  { title: 'Видео работ GlossGurus', src: film.content.querySelector('video').getAttribute('poster'), film: true },
  {
    title: 'Защита кузова',
    src: photoPath + 'gallery-car.webp',
    alt: 'Профиль графитового автомобиля в детейлинг-мастерской',
  },
  {
    title: 'Полировка кузова',
    src: photoPath + 'polish.webp',
    alt: 'Полировальная машинка на переднем крыле автомобиля',
  },
  {
    title: 'Химчистка салона',
    src: photoPath + 'interior-clean.webp',
    alt: 'Чистка обивки сиденья экстрактором',
  },
];

const controls = slides.map((slide, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.workSelect = index;
  button.setAttribute('aria-label', slide.title);
  button.addEventListener('click', () => moveTo(index + 1));
  tabs.append(button);
  return button;
});

const last = slides.length - 1;
const positions = [last, ...slides.map((_, index) => index), 0];
const frames = positions.map((index, position) => {
  const slide = slides[index];
  const frame = document.createElement('figure');
  frame.className = 'work-frame';
  const clone = position === 0 || position === positions.length - 1;
  if (clone) frame.setAttribute('aria-hidden', 'true');
  if (slide.film) frame.classList.add('work-frame--film');
  const content = document.createElement('div');
  content.className = 'work-frame-content';
  if (slide.film && !clone) {
    content.append(film.content.cloneNode(true));
  } else {
    const image = new Image();
    image.loading = 'lazy';
    image.fetchPriority = 'low';
    image.src = slide.src;
    image.draggable = false;
    image.alt = clone ? '' : 'Иллюстрация услуги. ' + slide.alt;
    content.append(image);
    if (!slide.film) {
      const title = document.createElement('figcaption');
      title.textContent = slide.title;
      content.append(title);
    }
  }
  frame.append(content);
  frame.addEventListener('click', event => {
    if (!event.target.closest('.works-player')) moveTo(position);
  });
  track.append(frame);
  return frame;
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let active = 1;
let destination = null;
let idle;
let updateFrame;
let animationFrame;
let drag;
let suppressClick = false;

function render(position) {
  active = position;
  const index = positions[position];
  frames.forEach((frame, frameIndex) => frame.toggleAttribute('data-active', frameIndex === position));
  controls.forEach((button, buttonIndex) => {
    if (buttonIndex === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}

function centeredOffset(position) {
  const frame = frames[position].getBoundingClientRect();
  const viewport = track.getBoundingClientRect();
  return track.scrollLeft + frame.left + frame.width / 2 - viewport.left - viewport.width / 2;
}

function cancelSettle() {
  cancelAnimationFrame(animationFrame);
  animationFrame = undefined;
  destination = null;
  track.removeAttribute('data-settling');
}

function normalizePosition() {
  if (active === 0) moveTo(slides.length, true);
  else if (active === positions.length - 1) moveTo(1, true);
}

function moveTo(position, instant = reducedMotion.matches) {
  if (!frames[position]) return;
  clearTimeout(idle);
  cancelSettle();
  const from = track.scrollLeft;
  const offset = centeredOffset(position);
  if (instant || Math.abs(offset - from) < 1) {
    track.scrollLeft = offset;
    render(position);
    if (!instant) normalizePosition();
    return;
  }

  destination = position;
  track.setAttribute('data-settling', '');
  const start = performance.now();
  const duration = Math.min(720, 360 + Math.abs(offset - from) * .28);
  function ease(time) {
    const progress = Math.min((time - start) / duration, 1);
    track.scrollLeft = from + (offset - from) * (1 - (1 - progress) ** 4);
    if (progress < 1) {
      animationFrame = requestAnimationFrame(ease);
    } else {
      cancelSettle();
      render(position);
      normalizePosition();
    }
  }
  animationFrame = requestAnimationFrame(ease);
}

function nearestFrame(target = track.scrollLeft) {
  return frames.reduce((nearest, frame, index) =>
    Math.abs(centeredOffset(index) - target) < Math.abs(centeredOffset(nearest) - target) ? index : nearest, active);
}

function updateFrameTones() {
  const viewport = track.getBoundingClientRect();
  const center = viewport.left + viewport.width / 2;
  for (const frame of frames) {
    const box = frame.getBoundingClientRect();
    const proximity = Math.max(0, 1 - Math.abs(box.left + box.width / 2 - center) / box.width);
    frame.style.setProperty('--frame-tone', String(.48 + .52 * proximity ** 1.4));
  }
}

track.addEventListener('scroll', () => {
  cancelAnimationFrame(updateFrame);
  updateFrame = requestAnimationFrame(() => {
    const position = nearestFrame();
    if (position !== active) render(position);
    updateFrameTones();
  });
  clearTimeout(idle);
  if (!drag && destination === null) idle = setTimeout(normalizePosition, 170);
}, { passive: true });

function step(delta) {
  let current = destination ?? active;
  if (current === 0 || current === positions.length - 1) {
    current = positions[current] + 1;
    moveTo(current, true);
  }
  moveTo(current + delta);
}

gallery.querySelectorAll('[data-work-step]').forEach((button) => {
  button.addEventListener('click', () => step(Number(button.dataset.workStep)));
});
track.addEventListener('keydown', (event) => {
  if (event.target !== track) return;
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  if (event.key === 'Home') moveTo(1);
  else if (event.key === 'End') moveTo(slides.length);
  else step(event.key === 'ArrowRight' ? 1 : -1);
});

finePointer.addEventListener('change', () => cursor.removeAttribute('data-visible'));

function positionCursor(event) {
  if (!finePointer.matches || event.pointerType !== 'mouse') return;
  if (!drag && event.target.closest('.works-player')) {
    cursor.removeAttribute('data-visible');
    return;
  }
  cursor.style.setProperty('--cursor-x', event.clientX + 'px');
  cursor.style.setProperty('--cursor-y', event.clientY + 'px');
  cursor.toggleAttribute('data-visible', true);
}

gesture.addEventListener('pointerenter', positionCursor);
gesture.addEventListener('pointerleave', () => {
  if (!drag) cursor.removeAttribute('data-visible');
});
gesture.addEventListener('pointerdown', (event) => {
  if (!finePointer.matches || event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('.works-player')) return;
  clearTimeout(idle);
  cancelSettle();
  const start = nearestFrame();
  drag = {
    id: event.pointerId, x: event.clientX, lastX: event.clientX,
    left: track.scrollLeft, time: event.timeStamp, velocity: 0, moved: false, start,
  };
  positionCursor(event);
  gesture.setAttribute('data-pressed', '');
  cursor.setAttribute('data-grabbing', '');
  frames[start].setAttribute('data-grabbed', '');
});
gesture.addEventListener('pointermove', (event) => {
  positionCursor(event);
  if (!drag || drag.id !== event.pointerId) return;
  const distance = drag.x - event.clientX;
  if (!drag.moved && Math.abs(distance) < 5) return;
  if (!drag.moved) {
    drag.moved = true;
    gesture.setPointerCapture(event.pointerId);
    track.setAttribute('data-dragging', '');
  }
  const elapsed = Math.max(event.timeStamp - drag.time, 1);
  drag.velocity = drag.velocity * .6 + ((drag.lastX - event.clientX) / elapsed) * .4;
  drag.lastX = event.clientX;
  drag.time = event.timeStamp;
  track.scrollLeft = drag.left + distance;
});
function endDrag(event) {
  if (!drag || drag.id !== event.pointerId) return;
  const released = drag;
  drag = null;
  gesture.removeAttribute('data-pressed');
  cursor.removeAttribute('data-grabbing');
  frames[released.start].removeAttribute('data-grabbed');
  if (!gesture.matches(':hover')) cursor.removeAttribute('data-visible');
  if (!released.moved) return;
  if (gesture.hasPointerCapture(event.pointerId)) gesture.releasePointerCapture(event.pointerId);
  suppressClick = true;
  setTimeout(() => { suppressClick = false; }, 0);

  const distance = released.x - event.clientX;
  const velocity = event.timeStamp - released.time < 90 ? released.velocity : 0;
  const projection = Math.max(-220, Math.min(220, velocity * 145));
  let position = nearestFrame(track.scrollLeft + projection);
  if (position === released.start && Math.abs(distance) > track.clientWidth * .1) {
    position = Math.max(0, Math.min(positions.length - 1, position + Math.sign(distance)));
  }
  moveTo(position);
  track.removeAttribute('data-dragging');
}
window.addEventListener('pointerup', endDrag);
gesture.addEventListener('pointercancel', endDrag);
track.addEventListener('click', (event) => {
  if (suppressClick) event.stopImmediatePropagation();
}, true);

new ResizeObserver(() => {
  if (!track.clientWidth) {
    cursor.removeAttribute('data-visible');
    return;
  }
  moveTo(positions[active] + 1, true);
  updateFrameTones();
}).observe(track);
moveTo(1, true);
updateFrameTones();
