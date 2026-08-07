import React, { useState, useEffect } from 'react';
import { DatabaseService } from '../services/database';
import { 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  Users, 
  Link as LinkIcon, 
  X, 
  CheckCircle2, 
  RefreshCw,
  Share2
} from 'lucide-react';

export default function Webinar() {
  const [webinars, setWebinars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeRsvpWebinar, setActiveRsvpWebinar] = useState(null); // Webinar object for RSVP
  
  // RSVP Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchWebinars();
  }, []);

  const fetchWebinars = async () => {
    setLoading(true);
    try {
      const data = await DatabaseService.getWebinars();
      setWebinars(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenRsvp = (webinar) => {
    setActiveRsvpWebinar(webinar);
    setName('');
    setEmail('');
    setRsvpSuccess(false);
    setErrorMsg('');
  };

  const handleCloseRsvp = () => {
    setActiveRsvpWebinar(null);
  };

  const handleSubmitRsvp = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim() === '' || email.trim() === '') {
      setErrorMsg('Nama dan email wajib diisi.');
      return;
    }

    try {
      await DatabaseService.rsvpWebinar(activeRsvpWebinar.id, name, email);
      setRsvpSuccess(true);
      // Refresh to update local states
      fetchWebinars();
    } catch (err) {
      setErrorMsg('Gagal melakukan RSVP. Coba kembali.');
      console.error(err);
    }
  };

  const getCalendarLink = (webinar) => {
    // Generate Google Calendar Link
    const title = encodeURIComponent(`SEVASTARA Webinar: ${webinar.title}`);
    const details = encodeURIComponent(`Narasumber: ${webinar.speaker}\nInfo Acara: ${webinar.description}\nLink Join: ${webinar.link}`);
    
    // Formatting date to YYYYMMDDTHHMMSSZ (Assuming Jakarta UTC+7)
    // Webinar dates are stored as "2026-08-20", let's make it 15:00-17:00 Jakarta (08:00-10:00 UTC)
    const dateFormatted = webinar.date.replace(/-/g, '');
    const dates = `${dateFormatted}T080000Z/${dateFormatted}T100000Z`; // UTC
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${encodeURIComponent(webinar.type || webinar.link)}`;
  };

  const getDayName = (dateStr) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const date = new Date(dateStr);
    return days[date.getDay()];
  };

  const getFormattedDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Jadwal Webinar & Seminar</h1>
          <p className="page-subtitle">Ikuti seminar interaktif gratis bersama psikolog, konselor, dan pengembang SEVASTARA.</p>
        </div>
      </header>

      <section className="webinar-section section-padding">
        <div className="container">
          {loading ? (
            <div className="loading-state-container">
              <RefreshCw className="animate-spin text-primary" size={32} />
              <p>Memuat jadwal webinar...</p>
            </div>
          ) : webinars.length === 0 ? (
            <div className="empty-state-container bg-card">
              <Calendar size={48} className="text-muted" />
              <h4>Belum Ada Webinar Terjadwal</h4>
              <p>Tim SEVASTARA sedang menyusun agenda webinar baru. Pantau terus halaman ini.</p>
            </div>
          ) : (
            <div className="webinar-cards-grid">
              {webinars.map((webinar) => {
                const totalRsvps = webinar.rsvps ? webinar.rsvps.length : 0;
                return (
                  <article key={webinar.id} className="webinar-card animate-fade-in-up">
                    <div className="webinar-card-header bg-gradient-soft">
                      <div className="webinar-type-tag">{webinar.type}</div>
                      <span className="webinar-rsvp-count">
                        <Users size={14} />
                        <span>{totalRsvps + 15} Terdaftar</span>
                      </span>
                    </div>

                    <div className="webinar-card-body">
                      <h3 className="webinar-title">{webinar.title}</h3>
                      <p className="webinar-desc">{webinar.description}</p>

                      <div className="webinar-details-list">
                        <div className="webinar-detail-item">
                          <Calendar size={16} className="text-primary" />
                          <span>{getDayName(webinar.date)}, {getFormattedDate(webinar.date)}</span>
                        </div>

                        <div className="webinar-detail-item">
                          <Clock size={16} className="text-primary" />
                          <span>{webinar.time}</span>
                        </div>

                        <div className="webinar-detail-item">
                          <User size={16} className="text-primary" />
                          <span>Narasumber: <strong>{webinar.speaker}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="webinar-card-footer">
                      <button 
                        onClick={() => handleOpenRsvp(webinar)} 
                        className="btn btn-primary"
                      >
                        RSVP Sekarang
                      </button>
                      
                      <a 
                        href={getCalendarLink(webinar)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                        title="Simpan Acara di Kalender Google Anda"
                      >
                        <Share2 size={16} />
                        <span>Simpan Kalender</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* RSVP Modal Form */}
      {activeRsvpWebinar && (
        <div className="modal-overlay" onClick={handleCloseRsvp}>
          <div className="modal-content animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">RSVP Webinar</h3>
              <button className="close-btn" onClick={handleCloseRsvp}><X size={20} /></button>
            </div>

            <div className="modal-body">
              {rsvpSuccess ? (
                <div className="rsvp-success-block text-center">
                  <CheckCircle2 className="success-icon animate-bounce text-accent" size={48} style={{ margin: '0 auto 16px' }} />
                  <h4>RSVP Berhasil Terdaftar!</h4>
                  <p className="success-main-para">Terima kasih, <strong>{name}</strong>. Anda telah terdaftar sebagai peserta.</p>
                  
                  <div className="event-info-receipt bg-gradient-soft">
                    <h5>{activeRsvpWebinar.title}</h5>
                    <p>📅 {getDayName(activeRsvpWebinar.date)}, {getFormattedDate(activeRsvpWebinar.date)}</p>
                    <p>🕒 {activeRsvpWebinar.time}</p>
                  </div>

                  <p className="join-instructions">
                    Silakan bergabung di tautan berikut pada hari pelaksanaan webinar:
                  </p>
                  <a 
                    href={activeRsvpWebinar.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="webinar-join-pill-link"
                  >
                    <LinkIcon size={16} />
                    <span>Buka Link Zoom Meeting</span>
                  </a>
                </div>
              ) : (
                <div className="rsvp-form-block">
                  <div className="rsvp-modal-info bg-primary-light">
                    <p>Anda mendaftar untuk: <strong>{activeRsvpWebinar.title}</strong></p>
                  </div>

                  {errorMsg && (
                    <div className="alert-box alert-error">
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmitRsvp} className="styled-form">
                    <div className="form-group">
                      <label>Nama Lengkap <span className="req">*</span></label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Budi Prasetyo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        autoFocus
                      />
                    </div>

                    <div className="form-group">
                      <label>Alamat Email <span className="req">*</span></label>
                      <input 
                        type="email" 
                        placeholder="Contoh: budi@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>

                    <div className="rsvp-terms-box">
                      <input type="checkbox" id="terms" required defaultChecked />
                      <label htmlFor="terms">Saya bersedia dikirimi link pengingat webinar sebelum acara berlangsung.</label>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full-width">
                      Konfirmasi RSVP (Daftar)
                    </button>
                  </form>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={handleCloseRsvp}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
