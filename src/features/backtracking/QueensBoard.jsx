import { Crown, X } from 'lucide-react';

export default function QueensBoard({ size, queens, current }) {
  const rejected = current?.type === 'reject' ? current : null;
  const removed = current?.type === 'backtrack' ? current : null;
  const solved = current?.type === 'solved';
  const description = queens.length
    ? queens.map((q) => `row ${q.row + 1} column ${q.col + 1}`).join(', ')
    : 'none';

  const cells = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const at = (item) => item && item.row === row && item.col === col;
      const hasQueen = queens.some(at);
      const classes = ['square'];
      if (hasQueen && solved) classes.push('square-solved');
      if (at(rejected) || at(removed)) classes.push('square-rejected');
      if (at(rejected?.conflict)) classes.push('square-attacker');

      cells.push(
        <div key={`${row}-${col}`} className={classes.join(' ')}>
          {hasQueen && <Crown className="queen" aria-hidden="true" />}
          {at(rejected) && <X className="cross" aria-hidden="true" />}
          {at(removed) && <Crown className="queen queen-leaving" aria-hidden="true" />}
        </div>,
      );
    }
  }

  return (
    <div
      className="board"
      style={{ '--size': size }}
      role="img"
      aria-label={`Chessboard. Queens: ${description}.`}
    >
      {cells}
      {/* The line of attack shows why a square was refused. */}
      {rejected && (
        <svg className="attack-line" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <line
            x1={rejected.conflict.col + 0.5}
            y1={rejected.conflict.row + 0.5}
            x2={rejected.col + 0.5}
            y2={rejected.row + 0.5}
          />
        </svg>
      )}
    </div>
  );
}
