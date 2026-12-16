import test from 'node:test';
import assert from 'node:assert/strict';
import { formatRussianText } from '../src/typography.js';

test('keeps short Russian words, units and compounds together', () => {
  const text = 'Кузов и стёкла — рядом с BMW M4 CSL. До 30 км, строение 2, стр. 3. Детейлинг-уход.';
  assert.equal(formatRussianText(text),
    'Кузов и\u00a0стёкла\u00a0— рядом с\u00a0BMW\u00a0M4\u00a0CSL. До\u00a030\u00a0км, строение\u00a02, стр.\u00a03. Детейлинг‑уход.');
  assert.equal(formatRussianText('Как и на фото'), 'Как\u00a0и\u00a0на\u00a0фото');
  assert.equal(formatRussianText('Кузова цвет'), 'Кузова цвет');
});
