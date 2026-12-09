import { bubbleSort } from './bubbleSort.js';
import { selectionSort } from './selectionSort.js';
import { insertionSort } from './insertionSort.js';
import { mergeSort } from './mergeSort.js';
import { quickSort } from './quickSort.js';
import { heapSort } from './heapSort.js';

export { getArrayAt } from './arrayEvents.js';

// The list the pickers are built from. `run` turns an input array into events.
export const SORTS = [
  { id: 'bubble', name: 'Bubble sort', run: bubbleSort, note: 'Swaps neighbours that are out of order, pass after pass. O(n²) time, stable.' },
  { id: 'selection', name: 'Selection sort', run: selectionSort, note: 'Finds the smallest remaining value and moves it to the front. O(n²) time, not stable.' },
  { id: 'insertion', name: 'Insertion sort', run: insertionSort, note: 'Slides each value left into its place. O(n²) time, but fast on nearly sorted input. Stable.' },
  { id: 'merge', name: 'Merge sort', run: mergeSort, note: 'Sorts each half, then merges them by writing values back. O(n log n) time, stable, needs extra space.' },
  { id: 'quick', name: 'Quick sort', run: quickSort, note: 'Picks a pivot and moves smaller values before it. O(n log n) on average, not stable.' },
  { id: 'heap', name: 'Heap sort', run: heapSort, note: 'Builds a heap, then moves the largest value to the end again and again. O(n log n) time, not stable.' },
];
