import { Link } from 'react-router-dom';
import QueensDemo from '../backtracking/QueensDemo.jsx';
import FaderDesk from '../instruments/FaderDesk.jsx';
import LampWall from '../instruments/LampWall.jsx';
import StackDrawers from '../instruments/StackDrawers.jsx';
import './LandingPage.css';

const BAYS = [
  {
    path: '/sorting',
    title: 'Sorting: the fader desk',
    text: 'Six ways to put numbers in order, and what each one costs.',
    Instrument: FaderDesk,
  },
  {
    path: '/pathfinding',
    title: 'Pathfinding: the lamp wall',
    text: 'Watch a search spread, hit walls and find its way round.',
    Instrument: LampWall,
  },
  {
    path: '/backtracking',
    title: 'Backtracking: the drawers',
    text: 'See guesses stack up, fail and get taken back.',
    Instrument: StackDrawers,
  },
];

export default function LandingPage() {
  return (
    <>
      <section className="container hero" aria-labelledby="hero-title">
        <div className="hero-intro">
          <h1 id="hero-title">Put your hands on the algorithm.</h1>
          <p>A bench of instruments. Turn the dial, press a key, and watch the machine reason.</p>
        </div>
        <QueensDemo />
      </section>

      <section className="deck" aria-label="The three learning sections">
        <div className="bays">
          {BAYS.map(({ path, title, text, Instrument }) => (
            <article key={path} className="bay">
              <h2>{title}</h2>
              <p className="bay-text">{text}</p>
              <Instrument />
              <Link className="bay-link" to={path}>
                Open {path.slice(1)}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
