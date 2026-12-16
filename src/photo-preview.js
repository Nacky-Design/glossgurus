const zones = {
  body: { color: '#782f44', strength: 75, mode: 'color' },
  glass: { color: '#1d2530', strength: 55, mode: 'multiply' },
  trim: { color: '#22262b', strength: 75, mode: 'multiply' },
};

export function initPhotoPreview(workshop, useBodyColor) {
  const find = selector => workshop.querySelector(selector);
  const canvas = find('canvas');
  const context = canvas.getContext('2d');
  const zone = find('.photo-preview-zone');
  const color = find('.photo-preview-color');
  const strength = find('.photo-preview-strength');
  const undo = find('.photo-preview-undo');
  const clear = find('.photo-preview-clear');
  const original = find('.photo-preview-original');
  const apply = find('.photo-preview-apply');
  let photo;
  let variations;
  let cursor;
  let showOriginal = false;

  function path(points) {
    context.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
  }

  function draw() {
    if (!photo || !context) return;
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    context.drawImage(photo, 0, 0, width, height);
    if (!showOriginal) {
      for (const [key, area] of Object.entries(variations)) {
        if (area.points.length < 3) continue;
        context.save();
        path(area.points);
        context.closePath();
        context.clip();
        context.globalCompositeOperation = zones[key].mode;
        context.globalAlpha = area.strength / 100;
        context.fillStyle = area.color;
        context.fillRect(0, 0, width, height);
        context.restore();
      }
      const { points } = variations[zone.value];
      if (points.length) {
        path(points);
        if (points.length > 2) context.closePath();
        context.lineWidth = 2;
        context.strokeStyle = 'white';
        context.stroke();
        for (const [x, y] of points) {
          context.beginPath();
          context.arc(x, y, 4, 0, Math.PI * 2);
          context.fillStyle = '#bf2617';
          context.fill();
          context.stroke();
        }
      }
      if (cursor) {
        context.beginPath();
        context.arc(cursor[0], cursor[1], 7, 0, Math.PI * 2);
        context.strokeStyle = 'white';
        context.stroke();
      }
    }
    undo.disabled = clear.disabled = variations[zone.value].points.length === 0;
    original.disabled = !Object.values(variations).some(area => area.points.length >= 3);
    apply.disabled = variations.body.points.length < 3;
    apply.hidden = zone.value !== 'body';
    original.setAttribute('aria-pressed', String(showOriginal));
    original.textContent = showOriginal ? 'Показать примерку' : 'Показать оригинал';
  }

  function syncTools() {
    color.value = variations[zone.value].color;
    strength.value = variations[zone.value].strength;
    showOriginal = false;
    draw();
  }

  function addPoint(point) {
    const points = variations[zone.value].points;
    if (points.length >= 40) return;
    points.push(point);
    showOriginal = false;
    draw();
  }

  canvas.addEventListener('click', event => {
    const rect = canvas.getBoundingClientRect();
    cursor = undefined;
    addPoint([(event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height]);
  });
  canvas.addEventListener('keydown', event => {
    const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (!Object.hasOwn(move, event.key) && event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    cursor ??= [canvas.width / 2, canvas.height / 2];
    if (event.key === 'Enter' || event.key === ' ') {
      addPoint([...cursor]);
      return;
    }
    const distance = event.shiftKey ? 18 : 4;
    const [dx, dy] = move[event.key];
    cursor = [Math.max(0, Math.min(canvas.width, cursor[0] + dx * distance)), Math.max(0, Math.min(canvas.height, cursor[1] + dy * distance))];
    draw();
  });
  canvas.addEventListener('blur', () => { cursor = undefined; draw(); });
  zone.addEventListener('change', syncTools);
  color.addEventListener('input', () => {
    variations[zone.value].color = color.value;
    showOriginal = false;
    draw();
  });
  strength.addEventListener('input', () => {
    variations[zone.value].strength = strength.valueAsNumber;
    showOriginal = false;
    draw();
  });
  undo.addEventListener('click', () => { variations[zone.value].points.pop(); syncTools(); });
  clear.addEventListener('click', () => { variations[zone.value].points.length = 0; syncTools(); });
  original.addEventListener('click', () => { showOriginal = !showOriginal; draw(); });
  apply.addEventListener('click', () => useBodyColor(variations.body.color));

  return image => {
    photo = image;
    workshop.hidden = !photo || !context;
    if (workshop.hidden) return;
    const scale = Math.min(1, 1000 / Math.max(photo.naturalWidth, photo.naturalHeight));
    canvas.width = Math.max(1, Math.round(photo.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(photo.naturalHeight * scale));
    variations = Object.fromEntries(Object.entries(zones).map(([key, config]) => [key, { ...config, points: [] }]));
    zone.value = 'body';
    cursor = undefined;
    syncTools();
  };
}
