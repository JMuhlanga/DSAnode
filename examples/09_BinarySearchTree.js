/**
 * Binary Search Tree (BST)
 * ==========================
 * A BST maintains the invariant:
 *   left subtree values < node value < right subtree values
 *
 *               ┌────┐
 *               │ 50 │
 *               └──┬─┘
 *         ┌────────┴────────┐
 *        ┌┴───┐           ┌──┴─┐
 *        │ 30 │           │ 70 │
 *        └─┬──┘           └──┬─┘
 *       ┌──┴──┐           ┌──┴──┐
 *     ┌─┴─┐ ┌─┴─┐       ┌─┴─┐ ┌─┴─┐
 *     │20 │ │40 │       │60 │ │80 │
 *     └───┘ └───┘       └───┘ └───┘
 *
 * Deletion cases:
 *   Case 1 — Leaf (no children):  simply remove it.
 *   Case 2 — One child:           replace node with its child.
 *   Case 3 — Two children:        replace with in-order successor
 *                                  (smallest value in right subtree).
 *
 * Run:  node examples/09_BinarySearchTree.js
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
// Node
// -------------------------------------------------------------------------

class BSTNode {
  constructor(data) { this.data = data; this.left = null; this.right = null; }
}

// -------------------------------------------------------------------------
// BST
// -------------------------------------------------------------------------

class BST {
  constructor() { this.root = null; }

  // Insert ------------------------------------------------------------------

  insert(data) { this.root = this._insert(this.root, data); }

  _insert(node, data) {
    if (node === null) return new BSTNode(data);
    if (data < node.data) node.left  = this._insert(node.left,  data);
    else if (data > node.data) node.right = this._insert(node.right, data);
    return node;
  }

  // Search ------------------------------------------------------------------

  contains(data) { return this._search(this.root, data); }

  _search(node, data) {
    if (node === null) return false;
    if (data === node.data) return true;
    return data < node.data
      ? this._search(node.left, data)
      : this._search(node.right, data);
  }

  // Delete ------------------------------------------------------------------

  delete(data) { this.root = this._delete(this.root, data); }

  _delete(node, data) {
    if (node === null) return null;
    if (data < node.data) { node.left  = this._delete(node.left,  data); return node; }
    if (data > node.data) { node.right = this._delete(node.right, data); return node; }
    // Found the node to delete
    if (node.left  === null) return node.right;   // Case 1 / 2
    if (node.right === null) return node.left;    // Case 2
    // Case 3: two children — find in-order successor (min of right subtree)
    const successor = this._findMin(node.right);
    node.data  = successor.data;
    node.right = this._delete(node.right, successor.data);
    return node;
  }

  _findMin(node) {
    while (node.left !== null) node = node.left;
    return node;
  }

  // Traversals --------------------------------------------------------------

  inOrder() {
    const result = [];
    const visit = (node) => {
      if (node === null) return;
      visit(node.left); result.push(node.data); visit(node.right);
    };
    visit(this.root);
    return result;
  }

  preOrder() {
    const result = [];
    const visit = (node) => {
      if (node === null) return;
      result.push(node.data); visit(node.left); visit(node.right);
    };
    visit(this.root);
    return result;
  }

  get height() {
    const h = (node) => node === null ? 0 : 1 + Math.max(h(node.left), h(node.right));
    return h(this.root);
  }

  get size() {
    const s = (node) => node === null ? 0 : 1 + s(node.left) + s(node.right);
    return s(this.root);
  }
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('BINARY SEARCH TREE — TESTS');
console.log('============================================================');

const bst = new BST();
[50, 30, 70, 20, 40, 60, 80].forEach(v => bst.insert(v));

console.log('\n--- Insert & traversal ---');
check('in-order sorted', bst.inOrder(), [20, 30, 40, 50, 60, 70, 80]);
check('pre-order',       bst.preOrder(), [50, 30, 20, 40, 70, 60, 80]);
check('size = 7',        bst.size,    7);
check('height = 3',      bst.height,  3);

console.log('\n--- Search ---');
check('contains 40 → true',  bst.contains(40), true);
check('contains 50 → true',  bst.contains(50), true);
check('contains 80 → true',  bst.contains(80), true);
check('contains 99 → false', bst.contains(99), false);
check('contains 10 → false', bst.contains(10), false);

// Deletion — Case 1: leaf (20)
console.log('\n--- Delete leaf (case 1) ---');
bst.delete(20);
check('in-order after deleting 20', bst.inOrder(), [30, 40, 50, 60, 70, 80]);
check('contains 20 → false', bst.contains(20), false);

// Deletion — Case 2: one child (30 now has only right child 40)
console.log('\n--- Delete one-child node (case 2) ---');
bst.delete(30);
check('in-order after deleting 30', bst.inOrder(), [40, 50, 60, 70, 80]);
check('contains 30 → false', bst.contains(30), false);
check('contains 40 still true', bst.contains(40), true);

// Deletion — Case 3: two children (50 — root)
console.log('\n--- Delete two-child node / root (case 3) ---');
bst.delete(50);
check('in-order after deleting 50', bst.inOrder(), [40, 60, 70, 80]);
check('contains 50 → false', bst.contains(50), false);
check('size after 3 deletes = 4', bst.size, 4);

// Delete non-existent
console.log('\n--- Delete non-existent ---');
bst.delete(999);
check('size unchanged after deleting 999', bst.size, 4);

// Duplicates ignored
console.log('\n--- Duplicate insert ---');
const bst2 = new BST();
bst2.insert(5); bst2.insert(5); bst2.insert(5);
check('duplicate inserts: size = 1', bst2.size, 1);
check('duplicate inserts: in-order', bst2.inOrder(), [5]);

console.log('\nAll BST tests complete.');
