import { bfs } from './bfs.js';

const COST = 1; // every step costs the same on this grid

function neighbours(cell, rows, cols) {
  const row = Math.floor(cell / cols);
  const col = cell % cols;
  const result = [];
  if (row > 0) result.push(cell - cols);
  if (col < cols - 1) result.push(cell + 1);
  if (row < rows - 1) result.push(cell + cols);
  if (col > 0) result.push(cell - 1);
  return result;
}

function pathTo(end, cameFrom) {
  const path = [];
  if (!cameFrom.has(end)) return path;
  for (let cell = end; cell !== null; cell = cameFrom.get(cell)) path.unshift(cell);
  return path;
}

/** Depth-first search: dive down one corridor, back up when stuck. */
function dfs({ rows, cols, walls, start, end }) {
  const cameFrom = new Map();
  const visited = [];
  const stack = [[start, null]];

  while (stack.length) {
    const [cell, parent] = stack.pop();
    if (cameFrom.has(cell)) continue;
    cameFrom.set(cell, parent);
    visited.push(cell);
    if (cell === end) break;
    // Pushed in reverse so the first neighbour is explored first.
    for (const next of neighbours(cell, rows, cols).reverse()) {
      if (!walls.has(next) && !cameFrom.has(next)) stack.push([next, cell]);
    }
  }
  return { visited, path: pathTo(end, cameFrom) };
}

/**
 * Dijkstra, A* and greedy best-first are the same loop with a different priority:
 *   dijkstra: g          (cost so far)
 *   astar:    g + h      (cost so far + guess of what is left)
 *   greedy:   h          (guess only)
 */
function bestFirst(priorityOf) {
  return ({ rows, cols, walls, start, end }) => {
    const heuristic = (cell) =>
      Math.abs(Math.floor(cell / cols) - Math.floor(end / cols)) + Math.abs((cell % cols) - (end % cols));

    const cost = new Map([[start, 0]]);
    const cameFrom = new Map([[start, null]]);
    const closed = new Set();
    const open = [{ cell: start, priority: 0, order: 0 }];
    const visited = [];
    let order = 1;

    while (open.length) {
      // Take the lowest priority; the earliest added wins ties.
      let best = 0;
      for (let i = 1; i < open.length; i++) {
        const a = open[i];
        const b = open[best];
        if (a.priority < b.priority || (a.priority === b.priority && a.order < b.order)) best = i;
      }
      const { cell } = open.splice(best, 1)[0];
      if (closed.has(cell)) continue;
      closed.add(cell);
      visited.push(cell);
      if (cell === end) break;

      for (const next of neighbours(cell, rows, cols)) {
        if (walls.has(next) || closed.has(next)) continue;
        const g = cost.get(cell) + COST;
        if (cost.has(next) && g >= cost.get(next)) continue;
        cost.set(next, g);
        cameFrom.set(next, cell);
        open.push({ cell: next, priority: priorityOf(g, heuristic(next)), order: order++ });
      }
    }
    return { visited, path: closed.has(end) ? pathTo(end, cameFrom) : [] };
  };
}

// The list the pickers are built from. `shortest` says whether the path is guaranteed shortest.
export const PATHFINDERS = [
  { id: 'bfs', name: 'Breadth-first search', shortest: true, run: bfs, note: 'Explores in rings, nearest cells first. Always finds a shortest path.' },
  { id: 'dfs', name: 'Depth-first search', shortest: false, run: dfs, note: 'Follows one corridor as far as it goes, then backs up. The path it finds can be long.' },
  { id: 'dijkstra', name: "Dijkstra's algorithm", shortest: true, run: bestFirst((g) => g), note: 'Always expands the cheapest known cell. Every step costs 1 here, so it matches breadth-first.' },
  { id: 'astar', name: 'A* search', shortest: true, run: bestFirst((g, h) => g + h), note: 'Like Dijkstra, but leans toward the goal using the distance left. Usually explores fewer cells.' },
  { id: 'greedy', name: 'Greedy best-first', shortest: false, run: bestFirst((g, h) => h), note: 'Heads for the goal using distance left alone. Quick, but the path may not be shortest.' },
];
