/**
 * Bubble Sort
 * ============
 * Repeatedly compare adjacent pairs and swap them if out of order.
 * After each pass, the largest unsorted element "bubbles" to its final position.
 *
 * Pass 1: [5, 3, 8, 1, 2]
 *   (5,3) swap → [3, 5, 8, 1, 2]
 *   (5,8) ok   → [3, 5, 8, 1, 2]
 *   (8,1) swap → [3, 5, 1, 8, 2]
 *   (8,2) swap → [3, 5, 1, 2, 8]   ← 8 is in place
 *
 * Optimisation: if no swaps occur in a pass, the array is already sorted.
 *
 * Complexity:
 *   Best    Ω(n)   — already sorted (with early-exit)
 *   Average Θ(n²)
 *   Worst   O(n²)
 *   Space   O(1)   — in-place
 *   Stable? Yes
 *
 * Run:  node examples/12_BubbleSort.js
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
// Bubble Sort — in-place, early-exit optimisation
// -------------------------------------------------------------------------

function bubbleSort(items) {
  const n = items.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (items[j] > items[j + 1]) {
        [items[j], items[j + 1]] = [items[j + 1], items[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }
}

// -------------------------------------------------------------------------
// Bubble Sort — functional (returns new array)
// -------------------------------------------------------------------------

function bubbleSortFunctional(arr) {
  let xs = [...arr];
  let swapped = true;
  while (swapped) {
    swapped = false;
    for (let i = 0; i < xs.length - 1; i++) {
      if (xs[i] > xs[i + 1]) {
        [xs[i], xs[i + 1]] = [xs[i + 1], xs[i]];
        swapped = true;
      }
    }
  }
  return xs;
}

// -------------------------------------------------------------------------
// Count swaps
// -------------------------------------------------------------------------

function countSwaps(items) {
  const arr = [...items];
  let swaps = 0;
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++; swapped = true;
      }
    }
    if (!swapped) break;
  }
  return swaps;
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('BUBBLE SORT — TESTS');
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

console.log('\n--- bubbleSort (in-place) ---');
for (const tc of cases) {
  const arr = [...tc.input];
  bubbleSort(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- bubbleSortFunctional ---');
for (const tc of cases) {
  check(tc.label, bubbleSortFunctional(tc.input), tc.expected);
}

console.log('\n--- countSwaps ---');
check('already sorted → 0 swaps',   countSwaps([1, 2, 3, 4, 5]), 0);
check('reverse sorted → swaps > 0', countSwaps([5, 4, 3, 2, 1]) > 0, true);
check('single element → 0 swaps',   countSwaps([1]), 0);

console.log('\n--- early exit on sorted input ---');
const sorted = Array.from({ length: 10 }, (_, i) => i + 1);
check('sorted array needs 0 swaps', countSwaps(sorted), 0);

console.log('\nAll bubble sort tests complete.');
