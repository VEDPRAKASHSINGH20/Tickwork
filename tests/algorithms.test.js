import test from 'node:test';
import assert from 'node:assert/strict';
import { solveNQueens, getQueensState } from '../src/algorithms/backtracking/nQueens.js';
import { SORTS, getArrayAt } from '../src/algorithms/sorting/index.js';
import { bfs } from '../src/algorithms/pathfinding/bfs.js';
import { PATHFINDERS } from '../src/algorithms/pathfinding/search.js';
import { layoutTree } from '../src/features/backtracking/treeLayout.js';

function isValidSolution(queens, size) {
  return (
    queens.length === size &&
    queens.every((a, i) =>
      queens.every(
        (b, j) => i === j || (a.col !== b.col && Math.abs(a.col - b.col) !== Math.abs(a.row - b.row)),
      ),
    )
  );
}

test('N-Queens ends on a valid solution for sizes 4 to 8', () => {
  for (let size = 4; size <= 8; size++) {
    const events = solveNQueens(size);
    assert.equal(events.at(-1).type, 'solved');
    assert.ok(isValidSolution(getQueensState(events, events.length).queens, size));
  }
});

test('N-Queens reports no solution for size 3 and leaves the board empty', () => {
  const events = solveNQueens(3);
  assert.ok(!events.some((event) => event.type === 'solved'));
  assert.equal(getQueensState(events, events.length).queens.length, 0);
});

test('stepping to the start gives an empty board', () => {
  assert.equal(getQueensState(solveNQueens(4), 0).queens.length, 0);
});

test('the tree has one node per decision, plus the root', () => {
  const events = solveNQueens(4);
  const decisions = events.filter((e) => e.type === 'place' || e.type === 'reject').length;
  const nodes = layoutTree(events);
  assert.equal(nodes.length, decisions + 1);
  assert.ok(nodes.every((node) => node.x >= 0 && node.x <= 1));
});

test('every sorting algorithm sorts, including duplicates and edge cases', () => {
  const random = Array.from({ length: 60 }, (_, i) => (i * 37 + 11) % 53);
  const inputs = [[], [1], [3, 1, 2], [5, 5, 1, 9, 1], [4, 3, 2, 1], [1, 2, 3], random];
  for (const sort of SORTS) {
    for (const input of inputs) {
      const events = sort.run(input);
      assert.deepEqual(
        getArrayAt(input, events, events.length),
        [...input].sort((a, b) => a - b),
        `${sort.name} on [${input.slice(0, 6)}]`,
      );
    }
  }
});

test('sorting does not modify its input and stepping back reproduces the input', () => {
  const input = [9, 4, 7, 1];
  for (const sort of SORTS) {
    const events = sort.run(input);
    assert.deepEqual(input, [9, 4, 7, 1]);
    assert.deepEqual(getArrayAt(input, events, 0), input);
  }
});

test('compare and swap events report the values that were really there', () => {
  const input = [5, 2, 8, 1, 9, 3];
  for (const sort of SORTS.filter((s) => s.id !== 'merge')) {
    const events = sort.run(input);
    events.forEach((event, i) => {
      if (event.type === 'overwrite') return;
      const before = getArrayAt(input, events, i);
      assert.deepEqual(event.indices.map((index) => before[index]), event.values, sort.name);
    });
  }
});

const open = { rows: 5, cols: 6, start: 0, end: 29 };

test('BFS finds a shortest path and returns none when walled off', () => {
  const grid = { rows: 3, cols: 3, start: 0, end: 8 };
  assert.equal(bfs({ ...grid, walls: new Set() }).path.length, 5);
  assert.deepEqual(bfs({ ...grid, walls: new Set([5, 7]) }).path, []);
});

test('every pathfinder returns a valid path, or none when blocked', () => {
  const walls = new Set([7, 8, 9, 10, 14, 20, 21, 22]);
  for (const finder of PATHFINDERS) {
    const { path } = finder.run({ ...open, walls });
    assert.equal(path[0], open.start, finder.name);
    assert.equal(path.at(-1), open.end, finder.name);
    path.slice(1).forEach((cell, i) => {
      const gap = Math.abs(cell - path[i]);
      assert.ok(gap === 1 || gap === open.cols, `${finder.name} moves one cell at a time`);
      assert.ok(!walls.has(cell), `${finder.name} avoids walls`);
    });
    assert.deepEqual(finder.run({ ...open, walls: new Set([1, 6]) }).path, [], finder.name);
  }
});

test('the pathfinders that promise shortest paths match breadth-first', () => {
  const walls = new Set([7, 8, 9, 10, 14, 20, 21, 22]);
  const best = bfs({ ...open, walls }).path.length;
  for (const finder of PATHFINDERS.filter((f) => f.shortest)) {
    assert.equal(finder.run({ ...open, walls }).path.length, best, finder.name);
  }
});

test('A* explores no more cells than Dijkstra on an open grid', () => {
  const run = (id) => PATHFINDERS.find((f) => f.id === id).run({ ...open, walls: new Set() }).visited.length;
  assert.ok(run('astar') <= run('dijkstra'));
});
