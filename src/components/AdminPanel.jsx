import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { 
  Lock, 
  User, 
  LogOut, 
  Trash2, 
  PlusCircle, 
  MessageSquare, 
  HelpCircle, 
  Calendar, 
  BookOpen,
  Activity,
  CheckCircle,
  FileText,
  UserCheck,
  RefreshCw,
  AlertTriangle
} from 'lucide-react';
import logoImg from '../assets/logo.jpeg';

export default function AdminPanel() {
  const [admin, setAdmin] = useState({ loggedIn: false, email: null });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('forum'); // forum, pertanyaan, webinar, edukasi, sistem

  // Dynamic Data States
  const [forumPosts, setForumPosts] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [webinars, setWebinars] = useState([]);
  const [eduArticles, setEduArticles] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  // Form States - Create Webinar
  const [webinarTitle, setWebinarTitle] = useState('');
  const [webinarDate, setWebinarDate] = useState('');
  const [webinarTime, setWebinarTime] = useState('');
  const [webinarSpeaker, setWebinarSpeaker] = useState('');
  const [webinarLink, setWebinarLink] = useState('');
  const [webinarType, setWebinarType] = useState('Online via Zoom Meeting');
  const [webinarDesc, setWebinarDesc] = useState('');

  // Form States - Answer Question
  const [answers, setAnswers] = useState({}); // { [qId]: { answerText, answeredBy } }

  // Form States - Edit/Create Edu Article
  const [isAddingArticle, setIsAddingArticle] = useState(false);
  const [editArticleId, setEditArticleId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSubtitle, setEditSubtitle] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editContent, setEditContent] = useState('');

  // Action status feedbacks
  const [actionSuccess, setActionSuccess] = useState('');

  // Form States - Change Credentials
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');
  const [credLoading, setCredLoading] = useState(false);
  const [credSuccess, setCredSuccess] = useState('');
  const [credError, setCredError] = useState('');

  // Subscribe to Admin Auth status
  useEffect(() => {
    DatabaseService.init();
    const unsubscribe = DatabaseService.checkAdminStatus((adminData) => {
      setAdmin(adminData);
      if (adminData.loggedIn) {
        fetchAdminData(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Poll Admin Data in Background when Logged In
  useEffect(() => {
    let interval;
    if (admin.loggedIn) {
      interval = setInterval(() => {
        fetchAdminData(true);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [admin.loggedIn]);

  const fetchAdminData = async (isSilent = false) => {
    if (!isSilent) setLoadingData(true);
    try {
      const posts = await DatabaseService.getForumPosts();
      const qList = await DatabaseService.getQuestions();
      const webList = await DatabaseService.getWebinars();
      const articles = await DatabaseService.getEducation();
      
      setForumPosts(posts);
      setQuestions(qList);
      setWebinars(webList);
      setEduArticles(articles);
    } catch (err) {
      console.error("Gagal memuat data admin:", err);
    } finally {
      if (!isSilent) setLoadingData(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    if (email.trim() === '' || password.trim() === '') {
      setLoginError('Email dan password harus diisi.');
      setLoginLoading(false);
      return;
    }

    try {
      const result = await DatabaseService.loginAdmin(email, password);
      if (result && result.success) {
        setAdmin({ loggedIn: true, email: email });
        fetchAdminData();
      }
    } catch (err) {
      setLoginError(err.message || 'Login gagal. Email atau password salah.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await DatabaseService.logoutAdmin();
      setAdmin({ loggedIn: false, email: null });
      setActionSuccess('');
    } catch (err) {
      console.error(err);
    }
  };

  // 1. DELETE FORUM POST
  const handleDeletePost = async (postId) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus postingan forum ini?")) {
      try {
        await DatabaseService.deleteForumPost(postId);
        showFeedback("Postingan forum berhasil dihapus.");
        fetchAdminData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // 2. ANSWER QUESTION
  const handleAnswerSubmit = async (e, qId) => {
    e.preventDefault();
    const qAnswer = answers[qId] || { answerText: '', answeredBy: 'Radithya Harssya Arkananta (Ketua SEVASTARA)' };

    if (!qAnswer.answerText || qAnswer.answerText.trim() === '') {
      alert("Isi jawaban tidak boleh kosong.");
      return;
    }

    try {
      await DatabaseService.answerQuestion(qId, qAnswer.answerText, qAnswer.answeredBy);
      showFeedback("Pertanyaan berhasil dijawab.");
      // Clear specific question input state
      setAnswers({
        ...answers,
        [qId]: { answerText: '', answeredBy: 'Radithya Harssya Arkananta (Ketua SEVASTARA)' }
      });
      fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAnswerChange = (qId, field, value) => {
    setAnswers({
      ...answers,
      [qId]: {
        ...(answers[qId] || { answerText: '', answeredBy: 'Radithya Harssya Arkananta (Ketua SEVASTARA)' }),
        [field]: value
      }
    });
  };

  const handleDeleteQuestion = async (qId) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus pertanyaan ini?")) {
      try {
        await DatabaseService.deleteQuestion(qId);
        showFeedback("Pertanyaan berhasil dihapus.");
        fetchAdminData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // 3. CREATE WEBINAR
  const handleCreateWebinar = async (e) => {
    e.preventDefault();
    if (!webinarTitle || !webinarDate || !webinarTime || !webinarSpeaker || !webinarLink) {
      alert("Harap isi semua kolom wajib webinar.");
      return;
    }

    try {
      await DatabaseService.createWebinar(
        webinarTitle,
        webinarDate,
        webinarTime,
        webinarSpeaker,
        webinarLink,
        webinarType,
        webinarDesc
      );
      showFeedback("Jadwal webinar baru berhasil diterbitkan!");
      setWebinarTitle('');
      setWebinarDate('');
      setWebinarTime('');
      setWebinarSpeaker('');
      setWebinarLink('');
      setWebinarDesc('');
      fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteWebinar = async (webinarId) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus webinar ini beserta seluruh daftar RSVPs?")) {
      try {
        await DatabaseService.deleteWebinar(webinarId);
        showFeedback("Webinar berhasil dihapus.");
        fetchAdminData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // 4. EDIT EDUCATION ARTICLE
  const handleStartEditArticle = (article) => {
    setEditArticleId(article.id);
    setEditTitle(article.title);
    setEditSubtitle(article.subtitle);
    setEditCategory(article.category);
    setEditContent(article.content);
  };

  const handleCancelEditArticle = () => {
    setEditArticleId(null);
  };

  const handleUpdateArticle = async (e) => {
    e.preventDefault();
    try {
      await DatabaseService.updateEducation(editArticleId, editTitle, editSubtitle, editCategory, editContent);
      showFeedback("Materi edukasi berhasil diperbarui!");
      setEditArticleId(null);
      fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateArticle = async (e) => {
    e.preventDefault();
    if (!editTitle || !editSubtitle || !editCategory || !editContent) {
      alert("Harap isi semua kolom!");
      return;
    }
    try {
      const generatedId = editTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await DatabaseService.createEducation(generatedId, editTitle, editSubtitle, editCategory, editContent);
      showFeedback("Materi edukasi baru berhasil ditambahkan!");
      setIsAddingArticle(false);
      // Reset form fields
      setEditTitle('');
      setEditSubtitle('');
      setEditCategory('');
      setEditContent('');
      fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus materi edukasi ini?")) {
      try {
        await DatabaseService.deleteEducation(id);
        showFeedback("Materi edukasi berhasil dihapus.");
        fetchAdminData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleDbReset = () => {
    if (window.confirm("⚠️ PERINGATAN: Tindakan ini akan menghapus semua postingan forum, pendaftar webinar, dan pertanyaan baru, lalu mengembalikan data ke kondisi demo awal. Lanjutkan?")) {
      DatabaseService.resetDatabase();
    }
  };

  const handleChangeCredentials = async (e) => {
    e.preventDefault();
    setCredError('');
    setCredSuccess('');

    if (newAdminEmail.trim() === '' || newAdminPassword.trim() === '') {
      setCredError('Email dan sandi tidak boleh kosong.');
      return;
    }

    if (newAdminPassword !== confirmAdminPassword) {
      setCredError('Sandi baru dan konfirmasi sandi tidak cocok.');
      return;
    }

    setCredLoading(true);
    try {
      await DatabaseService.changeAdminCredentials(newAdminEmail, newAdminPassword);
      setCredSuccess('Kredensial admin berhasil diperbarui di Firebase!');
      setNewAdminEmail('');
      setNewAdminPassword('');
      setConfirmAdminPassword('');
      // Log out to force login with new credentials
      setTimeout(() => {
        handleLogout();
        alert("Kredensial berhasil diperbarui. Silakan masuk kembali dengan email dan sandi baru Anda.");
      }, 1500);
    } catch (err) {
      setCredError(err.message || 'Gagal mengubah kredensial admin.');
    } finally {
      setCredLoading(false);
    }
  };

  const showFeedback = (msg) => {
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(''), 5000);
  };

  // --- RENDERING ADMIN LOGIN ---
  if (!admin.loggedIn) {
    return (
      <div className="page-wrapper animate-fade-in login-page-bg">
        <div className="login-card-container">
          <div className="login-card animate-fade-in-up">
            <div className="login-logo-header">
              <img src={logoImg} alt="SEVASTARA Logo" className="login-logo-img" />
              <h3>SEVASTARA</h3>
              <span className="login-logo-tagline font-heading">Safe &amp; Smart Social Circle</span>
              <span className="login-logo-sub">Panel Kontrol Admin</span>
            </div>

            {loginError && (
              <div className="alert-box alert-error">
                <AlertTriangle size={18} />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="styled-form">
              <div className="form-group">
                <label>Email Admin</label>
                <div className="input-icon-group">
                  <User size={16} className="input-icon" />
                  <input 
                    type="email" 
                    placeholder="Masukkan email admin..." 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Sandi Panel</label>
                <div className="input-icon-group">
                  <Lock size={16} className="input-icon" />
                  <input 
                    type="password" 
                    placeholder="Masukkan sandi..." 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full-width" disabled={loginLoading}>
                {loginLoading ? 'Memverifikasi...' : 'Masuk Panel Admin'}
              </button>
            </form>

            {/* Admin Credentials Hint Removed for Production Security */}
          </div>
        </div>
      </div>
    );
  }

  // --- RENDERING ADMIN DASHBOARD (LOGGED IN) ---
  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner admin-header">
        <div className="container admin-header-content">
          <div>
            <h1 className="page-title">Panel Admin SEVASTARA</h1>
            <p className="page-subtitle">Terhubung sebagai: <strong>{admin.email}</strong> {DatabaseService.isFirebase() ? '(Cloud Mode)' : '(Demo Mode)'}</p>
          </div>
          <button onClick={handleLogout} className="btn btn-danger-pill">
            <LogOut size={16} />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      <section className="admin-body-section section-padding">
        <div className="container">
          
          {actionSuccess && (
            <div className="alert-box alert-success animate-fade-in" style={{ marginBottom: '24px' }}>
              <CheckCircle size={18} />
              <span>{actionSuccess}</span>
            </div>
          )}

          {/* Quick Metrics Summary Cards */}
          <div className="admin-metrics-grid">
            <div className="metric-card bg-card border-left-primary">
              <span className="metric-title">Postingan Ruang Cerita</span>
              <span className="metric-value">{forumPosts.length}</span>
              <span className="metric-desc">Cerita anonim remaja</span>
            </div>
            <div className="metric-card bg-card border-left-warning">
              <span className="metric-title">Pertanyaan Menunggu</span>
              <span className="metric-value">{questions.filter(q => q.status === 'menunggu').length}</span>
              <span className="metric-desc">Butuh respons konselor</span>
            </div>
            <div className="metric-card bg-card border-left-accent">
              <span className="metric-title">Total Webinar</span>
              <span className="metric-value">{webinars.length}</span>
              <span className="metric-desc">Jadwal seminar diterbitkan</span>
            </div>
            <div className="metric-card bg-card border-left-purple">
              <span className="metric-title">Total Pendaftar RSVP</span>
              <span className="metric-value">
                {webinars.reduce((sum, w) => sum + (w.rsvps ? w.rsvps.length : 0), 0)}
              </span>
              <span className="metric-desc">Remaja mengikuti webinar</span>
            </div>
          </div>

          <div className="admin-dashboard-layout">
            
            {/* Dashboard Tabs Sidebar */}
            <aside className="admin-tabs-sidebar">
              <button 
                onClick={() => { setActiveTab('forum'); setActionSuccess(''); }}
                className={`admin-tab-btn ${activeTab === 'forum' ? 'active' : ''}`}
              >
                <MessageSquare size={18} />
                <span>Kelola Ruang Cerita</span>
              </button>
              <button 
                onClick={() => { setActiveTab('pertanyaan'); setActionSuccess(''); }}
                className={`admin-tab-btn ${activeTab === 'pertanyaan' ? 'active' : ''}`}
              >
                <HelpCircle size={18} />
                <span>Jawab Pertanyaan</span>
              </button>
              <button 
                onClick={() => { setActiveTab('webinar'); setActionSuccess(''); }}
                className={`admin-tab-btn ${activeTab === 'webinar' ? 'active' : ''}`}
              >
                <Calendar size={18} />
                <span>Manajemen Webinar</span>
              </button>
              <button 
                onClick={() => { setActiveTab('edukasi'); setActionSuccess(''); }}
                className={`admin-tab-btn ${activeTab === 'edukasi' ? 'active' : ''}`}
              >
                <FileText size={18} />
                <span>Konten Edukasi</span>
              </button>
              <button 
                onClick={() => { setActiveTab('sistem'); setActionSuccess(''); }}
                className={`admin-tab-btn ${activeTab === 'sistem' ? 'active' : ''}`}
              >
                <Lock size={18} />
                <span>Sistem &amp; Kredensial</span>
              </button>
            </aside>

            {/* Dashboard Content Panel */}
            <main className="admin-main-stage">
              {loadingData ? (
                <div className="admin-loading-container">
                  <RefreshCw className="animate-spin text-primary" size={32} />
                  <p>Menghubungkan ke database cloud...</p>
                </div>
              ) : (
                <>
                  {/* --- TAB 1: MANAGE RUANG CERITA --- */}
                  {activeTab === 'forum' && (
                    <div className="admin-tab-content">
                      <h3 className="admin-panel-title">Moderasi Ruang Cerita</h3>
                      <p className="admin-panel-subtitle">Hapus postingan cerita yang melanggar norma, spam iklan, atau perundungan personal.</p>
                      
                      {forumPosts.length === 0 ? (
                        <p className="no-data-text">Belum ada postingan di Ruang Cerita.</p>
                      ) : (
                        <div className="admin-table-wrapper">
                          <table className="admin-table">
                            <thead>
                              <tr>
                                <th>Penulis</th>
                                <th>Judul Cerita</th>
                                <th>Kategori</th>
                                <th>Dukungan (Likes)</th>
                                <th>Aksi</th>
                              </tr>
                            </thead>
                            <tbody>
                              {forumPosts.map(post => (
                                <tr key={post.id}>
                                  <td><strong>{post.author}</strong></td>
                                  <td>{post.title}</td>
                                  <td><span className="table-badge">{post.category}</span></td>
                                  <td>👍 {post.likes || 0}</td>
                                  <td>
                                    <button 
                                      onClick={() => handleDeletePost(post.id)}
                                      className="btn-danger-sm"
                                      title="Hapus Postingan"
                                    >
                                      <Trash2 size={14} />
                                      <span>Hapus</span>
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- TAB 2: ANSWER QUESTIONS --- */}
                  {activeTab === 'pertanyaan' && (
                    <div className="admin-tab-content">
                      <h3 className="admin-panel-title">Tanya Jawab Konselor</h3>
                      <p className="admin-panel-subtitle">Berikan tanggapan yang bijak, mengayomi, dan ilmiah untuk pertanyaan remaja.</p>
                      
                      {questions.length === 0 ? (
                        <p className="no-data-text">Belum ada pertanyaan terkirim.</p>
                      ) : (
                        <div className="admin-questions-moderation-list">
                          {questions.map(q => {
                            const answerData = answers[q.id] || { 
                              answerText: '', 
                              answeredBy: 'Radithya Harssya Arkananta (Ketua SEVASTARA)' 
                            };
                            return (
                              <div key={q.id} className="admin-q-moderation-card">
                                <div className="admin-q-card-header">
                                  <span className={`table-badge ${q.status === 'dijawab' ? 'bg-success' : 'bg-warning'}`}>
                                    {q.status === 'dijawab' ? 'Terjawab' : 'Menunggu Jawaban'}
                                  </span>
                                  <span className="text-muted text-sm">{q.category} | Oleh: {q.author}</span>
                                </div>

                                <p className="admin-q-text">"{q.questionText}"</p>

                                {q.status === 'menunggu' ? (
                                  <form onSubmit={(e) => handleAnswerSubmit(e, q.id)} className="admin-q-answer-form">
                                    <div className="form-group">
                                      <label className="text-sm font-bold">Jawaban Konselor:</label>
                                      <textarea 
                                        rows="3"
                                        placeholder="Tuliskan jawaban konselor remaja..."
                                        value={answerData.answerText}
                                        onChange={(e) => handleAnswerChange(q.id, 'answerText', e.target.value)}
                                        required
                                      ></textarea>
                                    </div>
                                    <div className="form-group-row">
                                      <div className="form-group flex-2">
                                        <label className="text-sm font-bold">Nama Narasumber/Penjawab:</label>
                                        <select 
                                          value={answerData.answeredBy}
                                          onChange={(e) => handleAnswerChange(q.id, 'answeredBy', e.target.value)}
                                        >
                                          <option value="Radithya Harssya Arkananta (Ketua SEVASTARA)">Radithya Harssya A. (Ketua)</option>
                                          <option value="Sahel Azhaire Arkey (Tim SEVASTARA)">Sahel Azhaire A. (Humas)</option>
                                          <option value="Kayyisah Nacita Suryaman (Tim SEVASTARA)">Kayyisah Nacita S. (Psikologi)</option>
                                          <option value="Rafqa Abyan Al Ghifari (Tim SEVASTARA)">Rafqa Abyan Al G. (Teknologi)</option>
                                          <option value="Mirza Azora Tama (Tim SEVASTARA)">Mirza Azora T. (UI/UX)</option>
                                        </select>
                                      </div>
                                      <div className="form-submit-cell">
                                        <button type="submit" className="btn btn-primary btn-sm btn-full-width">
                                          <span>Kirim Jawaban</span>
                                        </button>
                                      </div>
                                    </div>
                                  </form>
                                ) : (
                                  <div className="admin-q-existing-answer">
                                    <p className="answered-by-indicator">Dijawab oleh: <strong>{q.answeredBy}</strong></p>
                                    <p className="answer-para">"{q.answerText}"</p>
                                  </div>
                                )}
                                
                                <div className="admin-q-actions">
                                  <button 
                                    onClick={() => handleDeleteQuestion(q.id)}
                                    className="btn-danger-sm"
                                  >
                                    <Trash2 size={12} />
                                    <span>Hapus Pertanyaan</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- TAB 3: MANAGE WEBINARS --- */}
                  {activeTab === 'webinar' && (
                    <div className="admin-tab-content">
                      <h3 className="admin-panel-title">Kelola & Terbitkan Webinar</h3>
                      <p className="admin-panel-subtitle">Terbitkan agenda acara penyuluhan baru dan lihat daftar email pendaftar RSVP.</p>

                      {/* Webinar creation form */}
                      <form onSubmit={handleCreateWebinar} className="styled-form admin-form-card" style={{ marginBottom: '32px' }}>
                        <h4>Buat Jadwal Webinar Baru</h4>
                        <div className="form-group-row">
                          <div className="form-group flex-2">
                            <label>Judul Webinar <span className="req">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Contoh: Mengatasi Peer Pressure di Circle Sekolah" 
                              value={webinarTitle}
                              onChange={(e) => setWebinarTitle(e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group flex-1">
                            <label>Metode/Lokasi <span className="req">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Contoh: Online via Zoom / Aula Sekolah" 
                              value={webinarType}
                              onChange={(e) => setWebinarType(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="form-group-row">
                          <div className="form-group">
                            <label>Tanggal <span className="req">*</span></label>
                            <input 
                              type="date" 
                              value={webinarDate}
                              onChange={(e) => setWebinarDate(e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label>Jam Pelaksanaan <span className="req">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Contoh: 14:00 - 16:00 WIB"
                              value={webinarTime}
                              onChange={(e) => setWebinarTime(e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group flex-1">
                            <label>Narasumber <span className="req">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Contoh: Kak Seto / Psikolog"
                              value={webinarSpeaker}
                              onChange={(e) => setWebinarSpeaker(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="form-group-row">
                          <div className="form-group flex-2">
                            <label>Link Zoom Meeting / Registrasi <span className="req">*</span></label>
                            <input 
                              type="url" 
                              placeholder="https://zoom.us/j/..."
                              value={webinarLink}
                              onChange={(e) => setWebinarLink(e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group flex-2">
                            <label>Deskripsi Acara</label>
                            <input 
                              type="text" 
                              placeholder="Detail materi webinar secara singkat..." 
                              value={webinarDesc}
                              onChange={(e) => setWebinarDesc(e.target.value)}
                            />
                          </div>
                          <div className="form-submit-cell" style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary btn-full-width">
                              <PlusCircle size={16} />
                              <span>Rilis Jadwal</span>
                            </button>
                          </div>
                        </div>
                      </form>

                      {/* Webinars management lists */}
                      <h4>Daftar Webinar Aktif & RSVP Pendaftar</h4>
                      {webinars.length === 0 ? (
                        <p className="no-data-text">Belum ada webinar dijadwalkan.</p>
                      ) : (
                        <div className="admin-webinar-moderation-list">
                          {webinars.map(web => (
                            <div key={web.id} className="admin-webinar-moderation-card bg-gradient-soft">
                              <div className="admin-web-card-header">
                                <h5>{web.title}</h5>
                                <button 
                                  onClick={() => handleDeleteWebinar(web.id)} 
                                  className="btn-danger-sm-pill"
                                >
                                  Hapus Webinar
                                </button>
                              </div>
                              <p className="web-meta-sm">📅 {web.date} | 🕒 {web.time} | 🎤 {web.speaker}</p>
                              
                              <div className="web-rsvps-subpanel">
                                <h6>👥 Daftar Hadir RSVP ({web.rsvps ? web.rsvps.length : 0} Pendaftar):</h6>
                                {(!web.rsvps || web.rsvps.length === 0) ? (
                                  <p className="no-rsvp-text">Belum ada pendaftar manual (Simulasi default: +15).</p>
                                ) : (
                                  <ul className="rsvp-email-list">
                                    {web.rsvps.map((r, rIdx) => (
                                      <li key={rIdx}>
                                        <span>• <strong>{r.name}</strong> ({r.email})</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- TAB 4: MANAGE EDUCATION CONTENT --- */}
                  {activeTab === 'edukasi' && (
                    <div className="admin-tab-content">
                      <h3 className="admin-panel-title">Kelola Konten Edukasi</h3>
                      <p className="admin-panel-subtitle">Tambah, edit, atau hapus tulisan kampanye sosial yang tampil di halaman Edukasi.</p>

                      {isAddingArticle || editArticleId ? (
                        <form 
                          onSubmit={isAddingArticle ? handleCreateArticle : handleUpdateArticle} 
                          className="styled-form admin-form-card animate-fade-in"
                        >
                          <h4>{isAddingArticle ? 'Tambah Materi Edukasi Baru' : `Edit Artikel: ${editTitle}`}</h4>
                          <div className="form-group-row">
                            <div className="form-group flex-2">
                              <label>Judul Artikel <span className="req">*</span></label>
                              <input 
                                type="text" 
                                placeholder="Contoh: Mengatasi Dampak Kesehatan Mental"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                required
                              />
                            </div>
                            <div className="form-group flex-1">
                              <label>Kategori <span className="req">*</span></label>
                              <input 
                                type="text" 
                                placeholder="Contoh: Kesehatan Mental, Pencegahan"
                                value={editCategory}
                                onChange={(e) => setEditCategory(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          
                          <div className="form-group">
                            <label>Subtitle / Ringkasan Pendek <span className="req">*</span></label>
                            <input 
                              type="text" 
                              placeholder="Kutipan pendek atau gambaran umum materi..."
                              value={editSubtitle}
                              onChange={(e) => setEditSubtitle(e.target.value)}
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label>Isi Konten Artikel <span className="optional">(Tekan Enter untuk membuat paragraf baru)</span></label>
                            <textarea 
                              rows="12"
                              placeholder="Tulis materi artikel di sini secara santai. Anda tidak wajib menggunakan kode HTML, cukup ketik paragraf biasa dengan enter."
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              required
                            ></textarea>
                          </div>

                          <div className="form-group-row" style={{ marginTop: '16px' }}>
                            <button type="submit" className="btn btn-primary">
                              {isAddingArticle ? 'Tambah Materi' : 'Simpan Perubahan'}
                            </button>
                            <button 
                              type="button" 
                              onClick={() => {
                                setIsAddingArticle(false);
                                setEditArticleId(null);
                                setEditTitle('');
                                setEditSubtitle('');
                                setEditCategory('');
                                setEditContent('');
                              }} 
                              className="btn btn-secondary"
                            >
                              Batal
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="admin-edu-panel-list-view">
                          <button 
                            onClick={() => {
                              setIsAddingArticle(true);
                              setEditArticleId(null);
                              setEditTitle('');
                              setEditSubtitle('');
                              setEditCategory('');
                              setEditContent('');
                            }}
                            className="btn btn-primary"
                            style={{ marginBottom: '24px' }}
                          >
                            <PlusCircle size={16} />
                            <span>Tambah Materi Baru</span>
                          </button>

                          <div className="admin-edu-articles-list">
                            {eduArticles.map(art => (
                              <div key={art.id} className="admin-edu-article-row bg-gradient-soft">
                                <div className="edu-art-meta">
                                  <h5>{art.title}</h5>
                                  <span>Kategori: {art.category}</span>
                                </div>
                                <div className="admin-edu-actions-cell" style={{ display: 'flex', gap: '8px' }}>
                                  <button 
                                    onClick={() => handleStartEditArticle(art)}
                                    className="btn btn-secondary"
                                  >
                                    Edit
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteArticle(art.id)}
                                    className="btn-danger-sm"
                                  >
                                    <Trash2 size={14} />
                                    <span>Hapus</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* --- TAB 5: SYSTEM CONFIGURATION --- */}
                  {activeTab === 'sistem' && (
                    <div className="admin-tab-content">
                      <h3 className="admin-panel-title">Konfigurasi & Pengaturan Sistem</h3>
                      <p className="admin-panel-subtitle">Kelola akses administratif dan perawatan database cloud SEVASTARA.</p>

                      {/* Ubah Kredensial Form */}
                      <div className="system-actions-wrapper bg-gradient-soft" style={{ marginBottom: '24px', padding: '24px', borderRadius: '12px' }}>
                        <h4 style={{ marginBottom: '8px', color: 'var(--text-heading)', fontSize: '1.1rem', fontWeight: '600' }}>Ubah Kredensial Admin</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.4' }}>
                          Email dan sandi admin Anda disimpan secara aman menggunakan enkripsi satu arah (SHA-256) di Firebase Realtime Database. 
                          Mengubahnya di sini akan mengunggah hash baru ke database dan menuntut Anda login kembali.
                        </p>

                        {credError && (
                          <div className="alert-box alert-error" style={{ marginBottom: '16px', padding: '10px 14px' }}>
                            <span style={{ fontSize: '0.875rem' }}>⚠️ {credError}</span>
                          </div>
                        )}
                        {credSuccess && (
                          <div className="alert-box alert-success" style={{ marginBottom: '16px', padding: '10px 14px' }}>
                            <span style={{ fontSize: '0.875rem' }}>✓ {credSuccess}</span>
                          </div>
                        )}

                        <form onSubmit={handleChangeCredentials} className="styled-form">
                          <div className="form-group-row">
                            <div className="form-group flex-1">
                              <label>Email Admin Baru</label>
                              <input 
                                type="email" 
                                placeholder="Masukkan email baru..."
                                value={newAdminEmail}
                                onChange={(e) => setNewAdminEmail(e.target.value)}
                                required
                              />
                            </div>
                            <div className="form-group flex-1">
                              <label>Sandi Baru</label>
                              <input 
                                type="password" 
                                placeholder="Masukkan sandi baru..."
                                value={newAdminPassword}
                                onChange={(e) => setNewAdminPassword(e.target.value)}
                                required
                              />
                            </div>
                            <div className="form-group flex-1">
                              <label>Konfirmasi Sandi Baru</label>
                              <input 
                                type="password" 
                                placeholder="Ulangi sandi baru..."
                                value={confirmAdminPassword}
                                onChange={(e) => setConfirmAdminPassword(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <button type="submit" className="btn btn-primary" disabled={credLoading} style={{ marginTop: '8px' }}>
                            {credLoading ? 'Memproses...' : 'Perbarui Kredensial'}
                          </button>
                        </form>
                      </div>

                      {/* Reset Database Panel */}
                      <div className="system-actions-wrapper bg-gradient-soft" style={{ padding: '24px', borderRadius: '12px' }}>
                        <div className="system-action-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div className="sys-act-info" style={{ flex: '1', paddingRight: '20px' }}>
                            <h4 style={{ color: 'var(--text-heading)', fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px' }}>Kembalikan Database ke Setelan Awal</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                              Tindakan ini akan mengosongkan seluruh postingan forum, pendaftar webinar, dan tanya-jawab curhat di Firebase Realtime Database Anda, 
                              lalu mengunggah kembali data tiruan demonstrasi awal. Kredensial admin Anda saat ini akan dipertahankan.
                            </p>
                          </div>
                          <button onClick={handleDbReset} className="btn btn-danger" style={{ flexShrink: '0' }}>
                            <RefreshCw size={16} />
                            <span>Reset Database</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </main>
          </div>

        </div>
      </section>
    </div>
  );
}
