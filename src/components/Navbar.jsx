import React, { useState } from 'react';
import { 
  Home, 
  Info, 
  BookOpen, 
  MessageSquare, 
  HelpCircle, 
  Calendar, 
  HeartHandshake, 
  Shield, 
  Menu, 
  X
} from 'lucide-react';
import logoImg from '../assets/logo.jpeg';

export default function Navbar({ activePage, setActivePage, isFirebase }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tentang', label: 'Tentang Kami', icon: Info },
    { id: 'edukasi', label: 'Edukasi', icon: BookOpen },
    { id: 'forum', label: 'Ruang Cerita', icon: MessageSquare },
    { id: 'tanya-jawab', label: 'Tanya Jawab', icon: HelpCircle },
    { id: 'webinar', label: 'Webinar', icon: Calendar },
    { id: 'solusi', label: 'Solusi', icon: HeartHandshake },
    { id: 'admin', label: 'Admin', icon: Shield },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
    setIsOpen(false);
  };

  return (
    <>
      <nav className="navbar-container">
        <div className="container nav-content">
          {/* Logo */}
          <div className="logo-area" onClick={() => handleNavClick('beranda')}>
            <img src={logoImg} alt="SEVASTARA Logo" className="nav-logo-img" />
            <div className="logo-text">
              <span className="logo-brand">SEVASTARA</span>
              <span className="logo-tagline font-heading">Safe &amp; Smart Social Circle</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav-menu">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Area: Actions */}
          <div className="nav-right-actions">
            {/* Mobile menu trigger */}
            <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isOpen && (
          <div className="mobile-nav-drawer animate-fade-in">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}
