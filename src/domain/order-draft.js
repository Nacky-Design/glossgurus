import catalogue from '../../content/services-candidate.json' with { type: 'json' };

export const serviceIds = Object.freeze(catalogue.services.map(({ id }) => id));

const stableId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function requireService(serviceId) {
  if (!serviceIds.includes(serviceId)) throw new RangeError(`Unknown service: ${serviceId}`);
}

function copyChoice(value) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean' || Number.isFinite(value)) return value;
  if (Array.isArray(value)) return Object.freeze(value.map(copyChoice));
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.freeze(Object.fromEntries(Object.keys(value).sort().map(key => [key, copyChoice(value[key])])));
  }
  throw new TypeError('Choice values must be plain data');
}

function normalizeComposition(composition) {
  const procedures = new Map();
  for (const { procedureId, partIds } of composition) {
    if (typeof procedureId !== 'string' || !stableId.test(procedureId) || !Array.isArray(partIds) || !partIds.length) {
      throw new TypeError('A procedure requires a canonical ID and at least one part');
    }
    const parts = procedures.get(procedureId) ?? new Set();
    for (const partId of partIds) {
      if (typeof partId !== 'string' || !stableId.test(partId)) throw new TypeError('Invalid part ID');
      parts.add(partId);
    }
    procedures.set(procedureId, parts);
  }
  return Object.freeze([...procedures.keys()].sort().map(procedureId => Object.freeze({
    procedureId,
    partIds: Object.freeze([...procedures.get(procedureId)].sort()),
  })));
}

function covers(covering, requested) {
  return requested.every(({ procedureId, partIds }) =>
    covering.some(procedure => procedure.procedureId === procedureId && partIds.every(id => procedure.partIds.includes(id))));
}

function sharesZone(first, second) {
  return first.some(({ partIds }) => second.some(procedure => partIds.some(id => procedure.partIds.includes(id))));
}

function normalizeVehicle({ brand, model, year, categoryId }) {
  const vehicle = {};
  for (const [key, value] of Object.entries({ brand, model, categoryId })) {
    if (value === undefined) continue;
    if (typeof value !== 'string') throw new TypeError(`Invalid vehicle ${key}`);
    if (value.trim()) vehicle[key] = value.trim();
  }
  if (year !== undefined) {
    if (!Number.isInteger(year) || year <= 0) throw new TypeError('Invalid vehicle year');
    vehicle.year = year;
  }
  return vehicle;
}

export class OrderDraft {
  #draft;
  #session = null;
  #nextItem = 1;

  constructor(draftId, vehicle = {}) {
    if (typeof draftId !== 'string' || !draftId.trim()) throw new TypeError('A draft ID is required');
    this.#draft = Object.freeze({
      schemaVersion: 3,
      draftId,
      revision: 0,
      nextItem: 1,
      vehicle: Object.freeze({ ...normalizeVehicle(vehicle), priceContextRevision: 0 }),
      items: Object.freeze([]),
    });
  }

  static restore(snapshot) {
    if (snapshot?.schemaVersion !== 3 || !Array.isArray(snapshot.items)) throw new TypeError('Invalid order draft');
    const order = new OrderDraft(snapshot.draftId, snapshot.vehicle);
    if (Number.isSafeInteger(snapshot.nextItem) && snapshot.nextItem > 0) order.#nextItem = snapshot.nextItem;
    const identities = new Set();
    const items = snapshot.items.map(item => {
      requireService(item.serviceId);
      if (identities.has(item.itemId) || !item.itemId.startsWith(`${snapshot.draftId}:`)) throw new TypeError('Invalid item ID');
      const ordinal = Number(item.itemId.slice(snapshot.draftId.length + 1));
      if (!Number.isSafeInteger(ordinal) || ordinal < 1) throw new TypeError('Invalid item sequence');
      identities.add(item.itemId);
      order.#nextItem = Math.max(order.#nextItem, ordinal + 1);
      return Object.freeze({
        itemId: item.itemId,
        serviceId: item.serviceId,
        composition: normalizeComposition(item.composition),
        options: copyChoice(item.options),
        vehicleDependent: item.vehicleDependent,
        selectionState: item.selectionState === 'needs-review' ? 'needs-review' : 'committed',
        priceState: item.priceState === 'stale' ? 'stale' : 'manual',
      });
    });
    order.#draft = Object.freeze({
      ...order.#draft,
      revision: snapshot.revision,
      nextItem: order.#nextItem,
      vehicle: Object.freeze({ ...order.#draft.vehicle, priceContextRevision: snapshot.vehicle.priceContextRevision }),
      items: Object.freeze(items),
    });
    return order;
  }

  get draft() { return this.#draft; }
  get selection() { return this.#session; }

  openService(serviceId) {
    requireService(serviceId);
    this.#session = Object.freeze({ serviceId, itemId: null, previewChoice: null, stagedChoice: null });
  }

  edit(itemId, serviceId) {
    const item = this.#draft.items.find(line => line.itemId === itemId);
    if (!item) throw new RangeError('Unknown item');
    this.openService(serviceId ?? item.serviceId);
    this.#loadItem(item);
  }

  preview(choice) {
    this.#requireSession();
    this.#session = Object.freeze({ ...this.#session, previewChoice: copyChoice(choice) });
  }

  stage(choice) {
    this.#requireSession();
    const previous = this.#session.stagedChoice;
    const {
      composition,
      options = previous?.options,
      vehicleDependent = previous?.vehicleDependent,
    } = choice;
    if (vehicleDependent !== undefined && typeof vehicleDependent !== 'boolean') throw new TypeError('Invalid vehicle dependency');
    if (options !== undefined && (!options || Object.getPrototypeOf(options) !== Object.prototype)) {
      throw new TypeError('Options must be a plain object');
    }
    const stagedChoice = Object.freeze({
      composition: normalizeComposition(composition),
      options: options === undefined ? undefined : copyChoice(options),
      vehicleDependent,
    });
    this.#session = Object.freeze({ ...this.#session, stagedChoice });
  }

  closeService() {
    this.#session = null;
  }

  commit({ replaceScope = false } = {}) {
    this.#requireSession();
    const { itemId, serviceId, stagedChoice } = this.#session;
    if (!stagedChoice?.composition.length) throw new RangeError('Select a procedure and zone before committing');
    const { composition } = stagedChoice;
    const { items } = this.#draft;
    const current = items.find(item => item.itemId === itemId);
    const covering = items.find(item => item !== current && covers(item.composition, composition));

    if (covering && current) throw new RangeError('The selected work already belongs to another item');
    if (covering && !covers(composition, covering.composition)) {
      this.#loadItem(covering);
      return covering;
    }

    const existing = current ?? covering;
    const matches = existing && covers(composition, existing.composition) && covers(existing.composition, composition);
    const options = stagedChoice.options ?? existing?.options ?? Object.freeze({});
    const vehicleDependent = stagedChoice.vehicleDependent ?? existing?.vehicleDependent ?? true;
    const changedMode = current?.serviceId === 'dechrome' && current.options.mode !== options.mode;
    if (current && (!matches || changedMode) && !replaceScope) {
      throw new RangeError('Confirm replacement of the selected scope');
    }
    if (matches && JSON.stringify(options) === JSON.stringify(existing.options) && vehicleDependent === existing.vehicleDependent) {
      this.#loadItem(existing);
      return existing;
    }

    const updated = {
      itemId: existing?.itemId ?? `${this.#draft.draftId}:${this.#nextItem++}`,
      serviceId: existing?.serviceId ?? serviceId,
      composition,
      options,
      vehicleDependent,
      priceState: 'manual',
    };
    this.#update(existing ? items.map(item => item === existing ? updated : item) : [...items, updated]);
    const committed = this.#draft.items.find(item => item.itemId === updated.itemId);
    this.#loadItem(committed);
    return committed;
  }

  remove(itemId) {
    const items = this.#draft.items.filter(item => item.itemId !== itemId);
    if (items.length === this.#draft.items.length) return false;
    if (this.#session?.itemId === itemId) this.closeService();
    this.#update(items);
    return true;
  }

  restoreItem(item, priceContextRevision) {
    if (!item.itemId.startsWith(`${this.#draft.draftId}:`) || this.#draft.items.some(line => line.serviceId === item.serviceId || line.itemId === item.itemId)) return false;
    const ordinal = Number(item.itemId.slice(this.#draft.draftId.length + 1));
    this.#nextItem = Math.max(this.#nextItem, ordinal + 1);
    const stale = item.vehicleDependent && priceContextRevision !== this.#draft.vehicle.priceContextRevision;
    this.#update([...this.#draft.items, { ...item, priceState: stale ? 'stale' : item.priceState }]);
    return true;
  }

  changeVehicle(nextVehicle) {
    const { priceContextRevision, ...current } = this.#draft.vehicle;
    const next = normalizeVehicle(nextVehicle);
    if (JSON.stringify(current) === JSON.stringify(next)) return false;
    const items = this.#draft.items.map(item => item.vehicleDependent ? { ...item, priceState: 'stale' } : item);
    this.#update(items, Object.freeze({ ...next, priceContextRevision: priceContextRevision + 1 }));
    return true;
  }

  requestSubmission(clientRequestId) {
    if (typeof clientRequestId !== 'string' || !clientRequestId.trim()) throw new TypeError('A request ID is required');
    return Object.freeze({ ...this.#draft, clientRequestId });
  }

  #requireSession() {
    if (!this.#session) throw new Error('Open a service first');
  }

  #loadItem({ itemId, composition, options, vehicleDependent }) {
    this.#session = Object.freeze({
      ...this.#session,
      itemId,
      previewChoice: null,
      stagedChoice: Object.freeze({ composition, options, vehicleDependent }),
    });
  }

  #update(items, vehicle = this.#draft.vehicle) {
    const reviewed = items.map(item => {
      const needsReview = item.priceState === 'stale' ||
        items.some(other => other !== item && sharesZone(item.composition, other.composition));
      const selectionState = needsReview ? 'needs-review' : 'committed';
      if (Object.isFrozen(item) && item.selectionState === selectionState) return item;
      return Object.freeze({ ...item, selectionState });
    });
    this.#draft = Object.freeze({
      ...this.#draft,
      revision: this.#draft.revision + 1,
      nextItem: this.#nextItem,
      vehicle,
      items: Object.freeze(reviewed),
    });
  }
}
