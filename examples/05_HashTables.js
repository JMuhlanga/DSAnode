/**
 * Hash Tables — Key → Value Storage
 * ===================================
 * A hash table stores key-value pairs. A hash function maps each key to
 * a bucket index, giving O(1) average-case lookups, inserts, and deletes.
 *
 * JavaScript provides:
 *   Map    — built-in hash map, any key type, preserves insertion order
 *   Object — works for string/symbol keys, slightly less ergonomic
 *
 * Run:  node examples/05_HashTables.js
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
// Two-Sum: find indices of two numbers that add up to target
// -------------------------------------------------------------------------

/**
 * Returns [i, j] where items[i] + items[j] === target, or null.
 * Uses a Map for O(n) time instead of O(n²) brute force.
 */
function twoSum(items, target) {
  const seen = new Map(); // value → index
  for (let i = 0; i < items.length; i++) {
    const complement = target - items[i];
    if (seen.has(complement)) return [seen.get(complement), i];
    seen.set(items[i], i);
  }
  return null;
}

// -------------------------------------------------------------------------
// Word frequency counter
// -------------------------------------------------------------------------

function wordFrequency(words) {
  const freq = new Map();
  for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
  return freq;
}

// -------------------------------------------------------------------------
// Group anagrams
// -------------------------------------------------------------------------

function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = w.split('').sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return groups;
}

// -------------------------------------------------------------------------
// Map demos
// -------------------------------------------------------------------------

function demonstrateMap() {
  console.log('\n--- JavaScript Map ---');
  const prices = new Map([['lasagna', 14.75], ['sushi', 16.05], ['salad', 8.50]]);
  console.log(`  prices.get('sushi')             → ${prices.get('sushi')}`);
  console.log(`  prices.get('burger')            → ${prices.get('burger')}`);
  console.log(`  prices.get('burger') ?? 0       → ${prices.get('burger') ?? 0}`);
  console.log(`  prices.has('salad')             → ${prices.has('salad')}`);
  prices.set('lasagna', 15.50);
  console.log(`  after update, lasagna           → ${prices.get('lasagna')}`);
  prices.delete('salad');
  console.log(`  after delete, size              → ${prices.size}`);
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('HASH TABLES — TESTS');
console.log('============================================================');

// Basic Map operations
console.log('\n--- Map basics ---');
const m = new Map();
m.set('a', 1); m.set('b', 2); m.set('c', 3);
check('size = 3', m.size, 3);
check("get 'b' = 2", m.get('b'), 2);
check("get 'z' = undefined", m.get('z'), undefined);
check("get 'z' ?? 0 = 0", m.get('z') ?? 0, 0);
check("has 'a' = true", m.has('a'), true);
check("has 'z' = false", m.has('z'), false);
m.delete('b');
check("size after delete = 2", m.size, 2);
check("'b' gone after delete", m.has('b'), false);

// Two-Sum
console.log('\n--- twoSum ---');
check('twoSum [2,7,11,15] target=9 → [0,1]', twoSum([2, 7, 11, 15], 9), [0, 1]);
check('twoSum [3,2,4] target=6 → [1,2]',     twoSum([3, 2, 4], 6),      [1, 2]);
check('twoSum [3,3] target=6 → [0,1]',        twoSum([3, 3], 6),         [0, 1]);
check('twoSum no solution → null',             twoSum([1, 2, 3], 10),     null);

// Word frequency
console.log('\n--- wordFrequency ---');
const freq = wordFrequency(['apple', 'banana', 'apple', 'cherry', 'banana', 'apple']);
check('apple count = 3',  freq.get('apple'),  3);
check('banana count = 2', freq.get('banana'), 2);
check('cherry count = 1', freq.get('cherry'), 1);
check('unknown = undefined', freq.get('mango'), undefined);

// Group anagrams
console.log('\n--- groupAnagrams ---');
const groups = groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']);
const eatGroup = groups.get('aet')?.slice().sort();
const tanGroup = groups.get('ant')?.slice().sort();
const batGroup = groups.get('abt')?.slice().sort();
check('eat/tea/ate grouped', eatGroup, ['ate', 'eat', 'tea']);
check('tan/nat grouped',     tanGroup, ['nat', 'tan']);
check('bat alone',           batGroup, ['bat']);

demonstrateMap();

console.log('\nAll hash table tests complete.');
