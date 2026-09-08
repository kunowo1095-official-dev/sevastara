import { 
  Target, 
  Eye, 
  Award,
  Users,
  ShieldCheck,
  Star,
  Globe2
} from 'lucide-react';
import logoImg from '../assets/logo.jpeg';
import radithyaImg from '../assets/team/radithya.jpeg';
import sahelImg from '../assets/team/sahel.jpeg';
import kayyisahImg from '../assets/team/kayyisah.jpeg';
import rafqaImg from '../assets/team/rafqa.jpeg';
import mirzaImg from '../assets/team/mirza.jpeg';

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
    role: "Ketua Tim & Koordinator Proyek",
    ig: "radityahrssya",
    photo: radithyaImg,
    desc: "Memimpin perencanaan, koordinasi tim, dan perumusan strategi SDGs SEVASTARA untuk penanganan kenakalan remaja.",
    gradient: "linear-gradient(135deg, #2563eb, #3b82f6)"
  };

  const members = [
    {
      name: "Sahel Azhaire Arkey",
      role: "Hubungan Masyarakat & Konten",
      ig: "wav2elth",
      photo: sahelImg,
      desc: "Bertanggung jawab atas penyusunan narasi edukasi, pengelolaan webinar, serta penyuluhan materi sosial.",
      gradient: "linear-gradient(135deg, #06b6d4, #0891b2)"
    },
    {
      name: "Kayyisah Nacita Suryaman",
      role: "Riset Psikologi & Konselor",
      ig: "kyshnacita",
      photo: kayyisahImg,
      desc: "Menyusun kajian teoretis dampak kenakalan remaja dan mendampingi penyusunan jawaban tanya-jawab.",
      gradient: "linear-gradient(135deg, #ec4899, #db2777)"
    },
    {
      name: "Rafqa Abyan Al Ghifari",
      role: "Pengembang Web & Teknologi",
      ig: "rafqa_abyanalghifari",
      photo: rafqaImg,
      desc: "Merancang arsitektur sistem, integrasi Firebase database, dan memastikan responsivitas website.",
      gradient: "linear-gradient(135deg, #10b981, #059669)"
    },
    {
      name: "Mirza Azora Tama",
      role: "Desain UI/UX & Kreatif",
      ig: "mirjajora",
      photo: mirzaImg,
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
                <img src={logoImg} alt="Logo SEVASTARA" className="about-huge-logo-img" />
              </div>
              <div className="logo-explanation-text">
                <h4>Makna Logo SEVASTARA</h4>
                <p>
                  Logo resmi SEVASTARA memadukan lambang bintang bersinar dengan pelindung melingkar yang dinamis. 
                  Bintang bersinar melambangkan generasi muda/remaja (<strong>Tara</strong>) sebagai cahaya penerus bangsa yang penuh mimpi dan potensi, 
                  sementara perisai melingkar melambangkan dedikasi pelayanan tulus (<strong>Seva</strong>) yang melindungi dan membimbing mereka 
                  agar senantiasa terarah positif dan terhindar dari pergaulan bebas.
                </p>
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

      {/* SDGs Pillar Section */}
      <section className="sdg-pillars-section section-padding bg-gradient-soft">
        <div className="container">
          <div className="section-title-wrapper text-center">
            <span className="section-mini-tag">Komitmen Global</span>
            <h2 className="section-title">Pilar SDGs SEVASTARA</h2>
            <p className="section-subtitle">
              Empat pilar utama Tujuan Pembangunan Berkelanjutan (SDGs) yang menjadi fondasi dan arah gerak gerakan SEVASTARA.
            </p>
          </div>

          <div className="sdg-pillars-grid">
            <div className="sdg-pillar-card sdg-card-3 hover-lift">
              <div className="sdg-pillar-badge">SDG 3</div>
              <h4>Kehidupan Sehat &amp; Sejahtera</h4>
              <p>Menguatkan kesehatan mental remaja, menekan depresi dan stres, serta mencegah penyalahgunaan zat adiktif, narkoba, dan perilaku seks bebas berisiko.</p>
            </div>

            <div className="sdg-pillar-card sdg-card-4 hover-lift">
              <div className="sdg-pillar-badge">SDG 4</div>
              <h4>Pendidikan Berkualitas</h4>
              <p>Menyajikan edukasi karakter, literasi emosional, dan panduan sosial yang mudah diakses dan dipahami secara gratis oleh seluruh remaja tanpa terkecuali.</p>
            </div>

            <div className="sdg-pillar-card sdg-card-10 hover-lift">
              <div className="sdg-pillar-badge">SDG 10</div>
              <h4>Berkurangnya Kesenjangan</h4>
              <p>Menciptakan ruang aman yang setara bagi semua kalangan remaja untuk didengar tanpa diskriminasi, stigma, ataupun pengucilan sosial.</p>
            </div>

            <div className="sdg-pillar-card sdg-card-16 hover-lift">
              <div className="sdg-pillar-badge">SDG 16</div>
              <h4>Perdamaian &amp; Keadilan</h4>
              <p>Mencegah kekerasan remaja, tawuran pelajar, bullying, dan kenakalan jalanan dengan mengalihkan energi generasi muda ke ruang berekspresi yang positif dan tertib.</p>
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
              <div className="leader-avatar-block">
                <img src={leader.photo} alt={leader.name} className="leader-photo-img" />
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
                <div className="member-avatar-block">
                  <img src={m.photo} alt={m.name} className="member-photo-img" />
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

          {/* Creator Profile / Credits */}
          <div className="leader-profile-wrapper animate-fade-in-up" style={{ marginTop: '54px' }}>
            <div className="leader-profile-card" style={{ border: '2px dashed var(--primary)', backgroundColor: 'var(--primary-light)' }}>
              <div className="leader-avatar-block" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <span className="avatar-initials">JB</span>
              </div>
              <div className="leader-info-block">
                <div className="leader-badge-tag" style={{ backgroundColor: 'var(--primary)', color: 'var(--text-white)' }}>🛠️ DEVELOPER UTAMA</div>
                <h3>JBRL</h3>
                <h5 className="leader-role-text">Pengembang Teknis, Coding & Sistem Keseluruhan</h5>
                <p className="leader-desc-text">
                  Merancang arsitektur aplikasi SEVASTARA secara menyeluruh, mengimplementasikan sistem real-time cloud database Firebase, 
                  optimasi performa web responsif, enkripsi keamanan admin panel, serta menerbitkan web ke publik secara online.
                  (Seluruh ide gagasan, riset SDGs, materi, dan kepemilikan konsep tetap sepenuhnya milik Tim SEVASTARA).
                </p>
                <a 
                  href="https://www.tiktok.com/@kunowo1052" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="profile-instagram-link"
                  style={{ backgroundColor: '#000000', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '20px', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', fontSize: '0.85rem', width: 'fit-content' }}
                >
                  <svg size={14} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.74-3.95-1.72-.01 2.92-.01 5.84-.02 8.75-.18 1.96-.99 3.86-2.45 5.17-1.76 1.57-4.22 2.33-6.53 2.02-2.3-.23-4.48-1.5-5.69-3.5-1.39-2.18-1.76-4.99-.99-7.44.75-2.46 2.65-4.5 5.09-5.32 1.05-.37 2.16-.51 3.27-.42.01 1.41.01 2.82.01 4.22-.72-.11-1.47-.03-2.15.22-1.22.42-2.19 1.46-2.52 2.72-.41 1.46-.07 3.1.91 4.26.96 1.18 2.52 1.83 4.04 1.65 1.59-.14 2.97-1.23 3.41-2.77.22-.68.27-1.4.26-2.11-.01-4.07-.01-8.13-.01-12.2 1.15.01 2.3.01 3.45.01.01.03.01.05.02.08z"/>
                  </svg>
                  <span>Follow @kunowo1052 di TikTok</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
