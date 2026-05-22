/**
 * Trees and Graphs
 * =================
 * A TREE is a hierarchical structure with nodes and edges, no cycles.
 * A GRAPH is a more general structure — nodes (vertices) connected by edges,
 * which may contain cycles and disconnected components.
 *
 * Binary Tree:
 *               ┌────┐
 *               │  1 │
 *               └──┬─┘
 *         ┌────────┴────────┐
 *        ┌┴───┐           ┌──┴─┐
 *        │  2 │           │  3 │
 *        └─┬──┘           └────┘
 *       ┌──┴──┐
 *      ┌┴─┐ ┌─┴┐
 *      │4 │ │5 │
 *      └──┘ └──┘
 *
 * Graph (adjacency list — Map of Arrays):
 *   A ──── B ──── D
 *   │      │
 *   └──── C
 *
 * Run:  node examples/06_TreesAndGraphs.js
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
// Binary Tree Node
// -------------------------------------------------------------------------

class TreeNode {
  constructor(data, left = null, right = null) {
    this.data = data; this.left = left; this.right = right;
  }
}

// -------------------------------------------------------------------------
// Tree utilities
// -------------------------------------------------------------------------

function treeSize(node) {
  if (node === null) return 0;
  return 1 + treeSize(node.left) + treeSize(node.right);
}

function treeHeight(node) {
  if (node === null) return 0;
  return 1 + Math.max(treeHeight(node.left), treeHeight(node.right));
}

function treeContains(node, target) {
  if (node === null) return false;
  return node.data === target
    || treeContains(node.left, target)
    || treeContains(node.right, target);
}

/** In-order traversal: Left → Node → Right */
function inOrder(node) {
  if (node === null) return [];
  return [...inOrder(node.left), node.data, ...inOrder(node.right)];
}

// -------------------------------------------------------------------------
// Graph — undirected, adjacency list (Map of Arrays)
// -------------------------------------------------------------------------

function addEdge(graph, a, b) {
  if (!graph.has(a)) graph.set(a, []);
  if (!graph.has(b)) graph.set(b, []);
  graph.get(a).push(b);
  graph.get(b).push(a);
}

function neighbours(graph, node) {
  return graph.get(node) ?? [];
}

function isConnected(graph, a, b) {
  return neighbours(graph, a).includes(b);
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('TREES AND GRAPHS — TESTS');
console.log('============================================================');

// Build tree:
//        1
//       / \
//      2   3
//     / \
//    4   5
const tree = new TreeNode(1,
  new TreeNode(2, new TreeNode(4), new TreeNode(5)),
  new TreeNode(3)
);

console.log('\n--- Tree size and height ---');
check('size of 5-node tree', treeSize(tree), 5);
check('height of tree',      treeHeight(tree), 3);
check('size of null',        treeSize(null),   0);
check('height of null',      treeHeight(null), 0);

console.log('\n--- treeContains ---');
check('contains 4 → true',  treeContains(tree, 4), true);
check('contains 3 → true',  treeContains(tree, 3), true);
check('contains 9 → false', treeContains(tree, 9), false);
check('contains 1 → true',  treeContains(tree, 1), true);

console.log('\n--- inOrder traversal ---');
const bst = new TreeNode(2, new TreeNode(1), new TreeNode(3));
check('in-order [1,2,3]', inOrder(bst), [1, 2, 3]);
check('in-order of 5-node tree', inOrder(tree), [4, 2, 5, 1, 3]);
check('in-order of null', inOrder(null), []);

console.log('\n--- Graph (undirected, adjacency list) ---');
const g = new Map();
addEdge(g, 'A', 'B');
addEdge(g, 'A', 'C');
addEdge(g, 'B', 'D');

check("A's neighbours include B", neighbours(g, 'A').includes('B'), true);
check("A's neighbours include C", neighbours(g, 'A').includes('C'), true);
check('A not connected to D directly', isConnected(g, 'A', 'D'), false);
check('B connected to D', isConnected(g, 'B', 'D'), true);
check('D connected back to B', isConnected(g, 'D', 'B'), true);
check('unknown node has no neighbours', neighbours(g, 'Z'), []);

console.log('\nAll tree and graph tests complete.');
