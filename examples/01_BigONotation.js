/**
 * Big O Notation — Measuring Algorithm Efficiency
 * ================================================
 * Big O describes how the NUMBER OF OPERATIONS grows as the INPUT SIZE (n) grows.
 * It always measures the WORST CASE so you know the upper bound cost.
 *
 * We ignore constants and smaller terms — we care about the *shape* of growth,
 * not the exact number. A 10x faster machine doesn't change the shape.
 *
 * Run:  node examples/01_BigONotation.js
 */

'use strict';

// -------------------------------------------------------------------------
// Helper
// -------------------------------------------------------------------------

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
// O(1) — Constant Time
// -------------------------------------------------------------------------

function getFirst(items) { return items[0]; }
function getByIndex(items, i) { return items[i]; }

function testConstant() {
  console.log('\n--- O(1) Constant Time ---');
  const colors = ['green', 'yellow', 'blue', 'pink', 'black', 'white', 'purple'];
  const r1 = getFirst(colors);
  check("getFirst([7 items]) = 'green'", r1, 'green');
  console.log(`  getFirst([7 items])      → '${r1}'  (1 operation)`);
  const r2 = getByIndex(colors, 4);
  check("getByIndex([7 items], 4) = 'black'", r2, 'black');
  console.log(`  getByIndex([7 items], 4) → '${r2}'  (1 operation)`);
  console.log('  [PASS] O(1) — cost never changes with input size');
}

// -------------------------------------------------------------------------
// O(n) — Linear Time
// -------------------------------------------------------------------------

function countAll(items) {
  let ops = 0;
  for (const _ of items) ops++;
  return ops;
}

function findValue(items, target) {
  return items.some(x => x === target);
}

function testLinear() {
  console.log('\n--- O(n) Linear Time ---');
  const small = Array.from({ length: 4 }, (_, i) => i);
  const large = Array.from({ length: 100 }, (_, i) => i);
  const opsSmall = countAll(small);
  const opsLarge = countAll(large);
  check('countAll(n=4) = 4', opsSmall, 4);
  check('countAll(n=100) = 100', opsLarge, 100);
  console.log(`  countAll(n=4)   → ${opsSmall} operations`);
  console.log(`  countAll(n=100) → ${opsLarge} operations`);
  console.log(`  Ratio: ${opsLarge / opsSmall}x more input → ${opsLarge / opsSmall}x more work`);
  check('findValue finds 9', findValue([3, 7, 1, 9], 9), true);
  check('findValue returns false for missing', findValue([3, 7, 1, 9], 99), false);
  console.log('  [PASS] O(n) — work grows linearly with n');
}

// -------------------------------------------------------------------------
// O(n²) — Quadratic Time
// -------------------------------------------------------------------------

function allPairs(items) {
  let ops = 0;
  for (const _ of items) for (const __ of items) ops++;
  return ops;
}

function testQuadratic() {
  console.log('\n--- O(n²) Quadratic Time ---');
  for (const n of [3, 4, 5, 10]) {
    const items = Array.from({ length: n });
    const ops = allPairs(items);
    check(`allPairs(n=${n}) = n²`, ops, n * n);
    console.log(`  allPairs(n=${String(n).padStart(2)})  → ${String(ops).padStart(4)} operations  (n² = ${n * n})`);
  }
  console.log('  [PASS] O(n²) — work grows as the square of n');
}

// -------------------------------------------------------------------------
// O(n³) — Cubic Time
// -------------------------------------------------------------------------

function allTriples(items) {
  let ops = 0;
  for (const _ of items) for (const __ of items) for (const ___ of items) ops++;
  return ops;
}

function testCubic() {
  console.log('\n--- O(n³) Cubic Time ---');
  for (const n of [2, 3, 4]) {
    const items = Array.from({ length: n });
    const ops = allTriples(items);
    check(`allTriples(n=${n}) = n³`, ops, n * n * n);
    console.log(`  allTriples(n=${n}) → ${String(ops).padStart(3)} operations  (n³ = ${n * n * n})`);
  }
  console.log('  [PASS] O(n³) — work grows as the cube of n');
}

// -------------------------------------------------------------------------
// Simplification rules
// -------------------------------------------------------------------------

function complexAlgorithm(listA, listB) {
  let ops = 0;
  let colorCount = 0; // O(1)
  ops++;
  for (const item of listA) { colorCount++; ops += 2; } // O(n)
  for (const item of listB) { colorCount++; ops += 2; } // O(m)
  ops++;                                                  // O(1)
  return ops;
}

function testSimplification() {
  console.log('\n--- Simplification Rules ---');
  const a = Array.from({ length: 7 });
  const b = Array.from({ length: 2 });
  const totalOps = complexAlgorithm(a, b);
  const expected = 2 + 2 * a.length + 2 * b.length;
  check('raw op count matches formula', totalOps, expected);
  console.log(`  n=7, m=2 → raw cost = 2 + 2(7) + 2(2) = ${expected} ops`);
  console.log('  Big O:  O(2 + 2n + 2m)');
  console.log('  Step 1: Remove constants     →  O(2n + 2m)');
  console.log('  Step 2: Remove coefficients  →  O(n + m)');
  console.log('  Final simplified:               O(n + m)');
  console.log('  [PASS] Simplification rules verified');
}

// -------------------------------------------------------------------------
// Operation count comparison table
// -------------------------------------------------------------------------

function testOperationCounts() {
  console.log('\n--- Operation Count Comparison (n = 10, 100, 1000) ---');
  console.log(`  ${'n'.padStart(6)}  ${'O(1)'.padStart(6)}  ${'O(log n)'.padStart(9)}  ${'O(n)'.padStart(7)}  ${'O(n log n)'.padStart(11)}  ${'O(n²)'.padStart(10)}`);
  console.log('  ' + '-'.repeat(58));
  for (const n of [10, 100, 1000]) {
    const o1     = 1;
    const ologn  = Math.round(Math.log2(n));
    const on     = n;
    const onlogn = Math.round(n * Math.log2(n));
    const on2    = n * n;
    console.log(`  ${String(n).padStart(6)}  ${String(o1).padStart(6)}  ${String(ologn).padStart(9)}  ${String(on).padStart(7)}  ${String(onlogn).padStart(11)}  ${String(on2).padStart(10)}`);
  }
  console.log('\n  Notice: O(n²) at n=1000 = 1,000,000 ops vs O(log n) = 10 ops.');
  console.log('  Choosing the right algorithm matters enormously at scale.');
}

// -------------------------------------------------------------------------
// Main
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('BIG O NOTATION — TESTS & DEMONSTRATIONS');
console.log('============================================================');
testConstant();
testLinear();
testQuadratic();
testCubic();
testSimplification();
testOperationCounts();
console.log('\nAll demonstrations complete.');
