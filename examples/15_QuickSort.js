/**
 * Quick Sort
 * ===========
 * Divide and conquer: choose a PIVOT, PARTITION so that elements smaller
 * than the pivot are on the left and larger on the right, then recurse.
 *
 * Example (pivot = last element):
 *   [5, 3, 8, 1, 2]  pivot = 2
 *   elements <= 2 → [1]
 *   pivot          → [2]
 *   elements > 2   → [5, 3, 8]
 *   Recurse [5,3,8]: → [3,5,8]
 *   Final: [1] + [2] + [3,5,8] = [1,2,3,5,8] ✓
 *
 * Pivot choice matters:
 *   Bad pivot (always min/max) → O(n²)
 *   Good pivot (near median)   → O(n log n)
 *
 * Complexity:
 *   Best    Ω(n log n)
 *   Average Θ(n log n)
 *   Worst   O(n²)      — pivot always extreme
 *   Space   O(log n)   — call-stack depth
 *   Stable? No
 *
 * Run:  node examples/15_QuickSort.js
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
// Quick Sort — functional (idiomatic JS, first element as pivot)
// -------------------------------------------------------------------------

function quickSortFunctional(arr) {
  if (arr.length <= 1) return arr;
  const [pivot, ...rest] = arr;
  const left  = rest.filter(x => x <= pivot);
  const right = rest.filter(x => x > pivot);
  return [...quickSortFunctional(left), pivot, ...quickSortFunctional(right)];
}

// -------------------------------------------------------------------------
// Quick Sort — in-place, Lomuto partition scheme
// -------------------------------------------------------------------------

function quickSort(items) {
  quickSortHelper(items, 0, items.length - 1);
}

function quickSortHelper(items, lo, hi) {
  if (lo >= hi) return;
  const pivotIdx = partition(items, lo, hi);
  quickSortHelper(items, lo, pivotIdx - 1);
  quickSortHelper(items, pivotIdx + 1, hi);
}

function partition(items, lo, hi) {
  const pivot = items[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (items[j] <= pivot) {
      i++;
      [items[i], items[j]] = [items[j], items[i]];
    }
  }
  [items[i + 1], items[hi]] = [items[hi], items[i + 1]];
  return i + 1;
}

// -------------------------------------------------------------------------
// Quick Sort — randomised pivot
// -------------------------------------------------------------------------

function quickSortRandom(items) {
  quickSortRandomHelper(items, 0, items.length - 1);
}

// Seeded PRNG for reproducible tests (LCG)
function makeSeededRng(seed) {
  let s = seed;
  return (lo, hi) => {
    s = (1664525 * s + 1013904223) & 0xFFFFFFFF;
    return lo + (Math.abs(s) % (hi - lo + 1));
  };
}
const rng = makeSeededRng(42);

function quickSortRandomHelper(items, lo, hi) {
  if (lo >= hi) return;
  const randIdx = rng(lo, hi);
  [items[randIdx], items[hi]] = [items[hi], items[randIdx]];
  const pivotIdx = partition(items, lo, hi);
  quickSortRandomHelper(items, lo, pivotIdx - 1);
  quickSortRandomHelper(items, pivotIdx + 1, hi);
}

// -------------------------------------------------------------------------
// Quick Sort — median-of-three pivot
// -------------------------------------------------------------------------

function quickSortMedian(items) {
  quickSortMedianHelper(items, 0, items.length - 1);
}

function quickSortMedianHelper(items, lo, hi) {
  if (lo >= hi) return;
  medianOfThree(items, lo, hi);
  const pivotIdx = partition(items, lo, hi);
  quickSortMedianHelper(items, lo, pivotIdx - 1);
  quickSortMedianHelper(items, pivotIdx + 1, hi);
}

function medianOfThree(items, lo, hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (items[lo]  > items[mid]) [items[lo],  items[mid]] = [items[mid], items[lo]];
  if (items[lo]  > items[hi])  [items[lo],  items[hi]]  = [items[hi],  items[lo]];
  if (items[mid] > items[hi])  [items[mid], items[hi]]  = [items[hi],  items[mid]];
  [items[mid], items[hi]] = [items[hi], items[mid]]; // median → hi for Lomuto
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('QUICK SORT — TESTS');
console.log('============================================================');

const cases = [
  { input: [5, 3, 8, 1, 2],          expected: [1, 2, 3, 5, 8],          label: 'random' },
  { input: [1, 2, 3, 4, 5],          expected: [1, 2, 3, 4, 5],          label: 'already sorted' },
  { input: [5, 4, 3, 2, 1],          expected: [1, 2, 3, 4, 5],          label: 'reverse sorted' },
  { input: [3, 1, 4, 1, 5, 9, 2, 6], expected: [1, 1, 2, 3, 4, 5, 6, 9], label: 'with duplicates' },
  { input: [42],                     expected: [42],                     label: 'single element' },
  { input: [],                       expected: [],                       label: 'empty array' },
  { input: [2, 2, 2, 2],             expected: [2, 2, 2, 2],            label: 'all same' },
];

console.log('\n--- quickSortFunctional ---');
for (const tc of cases) {
  check(tc.label, quickSortFunctional(tc.input), tc.expected);
}

console.log('\n--- quickSort (Lomuto, in-place) ---');
for (const tc of cases) {
  const arr = [...tc.input];
  quickSort(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- quickSortRandom (randomised pivot) ---');
for (const tc of cases) {
  const arr = [...tc.input];
  quickSortRandom(arr);
  check(tc.label, arr, tc.expected);
}

console.log('\n--- quickSortMedian (median-of-three) ---');
for (const tc of cases) {
  const arr = [...tc.input];
  quickSortMedian(arr);
  check(tc.label, arr, tc.expected);
}

// Partition invariant
console.log('\n--- partition invariant ---');
const p = [3, 6, 8, 10, 1, 2, 1];
const idx = partition(p, 0, p.length - 1);
const pivotVal = p[idx];
const leftOk  = p.slice(0, idx).every(x => x <= pivotVal);
const rightOk = p.slice(idx + 1).every(x => x > pivotVal);
check('all left <= pivot', leftOk,  true);
check('all right > pivot', rightOk, true);

// Larger input
console.log('\n--- larger input ---');
const large = [38, 27, 43, 3, 9, 82, 10, 1, 17, 99, 55, 6];
quickSort(large);
check('12-element sort', large, [1, 3, 6, 9, 10, 17, 27, 38, 43, 55, 82, 99]);

console.log('\nAll quick sort tests complete.');
