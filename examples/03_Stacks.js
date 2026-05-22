/**
 * Stacks — LIFO (Last In, First Out)
 * ====================================
 * The last item pushed is always the first item popped.
 *
 * Visual:
 *         ┌──────────┐
 * push →  │  "cat"   │  ← top (peek here)
 *         ├──────────┤
 *         │  "dog"   │
 *         ├──────────┤
 *         │  "bird"  │
 *         └──────────┘  ← bottom
 *            pop ↑
 *
 * JavaScript note: pop() and peek() return null on an empty stack.
 * The built-in Array works as a stack via .push() and .pop().
 *
 * Run:  node examples/03_Stacks.js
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
// Custom Stack — backed by a linked list
// -------------------------------------------------------------------------

class StackNode {
  constructor(data, next = null) { this.data = data; this.next = next; }
}

class Stack {
  constructor() { this._top = null; this._size = 0; }

  /** Add an item to the top. O(1). */
  push(data) {
    this._top = new StackNode(data, this._top);
    this._size++;
  }

  /** Remove and return the top item. O(1). null if empty. */
  pop() {
    if (this._top === null) return null;
    const removed = this._top.data;
    this._top = this._top.next;
    this._size--;
    return removed;
  }

  /** Return the top item without removing it. O(1). null if empty. */
  peek() {
    return this._top === null ? null : this._top.data;
  }

  isEmpty() { return this._top === null; }
  get size() { return this._size; }
}

// -------------------------------------------------------------------------
// Bracket balance checker
// -------------------------------------------------------------------------

/**
 * Returns true when every opening bracket has a matching closer.
 *
 *   "([]{})"  → true
 *   "([)]"    → false
 *   "((("     → false (unclosed)
 */
function isBalanced(expr) {
  const matching = { ')': '(', ']': '[', '}': '{' };
  const openers  = new Set(['(', '[', '{']);
  const stack    = [];

  for (const ch of expr) {
    if (openers.has(ch)) {
      stack.push(ch);
    } else if (ch in matching) {
      if (stack.length === 0 || stack[stack.length - 1] !== matching[ch]) {
        return false;
      }
      stack.pop();
    }
  }
  return stack.length === 0;
}

// -------------------------------------------------------------------------
// Built-in: Array as stack
// -------------------------------------------------------------------------

function demonstrateBuiltIn() {
  console.log('\n--- JavaScript Array as stack ---');
  const s = [];
  s.push('first'); s.push('second'); s.push('third');
  console.log(`  top    → '${s[s.length - 1]}'`);
  console.log(`  pop()  → '${s.pop()}'`);
  console.log(`  pop()  → '${s.pop()}'`);
  console.log(`  size   → ${s.length}`);
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('STACKS — TESTS');
console.log('============================================================');

// Push / pop / peek
console.log('\n--- Push / Pop / Peek ---');
const s = new Stack();
check('new stack is empty', s.isEmpty(), true);
check('size of new stack', s.size, 0);

s.push(10); s.push(20); s.push(30);
check('size after 3 pushes', s.size, 3);
check('isEmpty after pushes', s.isEmpty(), false);
check('peek returns 30', s.peek(), 30);
check('size unchanged after peek', s.size, 3);

check('pop returns 30', s.pop(), 30);
check('size after pop = 2', s.size, 2);
check('second pop = 20', s.pop(), 20);
check('third pop = 10', s.pop(), 10);
check('stack empty after 3 pops', s.isEmpty(), true);

// Empty stack
console.log('\n--- Empty stack edge cases ---');
const empty = new Stack();
check('pop from empty returns null', empty.pop(), null);
check('peek from empty returns null', empty.peek(), null);

// LIFO order
console.log('\n--- LIFO order ---');
const s2 = new Stack();
[1, 2, 3, 4, 5].forEach(v => s2.push(v));
[5, 4, 3, 2, 1].forEach((exp, i) => {
  check(`pop ${i + 1} returns ${exp}`, s2.pop(), exp);
});

// isBalanced
console.log('\n--- isBalanced ---');
check('"([]{})": balanced',          isBalanced('([]{})'),   true);
check('"(())": balanced',            isBalanced('(())'),     true);
check('"{[()]}": balanced',          isBalanced('{[()]}'),   true);
check('"([)]": not balanced',        isBalanced('([)]'),     false);
check('"(((": not balanced',         isBalanced('((('),      false);
check('")": not balanced',           isBalanced(')'),        false);
check('"": balanced (empty)',        isBalanced(''),         true);
check('"abc(def)": balanced',        isBalanced('abc(def)'), true);

demonstrateBuiltIn();

console.log('\nAll stack tests complete.');
