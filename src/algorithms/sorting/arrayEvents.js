/**
 * Sorting algorithms all speak the same three events:
 *   compare   { indices: [a, b], values: [x, y] }
 *   swap      { indices: [a, b], values: [x, y] }   values are from before the swap
 *   overwrite { indices: [i],    value }            used by merge sort
 * This function replays the first `step` of them on a copy of the input.
 */
export function getArrayAt(input, events, step) {
  const values = [...input];
  for (const event of events.slice(0, step)) {
    if (event.type === 'swap') {
      const [a, b] = event.indices;
      [values[a], values[b]] = [values[b], values[a]];
    } else if (event.type === 'overwrite') {
      values[event.indices[0]] = event.value;
    }
  }
  return values;
}

/** Event recorders shared by the algorithms. `a` is the working array. */
export function recorder(a, events) {
  return {
    compare: (i, j) => events.push({ type: 'compare', indices: [i, j], values: [a[i], a[j]] }),
    swap(i, j) {
      events.push({ type: 'swap', indices: [i, j], values: [a[i], a[j]] });
      [a[i], a[j]] = [a[j], a[i]];
    },
  };
}
