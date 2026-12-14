import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Capabilities from './components/Capabilities';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import { ContentProvider } from './context/ContentContext';

function AppContent() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return (
      localStorage.getItem('twd-admin-auth') === 'true' ||
      sessionStorage.getItem('twd-admin-auth') === 'true'
    );
  });

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#admin');
    };

    const handleKeyDown = (e) => {
      // Ctrl + Shift + A
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        window.location.hash = window.location.hash === '#admin' ? '' : '#admin';
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeAdmin = () => {
    window.location.hash = '';
  };

  const handleLogout = () => {
    localStorage.removeItem('twd-admin-auth');
    sessionStorage.removeItem('twd-admin-auth');
    setIsAuthenticated(false);
    window.location.hash = '';
  };

  return (
    <div className="bg-bg min-h-screen font-sans text-text-primary antialiased relative">
      {isAdmin ? (
        isAuthenticated ? (
          <AdminPanel onClose={closeAdmin} onLogout={handleLogout} />
        ) : (
          <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} onClose={closeAdmin} />
        )
      ) : (
        <>
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <Projects />
            <Capabilities />
            <Skills />
            <About />
            <Contact />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ContentProvider>
        <AppContent />
      </ContentProvider>
    </MotionConfig>
  );
}

export default App;
