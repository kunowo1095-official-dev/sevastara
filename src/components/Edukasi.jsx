import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { BookOpen, Info, ShieldAlert, Heart, RefreshCw } from 'lucide-react';

export default function Edukasi() {
  const [eduData, setEduData] = useState([]);
  const [activeTab, setActiveTab] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await DatabaseService.getEducation();
      setEduData(data);
      if (data.length > 0) {
        setActiveTab(data[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const activeArticle = eduData.find(item => item.id === activeTab);

  const getIcon = (id) => {
    switch (id) {
      case 'kenakalan-remaja': return <ShieldAlert size={20} />;
      case 'pergaulan-bebas': return <Info size={20} />;
      case 'dampak-sosial-mental': return <BookOpen size={20} />;
      case 'pencegahan-bijak': return <Heart size={20} />;
      default: return <BookOpen size={20} />;
    }
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Edukasi Remaja</h1>
          <p className="page-subtitle">Pelajari, kenali, dan pahami bahaya pergaulan bebas serta langkah preventif membangun masa depan sehat.</p>
        </div>
      </header>

      <section className="edukasi-section section-padding">
        <div className="container">
          {loading ? (
            <div className="loading-state-container">
              <RefreshCw className="animate-spin text-primary" size={32} />
              <p>Memuat materi edukasi...</p>
            </div>
          ) : eduData.length === 0 ? (
            <div className="empty-state-container">
              <BookOpen size={48} className="text-muted" />
              <h4>Belum Ada Materi</h4>
              <p>Materi edukasi sedang disiapkan oleh admin SEVASTARA.</p>
            </div>
          ) : (
            <div className="edu-layout-grid">
              {/* Tab Selector Sidebar */}
              <aside className="edu-sidebar">
                <h4 className="sidebar-heading">Daftar Materi</h4>
                <div className="edu-tabs-list">
                  {eduData.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`edu-tab-btn ${activeTab === item.id ? 'active' : ''}`}
                    >
                      {getIcon(item.id)}
                      <div className="edu-btn-labels">
                        <span className="edu-btn-title">{item.title}</span>
                        <span className="edu-btn-category">{item.category}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>

              {/* Main Content Area */}
              <main className="edu-content-area">
                {activeArticle ? (
                  <article className="edu-article-card animate-fade-in">
                    <div className="article-header">
                      <span className="article-category-badge">{activeArticle.category}</span>
                      <h2 className="article-main-title">{activeArticle.title}</h2>
                      <p className="article-subtitle-text">{activeArticle.subtitle}</p>
                    </div>
                    
                    {activeArticle.content && (/<[a-z][\s\S]*>/i.test(activeArticle.content) ? (
                      <div 
                        className="article-body-content"
                        dangerouslySetInnerHTML={{ __html: activeArticle.content }}
                      />
                    ) : (
                      <div 
                        className="article-body-content"
                        style={{ whiteSpace: 'pre-wrap' }}
                      >
                        {activeArticle.content}
                      </div>
                    ))}
                    
                    <div className="article-disclaimer-box">
                      <Info size={16} className="disclaimer-icon" />
                      <p>Materi di atas disusun oleh Tim Riset Sosial SEVASTARA menggunakan referensi psikologi remaja dan pedoman SDGs Kementerian PPN/Bappenas RI.</p>
                    </div>
                  </article>
                ) : (
                  <div className="empty-state-container">
                    <h4>Pilih Materi</h4>
                    <p>Silakan klik salah satu materi di sebelah kiri untuk membacanya.</p>
                  </div>
                )}
              </main>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
