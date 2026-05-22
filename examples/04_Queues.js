/**
 * Queues — FIFO (First In, First Out)
 * =====================================
 * The first item enqueued is always the first item dequeued.
 *
 * Visual:
 *   enqueue (add) ──▶                    ──▶ dequeue (remove)
 *                   ┌────┬────┬────┬────┐
 *   TAIL ──▶        │ D  │ C  │ B  │ A  │        ◀── HEAD
 *                   └────┴────┴────┴────┘
 *               added last              added first (leaves first)
 *
 * JavaScript note: dequeue() and peek() return null on an empty queue.
 * Array.shift() works but is O(n) — our linked-list queue is O(1).
 *
 * Run:  node examples/04_Queues.js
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
// Custom Queue — backed by a linked list (O(1) enqueue and dequeue)
// -------------------------------------------------------------------------

class QueueNode {
  constructor(data, next = null) { this.data = data; this.next = next; }
}

class Queue {
  constructor() { this._head = null; this._tail = null; this._size = 0; }

  /** Add an item to the tail. O(1). */
  enqueue(data) {
    const node = new QueueNode(data);
    if (this._tail === null) {
      this._head = node; this._tail = node;
    } else {
      this._tail.next = node; this._tail = node;
    }
    this._size++;
  }

  /** Remove and return the head item. O(1). null if empty. */
  dequeue() {
    if (this._head === null) return null;
    const removed = this._head.data;
    this._head = this._head.next;
    if (this._head === null) this._tail = null;
    this._size--;
    return removed;
  }

  /** Return the head item without removing it. O(1). null if empty. */
  peek() {
    return this._head === null ? null : this._head.data;
  }

  isEmpty() { return this._head === null; }
  get size() { return this._size; }
}

// -------------------------------------------------------------------------
// Printer Queue simulation
// -------------------------------------------------------------------------

function simulatePrinter(jobs) {
  const q = new Queue();
  jobs.forEach(j => q.enqueue(j));
  const printed = [];
  while (!q.isEmpty()) printed.push(q.dequeue());
  return printed;
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('QUEUES — TESTS');
console.log('============================================================');

// Enqueue / dequeue / peek
console.log('\n--- Enqueue / Dequeue / Peek ---');
const q = new Queue();
check('new queue is empty', q.isEmpty(), true);
check('size of new queue', q.size, 0);

q.enqueue(10); q.enqueue(20); q.enqueue(30);
check('size after 3 enqueues', q.size, 3);
check('isEmpty after enqueues', q.isEmpty(), false);
check('peek returns 10', q.peek(), 10);
check('size unchanged after peek', q.size, 3);

check('dequeue returns 10', q.dequeue(), 10);
check('size after dequeue = 2', q.size, 2);
check('second dequeue = 20', q.dequeue(), 20);
check('third dequeue = 30', q.dequeue(), 30);
check('queue empty after 3 dequeues', q.isEmpty(), true);

// Empty queue edge cases
console.log('\n--- Empty queue edge cases ---');
const empty = new Queue();
check('dequeue from empty returns null', empty.dequeue(), null);
check('peek from empty returns null', empty.peek(), null);

// FIFO order
console.log('\n--- FIFO order ---');
const q2 = new Queue();
[1, 2, 3, 4, 5].forEach(v => q2.enqueue(v));
[1, 2, 3, 4, 5].forEach((exp, i) => {
  check(`dequeue ${i + 1} returns ${exp}`, q2.dequeue(), exp);
});

// Single element
console.log('\n--- Single element ---');
const q3 = new Queue();
q3.enqueue(99);
check('peek single = 99', q3.peek(), 99);
check('dequeue single = 99', q3.dequeue(), 99);
check('queue empty after removing sole element', q3.isEmpty(), true);
check('head/tail cleared — dequeue returns null', q3.dequeue(), null);

// Printer simulation
console.log('\n--- Printer queue simulation ---');
const jobs = ['doc1.pdf', 'report.docx', 'image.png'];
check('FIFO print order', simulatePrinter(jobs), jobs);

console.log('\nAll queue tests complete.');
