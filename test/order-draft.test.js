import assert from 'node:assert/strict';
import test from 'node:test';
import { OrderDraft, serviceIds } from '../src/domain/order-draft.js';

const mockServiceIds = [
  'body-wrap', 'restyle', 'tint', 'glass-protection', 'wash', 'interior-clean',
  'polish', 'interior-film', 'dechrome', 'care',
];
const work = (procedureId, ...partIds) => ({ procedureId, partIds });

function add(order, serviceId, composition, config) {
  order.openService(serviceId);
  order.stage({ composition, ...config });
  return order.commit();
}

test('a serialized draft retains the vehicle, selections and item numbering after removal', () => {
  const order = new OrderDraft('restored', { brand: 'BMW', model: 'X5' });
  const tint = add(order, 'tint', [work('tint', 'rear-glass')]);
  const polish = add(order, 'polish', [work('polish', 'body')]);
  order.remove(polish.itemId);

  const restored = OrderDraft.restore(JSON.parse(JSON.stringify(order.draft)));
  assert.deepEqual(restored.draft, order.draft);
  assert.equal(restored.draft.items[0].itemId, tint.itemId);
  const wash = add(restored, 'wash', [work('wash', 'body')]);
  assert.notEqual(wash.itemId, polish.itemId);
  assert(restored.restoreItem(polish, 0));
  assert.equal(restored.draft.items.at(-1).itemId, polish.itemId);
  assert.equal(restored.draft.items.at(-1).priceState, 'manual');
  restored.remove(polish.itemId);
  restored.changeVehicle({ brand: 'Volvo', model: 'XC60' });
  assert(restored.restoreItem(polish, 0));
  assert.equal(restored.draft.items.at(-1).priceState, 'stale');
});

test('accepts exactly the ten services and keeps new work manual', () => {
  const order = new OrderDraft('test-draft');
  assert.equal(order.draft.schemaVersion, 3);
  assert.deepEqual(serviceIds, mockServiceIds);
  for (const id of mockServiceIds) {
    const line = add(order, id, [work(`test-${id}`, `zone-${id}`)]);
    assert.equal(line.serviceId, id);
    assert.equal(line.priceState, 'manual');
  }
  assert.equal(order.draft.items.length, 10);
  assert.equal(order.draft.revision, 10);
  assert.throws(() => order.openService('wheel-color'), /Unknown service/);
});

test('opening, preview, staging and dismissal leave the draft untouched', () => {
  const order = new OrderDraft('test-draft');
  const initial = order.draft;
  order.openService('restyle');
  assert.equal(order.selection.stagedChoice, null);
  order.preview({ swatch: 'graphite' });
  order.stage({ composition: [work('test-film', 'test-door')], options: { finish: 'satin' } });
  order.closeService();
  assert.equal(order.selection, null);
  assert.equal(order.draft, initial);
  assert.throws(() => order.commit(), /Open a service/);
});

test('preview tint and a clear-only staged choice create no line', () => {
  const order = new OrderDraft('test-draft');
  order.openService('tint');
  order.preview({ shade: '20', view: 'evening' });
  assert.throws(() => order.commit(), /Select a procedure/);
  order.stage({ composition: [], options: { front: 'clear', rear: 'clear' } });
  assert.throws(() => order.commit(), /Select a procedure/);
  assert.equal(order.draft.items.length, 0);
  assert.equal(order.draft.revision, 0);
});

test('normalizes parts and matches the same work between two service entry points', () => {
  const order = new OrderDraft('test-draft');
  const first = add(order, 'body-wrap', [work('test-lamp-film', 'lamp-right', 'lamp-left'), work('test-lamp-film', 'lamp-right')]);
  assert.deepEqual(first.composition, [work('test-lamp-film', 'lamp-left', 'lamp-right')]);
  const repeated = add(order, 'glass-protection', [work('test-lamp-film', 'lamp-left', 'lamp-right')]);
  assert.equal(repeated, first);
  assert.equal(order.draft.revision, 1);
  order.edit(first.itemId, 'glass-protection');
  assert.deepEqual(order.selection.stagedChoice.composition, first.composition);
  order.stage({ composition: repeated.composition, options: { finish: 'test-finish' } });
  const edited = order.commit();
  assert.equal(edited.itemId, first.itemId);
  assert.equal(edited.serviceId, 'body-wrap');
  assert.equal(add(order, 'glass-protection', edited.composition), edited);
  assert.equal(order.draft.items.length, 1);
  assert.equal(order.draft.revision, 2);
});

test('included work uses the covering item and preserves its full scope', () => {
  const order = new OrderDraft('test-draft');
  const first = add(order, 'body-wrap', [work('test-film', 'lamp-left', 'lamp-right'), work('test-bumper-film', 'bumper')]);
  const included = add(order, 'glass-protection', [work('test-film', 'lamp-left')], { options: { finish: 'other' } });
  assert.equal(included, first);
  assert.equal(order.draft.items.length, 1);
  assert.equal(order.draft.revision, 1);
});

test('partial overlap and distinct work on the same part retain both items for review', () => {
  const order = new OrderDraft('test-draft');
  const first = add(order, 'body-wrap', [work('test-film', 'door-left', 'door-right')]);
  const second = add(order, 'restyle', [work('test-film', 'door-right', 'roof')]);
  const unrelated = add(order, 'wash', [work('test-wash', 'wheel')]);
  assert.notEqual(second.itemId, first.itemId);
  assert.deepEqual(order.draft.items.map(item => item.selectionState), ['needs-review', 'needs-review', 'committed']);
  order.remove(second.itemId);
  assert.equal(order.draft.items[0].selectionState, 'committed');
  const different = add(order, 'care', [work('test-clean', 'wheel')]);
  assert.notEqual(different.itemId, unrelated.itemId);
  assert.deepEqual(order.draft.items.map(item => item.selectionState), ['committed', 'needs-review', 'needs-review']);
});

test('scope replacement needs confirmation and cannot overwrite a different item', () => {
  const order = new OrderDraft('test-draft');
  const full = add(order, 'dechrome', [work('test-trim', 'door', 'grille')], { options: { mode: 'full' } });
  const separate = add(order, 'polish', [work('test-polish', 'bonnet')]);
  order.edit(full.itemId);
  order.stage({ composition: full.composition, options: { mode: 'selected-parts' } });
  assert.throws(() => order.commit(), /Confirm replacement/);
  order.stage({ composition: [work('test-trim', 'grille')] });
  assert.throws(() => order.commit(), /Confirm replacement/);
  assert.equal(order.draft.items[0], full);
  const updated = order.commit({ replaceScope: true });
  assert.equal(updated.itemId, full.itemId);
  assert.deepEqual(updated.composition, [work('test-trim', 'grille')]);
  order.stage({ composition: separate.composition });
  assert.throws(() => order.commit({ replaceScope: true }), /already belongs/);
  assert.deepEqual(order.draft.items, [updated, separate]);
});

test('removing an edited item clears its selection and leaves other lines and vehicle intact', () => {
  const order = new OrderDraft('test-draft', { brand: 'Example' });
  const first = add(order, 'dechrome', [work('test-trim', 'grille')]);
  const second = add(order, 'tint', [work('test-tint', 'rear-window')]);
  order.edit(first.itemId, 'restyle');
  order.preview({ showTrim: true });
  const { vehicle } = order.draft;
  assert.equal(order.remove(first.itemId), true);
  assert.equal(order.remove(first.itemId), false);
  assert.equal(order.selection, null);
  assert.throws(() => order.commit(), /Open a service/);
  order.openService('dechrome');
  assert.equal(order.selection.stagedChoice, null);
  assert.deepEqual(order.draft.items, [second]);
  assert.equal(order.draft.vehicle, vehicle);
});

test('vehicle changes invalidate dependent estimates while preserving selections', () => {
  const order = new OrderDraft('test-draft', { brand: 'Example', model: 'A' });
  const independent = add(order, 'care', [work('test-care', 'test-seat')], { vehicleDependent: false });
  const dependent = add(order, 'tint', [work('test-tint', 'test-window')], { options: { shade: '35' } });
  assert.equal(order.changeVehicle({ brand: ' Example ', model: 'A' }), false);
  assert.equal(order.changeVehicle({ brand: 'Example', model: 'B' }), true);
  assert.equal(order.draft.vehicle.priceContextRevision, 1);
  assert.equal(order.draft.items[0], independent);
  assert.deepEqual(order.draft.items[1], { ...dependent, priceState: 'stale', selectionState: 'needs-review' });
});

test('local snapshots capture only the committed revision and are deeply immutable', () => {
  const order = new OrderDraft('test-draft', { model: 'A' });
  const options = { samples: ['a'] };
  const composition = [work('test-film', 'test-door')];
  const line = add(order, 'restyle', composition, { options });
  options.samples.push('b');
  composition[0].partIds.push('test-roof');
  order.preview({ swatch: 'graphite' });
  const snapshot = order.requestSubmission('test-request');
  assert.deepEqual(snapshot, order.requestSubmission('test-request'));
  assert.equal(snapshot.clientRequestId, 'test-request');
  assert.equal(Object.hasOwn(snapshot, 'previewChoice'), false);
  assert.equal(snapshot.revision, order.draft.revision);
  assert.deepEqual(snapshot.items[0].options, { samples: ['a'] });
  assert.deepEqual(snapshot.items[0].composition, [work('test-film', 'test-door')]);
  assert.throws(() => snapshot.items[0].options.samples.push('x'), TypeError);
  assert.throws(() => snapshot.items[0].composition[0].partIds.push('test-roof'), TypeError);
  assert.throws(() => { snapshot.vehicle.model = 'B'; }, TypeError);
  order.changeVehicle({ model: 'B' });
  order.remove(line.itemId);
  assert.equal(snapshot.vehicle.model, 'A');
  assert.equal(snapshot.items[0].priceState, 'manual');
  assert.equal(order.draft.items.length, 0);
});
