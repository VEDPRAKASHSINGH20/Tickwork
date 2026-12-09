import { useMemo, useState } from 'react';
import { SORTS, getArrayAt } from '../../algorithms/sorting/index.js';
import { usePlayback } from '../../engine/usePlayback.js';
import { useSpeed } from '../../hooks/useSpeed.js';
import { useStoredState } from '../../hooks/useStoredState.js';
import AlgoPicker from '../../components/AlgoPicker.jsx';
import SpeedDial from '../../components/SpeedDial.jsx';
import './instruments.css';

const FIRST_INPUT = [38, 21, 72, 90, 55, 12, 64, 83];

function shuffled(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function describe(event) {
  const [a, b] = event.values ?? [];
  if (event.type === 'compare') return `Comparing ${a} and ${b}.`;
  if (event.type === 'swap') return `Swapping ${a} and ${b}, so the smaller one comes first.`;
  return `Writing ${event.value} into position ${event.indices[0] + 1}.`;
}

/** Each value is a fader: set the input by hand, pick a sorting algorithm, and watch it work. */
export default function FaderDesk() {
  const [input, setInput] = useState(FIRST_INPUT);
  const [sortId, setSortId] = useStoredState('tickwork:sort', 'bubble', (id) => SORTS.some((s) => s.id === id));
  const sort = SORTS.find((s) => s.id === sortId);
  const speed = useSpeed('sorting', 450);

  const events = useMemo(() => sort.run(input), [sort, input]);
  const playback = usePlayback(events.length, { delay: speed.delay });
  const { step, isPlaying, isFinished } = playback;

  const values = getArrayAt(input, events, step);
  const current = step > 0 && !isFinished ? events[step - 1] : null;
  const done = events.slice(0, step);
  const comparisons = done.filter((e) => e.type === 'compare').length;
  const changes = done.filter((e) => e.type !== 'compare').length;

  function load(nextInput) {
    playback.seek(0);
    setInput(nextInput);
  }

  let message = 'Drag a fader to change a value, then press Sort.';
  if (current) message = describe(current);
  else if (step > 0) message = `${sort.name} finished: smallest to largest.`;

  return (
    <div className="faders">
      <AlgoPicker
        options={SORTS}
        value={sortId}
        disabled={isPlaying}
        onChange={(id) => {
          playback.seek(0);
          setSortId(id);
        }}
      />
      <div className="fader-row">
        {values.map((value, index) => {
          const kind = current?.indices.includes(index) ? (current.type === 'compare' ? 'compare' : 'swap') : '';
          return (
            <div key={index} className={`fader ${kind && `fader-${kind}`}`}>
              <input
                type="range"
                min="5"
                max="99"
                value={value}
                disabled={isPlaying}
                aria-label={`Value ${index + 1}`}
                onChange={(event) => load(values.with(index, Number(event.target.value)))}
              />
              <span>{value}</span>
            </div>
          );
        })}
      </div>
      <p className="instrument-status">{message}</p>
      <p className="instrument-counts">
        Comparisons {comparisons} · {sort.id === 'merge' ? 'Writes' : 'Swaps'} {changes}
      </p>
      <div className="instrument-keys">
        <button className="key key-orange" onClick={isPlaying ? playback.pause : playback.play}>
          {isPlaying ? 'Pause' : isFinished && step > 0 ? 'Replay' : 'Sort'}
        </button>
        <button className="key" onClick={() => load(shuffled(values))} disabled={isPlaying}>
          Shuffle
        </button>
        <SpeedDial speed={speed} />
      </div>
    </div>
  );
}
