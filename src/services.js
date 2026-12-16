import catalogue from '../content/services-candidate.json' with { type: 'json' };

import { formatRussianText } from './typography.js';

export const services = new Map(catalogue.services.map(service => [service.id, {
  ...service,
  title: formatRussianText(service.title),
  description_editorial: formatRussianText(service.description_editorial),
}]));
export const imageFiles = Object.fromEntries(
  catalogue.services.map(({ id }) => [id, import.meta.env.BASE_URL + 'assets/photos/' + id + '.webp']),
);

export function servicePageHref(service) {
  return service.path_is_live ? import.meta.env.BASE_URL + service.planned_path.slice(1) : undefined;
}
