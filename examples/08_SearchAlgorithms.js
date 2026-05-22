/**
 * Linear Search & Binary Search
 * ================================
 * LINEAR SEARCH — scan every element until found.
 *   Time: O(n)  Space: O(1)  Works on unsorted data.
 *
 * BINARY SEARCH — repeatedly halve the search range.
 *   Time: O(log n)  Space: O(1)  Requires SORTED data.
 *
 * Binary search example (target = 7):
 *   [1, 3, 5, 7, 9, 11, 13]
 *   Step 1: mid=7 (index 3) → found!
 *
 *   (target = 11):
 *   Step 1: mid=7 < 11 → move lo right
 *   Step 2: mid=11 (index 5) → found!
 *
 * Run:  node examples/08_SearchAlgorithms.js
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
// Linear Search
// -------------------------------------------------------------------------

/** Returns the index of the first match, or -1. O(n). */
function linearSearch(items, target) {
  return items.findIndex(x => x === target);
}

// -------------------------------------------------------------------------
// Binary Search — iterative
// -------------------------------------------------------------------------

/** Returns the index of target in a sorted array, or -1. O(log n). */
function binarySearch(items, target) {
  let lo = 0, hi = items.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (items[mid] === target) return mid;
    if (items[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

// -------------------------------------------------------------------------
// Binary Search — recursive
// -------------------------------------------------------------------------

function binarySearchRecursive(items, target, lo = 0, hi = items.length - 1) {
  if (lo > hi) return -1;
  const mid = lo + Math.floor((hi - lo) / 2);
  if (items[mid] === target) return mid;
  if (items[mid] < target) return binarySearchRecursive(items, target, mid + 1, hi);
  return binarySearchRecursive(items, target, lo, mid - 1);
}

// -------------------------------------------------------------------------
// Find first and last occurrence in a sorted array with duplicates
// -------------------------------------------------------------------------

function findFirst(items, target) {
  let lo = 0, hi = items.length - 1, result = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (items[mid] === target) { result = mid; hi = mid - 1; }
    else if (items[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return result;
}

function findLast(items, target) {
  let lo = 0, hi = items.length - 1, result = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (items[mid] === target) { result = mid; lo = mid + 1; }
    else if (items[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return result;
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('SEARCH ALGORITHMS — TESTS');
console.log('============================================================');

// Linear search
console.log('\n--- linearSearch ---');
const arr = [3, 7, 1, 9, 4, 6, 2];
check('find 9 → index 3',  linearSearch(arr, 9),  3);
check('find 3 → index 0',  linearSearch(arr, 3),  0);
check('find 2 → index 6',  linearSearch(arr, 2),  6);
check('find 99 → -1',      linearSearch(arr, 99), -1);
check('find in empty → -1',linearSearch([], 5),   -1);

console.log('\n--- linearSearch (strings) ---');
const words = ['apple', 'banana', 'cherry', 'date'];
check("find 'cherry' → 2", linearSearch(words, 'cherry'), 2);
check("find 'mango' → -1", linearSearch(words, 'mango'),  -1);

// Binary search — iterative
console.log('\n--- binarySearch (iterative) ---');
const sorted = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
check('find 1  → 0',  binarySearch(sorted, 1),  0);
check('find 7  → 3',  binarySearch(sorted, 7),  3);
check('find 11 → 5',  binarySearch(sorted, 11), 5);
check('find 19 → 9',  binarySearch(sorted, 19), 9);
check('find 4  → -1', binarySearch(sorted, 4),  -1);
check('find 20 → -1', binarySearch(sorted, 20), -1);
check('find in empty → -1', binarySearch([], 5), -1);
check('single match',    binarySearch([42], 42), 0);
check('single no match', binarySearch([42], 1),  -1);

// Binary search — recursive
console.log('\n--- binarySearchRecursive ---');
check('find 1  → 0',  binarySearchRecursive(sorted, 1),  0);
check('find 9  → 4',  binarySearchRecursive(sorted, 9),  4);
check('find 19 → 9',  binarySearchRecursive(sorted, 19), 9);
check('find 6  → -1', binarySearchRecursive(sorted, 6),  -1);

// First / last occurrence
console.log('\n--- findFirst / findLast ---');
const dups = [1, 2, 2, 2, 3, 4, 4, 5];
check('first 2 → index 1',  findFirst(dups, 2), 1);
check('last  2 → index 3',  findLast(dups, 2),  3);
check('first 4 → index 5',  findFirst(dups, 4), 5);
check('last  4 → index 6',  findLast(dups, 4),  6);
check('first 5 → index 7',  findFirst(dups, 5), 7);
check('last  5 → index 7',  findLast(dups, 5),  7);
check('first 9 → -1',       findFirst(dups, 9), -1);
check('last  9 → -1',       findLast(dups, 9),  -1);

console.log('\nAll search algorithm tests complete.');
