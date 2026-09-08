import React from 'react';
import { 
  ArrowRight, 
  BookOpen, 
  MessageSquare, 
  HelpCircle, 
  HeartHandshake, 
  Calendar,
  Sparkles,
  ShieldCheck,
  Users
} from 'lucide-react';

export default function Beranda({ setActivePage }) {
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid-layout">
          <div className="hero-content-area">
            <div className="badge-glow-pill">
              <Sparkles size={14} className="glow-icon" />
              <span>SDGs Sosial: Pemberdayaan Remaja</span>
            </div>
            
            <h1 className="hero-title-main">
              Menjadi Cahaya Pelindung di Tengah Badai Pergaulan Remaja
            </h1>
            
            <p className="hero-description-paragraph">
              Remaja berhak bertumbuh dengan aman, sehat, dan terarah. <strong>SEVASTARA</strong> hadir sebagai ruang perlindungan tulus, mengedukasi bahaya pergaulan bebas, dan memberikan jalan keluar nyata bagi masa depan generasi bangsa.
            </p>

            <div className="hero-actions-container">
              <button 
                onClick={() => handleNavClick('forum')} 
                className="btn btn-primary btn-lg"
              >
                <span>Buka Ruang Cerita</span>
                <ArrowRight size={18} />
              </button>
              
              <button 
                onClick={() => handleNavClick('tanya-jawab')} 
                className="btn btn-secondary btn-lg"
              >
                <span>Tanya Konselor</span>
              </button>
            </div>
            
            {/* Quick Stat Bar */}
            <div className="quick-stats-row">
              <div className="stat-item">
                <span className="stat-number">100%</span>
                <span className="stat-label">Anonim & Aman</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Konselor Remaja</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">SDGs 3, 4, 10, 16</span>
                <span className="stat-label">Pilar Pembangunan</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Area (A gorgeous abstract SVG representation of growth, shield and light) */}
          <div className="hero-visual-area">
            <div className="visual-wrapper">
              <div className="blob-bg-gradient animate-pulse"></div>
              <svg viewBox="0 0 500 500" className="hero-svg-artwork">
                <defs>
                  <linearGradient id="glowGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--secondary)" />
                  </linearGradient>
                  <filter id="shadow">
                    <feDropShadow dx="2" dy="6" stdDeviation="6" floodOpacity="0.15"/>
                  </filter>
                </defs>
                {/* Shield background */}
                <path d="M150 100 L350 100 C350 100, 380 250, 250 420 C120 250, 150 100, 150 100 Z" fill="none" stroke="url(#glowGrad1)" strokeWidth="6" filter="url(#shadow)" strokeDasharray="10 5" opacity="0.3"/>
                {/* Concentric waves */}
                <circle cx="250" cy="220" r="140" fill="none" stroke="url(#glowGrad1)" strokeWidth="1" opacity="0.1" />
                <circle cx="250" cy="220" r="100" fill="none" stroke="url(#glowGrad1)" strokeWidth="2" opacity="0.2" />
                {/* Star (Light) */}
                <polygon points="250,120 268,185 335,185 281,225 301,290 250,250 199,290 219,225 165,185 232,185" fill="url(#glowGrad1)" filter="url(#shadow)"/>
                {/* Floating elements */}
                <circle cx="120" cy="160" r="10" fill="var(--secondary)" />
                <circle cx="380" cy="180" r="15" fill="var(--accent)" />
                <circle cx="200" cy="350" r="8" fill="var(--primary)" />
                <circle cx="320" cy="330" r="12" fill="var(--primary)" opacity="0.5" />
                
                {/* Shield outline */}
                <path d="M180 150 L320 150 C320 150, 340 250, 250 360 C160 250, 180 150, 180 150 Z" fill="none" stroke="#ffffff" strokeWidth="4" filter="url(#shadow)" opacity="0.8"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Meaning & Values Section */}
      <section className="values-section section-padding">
        <div className="container">
          <div className="section-title-wrapper text-center">
            <h2 className="section-title">Kenapa SEVASTARA?</h2>
            <p className="section-subtitle">Filosofi pengabdian kami dalam mewujudkan kesejahteraan remaja.</p>
          </div>

          <div className="values-flex-layout">
            <div className="value-card border-left-primary animate-fade-in-up">
              <div className="value-icon-container bg-primary-light">
                <Users className="primary-icon" size={24} />
              </div>
              <h3 className="value-card-title">Seva (Pelayanan & Kepedulian)</h3>
              <p className="value-card-desc">
                Merupakan pengabdian yang tulus dari lubuk hati paling dalam untuk mendengarkan, merangkul, dan melayani remaja yang sedang berada di titik terendah tanpa pernah menghakimi atau memberi stigma negatif.
              </p>
            </div>

            <div className="value-card border-left-secondary animate-fade-in-up">
              <div className="value-icon-container bg-secondary-light">
                <Sparkles className="secondary-icon" size={24} />
              </div>
              <h3 className="value-card-title">Tara (Bintang & Pelindung)</h3>
              <p className="value-card-desc">
                Melambangkan cahaya penuntun bagaikan bintang di langit malam yang gelap, berfungsi sebagai pelindung moral yang memberikan arah positif agar remaja kembali menemukan jalan masa depan yang gemilang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Navigation Cards Section */}
      <section className="features-section section-padding bg-gradient-soft">
        <div className="container">
          <div className="section-title-wrapper text-center">
            <span className="section-mini-tag">Layanan Kami</span>
            <h2 className="section-title">Kenapa SEVASTARA?</h2>
            <p className="section-subtitle">Akses berbagai bantuan dan informasi pendukung sosial SDGs secara gratis.</p>
          </div>

          <div className="features-card-grid">
            
            <div className="feature-card hover-lift" onClick={() => handleNavClick('edukasi')}>
              <div className="feature-icon bg-blue-tint"><BookOpen size={24} /></div>
              <h4>Portal Edukasi Remaja</h4>
              <p>Pahami sebab, bentuk kenakalan remaja, dan pergaulan bebas dari sudut pandang psikologi yang mendidik.</p>
              <span className="feature-card-cta">Baca Artikel <ArrowRight size={14} /></span>
            </div>

            <div className="feature-card hover-lift" onClick={() => handleNavClick('forum')}>
              <div className="feature-icon bg-purple-tint"><MessageSquare size={24} /></div>
              <h4>Ruang Cerita</h4>
              <p>Ruang aman untuk membagikan keluh kesah, tekanan teman sebaya, dan masalah keluarga tanpa takut dihakimi.</p>
              <span className="feature-card-cta">Masuk Ruang Cerita <ArrowRight size={14} /></span>
            </div>

            <div className="feature-card hover-lift" onClick={() => handleNavClick('tanya-jawab')}>
              <div className="feature-icon bg-yellow-tint"><HelpCircle size={24} /></div>
              <h4>Tanya Jawab Konselor</h4>
              <p>Ajukan pertanyaan sensitif seputar pergaulan bebas dan dapatkan jawaban dari admin atau narasumber ahli.</p>
              <span className="feature-card-cta">Tanya Sekarang <ArrowRight size={14} /></span>
            </div>

            <div className="feature-card hover-lift" onClick={() => handleNavClick('solusi')}>
              <div className="feature-icon bg-green-tint"><HeartHandshake size={24} /></div>
              <h4>Langkah & Solusi Nyata</h4>
              <p>Kumpulan panduan praktis membangun batasan diri, melatih asertivitas, dan daftar wadah hobi produktif.</p>
              <span className="feature-card-cta">Lihat Solusi <ArrowRight size={14} /></span>
            </div>

          </div>
        </div>
      </section>

      {/* SDG Integration / Banner section */}
      <section className="sdg-banner-section section-padding">
        <div className="container sdg-banner-content bg-primary">
          <div className="sdg-banner-text">
            <div className="sdg-mini-tag">SDGs TARGET 2030</div>
            <h2>Mendukung Pembangunan Berkelanjutan (SDGs)</h2>
            <p>
              SEVASTARA berkomitmen penuh mensukseskan 4 pilar Tujuan Pembangunan Berkelanjutan: <strong>SDG 3 (Kesehatan &amp; Kesejahteraan)</strong>, <strong>SDG 4 (Pendidikan Berkualitas)</strong>, <strong>SDG 10 (Berkurangnya Kesenjangan)</strong>, dan <strong>SDG 16 (Perdamaian, Keadilan, &amp; Kelembagaan Tangguh)</strong> guna mewujudkan generasi muda yang berkarakter kuat, cerdas, dan terlindungi.
            </p>
          </div>
          <div className="sdg-banner-cta">
            <button className="btn btn-white btn-lg" onClick={() => handleNavClick('webinar')}>
              <Calendar size={18} />
              <span>Ikuti Webinar Terdekat</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
