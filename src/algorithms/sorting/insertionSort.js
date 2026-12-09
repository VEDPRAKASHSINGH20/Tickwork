import { recorder } from './arrayEvents.js';

/** Insertion sort: slide each value left until it meets a value that is not larger. */
export function insertionSort(input) {
  const a = [...input];
  const events = [];
  const { compare, swap } = recorder(a, events);

  for (let i = 1; i < a.length; i++) {
    for (let j = i; j > 0; j--) {
      compare(j - 1, j);
      if (a[j - 1] <= a[j]) break;
      swap(j - 1, j);
    }
  }
  return events;
}

// Kept here so older imports keep working.
export { getArrayAt } from './arrayEvents.js';
