import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const root = import.meta.dirname;
const home = resolve(root, 'index.html');
const { services } = JSON.parse(readFileSync(resolve(root, 'content/services-candidate.json'), 'utf8'));
const servicePages = services
  .filter(service => service.path_is_live)
  .map(service => [service.id, resolve(root, '.' + service.planned_path, 'index.html')]);

export default defineConfig({
  appType: 'mpa',
  plugins: [{
    name: 'glossgurus-layout',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        const homePrefix = filename === home ? '' : '%BASE_URL%';
        return html.replace(/<!-- shared:(header|footer|quote) -->/g, (_, part) =>
          readFileSync(resolve(root, 'templates', part + '.html'), 'utf8').trimStart().replaceAll('%%HOME%%', homePrefix))
          .replaceAll('<!-- shared:picker -->', () => readFileSync(resolve(root, 'templates/picker.html'), 'utf8').trimStart());
      },
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home,
        kit: resolve(root, 'ui-kit/index.html'),
        picker: resolve(root, 'podbor/index.html'),
        ...Object.fromEntries(servicePages),
      },
    },
  },
});
