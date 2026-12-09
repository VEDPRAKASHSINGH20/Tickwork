/**
 * Merge sort: sort each half, then merge them. Merging writes values back one at a time,
 * so this is the one algorithm that uses 'overwrite' events instead of swaps.
 */
export function mergeSort(input) {
  const a = [...input];
  const events = [];

  function sortRange(low, high) {
    if (low >= high) return;
    const middle = Math.floor((low + high) / 2);
    sortRange(low, middle);
    sortRange(middle + 1, high);
    merge(low, middle, high);
  }

  function merge(low, middle, high) {
    const copy = a.slice(low, high + 1); // read from the copy, write into `a`
    let left = low;
    let right = middle + 1;

    for (let write = low; write <= high; write++) {
      let takeLeft;
      if (left > middle) takeLeft = false;
      else if (right > high) takeLeft = true;
      else {
        events.push({
          type: 'compare',
          indices: [left, right],
          values: [copy[left - low], copy[right - low]],
        });
        takeLeft = copy[left - low] <= copy[right - low];
      }
      const value = takeLeft ? copy[left++ - low] : copy[right++ - low];
      a[write] = value;
      events.push({ type: 'overwrite', indices: [write], value });
    }
  }

  sortRange(0, a.length - 1);
  return events;
}
