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

export default function Navbar({ activePage, setActivePage, isFirebase }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda', icon: Home },
    { id: 'tentang', label: 'Tentang Kami', icon: Info },
    { id: 'edukasi', label: 'Edukasi', icon: BookOpen },
    { id: 'forum', label: 'Forum Anonim', icon: MessageSquare },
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
            <svg viewBox="0 0 100 100" className="nav-logo-svg">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--secondary)" />
                </linearGradient>
              </defs>
              {/* Hand/Bowl shape (Seva - Service) */}
              <path d="M20 50 C20 75, 80 75, 80 50 C80 65, 20 65, 20 50 Z" fill="url(#logoGrad)" opacity="0.6"/>
              <path d="M30 55 C30 80, 70 80, 70 55 C70 68, 30 68, 30 55 Z" fill="url(#logoGrad)" opacity="0.8"/>
              {/* Star (Tara - Protection/Guide) */}
              <polygon points="50,15 57,38 80,38 62,52 69,75 50,60 31,75 38,52 20,38 43,38" fill="url(#logoGrad)"/>
              {/* Shield Aura */}
              <circle cx="50" cy="50" r="42" fill="none" stroke="url(#logoGrad)" strokeWidth="3" strokeDasharray="6 4" opacity="0.4"/>
            </svg>
            <div className="logo-text">
              <span className="logo-brand">SEVASTARA</span>
              <span className="logo-tagline font-heading">SDGs Remaja</span>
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
