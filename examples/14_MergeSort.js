/**
 * Merge Sort
 * ===========
 * Divide and conquer:
 *   1. Split the array in half.
 *   2. Recursively sort each half.
 *   3. Merge the two sorted halves.
 *
 * Example:
 *   [5, 3, 8, 1, 2]
 *   → split: [5, 3] | [8, 1, 2]
 *   → sort:  [3, 5] | [1, 2, 8]
 *   → merge: [1, 2, 3, 5, 8] ✓
 *
 * Complexity:
 *   Best    Ω(n log n)
 *   Average Θ(n log n)
 *   Worst   O(n log n)
 *   Space   O(n)  — auxiliary arrays for merging
 *   Stable? Yes
 *
 * Run:  node examples/14_MergeSort.js
 */

'use strict';

function check(label, got, expected) {
  const g = JSON.stringify(got);
  const e = JSON.stringify(expected);
  if (g === e) {
    console.log(`  [PASS] ${label}`);
  } else {
    console.log(`  [FAIL] ${label}`);
    console.log(`         expected: ${e}`);
    console.log(`         got:      ${g}`);
  }
}

// -------------------------------------------------------------------------
// Merge Sort — functional (returns new array)
// -------------------------------------------------------------------------

function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid   = Math.floor(arr.length / 2);
  const left  = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else              result.push(b[j++]);
  }
  while (i < a.length) result.push(a[i++]);
  while (j < b.length) result.push(b[j++]);
  return result;
}

// -------------------------------------------------------------------------
// Merge Sort — in-place on array (O(n) auxiliary buffer)
// -------------------------------------------------------------------------

function mergeSortInPlace(items) {
  if (items.length <= 1) return;
  const tmp = new Array(items.length);
  mergeSortHelper(items, tmp, 0, items.length - 1);
}

function mergeSortHelper(items, tmp, lo, hi) {
  if (lo >= hi) return;
  const mid = lo + Math.floor((hi - lo) / 2);
  mergeSortHelper(items, tmp, lo, mid);
  mergeSortHelper(items, tmp, mid + 1, hi);
  mergeArrays(items, tmp, lo, mid, hi);
}

function mergeArrays(items, tmp, lo, mid, hi) {
  for (let k = lo; k <= hi; k++) tmp[k] = items[k];
  let i = lo, j = mid + 1;
  for (let k = lo; k <= hi; k++) {
    if      (i > mid)              items[k] = tmp[j++];
    else if (j > hi)               items[k] = tmp[i++];
    else if (tmp[i] <= tmp[j])     items[k] = tmp[i++];
    else                           items[k] = tmp[j++];
  }
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('MERGE SORT — TESTS');
console.log('============================================================');

const cases = [
  { input: [5, 3, 8, 1, 2],          expected: [1, 2, 3, 5, 8],         label: 'random' },
  { input: [1, 2, 3, 4, 5],          expected: [1, 2, 3, 4, 5],         label: 'already sorted' },
  { input: [5, 4, 3, 2, 1],          expected: [1, 2, 3, 4, 5],         label: 'reverse sorted' },
  { input: [3, 1, 4, 1, 5, 9, 2, 6], expected: [1, 1, 2, 3, 4, 5, 6, 9], label: 'with duplicates' },
  { input: [42],                     expected: [42],                    label: 'single element' },
  { input: [],                       expected: [],                      label: 'empty array' },
  { input: [2, 2, 2, 2],             expected: [2, 2, 2, 2],           label: 'all same' },
];

console.log('\n--- mergeSort (functional) ---');
for (const tc of cases) {
  check(tc.label, mergeSort(tc.input), tc.expected);
}

console.log('\n--- mergeSortInPlace ---');
for (const tc of cases) {
  const arr = [...tc.input];
  mergeSortInPlace(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- larger input ---');
const large = [38, 27, 43, 3, 9, 82, 10, 1, 17, 99, 55, 6];
const expected = [1, 3, 6, 9, 10, 17, 27, 38, 43, 55, 82, 99];
check('12-element functional', mergeSort(large), expected);
const largeArr = [...large];
mergeSortInPlace(largeArr);
check('12-element in-place', largeArr, expected);

console.log('\nAll merge sort tests complete.');
