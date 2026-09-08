import { 
  Heart, 
  MessageSquare, 
  Send, 
  Phone,
  ArrowRight
} from 'lucide-react';
import logoImg from '../assets/logo.jpeg';

const InstagramIcon = ({ size = 16, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer({ setActivePage }) {
  const team = [
    { name: "Radithya Harssya A.", role: "Ketua", ig: "radityahrssya" },
    { name: "Sahel Azhaire A.", role: "Anggota", ig: "wav2elth" },
    { name: "Kayyisah Nacita S.", role: "Anggota", ig: "kyshnacita" },
    { name: "Rafqa Abyan Al G.", role: "Anggota", ig: "rafqa_abyanalghifari" },
    { name: "Mirza Azora T.", role: "Anggota", ig: "mirjajora" }
  ];

  const quickLinks = [
    { label: "Beranda", id: "beranda" },
    { label: "Tentang Kami", id: "tentang" },
    { label: "Edukasi Remaja", id: "edukasi" },
    { label: "Ruang Cerita", id: "forum" },
    { label: "Tanya Jawab", id: "tanya-jawab" },
    { label: "Jadwal Webinar", id: "webinar" },
    { label: "Langkah Solusi", id: "solusi" },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-container">
      <div className="container footer-grid">
        
        {/* About Section */}
        <div className="footer-about">
          <div className="footer-logo">
            <img src={logoImg} alt="SEVASTARA Logo" className="footer-logo-img" />
            <div className="footer-logo-text">
              <span className="footer-brand">SEVASTARA</span>
              <span className="footer-tagline">Safe &amp; Smart Social Circle</span>
            </div>
          </div>
          <p className="footer-desc">
            Sebuah wadah kepedulian sosial SDGs yang berfokus pada pencegahan kenakalan remaja, edukasi pergaulan bebas, dan penyediaan ruang aman bagi remaja Indonesia.
          </p>
          <div className="sdg-badges">
            <span className="sdg-badge goal-3">SDG 3: Sehat &amp; Sejahtera</span>
            <span className="sdg-badge goal-4">SDG 4: Pendidikan Berkualitas</span>
            <span className="sdg-badge goal-10">SDG 10: Kurangi Kesenjangan</span>
            <span className="sdg-badge goal-16">SDG 16: Perdamaian &amp; Keadilan</span>
          </div>
        </div>

        {/* WhatsApp Channel Call to Action */}
        <div className="footer-whatsapp">
          <h4 className="footer-title">Sosial Media Resmi</h4>
          <p className="footer-desc-sm" style={{ marginBottom: '16px' }}>
            Hubungi kami, ikuti kisah inspiratif, edukasi harian, dan informasi webinar langsung di platform resmi kami:
          </p>
          <div className="footer-social-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <a 
              href="https://www.instagram.com/sevastara.cxone?igsh=MXRreGphdWQ1YW9vYw==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="wa-channel-button"
              style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: 'white', border: 'none' }}
            >
              <InstagramIcon size={16} />
              <span>Instagram @sevastara.cxone</span>
              <ArrowRight size={14} className="arrow-icon" />
            </a>
            
            <a 
              href="https://youtube.com/@sevastaracxone?si=dDEk38qMY5ymH3P2" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="wa-channel-button"
              style={{ backgroundColor: '#FF0000', color: 'white', border: 'none' }}
            >
              <svg size={16} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.522 3.5 12 3.5 12 3.5s-7.522 0-9.388.556a3.003 3.003 0 0 0-2.11 2.107C0 8.028 0 12 0 12s0 3.972.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.478 20.5 12 20.5 12 20.5s7.522 0 9.388-.556a3.003 3.003 0 0 0 2.11-2.107C24 15.972 24 12 24 12s0-3.972-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>YouTube SEVASTARA</span>
              <ArrowRight size={14} className="arrow-icon" />
            </a>

            <a 
              href="https://whatsapp.com/channel/0029VbDZiAQ9cDDear52fn2y" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="wa-channel-button"
              style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }}
            >
              <Phone size={16} />
              <span>Saluran WhatsApp</span>
              <ArrowRight size={14} className="arrow-icon" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4 className="footer-title">Peta Situs</h4>
          <ul>
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <button onClick={() => handleNavClick(link.id)} className="footer-nav-btn">
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Team Members List */}
        <div className="footer-team">
          <h4 className="footer-title">Tim Pengembang</h4>
          <ul className="footer-team-list">
            {team.map((m, idx) => (
              <li key={idx}>
                <span className="team-name">{m.name}</span>
                <span className="team-role">({m.role})</span>
                <a 
                  href={`https://instagram.com/${m.ig}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="team-ig"
                  title={`Follow @${m.ig} on Instagram`}
                >
                  <InstagramIcon size={12} />
                  <span>@{m.ig}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© {new Date().getFullYear()} SEVASTARA. Ide Proyek & Riset SDGs oleh Tim SEVASTARA.</p>
          <p className="credit">
            Dikembangkan & Dibuat oleh <a href="https://www.tiktok.com/@kunowo1052" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>JBRL (@kunowo1052)</a>. Konsep Sosial oleh Tim SEVASTARA.
          </p>
        </div>
      </div>
    </footer>
  );
}
