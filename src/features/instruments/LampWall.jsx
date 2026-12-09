import { useMemo, useRef, useState } from 'react';
import { PATHFINDERS } from '../../algorithms/pathfinding/search.js';
import { usePlayback } from '../../engine/usePlayback.js';
import { useSpeed } from '../../hooks/useSpeed.js';
import { useStoredState } from '../../hooks/useStoredState.js';
import AlgoPicker from '../../components/AlgoPicker.jsx';
import SpeedDial from '../../components/SpeedDial.jsx';
import './instruments.css';

const ROWS = 9;
const COLS = 10;
const START = 4 * COLS + 1;
const END = 4 * COLS + 8;
const FIRST_WALLS = [1, 2, 3, 4, 5].map((row) => row * COLS + 4).concat([56, 57]);
const ARROWS = { ArrowUp: -COLS, ArrowDown: COLS, ArrowLeft: -1, ArrowRight: 1 };

/** Lamps warm up in the order the chosen search reaches them. */
export default function LampWall() {
  const [walls, setWalls] = useState(() => new Set(FIRST_WALLS));
  const [hasRun, setHasRun] = useState(false);
  const [focusCell, setFocusCell] = useState(0); // only one lamp is in the tab order
  const [algoId, setAlgoId] = useStoredState('tickwork:path', 'bfs', (id) => PATHFINDERS.some((p) => p.id === id));
  const algo = PATHFINDERS.find((p) => p.id === algoId);
  const speed = useSpeed('pathfinding', 70);
  const grid = useRef(null);

  const { visited, path } = useMemo(
    () => algo.run({ rows: ROWS, cols: COLS, walls, start: START, end: END }),
    [algo, walls],
  );
  const total = visited.length + path.length;
  const playback = usePlayback(total, { delay: speed.delay });

  // Until a search is run, show the finished result so it updates as walls change.
  const step = hasRun ? playback.step : total;
  const seen = new Set(visited.slice(0, step));
  const onPath = new Set(path.slice(0, Math.max(0, step - visited.length)));

  function reset() {
    playback.seek(0);
    setHasRun(false);
  }

  function toggleWall(cell) {
    if (cell === START || cell === END) return;
    const next = new Set(walls);
    if (!next.delete(cell)) next.add(cell);
    reset();
    setWalls(next);
  }

  function moveFocus(event) {
    const offset = ARROWS[event.key];
    if (!offset) return;
    event.preventDefault();
    const next = focusCell + offset;
    const sameRow = Math.floor(next / COLS) === Math.floor(focusCell / COLS);
    if (next < 0 || next >= ROWS * COLS || (Math.abs(offset) === 1 && !sameRow)) return;
    setFocusCell(next);
    grid.current.children[next].focus();
  }

  function run() {
    setHasRun(true);
    playback.seek(0);
    playback.play();
  }

  const result = path.length
    ? `Explored ${visited.length} cells. Path: ${path.length - 1} moves${algo.shortest ? ', the shortest.' : ', not guaranteed shortest.'}`
    : 'The goal is walled off.';

  return (
    <div className="lamps">
      <AlgoPicker
        options={PATHFINDERS}
        value={algoId}
        disabled={playback.isPlaying}
        onChange={(id) => {
          reset();
          setAlgoId(id);
        }}
      />
      <div
        className="lamp-grid"
        style={{ '--cols': COLS }}
        ref={grid}
        role="group"
        aria-label="Search grid. Arrow keys move, Enter adds or removes a wall."
        onKeyDown={moveFocus}
      >
        {Array.from({ length: ROWS * COLS }, (_, cell) => {
          let kind = '';
          let name = 'not reached';
          if (walls.has(cell)) [kind, name] = ['is-wall', 'wall'];
          else if (onPath.has(cell)) [kind, name] = ['is-path', 'on the path'];
          else if (seen.has(cell)) [kind, name] = ['is-seen', 'reached'];
          if (cell === START) [kind, name] = ['is-start', 'start'];
          if (cell === END) [kind, name] = ['is-end', 'goal'];
          return (
            <button
              key={cell}
              type="button"
              className={`lamp ${kind}`}
              tabIndex={cell === focusCell ? 0 : -1}
              aria-label={`Row ${Math.floor(cell / COLS) + 1}, column ${(cell % COLS) + 1}: ${name}`}
              onFocus={() => setFocusCell(cell)}
              onClick={() => toggleWall(cell)}
            />
          );
        })}
      </div>
      <p className="instrument-status" role="status">
        {algo.name}. {result} Press a lamp to build a wall.
      </p>
      <div className="instrument-keys">
        <button className="key key-orange" onClick={run} disabled={playback.isPlaying}>
          Search
        </button>
        <SpeedDial speed={speed} />
      </div>
    </div>
  );
}
