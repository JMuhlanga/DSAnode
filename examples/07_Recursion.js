/**
 * Recursion & Dynamic Programming
 * =================================
 * Recursion: a function that calls itself on a smaller sub-problem.
 * Dynamic Programming: cache (memoise) results of overlapping sub-problems
 * to avoid redundant recomputation.
 *
 * JavaScript note: Node.js does NOT guarantee tail-call optimisation (TCO)
 * in most engines. For deep recursion, prefer iteration or trampolining.
 * BigInt is used for factorial/fibonacci to avoid integer overflow.
 *
 * Run:  node examples/07_Recursion.js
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
// Factorial  (iterative to avoid stack overflow for large n)
// -------------------------------------------------------------------------

function factorial(n) {
  let acc = BigInt(1);
  for (let i = 2; i <= n; i++) acc *= BigInt(i);
  return acc;
}

// -------------------------------------------------------------------------
// Fibonacci — naive vs memoised
// -------------------------------------------------------------------------

function fibNaive(n) {
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

function fib(n, memo = new Map()) {
  if (n <= 1) return BigInt(n);
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, result);
  return result;
}

// -------------------------------------------------------------------------
// Power  (fast exponentiation)
// -------------------------------------------------------------------------

function power(base, exp) {
  if (exp === 0) return 1n;
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  }
  return BigInt(base) * power(base, exp - 1);
}

// -------------------------------------------------------------------------
// Tower of Hanoi — returns number of moves
// -------------------------------------------------------------------------

function hanoi(n, from = 'A', to = 'C', via = 'B') {
  if (n === 0) return 0;
  return hanoi(n - 1, from, via, to) + 1 + hanoi(n - 1, via, to, from);
}

// -------------------------------------------------------------------------
// Sum of digits  (recursive)
// -------------------------------------------------------------------------

function sumDigits(n) {
  if (n < 10) return n;
  return (n % 10) + sumDigits(Math.floor(n / 10));
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('RECURSION & DYNAMIC PROGRAMMING — TESTS');
console.log('============================================================');

// Factorial
console.log('\n--- factorial ---');
check('0! = 1',          factorial(0),  1n);
check('1! = 1',          factorial(1),  1n);
check('5! = 120',        factorial(5),  120n);
check('10! = 3628800',   factorial(10), 3628800n);
check('12! = 479001600', factorial(12), 479001600n);

// Fibonacci
console.log('\n--- fibonacci (memoised) ---');
const expectedFibs = [0n, 1n, 1n, 2n, 3n, 5n, 8n, 13n, 21n, 34n, 55n];
expectedFibs.forEach((exp, i) => {
  check(`fib(${i}) = ${exp}`, fib(i), exp);
});
check('fib(30) = 832040n', fib(30), 832040n);

// Naive matches memoised for small n
console.log('\n--- fibNaive vs fib ---');
for (let i = 0; i <= 10; i++) {
  check(`naive fib(${i}) matches memo`, BigInt(fibNaive(i)), fib(i));
}

// Power
console.log('\n--- power ---');
check('2^0  = 1',      power(2, 0),    1n);
check('2^1  = 2',      power(2, 1),    2n);
check('2^10 = 1024',   power(2, 10),   1024n);
check('3^4  = 81',     power(3, 4),    81n);
check('5^3  = 125',    power(5, 3),    125n);
check('10^6 = 1000000',power(10, 6),   1000000n);

// Tower of Hanoi
console.log('\n--- hanoi (move count) ---');
check('hanoi(1) = 1',  hanoi(1), 1);
check('hanoi(2) = 3',  hanoi(2), 3);
check('hanoi(3) = 7',  hanoi(3), 7);
check('hanoi(4) = 15', hanoi(4), 15);
check('hanoi(5) = 31', hanoi(5), 31);

// Sum of digits
console.log('\n--- sumDigits ---');
check('sumDigits(0) = 0',    sumDigits(0),    0);
check('sumDigits(5) = 5',    sumDigits(5),    5);
check('sumDigits(123) = 6',  sumDigits(123),  6);
check('sumDigits(999) = 27', sumDigits(999),  27);
check('sumDigits(1000) = 1', sumDigits(1000), 1);

console.log('\nAll recursion tests complete.');
