import { useMemo } from 'react';
import { solveNQueens, getQueensState } from '../../algorithms/backtracking/nQueens.js';
import { usePlayback } from '../../engine/usePlayback.js';
import SpeedDial from '../../components/SpeedDial.jsx';
import { useSpeed } from '../../hooks/useSpeed.js';
import { useStoredState } from '../../hooks/useStoredState.js';
import TransportKeys from '../../components/TransportKeys.jsx';
import { layoutTree } from './treeLayout.js';
import { readout } from './readout.js';
import QueensBoard from './QueensBoard.jsx';
import QueensTree from './QueensTree.jsx';
import Printout from './Printout.jsx';
import './QueensDemo.css';

const SIZES = [4, 5, 6];

export default function QueensDemo() {
  const [size, setSize] = useStoredState('tickwork:queens', 4, (n) => SIZES.includes(n));
  const events = useMemo(() => solveNQueens(size), [size]);
  const nodes = useMemo(() => layoutTree(events), [events]);
  const speed = useSpeed('backtracking', 800);

  // People who prefer reduced motion start paused and press Run themselves.
  const autoPlay = useMemo(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const playback = usePlayback(events.length, { delay: speed.delay, autoPlay });
  const { step } = playback;
  const state = getQueensState(events, step);
  const tone = state.current?.type ?? 'start';

  return (
    <div className="instrument">
      <div className="instrument-main">
        <div className="screen">
          <div className="screen-top">
            <label>
              <span className="visually-hidden">Algorithm and board size</span>
              <select
                className="screen-select"
                value={size}
                onChange={(event) => {
                  setSize(Number(event.target.value));
                  playback.seek(0);
                  playback.play();
                }}
              >
                {SIZES.map((n) => (
                  <option key={n} value={n}>
                    N-Queens {n}×{n}
                  </option>
                ))}
              </select>
            </label>
            <span>
              Step {step}/{events.length}
            </span>
          </div>

          <div className="screen-view">
            <QueensBoard size={size} queens={state.queens} current={state.current} />
            <QueensTree size={size} nodes={nodes} state={state} step={step} onSelect={playback.seek} />
          </div>

          <div className={`screen-message tone-${tone}`}>
            <p className="screen-readout">{readout(state.current)}</p>
            <p>{state.current?.message ?? `Place ${size} queens so that none can attack another.`}</p>
          </div>

          <input
            className="screen-timeline"
            type="range"
            min="0"
            max={events.length}
            value={step}
            onChange={(event) => playback.seek(Number(event.target.value))}
            aria-label="Execution timeline"
          />
        </div>

        <div className="controls">
          <TransportKeys playback={playback} />
          <SpeedDial speed={speed} />
        </div>
      </div>

      <Printout events={events} step={step} onSelect={playback.seek} />
    </div>
  );
}
