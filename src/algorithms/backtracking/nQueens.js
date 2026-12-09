/**
 * N-Queens as a list of events. No React here: the UI only replays what this returns.
 * Rows and columns are counted from 0; messages count from 1 for people.
 * Stops at the first solution.
 */
export function solveNQueens(size) {
  const events = [];
  const queens = []; // queens[row] = column
  let nextNodeId = 1; // node 0 is the empty board

  function findConflict(row, col) {
    for (let r = 0; r < row; r++) {
      if (queens[r] === col) return { row: r, col, reason: 'column' };
      if (Math.abs(queens[r] - col) === row - r) return { row: r, col: queens[r], reason: 'diagonal' };
    }
    return null;
  }

  function placeRow(row, parentId) {
    if (row === size) {
      events.push({ type: 'solved', nodeId: parentId, message: `All ${size} queens are safe. Solved.` });
      return true;
    }

    for (let col = 0; col < size; col++) {
      const node = { nodeId: nextNodeId++, parentId, row, col };
      const where = `row ${row + 1}, column ${col + 1}`;
      const conflict = findConflict(row, col);

      if (conflict) {
        events.push({
          type: 'reject',
          ...node,
          conflict,
          message: `Not ${where}: the queen in row ${conflict.row + 1} is on the same ${conflict.reason}.`,
        });
        continue;
      }

      queens[row] = col;
      events.push({ type: 'place', ...node, message: `Placed a queen at ${where}. It is safe so far.` });

      if (placeRow(row + 1, node.nodeId)) return true;

      queens.length = row;
      events.push({
        type: 'backtrack',
        ...node,
        message: `Nothing below works, so remove the queen from ${where} and try the next column.`,
      });
    }
    return false;
  }

  placeRow(0, 0);
  return events;
}

/** The board and branch statuses after the first `step` events. */
export function getQueensState(events, step) {
  const queens = [];
  const status = new Map(); // nodeId -> 'open' | 'rejected' | 'failed' | 'solved'
  const path = []; // node ids from the first row down to the deepest queen

  for (const event of events.slice(0, step)) {
    if (event.type === 'place') {
      queens.push({ row: event.row, col: event.col });
      path.push(event.nodeId);
      status.set(event.nodeId, 'open');
    } else if (event.type === 'reject') {
      status.set(event.nodeId, 'rejected');
    } else if (event.type === 'backtrack') {
      queens.pop();
      path.pop();
      status.set(event.nodeId, 'failed');
    } else if (event.type === 'solved') {
      path.forEach((id) => status.set(id, 'solved'));
    }
  }

  return { queens, status, path, current: step > 0 ? events[step - 1] : null };
}
