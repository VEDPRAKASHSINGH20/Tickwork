/**
 * Breadth-first search on a grid. Cells are numbered row by row: id = row * cols + col.
 * Returns the cells in the order they were visited, and the shortest path (empty if blocked).
 */
export function bfs({ rows, cols, walls, start, end }) {
  const cameFrom = new Map([[start, null]]);
  const queue = [start];
  const visited = [];

  for (let head = 0; head < queue.length; head++) {
    const cell = queue[head];
    visited.push(cell);
    if (cell === end) break;

    for (const next of neighbours(cell, rows, cols)) {
      if (walls.has(next) || cameFrom.has(next)) continue;
      cameFrom.set(next, cell);
      queue.push(next);
    }
  }

  const path = [];
  if (cameFrom.has(end)) {
    for (let cell = end; cell !== null; cell = cameFrom.get(cell)) path.unshift(cell);
  }
  return { visited, path };
}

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
