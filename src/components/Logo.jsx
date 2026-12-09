// A control knob with its pointer: the thing you turn on the bench.
export default function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="17" r="13" fill="var(--key-shadow)" />
      <circle cx="16" cy="15" r="13" fill="var(--key)" />
      <path d="M16 15 24 7" stroke="var(--orange)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
