import { Link } from 'react-router-dom';
import FaderDesk from '../instruments/FaderDesk.jsx';
import LampWall from '../instruments/LampWall.jsx';
import QueensDemo from '../backtracking/QueensDemo.jsx';
import './placeholder.css';

// Each section has its own layout, built around its own instrument.
const INSTRUMENTS = {
  '/sorting': { Instrument: FaderDesk, layout: 'layout-desk', surface: 'deck' },
  '/pathfinding': { Instrument: LampWall, layout: 'layout-wall', surface: 'deck' },
  '/backtracking': { Instrument: QueensDemo, layout: 'layout-screen', surface: '' },
};

// Stands in for a section until its phase is built.
export default function SectionPlaceholder({ section }) {
  const { Instrument, layout, surface } = INSTRUMENTS[section.path];

  return (
    <div className={`container section-page ${layout}`}>
      <header className="section-head">
        <h1>{section.name}</h1>
        <p>{section.summary}</p>
      </header>

      <div className={`section-instrument ${surface}`}>
        <Instrument />
      </div>

      <aside className="section-plan">
        <h2>Coming in phase {section.phase}</h2>
        <p>This is a first taste. The full visualizer is not built yet.</p>
        <ul>
          {section.planned.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Link className="key" to="/">
          Back to home
        </Link>
      </aside>
    </div>
  );
}
