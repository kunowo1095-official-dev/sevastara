import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { 
  HelpCircle, 
  Send, 
  User, 
  CheckCircle, 
  Hourglass, 
  MessageSquareReply, 
  Search,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

export default function TanyaJawab() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('semua'); // semua, dijawab, menunggu
  const [questionText, setQuestionText] = useState('');
  const [category, setCategory] = useState('Mental Health');
  const [pseudonym, setPseudonym] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const categories = [
    'Mental Health',
    'Kesehatan & Adiksi',
    'Hubungan & Pacaran',
    'Tekanan Keluarga',
    'Masalah Sekolah',
    'Sosial & Circle',
    'Lainnya'
  ];

  useEffect(() => {
    fetchQuestions(false);
    const interval = setInterval(() => {
      fetchQuestions(true);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchQuestions = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const data = await DatabaseService.getQuestions();
      setQuestions(data);
    } catch (err) {
      console.error(err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (questionText.trim() === '') {
      setErrorMsg('Pertanyaan Anda tidak boleh kosong.');
      return;
    }

    try {
      await DatabaseService.createQuestion(questionText, category, pseudonym);
      setSuccessMsg('Pertanyaan Anda berhasil dikirim! Silakan pantau halaman ini untuk melihat jawaban dari konselor kami.');
      setQuestionText('');
      setPseudonym('');
      fetchQuestions();
    } catch (err) {
      setErrorMsg('Gagal mengirim pertanyaan. Silakan coba lagi.');
      console.error(err);
    }
  };

  const filteredQuestions = questions.filter(q => {
    if (filter === 'semua') return true;
    if (filter === 'dijawab') return q.status === 'dijawab';
    if (filter === 'menunggu') return q.status === 'menunggu';
    return true;
  });

  const formatDate = (isoString) => {
    if (!isoString) return '';
    return new Date(isoString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Tanya Jawab Konselor</h1>
          <p className="page-subtitle">Punya kebingungan atau masalah pribadi? Ajukan pertanyaanmu, tim SEVASTARA siap membantumu mencari solusi.</p>
        </div>
      </header>

      <section className="qa-section section-padding">
        <div className="container">
          <div className="qa-two-column-layout">
            
            {/* Left Column: Ask Form */}
            <div className="qa-form-column">
              <div className="form-sticky-card">
                <div className="form-header-badge bg-primary-light text-primary">
                  <HelpCircle size={18} />
                  <span>Kirim Pertanyaan Anonim</span>
                </div>
                
                <p className="form-info-paragraph">
                  Pertanyaan Anda akan disaring dan dijawab oleh narasumber ahli atau anggota tim SEVASTARA secara terbuka agar dibaca oleh remaja lainnya yang mengalami keluhan serupa.
                </p>

                {errorMsg && (
                  <div className="alert-box alert-error">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {successMsg && (
                  <div className="alert-box alert-success">
                    <CheckCircle size={16} />
                    <span>{successMsg}</span>
                  </div>
                )}

                <form onSubmit={handleAskQuestion} className="styled-form">
                  <div className="form-group">
                    <label>Apa masalah atau hal yang ingin ditanyakan? <span className="req">*</span></label>
                    <textarea 
                      rows="6"
                      placeholder="Jelaskan pertanyaanmu secara spesifik dan sopan..."
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Kategori Masalah</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                      {categories.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Nama Samaran <span className="optional">(Opsional)</span></label>
                    <input 
                      type="text" 
                      placeholder="Contoh: RemajaBingung, BungaMatahari..."
                      value={pseudonym}
                      onChange={(e) => setPseudonym(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-full-width">
                    <span>Kirim Pertanyaan</span>
                    <Send size={16} />
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: Q&A feed */}
            <div className="qa-feed-column">
              {/* Filters */}
              <div className="qa-filters-row">
                <button 
                  onClick={() => setFilter('semua')}
                  className={`filter-tab-btn ${filter === 'semua' ? 'active' : ''}`}
                >
                  Semua ({questions.length})
                </button>
                <button 
                  onClick={() => setFilter('dijawab')}
                  className={`filter-tab-btn ${filter === 'dijawab' ? 'active' : ''}`}
                >
                  Sudah Dijawab ({questions.filter(q => q.status === 'dijawab').length})
                </button>
                <button 
                  onClick={() => setFilter('menunggu')}
                  className={`filter-tab-btn ${filter === 'menunggu' ? 'active' : ''}`}
                >
                  Menunggu Jawaban ({questions.filter(q => q.status === 'menunggu').length})
                </button>
              </div>

              {/* Feed Content */}
              {loading ? (
                <div className="loading-state-container bg-card">
                  <RefreshCw className="animate-spin text-primary" size={32} />
                  <p>Memuat tanya jawab...</p>
                </div>
              ) : filteredQuestions.length === 0 ? (
                <div className="empty-state-container bg-card">
                  <HelpCircle size={48} className="text-muted" />
                  <h4>Belum Ada Pertanyaan</h4>
                  <p>Tidak ada pertanyaan dalam kategori filter "{filter}" saat ini.</p>
                </div>
              ) : (
                <div className="qa-questions-list">
                  {filteredQuestions.map((q) => (
                    <div key={q.id} className="qa-question-card animate-fade-in">
                      {/* Q&A status header */}
                      <div className="qa-card-meta">
                        <span className="qa-category">{q.category}</span>
                        <div className="qa-status-date">
                          <span className="qa-date">{formatDate(q.createdAt)}</span>
                          <span className={`qa-status-badge ${q.status}`}>
                            {q.status === 'dijawab' ? <CheckCircle size={12} /> : <Hourglass size={12} />}
                            {q.status === 'dijawab' ? 'Terjawab' : 'Menunggu Dijawab'}
                          </span>
                        </div>
                      </div>

                      {/* Question */}
                      <div className="qa-question-content">
                        <div className="qa-question-tag">Tanya:</div>
                        <p className="qa-question-text">{q.questionText}</p>
                        <div className="qa-question-author">Oleh: <strong>{q.author}</strong></div>
                      </div>

                      {/* Answer (if available) */}
                      {q.status === 'dijawab' && q.answerText && (
                        <div className="qa-answer-block">
                          <div className="qa-answer-header">
                            <MessageSquareReply size={16} className="text-accent" />
                            <div className="qa-counselor-info">
                              <span className="qa-counselor-name">{q.answeredBy || 'Konselor SEVASTARA'}</span>
                              {q.answeredAt && <span className="qa-answer-date">pada {formatDate(q.answeredAt)}</span>}
                            </div>
                          </div>
                          <p className="qa-answer-text">{q.answerText}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
