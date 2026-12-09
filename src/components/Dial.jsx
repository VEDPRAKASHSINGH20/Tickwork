import './Dial.css';

/**
 * A knob backed by a real range input, so dragging, tapping and arrow keys all work.
 * Drag left to turn it down, right to turn it up.
 */
export default function Dial({ label, min, max, value, onChange, valueText }) {
  const angle = -130 + ((value - min) / (max - min)) * 260;

  return (
    <label className="dial">
      <span className="dial-label">
        {label}
        <strong>{valueText}</strong>
      </span>
      <span className="dial-knob">
        <span className="dial-pointer" style={{ transform: `rotate(${angle}deg)` }} />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          aria-label={label}
          aria-valuetext={valueText}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </span>
    </label>
  );
}
