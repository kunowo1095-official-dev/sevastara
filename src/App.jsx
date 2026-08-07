import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './components/Beranda';
import Tentang from './components/Tentang';
import Edukasi from './components/Edukasi';
import Forum from './components/Forum';
import TanyaJawab from './components/TanyaJawab';
import Webinar from './components/Webinar';
import Solusi from './components/Solusi';
import AdminPanel from './components/AdminPanel';

import { isConfigured } from './firebase';
import { DatabaseService } from './services/database';

import './App.css';

function App() {
  const [activePage, setActivePage] = useState('beranda');

  // Sync activePage with URL hash
  useEffect(() => {
    // Initialize Local Database if running in demo mode
    DatabaseService.init();

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages = ['beranda', 'tentang', 'edukasi', 'forum', 'tanya-jawab', 'webinar', 'solusi', 'admin'];
      if (validPages.includes(hash)) {
        setActivePage(hash);
      } else {
        setActivePage('beranda');
        window.location.hash = 'beranda';
      }
    };

    // Run on mount
    handleHashChange();

    // Listen to changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderActivePage = () => {
    switch (activePage) {
      case 'beranda':
        return <Beranda setActivePage={setActivePage} />;
      case 'tentang':
        return <Tentang />;
      case 'edukasi':
        return <Edukasi />;
      case 'forum':
        return <Forum />;
      case 'tanya-jawab':
        return <TanyaJawab />;
      case 'webinar':
        return <Webinar />;
      case 'solusi':
        return <Solusi />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Beranda setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="app-layout">
      {/* Header / Navigation Bar */}
      <Navbar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isFirebase={DatabaseService.isFirebase()} 
      />

      {/* Main Pages Content Frame */}
      <main className="main-content-wrapper">
        {renderActivePage()}
      </main>

      {/* Footer Section */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default App;
