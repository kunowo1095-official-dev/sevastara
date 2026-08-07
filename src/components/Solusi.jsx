import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { 
  HeartHandshake, 
  ArrowRight, 
  Activity, 
  ShieldCheck, 
  BookOpen, 
  Users, 
  CheckCircle,
  RefreshCw
} from 'lucide-react';

export default function Solusi() {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = ['Semua', 'Langkah Praktis', 'Hubungan Keluarga', 'Komunitas & Hobi'];

  useEffect(() => {
    fetchSolutions();
  }, []);

  const fetchSolutions = async () => {
    setLoading(true);
    try {
      const data = await DatabaseService.getSolutions();
      setSolutions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSolutions = activeCategory === 'Semua' 
    ? solutions 
    : solutions.filter(sol => sol.category === activeCategory);

  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case 'Langkah Praktis': return <ShieldCheck size={20} className="text-primary" />;
      case 'Hubungan Keluarga': return <Users size={20} className="text-accent" />;
      case 'Komunitas & Hobi': return <Activity size={20} className="text-secondary" />;
      default: return <BookOpen size={20} className="text-muted" />;
    }
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Forum Solusi</h1>
          <p className="page-subtitle">Jangan putus asa, selalu ada jalan keluar. Temukan aksi nyata, panduan praktis, dan rekomendasi komunitas positif.</p>
        </div>
      </header>

      <section className="solusi-section section-padding">
        <div className="container">
          
          {/* Hope banner card */}
          <div className="hope-banner-card bg-primary animate-fade-in">
            <div className="hope-card-content">
              <h3>Selalu Ada Cahaya Harapan</h3>
              <p>Mengakui kelemahan atau kesalahan adalah langkah awal yang sangat berani. Di sini, kami tidak mengadili masa lalumu, melainkan fokus membangun batasan diri yang kokoh, menyalurkan energimu ke hal kreatif, dan membantumu menyusun langkah maju demi hari esok yang bersinar.</p>
            </div>
            <div className="hope-card-icon-area">
              <HeartHandshake size={64} className="hope-icon-pulse text-white" />
            </div>
          </div>

          {/* Solution Filters */}
          <div className="sol-filters-row">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`sol-filter-btn ${activeCategory === cat ? 'active' : ''}`}
              >
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Solutions Feed */}
          {loading ? (
            <div className="loading-state-container">
              <RefreshCw className="animate-spin text-primary" size={32} />
              <p>Memuat kumpulan solusi...</p>
            </div>
          ) : filteredSolutions.length === 0 ? (
            <div className="empty-state-container bg-card">
              <HeartHandshake size={48} className="text-muted" />
              <h4>Solusi Belum Tersedia</h4>
              <p>Admin sedang menyusun modul solusi untuk kategori ini.</p>
            </div>
          ) : (
            <div className="solutions-cards-layout">
              {filteredSolutions.map((sol) => (
                <div key={sol.id} className="sol-detail-card animate-fade-in-up">
                  
                  {/* Card Header */}
                  <div className="sol-card-header-bar">
                    <span className="sol-category-pill">
                      {getCategoryIcon(sol.category)}
                      <span>{sol.category}</span>
                    </span>
                  </div>

                  <h3 className="sol-card-title">{sol.title}</h3>
                  <p className="sol-card-summary">{sol.summary}</p>

                  {/* Numbered Steps */}
                  {sol.steps && sol.steps.length > 0 && (
                    <div className="sol-steps-list-box">
                      <h5>Langkah & Aksi Nyata:</h5>
                      <div className="steps-cards-flex">
                        {sol.steps.map((step, sIdx) => {
                          // Strip "1. " or "2. " prefix if it already exists, to use custom CSS numbering
                          const cleanStep = step.replace(/^\d+\.\s*/, '');
                          return (
                            <div key={sIdx} className="step-point-item">
                              <span className="step-number-bubble">{sIdx + 1}</span>
                              <p className="step-text-para">{cleanStep}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Motivational footer quote inside solution card */}
                  <div className="sol-card-footer-quote bg-gradient-soft">
                    <CheckCircle size={14} className="text-accent" />
                    <span>Latihlah langkah ini secara perlahan, perubahan kecil harian akan menghasilkan hasil besar.</span>
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
