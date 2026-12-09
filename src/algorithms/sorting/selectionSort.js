import { recorder } from './arrayEvents.js';

/** Selection sort: find the smallest remaining value and put it at the front. */
export function selectionSort(input) {
  const a = [...input];
  const events = [];
  const { compare, swap } = recorder(a, events);

  for (let i = 0; i < a.length - 1; i++) {
    let smallest = i;
    for (let j = i + 1; j < a.length; j++) {
      compare(smallest, j);
      if (a[j] < a[smallest]) smallest = j;
    }
    if (smallest !== i) swap(i, smallest);
  }
  return events;
}
