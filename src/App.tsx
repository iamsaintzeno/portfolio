import { useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/SiteFrame';
import { metadata } from './data/seo';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Resume from './pages/Resume';

export default function App() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const { title, canonical, tags } = metadata(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    for (const [name, value] of Object.entries(tags)) {
      document.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.setAttribute('content', value);
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      section?.focus({ preventScroll: true });
      section?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (previousPath.current !== pathname) {
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    }
    previousPath.current = pathname;
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<><h1>Page not found</h1><Link to="/">Back home</Link></>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
