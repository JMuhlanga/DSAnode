/**
 * Linked List — Singly Linked Implementation
 * ===========================================
 * A linked list is a chain of nodes. Each node holds a VALUE and a POINTER
 * to the next node. The list itself only stores two pointers: head and tail.
 *
 * Memory layout:
 *   HEAD                                        TAIL
 *    │
 *    ▼
 *   [data | next] ──▶ [data | next] ──▶ [data | null]
 *
 * JavaScript note: remove operations return the removed value, or null for
 * an empty list. No sentinel values needed — null is idiomatic JS.
 *
 * Run:  node examples/02_LinkedList.js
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
// Node
// -------------------------------------------------------------------------

class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

// -------------------------------------------------------------------------
// LinkedList
// -------------------------------------------------------------------------

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  // Insert ------------------------------------------------------------------

  /** Prepend a node. O(1). */
  insertAtBeginning(data) {
    const node = new Node(data);
    if (this.head === null) {
      this.head = node; this.tail = node;
    } else {
      node.next = this.head; this.head = node;
    }
  }

  /** Append a node. O(1) — tail pointer avoids traversal. */
  insertAtEnd(data) {
    const node = new Node(data);
    if (this.head === null) {
      this.head = node; this.tail = node;
    } else {
      this.tail.next = node; this.tail = node;
    }
  }

  /** Insert at arbitrary index. O(n). */
  insertAt(index, data) {
    if (index === 0) { this.insertAtBeginning(data); return; }
    const node = new Node(data);
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      if (current === null) throw new RangeError(`Index ${index} out of range`);
      current = current.next;
    }
    if (current === null) throw new RangeError(`Index ${index} out of range`);
    node.next = current.next;
    current.next = node;
    if (node.next === null) this.tail = node;
  }

  // Remove ------------------------------------------------------------------

  /** Remove head. O(1). Returns removed value or null if empty. */
  removeAtBeginning() {
    if (this.head === null) return null;
    const removed = this.head.data;
    this.head = this.head.next;
    if (this.head === null) this.tail = null;
    return removed;
  }

  /** Remove tail. O(n) for singly linked. Returns removed value or null if empty. */
  removeAtEnd() {
    if (this.head === null) return null;
    const removed = this.tail.data;
    if (this.head === this.tail) {
      this.head = null; this.tail = null;
    } else {
      let current = this.head;
      while (current.next !== this.tail) current = current.next;
      current.next = null; this.tail = current;
    }
    return removed;
  }

  /** Remove at arbitrary index. O(n). Returns removed value or null. */
  removeAt(index) {
    if (this.head === null) return null;
    if (index === 0) return this.removeAtBeginning();
    let current = this.head;
    for (let i = 0; i < index - 1; i++) {
      if (current === null || current.next === null) return null;
      current = current.next;
    }
    if (current === null || current.next === null) return null;
    const removed = current.next.data;
    if (current.next === this.tail) this.tail = current;
    current.next = current.next.next;
    return removed;
  }

  // Search ------------------------------------------------------------------

  /** Return the index of the first match, or -1. O(n). */
  search(target) {
    let current = this.head;
    let index = 0;
    while (current !== null) {
      if (current.data === target) return index;
      current = current.next;
      index++;
    }
    return -1;
  }

  // Utility -----------------------------------------------------------------

  toArray() {
    const result = [];
    let current = this.head;
    while (current !== null) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  get size() {
    let count = 0;
    let current = this.head;
    while (current !== null) { count++; current = current.next; }
    return count;
  }

  toString() {
    return [...this.toArray(), 'null'].join(' → ');
  }
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('LINKED LIST — TESTS');
console.log('============================================================');

// Insert at beginning
console.log('\n--- insertAtBeginning ---');
const ll = new LinkedList();
ll.insertAtBeginning(3); ll.insertAtBeginning(2); ll.insertAtBeginning(1);
check('3 inserts at beginning', ll.toArray(), [1, 2, 3]);
check('head is 1', ll.head.data, 1);
check('tail is 3', ll.tail.data, 3);

// Insert at end
console.log('\n--- insertAtEnd ---');
const ll2 = new LinkedList();
ll2.insertAtEnd(1); ll2.insertAtEnd(2); ll2.insertAtEnd(3);
check('3 appends', ll2.toArray(), [1, 2, 3]);
check('tail is 3', ll2.tail.data, 3);

// Insert at index
console.log('\n--- insertAt ---');
const ll3 = new LinkedList();
ll3.insertAtEnd(1); ll3.insertAtEnd(3);
ll3.insertAt(1, 2);
check('insert at index 1', ll3.toArray(), [1, 2, 3]);
ll3.insertAt(0, 0);
check('insert at index 0', ll3.toArray(), [0, 1, 2, 3]);

// Remove at beginning
console.log('\n--- removeAtBeginning ---');
const ll4 = new LinkedList();
[10, 20, 30].forEach(v => ll4.insertAtEnd(v));
check('removed value is 10', ll4.removeAtBeginning(), 10);
check('list after removal', ll4.toArray(), [20, 30]);
check('head updated to 20', ll4.head.data, 20);

const single = new LinkedList(); single.insertAtEnd(99); single.removeAtBeginning();
check('remove sole element — head is null', single.head, null);
check('remove sole element — tail is null', single.tail, null);
check('remove from empty returns null', new LinkedList().removeAtBeginning(), null);

// Remove at end
console.log('\n--- removeAtEnd ---');
const ll5 = new LinkedList();
[10, 20, 30].forEach(v => ll5.insertAtEnd(v));
check('removed last value is 30', ll5.removeAtEnd(), 30);
check('list after tail removal', ll5.toArray(), [10, 20]);
check('tail updated to 20', ll5.tail.data, 20);

// Remove at index
console.log('\n--- removeAt ---');
const ll6 = new LinkedList();
[10, 20, 30, 40].forEach(v => ll6.insertAtEnd(v));
check('remove at index 2 returns 30', ll6.removeAt(2), 30);
check('list after remove', ll6.toArray(), [10, 20, 40]);

// Search
console.log('\n--- search ---');
const ll7 = new LinkedList();
[5, 10, 15, 20].forEach(v => ll7.insertAtEnd(v));
check('search 15 → index 2', ll7.search(15), 2);
check('search  5 → index 0', ll7.search(5), 0);
check('search 20 → index 3', ll7.search(20), 3);
check('search 99 → -1', ll7.search(99), -1);

// Size
console.log('\n--- size ---');
const ll8 = new LinkedList();
check('empty size = 0', ll8.size, 0);
for (let i = 0; i < 5; i++) ll8.insertAtEnd(i);
check('size after 5 inserts = 5', ll8.size, 5);

// toString
console.log('\n--- toString ---');
const ll9 = new LinkedList();
[1, 2, 3].forEach(v => ll9.insertAtEnd(v));
check('string form', ll9.toString(), '1 → 2 → 3 → null');

console.log('\nAll linked list tests complete.');
