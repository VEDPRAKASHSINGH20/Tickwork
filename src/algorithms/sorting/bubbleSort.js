import { recorder } from './arrayEvents.js';

/** Bubble sort: swap neighbours that are out of order; stop when a pass changes nothing. */
export function bubbleSort(input) {
  const a = [...input];
  const events = [];
  const { compare, swap } = recorder(a, events);

  for (let pass = 0; pass < a.length - 1; pass++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - pass; j++) {
      compare(j, j + 1);
      if (a[j] > a[j + 1]) {
        swap(j, j + 1);
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return events;
}
