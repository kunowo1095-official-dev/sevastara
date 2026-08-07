import { 
  Heart, 
  MessageSquare, 
  Send, 
  Phone,
  ArrowRight
} from 'lucide-react';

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
    { label: "Forum Anonim", id: "forum" },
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
            <svg viewBox="0 0 100 100" className="footer-logo-svg">
              <linearGradient id="footerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="var(--primary-light)" />
              </linearGradient>
              <path d="M20 50 C20 75, 80 75, 80 50 C80 65, 20 65, 20 50 Z" fill="url(#footerGrad)" opacity="0.6"/>
              <polygon points="50,15 57,38 80,38 62,52 69,75 50,60 31,75 38,52 20,38 43,38" fill="url(#footerGrad)"/>
            </svg>
            <span className="footer-brand">SEVASTARA</span>
          </div>
          <p className="footer-desc">
            Sebuah wadah kepedulian sosial SDGs yang berfokus pada pencegahan kenakalan remaja, edukasi pergaulan bebas, dan penyediaan ruang aman bagi remaja Indonesia.
          </p>
          <div className="sdg-badges">
            <span className="sdg-badge goal-3">SDG 3: Sehat & Sejahtera</span>
            <span className="sdg-badge goal-16">SDG 16: Perdamaian & Keadilan</span>
          </div>
        </div>

        {/* WhatsApp Channel Call to Action */}
        <div className="footer-whatsapp">
          <h4 className="footer-title">Saluran WhatsApp Resmi</h4>
          <p className="footer-desc-sm">
            Ikuti kisah inspiratif, tips harian, dan pengingat webinar langsung di HP kamu melalui WhatsApp Channel <strong>sevastories</strong>.
          </p>
          <a 
            href="https://whatsapp.com/channel/0029VbDZiAQ9cDDear52fn2y" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="wa-channel-button"
          >
            <Phone size={18} />
            <span>Ikuti ꜱᴇᴠᴀꜱᴛᴏʀɪᴇꜱ di WA</span>
            <ArrowRight size={14} className="arrow-icon" />
          </a>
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
          <p>© {new Date().getFullYear()} SEVASTARA. Dibuat dengan tulus untuk SDGs Tematik Sosial Indonesia.</p>
          <p className="credit">
            Didesain dengan <Heart size={12} className="heart-icon animate-pulse" /> oleh Tim SEVASTARA.
          </p>
        </div>
      </div>
    </footer>
  );
}
