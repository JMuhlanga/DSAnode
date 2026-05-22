/**
 * Selection Sort & Insertion Sort
 * =================================
 *
 * SELECTION SORT
 * ──────────────
 * Find the minimum of the unsorted portion and swap it into position.
 *
 *   [5, 3, 8, 1, 2]
 *   pass 1: min=1 at idx 3 → swap with idx 0 → [1, 3, 8, 5, 2]
 *   pass 2: min=2 at idx 4 → swap with idx 1 → [1, 2, 8, 5, 3]
 *   pass 3: min=3 at idx 4 → swap with idx 2 → [1, 2, 3, 5, 8]
 *
 *   Complexity: Ω(n²) / Θ(n²) / O(n²)  Space O(1)  Stable? No
 *
 * INSERTION SORT
 * ──────────────
 * Pick each element and slide it left into its correct position.
 *
 *   [5, 3, 8, 1, 2]
 *   i=1: key=3 < 5 → shift → [3, 5, 8, 1, 2]
 *   i=2: key=8 ≥ 5 → stay  → [3, 5, 8, 1, 2]
 *   i=3: key=1 → shift 8,5,3 → [1, 3, 5, 8, 2]
 *   i=4: key=2 → shift 8,5,3 → [1, 2, 3, 5, 8]
 *
 *   Complexity: Ω(n) / Θ(n²) / O(n²)  Space O(1)  Stable? Yes
 *
 * Run:  node examples/13_SelectionInsertionSort.js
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
// Selection Sort
// -------------------------------------------------------------------------

function selectionSort(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (items[j] < items[minIdx]) minIdx = j;
    }
    if (minIdx !== i) [items[i], items[minIdx]] = [items[minIdx], items[i]];
  }
}

// -------------------------------------------------------------------------
// Insertion Sort
// -------------------------------------------------------------------------

function insertionSort(items) {
  for (let i = 1; i < items.length; i++) {
    const key = items[i];
    let j = i - 1;
    while (j >= 0 && items[j] > key) {
      items[j + 1] = items[j];
      j--;
    }
    items[j + 1] = key;
  }
}

// -------------------------------------------------------------------------
// Insertion Sort — functional (returns new array)
// -------------------------------------------------------------------------

function insertionSortFunctional(arr) {
  function insert(x, sorted) {
    const idx = sorted.findIndex(s => s > x);
    if (idx === -1) return [...sorted, x];
    return [...sorted.slice(0, idx), x, ...sorted.slice(idx)];
  }
  return arr.reduce((acc, x) => insert(x, acc), []);
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('SELECTION & INSERTION SORT — TESTS');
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

console.log('\n--- selectionSort ---');
for (const tc of cases) {
  const arr = [...tc.input];
  selectionSort(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- insertionSort ---');
for (const tc of cases) {
  const arr = [...tc.input];
  insertionSort(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- insertionSortFunctional ---');
for (const tc of cases) {
  check(tc.label, insertionSortFunctional(tc.input), tc.expected);
}

// Stability test
console.log('\n--- stability (insertion sort) ---');
const stable = [1, 1, 2, 2, 3, 3];
insertionSort(stable);
check('sorted duplicates unchanged', stable, [1, 1, 2, 2, 3, 3]);

console.log('\nAll selection/insertion sort tests complete.');
