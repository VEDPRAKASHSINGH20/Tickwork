import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { SECTIONS } from '../app/sections.js';
import { useTheme } from '../hooks/useTheme.js';
import Logo from './Logo.jsx';
import './Header.css';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const toggleLabel = `Switch to ${nextTheme} finish`;

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <Logo />
          Tickwork
        </Link>

        <nav aria-label="Learning sections" className="header-nav">
          {SECTIONS.map((section) => (
            <NavLink key={section.path} to={section.path}>
              {section.name}
            </NavLink>
          ))}
        </nav>

        <button
          className="key theme-toggle"
          onClick={toggleTheme}
          aria-label={toggleLabel}
          title={toggleLabel}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
