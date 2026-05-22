# DSA in JavaScript / Node.js

> **Data Structures & Algorithms** — the foundation of writing efficient, scalable code.
>
> - An **Algorithm** is a set of instructions that solve a problem.
> - A **Data Structure** holds and organises data so algorithms can work on it efficiently.
> - DSA helps you reason about *how fast* and *how much memory* your code uses — before it becomes a problem in production.

---

## Table of Contents

1. [Big O Notation](#big-o-notation)
2. [Linked Lists](#linked-lists)
3. [Stacks](#working-with-stacks)
4. [Queues](#working-with-queues)
5. [Hash Tables](#working-with-hash-tables)
6. [Trees & Graphs](#working-with-trees-and-graphs)
7. [Recursion & Dynamic Programming](#recursion--dynamic-programming)
8. [Linear Search & Binary Search](#linear-search--binary-search)
9. [Binary Search Tree (BST)](#binary-search-tree-bst)
10. [Depth-First Search (DFS)](#depth-first-search-dfs)
11. [Breadth-First Search (BFS)](#breadth-first-search-bfs)
12. [Sorting Algorithms](#sorting-algorithms)
13. [Complexity Cheat Sheet](#complexity-cheat-sheet)

---

## Big O Notation

Big O is a mathematical tool for describing how the **time or memory** an algorithm needs grows as the **input size (n)** grows. It always measures the **worst case**.

### Why not seconds or bytes?
The same code runs at different speeds on different hardware. Big O gives a hardware-independent measure.

### Common Complexities (best → worst)

```
Growth rate (n = input size)
──────────────────────────────────────────────────────────────
O(1)        ████  constant       — same cost regardless of n
O(log n)    ████░  logarithmic   — doubles input → +1 step
O(n)        ████████  linear     — cost grows with n
O(n log n)  ████████░  linearithmic — merge sort lives here
O(n²)       ████████████████  quadratic  — nested loops
O(2ⁿ)       ████████████████████████████████  exponential
──────────────────────────────────────────────────────────────
```

### Simplification Rules

| Rule | Example |
|------|---------|
| Drop constants | O(4 + 2n) → **O(n)** |
| Different inputs → different variables | O(n + m) stays **O(n + m)** |
| Drop smaller terms | O(n² + n) → **O(n²)** |

---

## Linked Lists

A linked list is a sequence of **nodes** connected by pointers. Unlike arrays, nodes do **not** need to be in contiguous memory — each node stores data *and* a reference to the next node.

### Singly Linked List

```
HEAD                                        TAIL
 │
 ▼
┌──────┬──────┐   ┌──────┬──────┐   ┌──────┬──────┐
│  10  │  ──────▶ │  20  │  ──────▶ │  30  │ null │
└──────┴──────┘   └──────┴──────┘   └──────┴──────┘
 Node 1              Node 2              Node 3
 (data | next)      (data | next)       (data | next)
```

### Key Properties

- **Head** — the first node (entry point).
- **Tail** — the last node; its `next` pointer is `null`.
- Insertion/deletion at head or tail is **O(1)**.
- Search requires traversal → **O(n)**.

### JavaScript Implementation

```javascript
class Node {
  constructor(data, next = null) {
    this.data = data;
    this.next = next;
  }
}

class LinkedList {
  constructor() { this.head = null; this.tail = null; }
  insertAtEnd(data) { /* O(1) with tail pointer */ }
  removeAtBeginning() { /* returns value or null */ }
}
```

---

## Working with Stacks

A stack follows **LIFO — Last In, First Out**.

### Visual

```
        ┌──────────┐
push →  │   "cat"  │  ← top (peek here)
        ├──────────┤
        │   "dog"  │
        ├──────────┤
        │   "bird" │
        └──────────┘  ← bottom
           pop ↑
```

### Operations

| Operation | Action | Complexity |
|-----------|--------|------------|
| `push(x)` | Add item to top | O(1) |
| `pop()` | Remove & return top — `null` if empty | O(1) |
| `peek()` | Read top (no removal) — `null` if empty | O(1) |
| `isEmpty()` | Check if stack is empty | O(1) |

---

## Working with Queues

A queue follows **FIFO — First In, First Out**.

### Visual

```
  enqueue (add) ──▶                    ──▶ dequeue (remove)
                  ┌────┬────┬────┬────┐
  TAIL ──▶        │ D  │ C  │ B  │ A  │        ◀── HEAD
                  └────┴────┴────┴────┘
              added last              added first (leaves first)
```

### Operations

| Operation | Action | Complexity |
|-----------|--------|------------|
| `enqueue(x)` | Add item to tail | O(1) |
| `dequeue()` | Remove & return head — `null` if empty | O(1) |
| `peek()` | Read head — `null` if empty | O(1) |
| `isEmpty()` | Check if empty | O(1) |

---

## Working with Hash Tables

JavaScript's built-in `Map` provides O(1) average-case key-value operations.

### Map Operations

| Operation | Syntax | Complexity |
|-----------|--------|------------|
| Create | `const m = new Map()` | O(1) |
| Set | `m.set(key, value)` | O(1) avg |
| Get | `m.get(key)` | O(1) avg |
| Has | `m.has(key)` | O(1) avg |
| Delete | `m.delete(key)` | O(1) avg |
| Size | `m.size` | O(1) |

### JavaScript Map

```javascript
const prices = new Map([['lasagna', 14.75], ['sushi', 16.05]]);
prices.set('salad', 8.50);
console.log(prices.get('sushi'));          // → 16.05
console.log(prices.has('burger'));         // → false
console.log(prices.get('burger') ?? 0);   // → 0
```

Plain objects (`{}`) also work as hash maps but `Map` is preferred for
dynamic keys, non-string keys, and when insertion order matters.

---

## Working with Trees and Graphs

### Binary Tree — class-based

```javascript
class TreeNode {
  constructor(data, left = null, right = null) {
    this.data = data; this.left = left; this.right = right;
  }
}
```

### Graphs — adjacency list (Map of arrays)

```javascript
const graph = new Map([
  ['A', ['B', 'C']],
  ['B', ['A', 'D']],
]);
```

### Trees vs Graphs

| Property | Tree | Graph |
|----------|------|-------|
| Cycles | Not allowed | Allowed |
| Connectivity | All nodes connected | Can have isolated nodes |
| Edge count | Exactly n−1 for n nodes | Any number |

---

## Recursion & Dynamic Programming

### Recursion

```javascript
function factorial(n, acc = 1) {
  if (n === 0) return acc;
  return factorial(n - 1, n * acc);  // tail-recursive style
}
```

### Memoisation

```javascript
function fib(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, result);
  return result;
}
```

---

## Linear Search & Binary Search

### Linear Search

```javascript
function linearSearch(items, target) {
  return items.findIndex(x => x === target);  // -1 if not found
}
```

### Binary Search

Works only on **sorted** arrays. O(log n).

```
Step 1: mid=6 < 7 → move lo right
Step 2: mid=9 > 7 → move hi left
Step 3: mid=7 → Found ✓
```

---

## Binary Search Tree (BST)

```
  LEFT subtree values < node value < RIGHT subtree values

              ┌────┐
              │ 50 │
              └──┬─┘
        ┌────────┴────────┐
       ┌┴───┐           ┌──┴─┐
       │ 30 │           │ 70 │
       └─┬──┘           └──┬─┘
      ┌──┴──┐           ┌──┴──┐
    ┌─┴─┐ ┌─┴─┐       ┌─┴─┐ ┌─┴─┐
    │20 │ │40 │       │60 │ │80 │
    └───┘ └───┘       └───┘ └───┘
```

### Deletion Cases

```
Case 1 — Leaf (no children):  simply remove it.
Case 2 — One child:           replace with child.
Case 3 — Two children:        replace with in-order successor.
```

---

## Depth-First Search (DFS)

```
In-order   (L → Node → R): 4, 2, 5, 1, 3   ← sorted output on BST
Pre-order  (Node → L → R): 1, 2, 4, 5, 3   ← copy/serialise tree
Post-order (L → R → Node): 4, 5, 2, 3, 1   ← delete / postfix eval
```

| Complexity | Value |
|------------|-------|
| Tree | O(n) |
| Graph | O(V + E) |

---

## Breadth-First Search (BFS)

```
BFS order: A → B → C → D → E
           └── all of level 1 before level 2 ───┘
```

### BFS vs DFS

```
         BFS                          DFS
         ───                          ───
Strategy: Wide (level by level)        Deep (one path at a time)
Structure: Queue                       Stack / Recursion
Best for:  Shortest path (unweighted)  Mazes, cycle detection
```

---

## Sorting Algorithms

### Bubble Sort — O(n²)
Compare adjacent pairs; swap if out of order.

### Selection Sort — O(n²)
Find the minimum of the unsorted portion; place it at the front.

### Insertion Sort — O(n²) avg, O(n) best
Pick each element and slide it into its correct position.

### Merge Sort — O(n log n)
Divide and conquer.

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}
```

### Quick Sort — O(n log n) avg, O(n²) worst
Partition around a pivot.

```javascript
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const [pivot, ...rest] = arr;
  const left  = rest.filter(x => x <= pivot);
  const right = rest.filter(x => x > pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
}
```

---

## Complexity Cheat Sheet

### Sorting Algorithms

| Algorithm | Best | Average | Worst | Space | Stable? |
|-----------|------|---------|-------|-------|---------|
| Bubble Sort | Ω(n) | Θ(n²) | O(n²) | O(1) | Yes |
| Selection Sort | Ω(n²) | Θ(n²) | O(n²) | O(1) | No |
| Insertion Sort | Ω(n) | Θ(n²) | O(n²) | O(1) | Yes |
| Merge Sort | Ω(n log n) | Θ(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | Ω(n log n) | Θ(n log n) | O(n²) | O(log n) | No |

### Data Structures

| Structure | Access | Search | Insert | Delete | Space |
|-----------|--------|--------|--------|--------|-------|
| Array | O(1) | O(n) | O(n) | O(n) | O(n) |
| Singly Linked List | O(n) | O(n) | O(1)* | O(1)* | O(n) |
| Stack (LIFO) | O(n) | O(n) | O(1) | O(1) | O(n) |
| Queue (FIFO) | O(n) | O(n) | O(1) | O(1) | O(n) |
| Map (Hash Table) | N/A | O(1) avg | O(1) avg | O(1) avg | O(n) |
| BST (balanced) | O(log n) | O(log n) | O(log n) | O(log n) | O(n) |
| BST (unbalanced) | O(n) | O(n) | O(n) | O(n) | O(n) |

*At head/tail with a known pointer.

---

## Running the Examples

Requires Node.js (v18+). Each file is a standalone script.

```bash
# Run a single example
node examples/01_BigONotation.js

# Run all examples
for f in examples/*.js; do node "$f"; done
# Windows PowerShell:
Get-ChildItem examples\*.js | ForEach-Object { node $_.FullName }
```
