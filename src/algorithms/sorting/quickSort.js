import { recorder } from './arrayEvents.js';

/** Quick sort (last value as pivot): move smaller values before the pivot, then sort each side. */
export function quickSort(input) {
  const a = [...input];
  const events = [];
  const { compare, swap } = recorder(a, events);

  function sortRange(low, high) {
    if (low >= high) return;
    const pivot = a[high];
    let boundary = low; // everything before this is smaller than the pivot

    for (let j = low; j < high; j++) {
      compare(j, high);
      if (a[j] < pivot) {
        if (boundary !== j) swap(boundary, j);
        boundary++;
      }
    }
    if (boundary !== high) swap(boundary, high);

    sortRange(low, boundary - 1);
    sortRange(boundary + 1, high);
  }

  sortRange(0, a.length - 1);
  return events;
}
