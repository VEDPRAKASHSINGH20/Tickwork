import './AlgoPicker.css';

/**
 * Names the algorithm that is loaded and lets you swap it.
 * options: [{ id, name, note }]. onChange receives the chosen id as a string.
 */
export default function AlgoPicker({ label = 'Algorithm', options, value, onChange, disabled }) {
  const current = options.find((option) => String(option.id) === String(value)) ?? options[0];

  return (
    <div className="picker">
      <label className="picker-label">
        <span>{label}</span>
        <select value={current.id} disabled={disabled} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
      </label>
      <p className="picker-note">
        <strong>{current.name}.</strong> {current.note}
      </p>
    </div>
  );
}
