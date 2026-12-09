import { recorder } from './arrayEvents.js';

/** Heap sort: arrange the array as a max-heap, then keep moving the largest value to the end. */
export function heapSort(input) {
  const a = [...input];
  const events = [];
  const { compare, swap } = recorder(a, events);

  // Push the value at `root` down until both children are smaller.
  function siftDown(root, end) {
    while (2 * root + 1 < end) {
      let child = 2 * root + 1;
      if (child + 1 < end) {
        compare(child, child + 1);
        if (a[child] < a[child + 1]) child++;
      }
      compare(root, child);
      if (a[root] >= a[child]) return;
      swap(root, child);
      root = child;
    }
  }

  for (let start = Math.floor(a.length / 2) - 1; start >= 0; start--) siftDown(start, a.length);
  for (let end = a.length - 1; end > 0; end--) {
    swap(0, end);
    siftDown(0, end);
  }
  return events;
}
