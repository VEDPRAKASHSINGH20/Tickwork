import { Link } from 'react-router-dom';
import { SECTIONS } from '../app/sections.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          <strong>Tickwork</strong> runs entirely in your browser. No account, no server.
        </p>
        <nav aria-label="Footer">
          {SECTIONS.map((section) => (
            <Link key={section.path} to={section.path}>
              {section.name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
