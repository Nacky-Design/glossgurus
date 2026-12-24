import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { formatRussianText } from './src/typography.js';

const root = import.meta.dirname;
const home = resolve(root, 'index.html');

function formatHtmlText(html) {
  // Skip markup and raw script/style content. Only visible text nodes are formatted.
  return html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'"<>])+>|[^<]+/gi,
    part => part.startsWith('<') ? part : formatRussianText(part));
}

function renderServiceOptions(html) {
  return html.replace(/<!-- shared:(maintenance-(?:wash|care)-options|protection-(?:body|glass)-options) -->/g,
    (_, part) => readFileSync(resolve(root, 'templates', part + '.html'), 'utf8').trimStart());
}

const contacts = resolve(root, 'kontakty/index.html');
const studio = JSON.parse(readFileSync(resolve(root, 'content/studio.json'), 'utf8'));
const address = [studio.city, studio.street, studio.building].join(', ');
const routeLink = mode => 'https://yandex.ru/maps/?' + new URLSearchParams({ mode: 'routes', rtext: '~' + address, rtt: mode });
const mapWidget = 'https://yandex.ru/map-widget/v1/?' + new URLSearchParams({ mode: 'search', text: address, z: '17', scroll: 'false' });
const studioFields = {
  ...studio,
  telegramLink: 'https://t.me/' + studio.telegram,
  whatsappLink: 'https://wa.me/' + studio.phone.slice(1),
  routeCar: routeLink('auto'),
  routeTransit: routeLink('mt'),
  mapSearch: 'https://yandex.ru/maps/?' + new URLSearchParams({ text: address }),
  mapWidget,
};
const htmlEntities = { '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' };
const escapeHtml = value => String(value).replace(/[&"<>]/g, char => htmlEntities[char]);

const { services } = JSON.parse(readFileSync(resolve(root, 'content/services-candidate.json'), 'utf8'));
const servicePages = services
  .filter(service => service.path_is_live)
  .map(service => [service.id, resolve(root, '.' + service.planned_path, 'index.html')]);
const serviceIdByPage = new Map(servicePages.map(([id, page]) => [page, id]));

export default defineConfig({
  appType: 'mpa',
  plugins: [{
    name: 'glossgurus-service-editor',
    enforce: 'pre',
    load(id) {
      const suffix = '?picker-section';
      if (!id.endsWith(suffix)) return;
      const file = id.slice(0, -suffix.length);
      const html = readFileSync(file, 'utf8');
      const section = html.match(/<main\b[^>]*>[\s\S]*?(<section\b[\s\S]*?<\/section>)/i)?.[1];
      if (!section) this.error('Missing service editor section in ' + file);
      return 'export default ' + JSON.stringify(formatHtmlText(renderServiceOptions(section)));
    },
  }, {
    name: 'glossgurus-layout',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        const isHome = filename === home;
        const homePrefix = isHome ? '' : '%BASE_URL%';
        const hasShowcase = isHome || html.includes('<!-- shared:service-showcase -->');
        const page = renderServiceOptions(html).replace(/<!-- shared:(header|footer|quote) -->/g, (_, part) => {
          const template = readFileSync(resolve(root, 'templates', part + '.html'), 'utf8').trimStart().replaceAll('%%HOME%%', homePrefix);
          return part === 'footer' && hasShowcase ? template.replace('<!-- shared:service-showcase -->', '') : template;
        })
          .replace('<!-- shared:service-process -->', () => {
            const items = JSON.parse(readFileSync(resolve(root, 'content/service-process.json'), 'utf8'));
            const process = items[serviceIdByPage.get(filename)];
            if (!process) throw new Error('Missing service process in ' + filename);
            const steps = process.steps.map(step => `<li><h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p></li>`);
            const media = readFileSync(resolve(root, 'templates/service-process-media.html'), 'utf8').trimStart()
              .replace(/%%(\w+)%%/g, (_, field) => escapeHtml(process[field]));
            const fields = {
              title: escapeHtml(process.title),
              steps: steps.join('\n          '),
              media,
            };
            return readFileSync(resolve(root, 'templates/service-process.html'), 'utf8').trimStart()
              .replace(/%%(\w+)%%/g, (_, field) => fields[field]);
          })
          .replace('<!-- shared:service-showcase -->', () => readFileSync(resolve(root, 'templates/service-showcase.html'), 'utf8').trimStart())
          .replace(/<!-- shared:(carkviz-action|carkviz-dialog) -->/g, (_, part) => readFileSync(resolve(root, 'templates', part + '.html'), 'utf8').trimStart())
          .replaceAll('<!-- shared:picker -->', () => readFileSync(resolve(root, 'templates/picker.html'), 'utf8').trimStart())
          .replaceAll('%%NAV_PICKER%%', isHome ? '<a href="#services">Примерка</a>' : '<a href="%BASE_URL%podbor/?from=site" id="nav-picker" data-picker-origin>Подбор</a>')
          .replaceAll('%%NAV_STUDIO_LABEL%%', isHome ? 'О студии' : 'Студия')
          .replaceAll('%%NAV_FAQ%%', isHome ? '' : '<a href="%BASE_URL%#faq">Вопросы</a>')
          .replaceAll('%%NAV_BOOKING_LABEL%%', isHome ? 'Запросить расчёт' : 'Записаться')
          .replaceAll('%%CONTACTS_CURRENT%%', filename === contacts ? ' aria-current="page"' : '')
          .replace(/%%STUDIO_(\w+)%%/g, (_, field) => {
            if (!Object.hasOwn(studioFields, field)) throw new Error('Unknown studio field ' + field);
            return escapeHtml(studioFields[field]);
          });
        return filename.includes('/ui-kit/') ? page : formatHtmlText(page);
      },
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home,
        contacts,
        kit: resolve(root, 'ui-kit/index.html'),
        picker: resolve(root, 'podbor/index.html'),
        editor: resolve(root, 'podbor/editor.html'),
        ...Object.fromEntries(servicePages),
      },
    },
  },
});
