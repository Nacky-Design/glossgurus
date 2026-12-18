const shadeFiles = new Map([
  ['#e0e0db', 'pearl'],
  ['#4b5056', 'graphite'],
  ['#254b43', 'pine'],
  ['#4f425c', 'plum'],
  ['#782f44', 'burgundy'],
  ['#254765', 'indigo'],
]);

export function initVinylPreview(vinyl) {
  const image = vinyl.querySelector('.vinyl-frame img');
  const caption = vinyl.querySelector('.service-media-caption');
  const result = vinyl.querySelector('.vinyl-result');
  const status = vinyl.querySelector('.vinyl-preview-status');
  const previewLink = vinyl.querySelector('.vinyl-preview-link');
  const original = { url: image.getAttribute('src'), alt: image.alt };
  let revision = 0;

  function showStatus(message) {
    status.textContent = message;
    status.hidden = !message;
    caption.hidden = result.hidden && status.hidden;
  }

  function showPhoto({ url, alt, label = '' }, message = '') {
    if (image.getAttribute('src') !== url) image.src = url;
    image.alt = alt;
    result.textContent = label;
    result.hidden = !label;
    previewLink.hidden = !label;
    showStatus(message);
  }

  return async ({ color, colorName, finish, finishName, unknownColor }) => {
    const request = ++revision;
    if (color === 'custom') {
      showPhoto(original, 'На фото автомобиль до оклейки. Ваш оттенок передадим мастеру.');
      return;
    }
    if (unknownColor || (color && !shadeFiles.has(color))) {
      showPhoto(original, 'Для сохранённого цвета нет фото. Выберите оттенок из палитры или укажите свой.');
      return;
    }
    if (!color && !finish) {
      showPhoto(original);
      return;
    }

    const shade = shadeFiles.get(color) ?? 'pearl';
    const surface = finish || 'gloss';
    const label = [colorName || 'Жемчуг', finishName || 'Глянец'].join(' · ');
    const url = import.meta.env.BASE_URL + `assets/vinyl/${shade}-${surface}.webp`;
    previewLink.hidden = true;
    if (image.getAttribute('src') !== url) {
      showStatus(`Загружаем фото: ${label}.`);
      const next = new Image();
      next.src = url;
      try {
        await next.decode();
      } catch {
        if (request === revision) showPhoto(original, 'Фото выбранного варианта недоступно. Показываем автомобиль до оклейки.');
        return;
      }
    }
    if (request === revision) showPhoto({ url, alt: `BMW M4 в студии, ${label}`, label });
  };
}
