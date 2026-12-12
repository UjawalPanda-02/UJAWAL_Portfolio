import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import ScrollEffects from './components/ScrollEffects';
import ChapterIndicator from './components/ChapterIndicator';

function readTheme() {
  try {
    const saved = window.localStorage.getItem('ujawal-portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const titles = {
      '/': 'Ujawal Panda — AI/ML Student & Product Builder',
      '/about': 'About — Ujawal Panda',
      '/projects': 'Projects — Ujawal Panda',
      '/experience': 'Journey — Ujawal Panda',
      '/contact': 'Contact — Ujawal Panda',
    };
    document.title = titles[location.pathname] || 'Project — Ujawal Panda';
  }, [location.pathname]);
  return null;
}

function AppLayout({ theme, onToggleTheme }) {
  const location = useLocation();
  return (
    <>
      <ScrollManager />
      <ScrollEffects />
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <div className="route-view" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
      <ChapterIndicator />
      <Footer />
    </>
  );
}

export default function App() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#080D18' : '#F4F7FC');
    try { window.localStorage.setItem('ujawal-portfolio-theme', theme); } catch { /* local storage may be disabled */ }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');
  return <BrowserRouter><AppLayout theme={theme} onToggleTheme={toggleTheme} /></BrowserRouter>;
}
