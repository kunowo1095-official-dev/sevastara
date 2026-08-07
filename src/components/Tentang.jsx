import { 
  Target, 
  Eye, 
  Award,
  Users,
  ShieldCheck,
  Star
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

export default function Tentang() {
  const leader = {
    name: "Radithya Harssya Arkananta",
    role: "Ketua Tim & Koodinator Proyek",
    ig: "radityahrssya",
    desc: "Memimpin perencanaan, koordinasi tim, dan perumusan strategi SDGs SEVASTARA untuk penanganan kenakalan remaja.",
    gradient: "linear-gradient(135deg, #2563eb, #3b82f6)"
  };

  const members = [
    {
      name: "Sahel Azhaire Arkey",
      role: "Hubungan Masyarakat & Konten",
      ig: "wav2elth",
      desc: "Bertanggung jawab atas penyusunan narasi edukasi, pengelolaan webinar, serta penyuluhan materi sosial.",
      gradient: "linear-gradient(135deg, #06b6d4, #0891b2)"
    },
    {
      name: "Kayyisah Nacita Suryaman",
      role: "Riset Psikologi & Konselor",
      ig: "kyshnacita",
      desc: "Menyusun kajian teoretis dampak kenakalan remaja dan mendampingi penyusunan jawaban tanya-jawab.",
      gradient: "linear-gradient(135deg, #ec4899, #db2777)"
    },
    {
      name: "Rafqa Abyan Al Ghifari",
      role: "Pengembang Web & Teknologi",
      ig: "rafqa_abyanalghifari",
      desc: "Merancang arsitektur sistem, integrasi Firebase database, dan memastikan responsivitas website.",
      gradient: "linear-gradient(135deg, #10b981, #059669)"
    },
    {
      name: "Mirza Azora Tama",
      role: "Desain UI/UX & Kreatif",
      ig: "mirjajora",
      desc: "Menyusun estetika visual, palet warna, ilustrasi logo, serta memastikan navigasi terasa ramah bagi remaja.",
      gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)"
    }
  ];

  return (
    <div className="page-wrapper animate-fade-in">
      {/* Page Header */}
      <header className="page-header-banner">
        <div className="container">
          <h1 className="page-title">Tentang SEVASTARA</h1>
          <p className="page-subtitle">Ketahui lebih dalam mengenai identitas, visi, misi, dan tim di balik gerakan ini.</p>
        </div>
      </header>

      {/* Identity & Logo section */}
      <section className="about-identity-section section-padding">
        <div className="container">
          <div className="about-identity-grid">
            <div className="identity-text-box">
              <span className="section-mini-tag">Filosofi Nama</span>
              <h2>Kepedulian yang Tulus & Cahaya Pelindung</h2>
              <p>
                Nama <strong>SEVASTARA</strong> dibentuk dari dua kata sansekerta yang mewakili komitmen kami:
              </p>
              
              <div className="philosophy-item-row">
                <div className="ph-badge bg-primary-light text-primary">Seva</div>
                <div className="ph-body">
                  <h5>Pelayanan, Kepedulian, & Pengabdian Tulus</h5>
                  <p>Menyimbolkan niat tulus untuk mendampingi remaja tanpa menghakimi dan menyingkirkan stigma negatif di masyarakat.</p>
                </div>
              </div>

              <div className="philosophy-item-row">
                <div className="ph-badge bg-secondary-light text-secondary">Tara</div>
                <div className="ph-body">
                  <h5>Bintang, Pelindung, & Cahaya Penuntun</h5>
                  <p>Melambangkan petunjuk moral dan inspirasi yang menyinari jalan remaja agar keluar dari kegelapan pergaulan bebas.</p>
                </div>
              </div>
            </div>

            <div className="identity-logo-showcase bg-gradient-soft">
              <div className="logo-presentation-circle">
                <svg viewBox="0 0 100 100" className="about-huge-logo">
                  <linearGradient id="hugeLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--secondary)" />
                  </linearGradient>
                  {/* Hands */}
                  <path d="M20 50 C20 75, 80 75, 80 50 C80 65, 20 65, 20 50 Z" fill="url(#hugeLogoGrad)" opacity="0.5"/>
                  {/* Star */}
                  <polygon points="50,15 57,38 80,38 62,52 69,75 50,60 31,75 38,52 20,38 43,38" fill="url(#hugeLogoGrad)"/>
                  <circle cx="50" cy="50" r="44" fill="none" stroke="url(#hugeLogoGrad)" strokeWidth="2" strokeDasharray="8 4" opacity="0.6"/>
                </svg>
              </div>
              <div className="logo-explanation-text">
                <h4>Arti Logo SEVASTARA</h4>
                <p>Siluet tangan merangkul bintang melambangkan aksi nyata tim SEVASTARA dalam menjaga, mengasuh, dan menuntun mimpi-mimpi remaja agar tetap bersinar terang.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="vision-mission-section section-padding bg-gradient-soft">
        <div className="container">
          <div className="vision-mission-grid">
            <div className="vm-card">
              <div className="vm-icon bg-primary-light text-primary">
                <Eye size={28} />
              </div>
              <h3>Visi Kami</h3>
              <p className="vision-text">
                "Menjadi garda terdepan dalam membimbing remaja Indonesia menuju kehidupan sosial yang sehat, produktif, dan bebas dari penyimpangan sosial melalui pendekatan preventif dan suportif berbasis teknologi digital."
              </p>
            </div>

            <div className="vm-card">
              <div className="vm-icon bg-accent-light text-accent">
                <Target size={28} />
              </div>
              <h3>Misi Kami</h3>
              <ul className="mission-list">
                <li>
                  <span className="mission-num">1</span>
                  <p>Menyajikan edukasi terpercaya dan berbasis ilmiah mengenai kesehatan reproduksi, regulasi emosi, dan bahaya adiksi zat adiktif bagi remaja.</p>
                </li>
                <li>
                  <span className="mission-num">2</span>
                  <p>Menyediakan ruang diskusi anonim yang aman, bersih dari spam, serta ramah pengguna guna meluapkan keluh kesah dan kecemasan remaja.</p>
                </li>
                <li>
                  <span className="mission-num">3</span>
                  <p>Membantu memecahkan pertanyaan sensitif remaja secara ilmiah melalui forum tanya jawab bersama konselor dan tim pengembang.</p>
                </li>
                <li>
                  <span className="mission-num">4</span>
                  <p>Menginisiasi webinar interaktif berkala guna mempertemukan remaja dengan pakar psikologi anak dan praktisi kesehatan mental.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team profiles section */}
      <section className="team-profiles-section section-padding">
        <div className="container">
          <div className="section-title-wrapper text-center">
            <span className="section-mini-tag">Organisasi</span>
            <h2 className="section-title">Kenali Tim Kami</h2>
            <p className="section-subtitle">Kolaborator di balik gerakan kepedulian sosial SEVASTARA.</p>
          </div>

          {/* Ketua Profile */}
          <div className="leader-profile-wrapper animate-fade-in-up">
            <div className="leader-profile-card">
              <div className="leader-avatar-block" style={{ background: leader.gradient }}>
                <span className="avatar-initials">{leader.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="leader-info-block">
                <div className="leader-badge-tag"><Award size={12} /> KETUA TIM</div>
                <h3>{leader.name}</h3>
                <h5 className="leader-role-text">{leader.role}</h5>
                <p className="leader-desc-text">{leader.desc}</p>
                <a 
                  href={`https://instagram.com/${leader.ig}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="profile-instagram-link"
                >
                  <InstagramIcon size={16} />
                  <span>@{leader.ig}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Members profiles grid */}
          <div className="members-profiles-grid">
            {members.map((m, idx) => (
              <div key={idx} className="member-profile-card hover-lift animate-fade-in-up">
                <div className="member-avatar-block" style={{ background: m.gradient }}>
                  <span className="avatar-initials">{m.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="member-info-block">
                  <h4>{m.name}</h4>
                  <h6 className="member-role-text">{m.role}</h6>
                  <p className="member-desc-text">{m.desc}</p>
                  <a 
                    href={`https://instagram.com/${m.ig}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="profile-instagram-link"
                  >
                    <InstagramIcon size={14} />
                    <span>@{m.ig}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
