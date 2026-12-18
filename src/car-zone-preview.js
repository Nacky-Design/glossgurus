import '../styles/car-zone-preview.css';

const assetRoot = import.meta.env.BASE_URL + 'assets/car-zones/';

export const bodyZoneOpacity = .16;
export const detailZoneOpacity = .30;

export function createCarZonePreview(angle, zones) {
  const element = document.createElement('div');
  element.className = 'car-zone-preview';
  element.setAttribute('aria-hidden', 'true');

  const image = new Image(1280, 720);
  image.alt = '';
  image.src = assetRoot + angle + '.webp';
  element.append(image);

  const layers = new Map();
  for (const zone of zones) {
    const layer = document.createElement('span');
    layer.style.maskImage = `url("${assetRoot}${angle}-${zone}.webp")`;
    element.append(layer);
    layers.set(zone, layer);
  }

  return {
    element,
    show(zone, opacity) {
      layers.get(zone).style.opacity = opacity;
    },
  };
}
