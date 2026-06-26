import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import { ContentProvider } from './context/ContentContext';

function AppContent() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('twd-admin-auth') === 'true' || 
           sessionStorage.getItem('twd-admin-auth') === 'true';
  });

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#admin');
    };

    const handleKeyDown = (e) => {
      // Ctrl + Shift + A
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (window.location.hash === '#admin') {
          window.location.hash = '';
        } else {
          window.location.hash = '#admin';
        }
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
    <div className="bg-cream min-h-screen font-sans text-ink antialiased relative">
      {isAdmin ? (
        isAuthenticated ? (
          <AdminPanel onClose={closeAdmin} onLogout={handleLogout} />
        ) : (
          <AdminLogin onLoginSuccess={() => setIsAuthenticated(true)} onClose={closeAdmin} />
        )
      ) : (
        <>
          {/* T-System Navigation */}
          <Navbar />

          {/* Main Sections */}
          <main className="relative z-10">
            <Hero />
            
            {/* Tech Ribbon */}
            <MarqueeStrip />
            
            <About />
            <Projects />
            
            {/* Dark contrast experience timeline */}
            <Experience />
            
            <Skills />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
}

export default App;
