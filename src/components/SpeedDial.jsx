import Dial from './Dial.jsx';
import { SPEED_NAMES } from '../hooks/useSpeed.js';

/** The speed knob every instrument carries. Give it the object returned by useSpeed. */
export default function SpeedDial({ speed }) {
  return (
    <Dial
      label="Speed"
      min={0}
      max={SPEED_NAMES.length - 1}
      value={speed.level}
      onChange={speed.setLevel}
      valueText={speed.label}
    />
  );
}
