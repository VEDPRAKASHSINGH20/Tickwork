// Turns an N-Queens event into the different lengths of text the instrument shows.
const place = (e) => `row ${e.row + 1}, column ${e.col + 1}`;

/** Short capitals for the dot-matrix display. */
export function readout(event) {
  if (!event) return 'Ready';
  if (event.type === 'solved') return 'Solved';
  if (event.type === 'place') return `Queen set: row ${event.row + 1}`;
  if (event.type === 'backtrack') return `Dead end: lift row ${event.row + 1}`;
  const { reason, row } = event.conflict;
  return reason === 'column'
    ? `Column ${event.col + 1} taken by row ${row + 1}`
    : `Diagonal held by row ${row + 1}`;
}

/** One line on the printout. */
export function printLine(event) {
  if (event.type === 'solved') return 'Solved';
  const verb = { place: 'Place', reject: 'Reject', backtrack: 'Lift' }[event.type];
  return `${verb} ${place(event)}`;
}

export function nextLine(event) {
  if (!event) return 'Nothing left to try.';
  if (event.type === 'solved') return 'Next: confirm every row has a queen.';
  return event.type === 'backtrack' ? `Next: step back from ${place(event)}.` : `Next: try ${place(event)}.`;
}
