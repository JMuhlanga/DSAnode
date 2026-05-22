/**
 * Depth-First Search (DFS)
 * =========================
 * Explores as far as possible down each branch before backtracking.
 *
 * Tree DFS traversal orders:
 *
 *           1
 *          / \
 *         2   3
 *        / \
 *       4   5
 *
 *   In-order   (L → Node → R): 4, 2, 5, 1, 3   ← sorted on a BST
 *   Pre-order  (Node → L → R): 1, 2, 4, 5, 3   ← copy / serialise
 *   Post-order (L → R → Node): 4, 5, 2, 3, 1   ← delete / evaluate
 *
 * Graph DFS:  uses a Set to avoid revisiting nodes.
 *
 * Complexity:
 *   Tree  — O(n)
 *   Graph — O(V + E)
 *
 * Run:  node examples/10_DepthFirstSearch.js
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
// Tree node
// -------------------------------------------------------------------------

class TreeNode {
  constructor(data, left = null, right = null) {
    this.data = data; this.left = left; this.right = right;
  }
}

// -------------------------------------------------------------------------
// Tree DFS — recursive
// -------------------------------------------------------------------------

function inOrder(node) {
  if (node === null) return [];
  return [...inOrder(node.left), node.data, ...inOrder(node.right)];
}

function preOrder(node) {
  if (node === null) return [];
  return [node.data, ...preOrder(node.left), ...preOrder(node.right)];
}

function postOrder(node) {
  if (node === null) return [];
  return [...postOrder(node.left), ...postOrder(node.right), node.data];
}

// -------------------------------------------------------------------------
// Tree DFS — iterative pre-order (explicit stack)
// -------------------------------------------------------------------------

function preOrderIterative(root) {
  if (root === null) return [];
  const stack = [root], result = [];
  while (stack.length > 0) {
    const node = stack.pop();
    result.push(node.data);
    if (node.right !== null) stack.push(node.right);
    if (node.left  !== null) stack.push(node.left);
  }
  return result;
}

// -------------------------------------------------------------------------
// Graph DFS — recursive, returns visit order
// -------------------------------------------------------------------------

function dfsGraph(graph, start) {
  const visited = new Set();
  const order   = [];
  function visit(node) {
    if (visited.has(node)) return;
    visited.add(node);
    order.push(node);
    (graph.get(node) ?? []).forEach(visit);
  }
  visit(start);
  return order;
}

/** Returns true if there is any path from start to target. */
function hasPath(graph, start, target) {
  const visited = new Set();
  function visit(node) {
    if (node === target) return true;
    if (visited.has(node)) return false;
    visited.add(node);
    return (graph.get(node) ?? []).some(visit);
  }
  return visit(start);
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('DEPTH-FIRST SEARCH — TESTS');
console.log('============================================================');

// Build tree:
//       1
//      / \
//     2   3
//    / \
//   4   5
const root = new TreeNode(1,
  new TreeNode(2, new TreeNode(4), new TreeNode(5)),
  new TreeNode(3)
);

console.log('\n--- Recursive tree traversals ---');
check('in-order',   inOrder(root),   [4, 2, 5, 1, 3]);
check('pre-order',  preOrder(root),  [1, 2, 4, 5, 3]);
check('post-order', postOrder(root), [4, 5, 2, 3, 1]);

console.log('\n--- Traversals on null root ---');
check('in-order null',   inOrder(null),   []);
check('pre-order null',  preOrder(null),  []);
check('post-order null', postOrder(null), []);

console.log('\n--- Iterative pre-order ---');
check('iterative pre-order', preOrderIterative(root), [1, 2, 4, 5, 3]);
check('iterative pre-order null', preOrderIterative(null), []);

// Single node tree
console.log('\n--- Single-node tree ---');
const single = new TreeNode(42);
check('in-order single',   inOrder(single),   [42]);
check('pre-order single',  preOrder(single),  [42]);
check('post-order single', postOrder(single), [42]);

// Graph DFS
console.log('\n--- Graph DFS ---');
const graph = new Map([
  ['A', ['B', 'C']],
  ['B', ['A', 'D', 'E']],
  ['C', ['A', 'F']],
  ['D', ['B']],
  ['E', ['B', 'F']],
  ['F', ['C', 'E']],
]);
const visited = dfsGraph(graph, 'A');
check('starts at A',        visited[0], 'A');
check('visits all 6 nodes', visited.length, 6);
check('contains all nodes', [...new Set(visited)].sort().join(','), 'A,B,C,D,E,F');

console.log('\n--- hasPath ---');
check('A → F exists',  hasPath(graph, 'A', 'F'), true);
check('A → D exists',  hasPath(graph, 'A', 'D'), true);
check('D → C exists',  hasPath(graph, 'D', 'C'), true);
const disconnected = new Map([['X', ['Y']], ['Y', ['X']], ['Z', []]]);
check('X → Z no path', hasPath(disconnected, 'X', 'Z'), false);

console.log('\nAll DFS tests complete.');
