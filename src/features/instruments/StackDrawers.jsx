import { useMemo } from 'react';
import { solveNQueens, getQueensState } from '../../algorithms/backtracking/nQueens.js';
import { usePlayback } from '../../engine/usePlayback.js';
import { useSpeed } from '../../hooks/useSpeed.js';
import SpeedDial from '../../components/SpeedDial.jsx';
import './instruments.css';

/** The recursion stack of 4-Queens as a rack of drawers: a call opens one, returning shuts it. */
export default function StackDrawers() {
  const events = useMemo(() => solveNQueens(4), []);
  // Start part-way through, where three calls are open.
  const initialStep = useMemo(
    () => events.findIndex((_, i) => getQueensState(events, i).queens.length === 3),
    [events],
  );
  const speed = useSpeed('backtracking-stack', 900);
  const playback = usePlayback(events.length, { initialStep, delay: speed.delay });
  const { queens, current } = getQueensState(events, playback.step);

  const drawers = queens.map((q) => ({ text: `Row ${q.row + 1}: column ${q.col + 1}`, kind: 'open' }));
  if (current?.type === 'reject') {
    drawers.push({ text: `Row ${current.row + 1}: column ${current.col + 1} refused`, kind: 'refused' });
  }
  if (current?.type === 'solved') drawers.forEach((drawer) => (drawer.kind = 'solved'));

  return (
    <div className="drawers">
      <p className="picker-note drawer-title">
        <strong>N-Queens (4×4).</strong> Each open drawer is a call that is still waiting for the next row.
      </p>
      <ol className="drawer-rack" aria-label="Recursion stack, first call at the bottom">
        {[0, 1, 2, 3].map((slot) => {
          const drawer = drawers[slot];
          return drawer ? (
            <li key={`${slot}-${drawer.text}`} className={`drawer drawer-${drawer.kind}`}>
              {drawer.text}
              <span aria-hidden="true" />
            </li>
          ) : (
            <li key={slot} className="drawer drawer-empty">
              Row {slot + 1}: not called
            </li>
          );
        })}
      </ol>
      <p className="instrument-status">{current?.message ?? 'No calls yet.'}</p>
      <div className="instrument-keys">
        <button className="key" onClick={() => playback.seek(playback.step - 1)} disabled={playback.step === 0}>
          Return
        </button>
        <button className="key" onClick={() => playback.seek(playback.step + 1)} disabled={playback.isFinished}>
          Next call
        </button>
        <button
          className="key key-orange"
          onClick={playback.isPlaying ? playback.pause : playback.play}
        >
          {playback.isPlaying ? 'Pause' : playback.isFinished ? 'Replay' : 'Run'}
        </button>
        <SpeedDial speed={speed} />
      </div>
    </div>
  );
}
