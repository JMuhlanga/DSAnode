/**
 * Breadth-First Search (BFS)
 * ===========================
 * Explores all neighbours at the current depth before moving deeper.
 * Uses a QUEUE (FIFO) internally.
 *
 * Example graph — BFS from A:
 *   A ──── B ──── D
 *   │      │
 *   └──── C ──── E
 *
 *   Level 0: A
 *   Level 1: B, C
 *   Level 2: D, E
 *   Visit order: A → B → C → D → E
 *
 * Shortest path (unweighted): BFS guarantees the fewest edges between
 * any two connected nodes — DFS does NOT.
 *
 * Complexity: O(V + E)
 *
 * Run:  node examples/11_BreadthFirstSearch.js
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
// BFS — returns nodes in visit order
// -------------------------------------------------------------------------

function bfs(graph, start) {
  const visited = new Set([start]);
  const queue   = [start];
  const order   = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const neighbour of (graph.get(node) ?? [])) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        queue.push(neighbour);
      }
    }
  }
  return order;
}

// -------------------------------------------------------------------------
// Shortest path — returns path array or null if unreachable
// -------------------------------------------------------------------------

function shortestPath(graph, start, target) {
  if (start === target) return [start];
  const prev    = new Map();
  const visited = new Set([start]);
  const queue   = [start];
  let found = false;
  while (queue.length > 0 && !found) {
    const node = queue.shift();
    for (const neighbour of (graph.get(node) ?? [])) {
      if (!visited.has(neighbour)) {
        visited.add(neighbour);
        prev.set(neighbour, node);
        if (neighbour === target) { found = true; break; }
        queue.push(neighbour);
      }
    }
  }
  if (!found) return null;
  const path = [];
  let cur = target;
  while (cur !== undefined) {
    path.unshift(cur);
    cur = prev.get(cur);
  }
  return path;
}

// -------------------------------------------------------------------------
// BFS level-order tree traversal
// -------------------------------------------------------------------------

class TreeNode {
  constructor(data, left = null, right = null) {
    this.data = data; this.left = left; this.right = right;
  }
}

function levelOrder(root) {
  if (root === null) return [];
  const result = [], queue = [root];
  while (queue.length > 0) {
    const levelSize = queue.length;
    const level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.data);
      if (node.left  !== null) queue.push(node.left);
      if (node.right !== null) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}

// -------------------------------------------------------------------------
// Tests
// -------------------------------------------------------------------------

console.log('============================================================');
console.log('BREADTH-FIRST SEARCH — TESTS');
console.log('============================================================');

const graph = new Map([
  ['A', ['B', 'C']],
  ['B', ['A', 'D', 'E']],
  ['C', ['A', 'F']],
  ['D', ['B']],
  ['E', ['B', 'F']],
  ['F', ['C', 'E']],
]);

console.log('\n--- BFS visit order ---');
const order = bfs(graph, 'A');
check('starts at A',        order[0], 'A');
check('visits all 6 nodes', order.length, 6);
check('A before B and C',   order.indexOf('A') < order.indexOf('B'), true);
check('B before D and E',   order.indexOf('B') < order.indexOf('D'), true);

console.log('\n--- shortestPath ---');
check('A → A = [A]',          shortestPath(graph, 'A', 'A'), ['A']);
check('A → D = [A,B,D]',      shortestPath(graph, 'A', 'D'), ['A','B','D']);
check('A → F = [A,C,F]',      shortestPath(graph, 'A', 'F'), ['A','C','F']);
check('D → F length = 3',     shortestPath(graph, 'D', 'F')?.length, 3);

const disconnected = new Map([
  ['A', ['B']], ['B', ['A']],
  ['C', ['D']], ['D', ['C']],
]);
check('A → C unreachable → null', shortestPath(disconnected, 'A', 'C'), null);
check('A → B reachable',          shortestPath(disconnected, 'A', 'B'), ['A','B']);

// Level-order tree traversal
console.log('\n--- level-order tree traversal ---');
//        1
//       / \
//      2   3
//     / \   \
//    4   5   6
const treeRoot = new TreeNode(1,
  new TreeNode(2, new TreeNode(4), new TreeNode(5)),
  new TreeNode(3, null, new TreeNode(6))
);
check('level-order',
  levelOrder(treeRoot),
  [[1], [2, 3], [4, 5, 6]]);
check('level-order null root', levelOrder(null), []);
check('level-order single',    levelOrder(new TreeNode(99)), [[99]]);

console.log('\nAll BFS tests complete.');
