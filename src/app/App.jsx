import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LandingPage from '../features/landing/LandingPage.jsx';
import SectionPlaceholder from '../features/placeholder/SectionPlaceholder.jsx';
import NotFound from '../features/placeholder/NotFound.jsx';
import { SECTIONS } from './sections.js';

export default function App() {
  const { pathname } = useLocation();

  // A new page starts at the top, with a matching browser tab title.
  useEffect(() => {
    window.scrollTo(0, 0);
    const section = SECTIONS.find((item) => item.path === pathname);
    document.title = section ? `${section.name} · Tickwork` : 'Tickwork';
  }, [pathname]);

  return (
    <>
      {/* HashRouter owns the URL hash, so the skip link moves focus with a button instead. */}
      <button className="skip-link" onClick={() => document.getElementById('main').focus()}>
        Skip to content
      </button>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {SECTIONS.map((section) => (
            <Route
              key={section.path}
              path={section.path}
              element={<SectionPlaceholder section={section} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
