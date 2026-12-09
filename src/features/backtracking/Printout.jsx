import { useEffect, useRef } from 'react';
import { nextLine, printLine } from './readout.js';

/** A paper tape of everything that has happened. Press any line to go back to it. */
export default function Printout({ events, step, onSelect }) {
  const tape = useRef(null);

  // Keep the newest line in view without scrolling the page itself.
  useEffect(() => {
    tape.current.scrollTop = tape.current.scrollHeight;
  }, [step]);

  return (
    <section className="printout" aria-label="Printout of past steps">
      <h2>Printout</h2>
      <div className="printout-window">
        <ol ref={tape}>
          {events.slice(0, step).map((event, index) => (
            <li key={index}>
              <button
                className={`print-line print-${event.type}`}
                aria-current={index === step - 1 ? 'step' : undefined}
                onClick={() => onSelect(index + 1)}
              >
                {printLine(event)}
              </button>
            </li>
          ))}
          <li className="print-next">{nextLine(events[step])}</li>
        </ol>
      </div>
    </section>
  );
}
