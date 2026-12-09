import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import './TransportKeys.css';

/** Step back, run/pause and step on. Give it the object returned by usePlayback. */
export default function TransportKeys({ playback }) {
  const { step, isPlaying, isFinished, play, pause, seek } = playback;
  const [Icon, label] = isPlaying ? [Pause, 'Pause'] : isFinished ? [RotateCcw, 'Replay'] : [Play, 'Run'];

  return (
    <div className="transport">
      <button className="key" onClick={() => seek(step - 1)} disabled={step === 0}>
        <SkipBack size={18} aria-hidden="true" />
        Step back
      </button>
      <button className="key key-orange transport-run" onClick={isPlaying ? pause : play}>
        <Icon size={20} aria-hidden="true" />
        {label}
      </button>
      <button className="key" onClick={() => seek(step + 1)} disabled={isFinished}>
        Step on
        <SkipForward size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
