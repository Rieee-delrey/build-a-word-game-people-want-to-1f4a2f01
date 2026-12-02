// A small seeded random source, so a seed always deals the same key letters and seed
// words, and the screenshot scenes are the same every time they are taken.

/** Mulberry32: a fast 32-bit generator with a full period for any non-zero seed. */
export function createRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one entry of `list` with `next`, without mutating the list. */
export function pickOne(next, list) {
  return list[Math.floor(next() * list.length)];
}

/** A shuffled copy of `list`, dealt with `next` (Fisher-Yates). */
export function shuffled(next, list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
