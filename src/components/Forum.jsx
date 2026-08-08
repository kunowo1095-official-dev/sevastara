import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { 
  MessageSquare, 
  ThumbsUp, 
  Send, 
  User, 
  Clock, 
  Tag, 
  Lock,
  PlusCircle,
  RefreshCw,
  MessageCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tekanan Teman Sebaya');
  const [pseudonym, setPseudonym] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Comment posting states
  const [commentInputs, setCommentInputs] = useState({}); // { [postId]: { content, pseudonym } }
  const [expandedComments, setExpandedComments] = useState({}); // { [postId]: boolean }

  const categories = [
    'Tekanan Teman Sebaya',
    'Masalah Keluarga',
    'Kesehatan Mental',
    'Hubungan & Pacaran',
    'Masalah Sekolah',
    'Kecanduan & Adiksi',
    'Lainnya'
  ];

  useEffect(() => {
    fetchPosts(false);
    const interval = setInterval(() => {
      fetchPosts(true);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchPosts = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const data = await DatabaseService.getForumPosts();
      setPosts(data);
    } catch (err) {
      console.error(err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (title.trim() === '' || content.trim() === '') {
      setErrorMsg('Judul dan isi cerita tidak boleh kosong.');
      return;
    }

    try {
      await DatabaseService.createForumPost(title, content, category, pseudonym);
      setSuccessMsg('Cerita Anda berhasil diposting secara anonim!');
      setTitle('');
      setContent('');
      setPseudonym('');
      setShowAddForm(false);
      fetchPosts();
    } catch (err) {
      setErrorMsg('Gagal memposting cerita. Silakan coba lagi.');
      console.error(err);
    }
  };

  const handleLike = async (postId) => {
    // Check if already liked in this browser
    const likedPosts = JSON.parse(localStorage.getItem('sevastara_liked_posts') || '[]');
    if (likedPosts.includes(postId)) {
      alert('Anda sudah memberikan dukungan (like) untuk cerita ini.');
      return;
    }

    try {
      await DatabaseService.likeForumPost(postId);
      // Save liked post ID to localStorage
      likedPosts.push(postId);
      localStorage.setItem('sevastara_liked_posts', JSON.stringify(likedPosts));

      // Optimistic UI update
      setPosts(posts.map(p => p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCommentChange = (postId, field, value) => {
    setCommentInputs({
      ...commentInputs,
      [postId]: {
        ...commentInputs[postId],
        [field]: value
      }
    });
  };

  const handlePostComment = async (e, postId) => {
    e.preventDefault();
    const commentData = commentInputs[postId] || { content: '', pseudonym: '' };
    
    if (!commentData.content || commentData.content.trim() === '') {
      return;
    }

    try {
      await DatabaseService.addForumComment(postId, commentData.content, commentData.pseudonym);
      
      // Clear input
      setCommentInputs({
        ...commentInputs,
        [postId]: { content: '', pseudonym: '' }
      });
      
      // Refresh posts to get new comments
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComments = (postId) => {
    setExpandedComments({
      ...expandedComments,
      [postId]: !expandedComments[postId]
    });
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Forum Diskusi Anonim</h1>
          <p className="page-subtitle">Bagikan ceritamu tanpa rasa takut. Suaramu penting, identitasmu tetap rahasia.</p>
        </div>
      </header>

      <section className="forum-section section-padding">
        <div className="container">
          
          {/* Safety Disclaimer Banner */}
          <div className="safety-badge-banner">
            <Lock className="lock-icon" size={24} />
            <div className="safety-badge-text">
              <h4>Jaminan Keamanan Anonim</h4>
              <p>Platform SEVASTARA didesain khusus agar Anda tidak perlu login menggunakan nama asli. Email, nomor telepon, dan data pribadi Anda tidak dicatat di postingan forum ini. Nama samaran (pseudonim) dapat dibuat bebas oleh Anda.</p>
            </div>
          </div>

          <div className="forum-action-bar">
            <h3>Diskusi Remaja Terkini</h3>
            <button 
              className={`btn ${showAddForm ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => setShowAddForm(!showAddForm)}
            >
              {showAddForm ? 'Batal Curhat' : 'Ceritakan Kisahmu'}
              {!showAddForm && <PlusCircle size={18} style={{ marginLeft: '8px' }} />}
            </button>
          </div>

          {/* New Post Form */}
          {showAddForm && (
            <div className="form-card-container animate-fade-in-up">
              <h4>Mulai Cerita Baru (Anonim)</h4>
              
              {errorMsg && (
                <div className="alert-box alert-error">
                  <AlertTriangle size={18} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleCreatePost} className="styled-form">
                <div className="form-group-row">
                  <div className="form-group flex-2">
                    <label>Judul Cerita <span className="req">*</span></label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Merasa kesepian di circle pertemanan baru"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label>Kategori Masalah</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                      {categories.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Isi Cerita Lengkap <span className="req">*</span></label>
                  <textarea 
                    rows="5"
                    placeholder="Tuliskan keluh kesahmu di sini dengan bahasa yang sopan. Kamu bisa bercerita tentang peer pressure, keluarga, sekolah, dll..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                  ></textarea>
                </div>

                <div className="form-group-row">
                  <div className="form-group flex-2">
                    <label>Nama Samaran / Pseudonim <span className="optional">(Opsional)</span></label>
                    <input 
                      type="text" 
                      placeholder="Contoh: BintangHarapan (Kosongkan jika ingin sebagai 'Anonim')"
                      value={pseudonym}
                      onChange={(e) => setPseudonym(e.target.value)}
                    />
                  </div>
                  <div className="form-submit-cell">
                    <button type="submit" className="btn btn-primary btn-full-width">
                      <span>Post Cerita Secara Anonim</span>
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {successMsg && (
            <div className="alert-box alert-success animate-fade-in">
              <CheckCircle2 size={18} />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Posts Feed */}
          {loading ? (
            <div className="loading-state-container">
              <RefreshCw className="animate-spin text-primary" size={32} />
              <p>Memuat diskusi forum...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="empty-state-container bg-card">
              <MessageSquare size={48} className="text-muted" />
              <h4>Belum Ada Diskusi</h4>
              <p>Jadilah yang pertama untuk berbagi cerita secara anonim hari ini.</p>
            </div>
          ) : (
            <div className="forum-posts-list">
              {posts.map((post) => {
                const commentCount = post.comments ? post.comments.length : 0;
                const isExpanded = expandedComments[post.id];
                const commentInput = commentInputs[post.id] || { content: '', pseudonym: '' };

                return (
                  <article key={post.id} className="forum-post-card animate-fade-in">
                    {/* Post Header */}
                    <div className="post-header-meta">
                      <div className="post-author-info">
                        <div className="avatar-mini bg-primary-light">
                          <User size={14} className="text-primary" />
                        </div>
                        <span className="post-author-name">{post.author}</span>
                      </div>
                      <div className="post-tag-info">
                        <span className="post-tag"><Tag size={12} /> {post.category}</span>
                        <span className="post-time"><Clock size={12} /> {formatDate(post.createdAt)}</span>
                      </div>
                    </div>

                    {/* Post Content */}
                    <h3 className="post-title-content">{post.title}</h3>
                    <p className="post-text-body">{post.content}</p>

                    {/* Post Actions */}
                    <div className="post-actions-row">
                      <button 
                        className="post-action-btn like-btn" 
                        onClick={() => handleLike(post.id)}
                      >
                        <ThumbsUp size={16} />
                        <span>Dukung ({post.likes || 0})</span>
                      </button>

                      <button 
                        className={`post-action-btn comment-btn ${isExpanded ? 'active' : ''}`}
                        onClick={() => toggleComments(post.id)}
                      >
                        <MessageCircle size={16} />
                        <span>Komentar ({commentCount})</span>
                      </button>
                    </div>

                    {/* Comments Section */}
                    {isExpanded && (
                      <div className="comments-collapsible-area">
                        {/* List of comments */}
                        {commentCount > 0 ? (
                          <div className="comments-list">
                            {post.comments.map((comm) => (
                              <div key={comm.id} className="comment-bubble">
                                <div className="comment-header">
                                  <span className="comment-author">{comm.author}</span>
                                  <span className="comment-time">{formatDate(comm.createdAt)}</span>
                                </div>
                                <p className="comment-text">{comm.content}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="no-comments-info">
                            <p>Belum ada tanggapan. Berikan saran pertamamu untuk menyemangati penulis!</p>
                          </div>
                        )}

                        {/* Comment form */}
                        <form 
                          onSubmit={(e) => handlePostComment(e, post.id)} 
                          className="comment-submit-form"
                        >
                          <div className="comment-form-grid">
                            <input 
                              type="text" 
                              placeholder="Nama samaran..."
                              className="comment-pseudo-input"
                              value={commentInput.pseudonym || ''}
                              onChange={(e) => handleCommentChange(post.id, 'pseudonym', e.target.value)}
                            />
                            <input 
                              type="text" 
                              placeholder="Tulis saran/komentar yang membangun..."
                              className="comment-text-input"
                              value={commentInput.content || ''}
                              onChange={(e) => handleCommentChange(post.id, 'content', e.target.value)}
                              required
                            />
                            <button type="submit" className="comment-send-btn">
                              <Send size={14} />
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
