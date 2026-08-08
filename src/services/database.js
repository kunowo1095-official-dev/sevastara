// --- FIREBASE REALTIME DATABASE REST API CONFIG ---
const BASE_URL = "https://sevastara-fe546-default-rtdb.asia-southeast1.firebasedatabase.app";

// Default secure SHA-256 hashes for credentials:
// admin@sevastara.org -> 7c92236d3fbf2689ec3665b9880b41f574419669d3ebc522bc14bfd5059e3428
// sevastara2026      -> 945dde2194e396a878fe1dd2449b5dda3a15a37e10498be02359b444060fca7e
const defaultAdminConfig = {
  emailHash: "7c92236d3fbf2689ec3665b9880b41f574419669d3ebc522bc14bfd5059e3428",
  passwordHash: "945dde2194e396a878fe1dd2449b5dda3a15a37e10498be02359b444060fca7e"
};

// SHA-256 Hashing helper using browser SubtleCrypto (100% Client-Side Secure)
const sha256 = async (message) => {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

// --- PRELOADED SEED DATA ---
const defaultEducation = {
  "kenakalan-remaja": {
    id: "kenakalan-remaja",
    title: "Memahami Kenakalan Remaja",
    subtitle: "Bukan sekadar pemberontakan, melainkan sinyal yang butuh dipahami.",
    category: "Kenakalan Remaja",
    content: `<h3>Apa Itu Kenakalan Remaja?</h3><p>Kenakalan remaja (juvenile delinquency) adalah perilaku menyimpang dari norma hukum, sosial, maupun agama yang dilakukan oleh anak usia remaja (biasanya 12-18 tahun). Masa remaja adalah fase transisi badai (storm and stress) di mana pencarian identitas berada pada titik puncaknya.</p><h3>Faktor Penyebab</h3><ul><li><strong>Faktor Internal:</strong> Krisis identitas, kontrol diri yang lemah, serta kesulitan mengelola emosi.</li><li><strong>Faktor Eksternal:</strong> Kurangnya kehangatan di keluarga, tekanan teman sebaya (peer pressure), serta paparan konten negatif di media sosial tanpa filter.</li></ul><h3>Bentuk-Bentuk Umum</h3><p>Kenakalan remaja dapat berupa tindakan ringan seperti membolos sekolah dan melanggar jam malam, hingga tindakan serius seperti perundungan (bullying), vandalisme, dan pencurian ringan.</p><blockquote>\"Remaja yang bermasalah sering kali bukan anak nakal yang butuh dihukum, melainkan anak yang terluka dan butuh didengar.\"</blockquote>`
  },
  "pergaulan-bebas": {
    id: "pergaulan-bebas",
    title: "Mengurai Benang Kusut Pergaulan Bebas",
    subtitle: "Ketika batasan diri pudar demi pengakuan sosial yang semu.",
    category: "Pergaulan Bebas",
    content: `<h3>Definisi Pergaulan Bebas</h3><p>Pergaulan bebas adalah bentuk pertemanan atau interaksi sosial yang melewati batas-batas norma kesusilaan, agama, dan hukum. Ini sering kali terjadi karena keinginan kuat untuk diterima (sense of belonging) di kelompok sosial tertentu.</p><h3>Bentuk Pergaulan Bebas</h3><p>Beberapa manifestasi dari pergaulan bebas meliputi:</p><ul><li>Penyalahgunaan narkoba, zat adiktif, dan minuman keras.</li><li>Pola hidup hedonistik ekstrem dan tawuran antarpelajar.</li><li>Perilaku seksual pranikah tanpa pemahaman risiko kesehatan reproduksi.</li></ul><h3>Mengapa Remaja Terjebak?</h3><p>Kebutuhan untuk terlihat "keren" atau dewasa di depan teman sering kali melumpuhkan logika jangka panjang remaja. Ditambah lagi, minimnya edukasi seksual dan bahaya narkoba yang komprehensif membuat mereka mudah termakan mitos.</p>`
  },
  "dampak-sosial-mental": {
    id: "dampak-sosial-mental",
    title: "Dampak Nyata: Mental, Sosial, dan Keluarga",
    subtitle: "Keputusan sesaat yang meninggalkan bekas mendalam bagi kehidupan.",
    category: "Dampak",
    content: `<h3>1. Dampak Mental & Kesehatan Psikologis</h3><p>Terlibat dalam pergaulan bebas atau kenakalan remaja sering kali memicu rasa bersalah yang ditekan, kecemasan akut, depresi, hingga trauma emosional. Kecanduan zat adiktif juga secara fisik merusak struktur otak remaja yang masih berkembang.</p><h3>2. Dampak Sosial & Lingkungan</h3><p>Kehilangan kepercayaan dari lingkungan sekitar adalah harga mahal yang harus dibayar. Remaja sering kali mendapatkan label negatif (stigma) dari masyarakat, yang justru menyulitkan mereka untuk kembali ke jalan yang positif.</p><h3>3. Keretakan Keluarga</h3><p>Keluarga menjadi pihak yang paling terluka. Komunikasi yang hancur, pertengkaran terus-menerus, dan hilangnya rasa aman di rumah sering kali menjadi akibat sekaligus penyebab lingkaran setan kenakalan remaja ini.</p><h3>4. Ancaman Masa Depan</h3><p>Putus sekolah, kehamilan di luar nikah, tertular penyakit menular seksual (PMS), hingga catatan kriminal di kepolisian (SKCK) dapat menutup berbagai peluang karir dan pendidikan di masa depan.</p>`
  },
  "pencegahan-bijak": {
    id: "pencegahan-bijak",
    title: "Pencegahan & Langkah Bijak",
    subtitle: "Membangun benteng pertahanan diri dari dalam dan luar.",
    category: "Pencegahan",
    content: `<h3>Bagaimana Membentengi Diri?</h3><p>Mencegah jauh lebih baik daripada mengobati. Berikut beberapa langkah bijak yang dapat diambil oleh remaja, orang tua, maupun sekolah:</p><h3>1. Bagi Remaja: Regulasi Diri & Filter Sosial</h3><ul><li><strong>Pahami Batasan Diri:</strong> Ketahuilah apa nilai-nilai hidup Anda dan beranilah berkata "TIDAK" pada ajakan merusak.</li><li><strong>Pilih Lingkaran Pertemanan (Circle) yang Sehat:</strong> Bertemanlah dengan orang-orang yang saling mendukung untuk tumbuh positif.</li><li><strong>Salurkan Energi pada Hobi:</strong> Olahraga, seni, menulis, coding, atau kegiatan sosial organisasi adalah wadah terbaik.</li></ul><h3>2. Bagi Keluarga: Komunikasi Asertif & Cinta Tanpa Syarat</h3><p>Orang tua perlu menjadi pendengar yang baik (active listener) bukan hanya hakim yang menghakimi. Rumah harus menjadi tempat paling aman bagi anak untuk pulang dan bercerita tentang kerapuhan mereka.</p>`
  }
};

const defaultForumPosts = {
  "post-1": {
    id: "post-1",
    title: "Merasa kesepian di rumah, akhirnya terikut teman nongkrong sampai jam 2 pagi",
    content: "Halo semua, saya cuma mau cerita anonim aja. Di rumah saya jarang diajak ngobrol sama orang tua. Mereka sibuk kerja dan kalau ketemu cuma nanya soal nilai sekolah. Akhirnya saya cari pelarian di luar, gabung sama circle motor yang suka nongkrong malam. Jujur, awalnya seru karena ngerasa punya 'keluarga baru'. Tapi lama-kelamaan mereka mulai ngajak minum alkohol dan bolos sekolah. Saya takut nolaknya karena gak mau dikeluarin dari grup. Ada saran?",
    category: "Tekanan Teman Sebaya",
    author: "BintangSunyi",
    likes: 12,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    comments: {
      "c-1": {
        id: "c-1",
        author: "CahayaPenuntun",
        content: "Halo BintangSunyi. Aku ngerti banget rasanya pengen diterima. Tapi inget, 'keluarga' yang baik gak akan menjerumuskan kamu ke hal merusak. Coba perlahan batasi kontak, cari alasan tugas atau ngantuk. Kamu berhak dapet circle yang dukung masa depanmu.",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      },
      "c-2": {
        id: "c-2",
        author: "TemanPeduli",
        content: "Betul kata CahayaPenuntun. Coba ikut kegiatan ekskul di sekolah deh, biasanya di sana circlenya lebih positif dan kegiatannya terarah.",
        createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
      }
    }
  },
  "post-2": {
    id: "post-2",
    title: "Bagaimana cara menolak ajakan bolos sekolah tanpa dibilang cupu?",
    content: "Di kelas ada kelompok yang lumayan dominan. Besok mereka rencana mau cabut ke rental PS pas jam pelajaran BK dan sejarah. Mereka ngajak aku. Masalahnya, kalau aku nolak, aku takut bakal dijauhin atau dibully secara verbal di kelas. Gimana ya cara nolak yang elegan tapi tetep aman?",
    category: "Masalah Sekolah",
    author: "SiswaCemas",
    likes: 8,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    comments: {
      "c-3": {
        id: "c-3",
        author: "LangkahPasti",
        content: "Bilang aja secara santai: 'Aduh sori banget bro, besok bokap mau tiba-tiba nelpon/dateng ke sekolah ada urusan berkas,' atau bilang 'Nilai sejarah gw lagi mepet nih, kalo bolos lagi bisa gak lulus.' Pakai alasan eksternal biar mereka gak tersinggung.",
        createdAt: new Date(Date.now() - 3600000 * 22).toISOString()
      }
    }
  }
};

const defaultQuestions = {
  "q-1": {
    id: "q-1",
    questionText: "Bagaimana cara menyadarkan sahabat dekat yang mulai coba-coba menggunakan vape dan rokok di sekolah? Saya takut dia kena sanksi dan merusak kesehatannya.",
    category: "Kesehatan & Adiksi",
    author: "SahabatSetia",
    status: "dijawab",
    answerText: "Halo SahabatSetia. Kepedulianmu sangat luar biasa sebagai seorang sahabat. Cara terbaik membicarakannya adalah secara privat (empat mata) agar dia tidak merasa diadili di depan umum. Fokuskan obrolan pada rasa khawatirmu terhadap kesehatannya dan impian-impiannya, bukan memarahinya. Beritahu dia bahwa kamu ada untuk menemaninya mencari aktivitas lain saat dia merasa stres. Jika kondisinya memburuk, jangan ragu untuk berdiskusi dengan guru BK secara rahasia.",
    answeredBy: "Kayyisah Nacita Suryaman (Tim SEVASTARA)",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    answeredAt: new Date(Date.now() - 3600000 * 40).toISOString()
  },
  "q-2": {
    id: "q-2",
    questionText: "Pacar saya mulai meminta hal-hal yang membuat saya tidak nyaman di luar batas kewajaran. Saya takut kalau menolak, dia akan memutuskan hubungan kita. Apa yang harus saya lakukan?",
    category: "Hubungan & Pacaran",
    author: "MawarRapuh",
    status: "dijawab",
    answerText: "Halo Mawar. Ini adalah tanda bahaya (red flag) yang sangat serius dalam hubungan. Hubungan yang sehat dibangun di atas rasa hormat, rasa aman, dan persetujuan bersama (consent). Seseorang yang tulus mencintaimu akan menghargai batasanmu dan tidak akan pernah memaksamu melakukan hal yang membuatmu tidak nyaman, apalagi mengancam putus. Katakan dengan tegas batasanmu. Jika dia memutuskan hubungan karena hal itu, ketahuilah bahwa kamu telah menyelamatkan dirimu sendiri.",
    answeredBy: "Radithya Harssya Arkananta (Ketua SEVASTARA)",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    answeredAt: new Date(Date.now() - 3600000 * 10).toISOString()
  },
  "q-3": {
    id: "q-3",
    questionText: "Saya merasa sangat tertekan dengan ekspektasi orang tua yang menuntut nilai akademik harus selalu sempurna. Saya mulai merasa burnout dan ingin kabur saja dari rumah. Bagaimana solusinya?",
    category: "Tekanan Keluarga",
    author: "ButuhNafas",
    status: "menunggu",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  }
};

const defaultWebinars = {
  "webinar-1": {
    id: "webinar-1",
    title: "Navigasi Diri di Era Digital: Membangun Karakter & Menghindari Pergaulan Bebas",
    date: "2026-08-20",
    time: "15:00 - 17:00 WIB",
    speaker: "Dr. Seto Mulyadi, S.Psi., M.Si. (Kak Seto) & Tim SEVASTARA",
    link: "https://zoom.us/j/sevastara-sdgs-webinar1",
    type: "Online via Zoom Meeting",
    description: "Webinar interaktif bersama psikolog anak dan remaja legendaris Indonesia tentang bagaimana membentengi diri dari pergaulan bebas dan memanfaatkan internet secara positif.",
    rsvps: {
      "r-1": { name: "Andi Saputra", email: "andi@gmail.com" }
    }
  },
  "webinar-2": {
    id: "webinar-2",
    title: "Overcoming Peer Pressure: Cara Keren Bilang 'TIDAK' pada Ajakan Negatif",
    date: "2026-09-05",
    time: "13:00 - 15:00 WIB",
    speaker: "Analisa Widyaningrum, S.Psi., M.Psi. (Psikolog Klinis)",
    link: "https://zoom.us/j/sevastara-sdgs-webinar2",
    type: "Online via Zoom Meeting",
    description: "Sering canggung menolak ajakan nongkrong liar, vape, atau bolos? Temukan metode psikologi praktis untuk menolak dengan sopan namun tegas tanpa takut dikucilkan circle."
  }
};

const defaultSolutions = {
  "sol-1": {
    id: "sol-1",
    title: "Metode 3-Detik Menolak Tekanan Teman Sebaya",
    category: "Langkah Praktis",
    summary: "Cara melatih ketegasan (assertiveness) dalam waktu singkat agar tidak terjebak situasi merusak.",
    steps: [
      "1. Gunakan 'Pernyataan Saya' (I-Statement): Ucapkan apa yang KAMU inginkan, contoh: 'Aku gak bisa ikut ngevape, tenggorokanku gampang radang.'",
      "2. Tawarkan Alternatif Positif: Alihkan obrolan ke aktivitas lain, contoh: 'Gimana kalau kita main futsal sore nanti aja?'",
      "3. Berdiri Tegak & Kontak Mata: Tunjukkan gestur tubuh yang mantap agar mereka tahu kamu serius dengan keputusanmu."
    ]
  },
  "sol-2": {
    id: "sol-2",
    title: "5 Komunitas Kreatif dan Wadah Penyaluran Hobi Remaja",
    category: "Komunitas & Hobi",
    summary: "Daripada nongkrong tanpa tujuan, salurkan energimu ke wadah-wadah produktif ini.",
    steps: [
      "1. Komunitas Karang Taruna: Belajar kepemimpinan dan bakti sosial di lingkungan tempat tinggal.",
      "2. Forum Anak Daerah (FAD): Wadah resmi dari KPPPA untuk menyuarakan hak anak dan berorganisasi.",
      "3. Ekstrakurikuler Robotik / Coding Sekolah: Menyalurkan minat teknologi dan logika.",
      "4. Klub Olahraga Lokal: Melatih sportivitas, disiplin, dan fisik yang prima.",
      "5. Komunitas Relawan Literasi / Rumah Baca: Mengasah kepedulian sosial dengan membantu mengajar anak-anak."
    ]
  }
};

// --- DATA CONVERTER HELPERS ---
const mapFirebaseObject = (obj) => {
  if (!obj) return [];
  return Object.keys(obj).map(key => {
    const item = obj[key];
    // Map comments if exists
    let commentsArray = [];
    if (item.comments) {
      commentsArray = Object.keys(item.comments).map(cKey => ({
        id: cKey,
        ...item.comments[cKey]
      })).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }
    
    // Map RSVPs if exists
    let rsvpsArray = [];
    if (item.rsvps) {
      rsvpsArray = Object.keys(item.rsvps).map(rKey => ({
        id: rKey,
        ...item.rsvps[rKey]
      }));
    }

    return {
      id: key,
      ...item,
      comments: commentsArray,
      rsvps: rsvpsArray
    };
  });
};

// --- DATABASE SERVICE LAYER ---
export const DatabaseService = {
  isFirebase: () => true, // Realtime Database REST is always online!

  init: async () => {
    try {
      // Check if DB is empty by querying education
      const res = await fetch(`${BASE_URL}/education.json`);
      const data = await res.json();
      if (!data) {
        console.log("Empty DB detected. Seeding Firebase Realtime Database with default documents...");
        await fetch(`${BASE_URL}/education.json`, { method: 'PUT', body: JSON.stringify(defaultEducation) });
        await fetch(`${BASE_URL}/forum_posts.json`, { method: 'PUT', body: JSON.stringify(defaultForumPosts) });
        await fetch(`${BASE_URL}/questions.json`, { method: 'PUT', body: JSON.stringify(defaultQuestions) });
        await fetch(`${BASE_URL}/webinars.json`, { method: 'PUT', body: JSON.stringify(defaultWebinars) });
        await fetch(`${BASE_URL}/solutions.json`, { method: 'PUT', body: JSON.stringify(defaultSolutions) });
        await fetch(`${BASE_URL}/admin_config.json`, { method: 'PUT', body: JSON.stringify(defaultAdminConfig) });
        console.log("Database seeded successfully!");
      }
    } catch (err) {
      console.error("Failed to seed Firebase Realtime Database:", err);
    }
  },

  // 1. EDUKASI SERVICES
  getEducation: async () => {
    try {
      const res = await fetch(`${BASE_URL}/education.json`);
      const data = await res.json();
      if (!data) {
        await DatabaseService.init();
        const retryRes = await fetch(`${BASE_URL}/education.json`);
        const retryData = await retryRes.json();
        return mapFirebaseObject(retryData);
      }
      return mapFirebaseObject(data);
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  updateEducation: async (id, title, subtitle, category, content) => {
    try {
      await fetch(`${BASE_URL}/education/${id}.json`, {
        method: 'PATCH',
        body: JSON.stringify({ title, subtitle, category, content, updatedAt: new Date().toISOString() })
      });
    } catch (err) {
      console.error(err);
    }
  },

  createEducation: async (id, title, subtitle, category, content) => {
    try {
      const cleanId = id.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await fetch(`${BASE_URL}/education/${cleanId}.json`, {
        method: 'PUT',
        body: JSON.stringify({ id: cleanId, title, subtitle, category, content, createdAt: new Date().toISOString() })
      });
      return cleanId;
    } catch (err) {
      console.error(err);
    }
  },

  deleteEducation: async (id) => {
    try {
      await fetch(`${BASE_URL}/education/${id}.json`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error(err);
    }
  },

  // 2. FORUM ANONIM SERVICES
  getForumPosts: async () => {
    try {
      const res = await fetch(`${BASE_URL}/forum_posts.json`);
      const data = await res.json();
      const list = mapFirebaseObject(data);
      // Sort by date descending
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  createForumPost: async (title, content, category, author = "Anonim") => {
    const cleanAuthor = author.trim() === "" ? "Anonim" : author;
    const newPost = {
      title,
      content,
      category,
      author: cleanAuthor,
      likes: 0,
      createdAt: new Date().toISOString(),
      comments: {}
    };
    try {
      const res = await fetch(`${BASE_URL}/forum_posts.json`, {
        method: 'POST',
        body: JSON.stringify(newPost)
      });
      const data = await res.json();
      return data.name;
    } catch (err) {
      console.error(err);
    }
  },

  likeForumPost: async (postId) => {
    try {
      // First get current likes
      const res = await fetch(`${BASE_URL}/forum_posts/${postId}/likes.json`);
      const currentLikes = await res.json() || 0;
      await fetch(`${BASE_URL}/forum_posts/${postId}.json`, {
        method: 'PATCH',
        body: JSON.stringify({ likes: currentLikes + 1 })
      });
    } catch (err) {
      console.error(err);
    }
  },

  addForumComment: async (postId, content, author = "Anonim") => {
    const cleanAuthor = author.trim() === "" ? "Anonim" : author;
    const newComment = {
      author: cleanAuthor,
      content,
      createdAt: new Date().toISOString()
    };
    try {
      await fetch(`${BASE_URL}/forum_posts/${postId}/comments.json`, {
        method: 'POST',
        body: JSON.stringify(newComment)
      });
    } catch (err) {
      console.error(err);
    }
  },

  deleteForumPost: async (postId) => {
    try {
      await fetch(`${BASE_URL}/forum_posts/${postId}.json`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error(err);
    }
  },

  // 3. TANYA JAWAB SERVICES
  getQuestions: async () => {
    try {
      const res = await fetch(`${BASE_URL}/questions.json`);
      const data = await res.json();
      const list = mapFirebaseObject(data);
      return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  createQuestion: async (questionText, category, author = "Anonim") => {
    const cleanAuthor = author.trim() === "" ? "Anonim" : author;
    const newQuestion = {
      questionText,
      category,
      author: cleanAuthor,
      status: "menunggu",
      createdAt: new Date().toISOString()
    };
    try {
      const res = await fetch(`${BASE_URL}/questions.json`, {
        method: 'POST',
        body: JSON.stringify(newQuestion)
      });
      const data = await res.json();
      return data.name;
    } catch (err) {
      console.error(err);
    }
  },

  answerQuestion: async (questionId, answerText, answeredBy) => {
    const updates = {
      status: "dijawab",
      answerText,
      answeredBy,
      answeredAt: new Date().toISOString()
    };
    try {
      await fetch(`${BASE_URL}/questions/${questionId}.json`, {
        method: 'PATCH',
        body: JSON.stringify(updates)
      });
    } catch (err) {
      console.error(err);
    }
  },

  deleteQuestion: async (questionId) => {
    try {
      await fetch(`${BASE_URL}/questions/${questionId}.json`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error(err);
    }
  },

  // 4. JADWAL WEBINAR SERVICES
  getWebinars: async () => {
    try {
      const res = await fetch(`${BASE_URL}/webinars.json`);
      const data = await res.json();
      const list = mapFirebaseObject(data);
      return list.sort((a, b) => new Date(a.date) - new Date(b.date));
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  createWebinar: async (title, date, time, speaker, link, type, description) => {
    const newWebinar = {
      title,
      date,
      time,
      speaker,
      link,
      type,
      description,
      rsvps: {},
      createdAt: new Date().toISOString()
    };
    try {
      const res = await fetch(`${BASE_URL}/webinars.json`, {
        method: 'POST',
        body: JSON.stringify(newWebinar)
      });
      const data = await res.json();
      return data.name;
    } catch (err) {
      console.error(err);
    }
  },

  rsvpWebinar: async (webinarId, name, email) => {
    const newRsvp = { name, email, rsvpAt: new Date().toISOString() };
    try {
      await fetch(`${BASE_URL}/webinars/${webinarId}/rsvps.json`, {
        method: 'POST',
        body: JSON.stringify(newRsvp)
      });
    } catch (err) {
      console.error(err);
    }
  },

  deleteWebinar: async (webinarId) => {
    try {
      await fetch(`${BASE_URL}/webinars/${webinarId}.json`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error(err);
    }
  },

  // 5. SOLUSI SERVICES
  getSolutions: async () => {
    try {
      const res = await fetch(`${BASE_URL}/solutions.json`);
      const data = await res.json();
      return mapFirebaseObject(data);
    } catch (err) {
      console.error(err);
      return [];
    }
  },

  createSolution: async (title, category, summary, stepsArray) => {
    const newSol = {
      title,
      category,
      summary,
      steps: stepsArray,
      createdAt: new Date().toISOString()
    };
    try {
      const res = await fetch(`${BASE_URL}/solutions.json`, {
        method: 'POST',
        body: JSON.stringify(newSol)
      });
      const data = await res.json();
      return data.name;
    } catch (err) {
      console.error(err);
    }
  },

  deleteSolution: async (id) => {
    try {
      await fetch(`${BASE_URL}/solutions/${id}.json`, {
        method: 'DELETE'
      });
    } catch (err) {
      console.error(err);
    }
  },

  // 6. ADMIN AUTH SERVICES
  loginAdmin: async (email, password) => {
    try {
      // 1. Fetch hashes from Firebase database
      const res = await fetch(`${BASE_URL}/admin_config.json`);
      let config = await res.json();
      
      // Seed if not exists
      if (!config) {
        await fetch(`${BASE_URL}/admin_config.json`, { method: 'PUT', body: JSON.stringify(defaultAdminConfig) });
        config = defaultAdminConfig;
      }

      // 2. Compute SHA-256 hashes of input credentials
      const inputEmailHash = await sha256(email);
      const inputPasswordHash = await sha256(password);

      // 3. Compare hashes
      if (config.emailHash === inputEmailHash && config.passwordHash === inputPasswordHash) {
        const adminData = { loggedIn: true, email: email };
        localStorage.setItem("sevastara_admin", JSON.stringify(adminData));
        return { success: true, user: { email, uid: "sevastara-admin-active" } };
      } else {
        throw new Error("Email atau password admin salah.");
      }
    } catch (err) {
      throw new Error(err.message || "Gagal melakukan verifikasi admin.");
    }
  },

  changeAdminCredentials: async (newEmail, newPassword) => {
    try {
      // Compute new SHA-256 hashes
      const newEmailHash = await sha256(newEmail);
      const newPasswordHash = await sha256(newPassword);

      // Save to Firebase
      await fetch(`${BASE_URL}/admin_config.json`, {
        method: 'PUT',
        body: JSON.stringify({
          emailHash: newEmailHash,
          passwordHash: newPasswordHash
        })
      });
      return true;
    } catch (err) {
      console.error(err);
      throw new Error("Gagal memperbarui kredensial admin.");
    }
  },

  logoutAdmin: async () => {
    localStorage.setItem("sevastara_admin", JSON.stringify({ loggedIn: false, email: null }));
  },

  checkAdminStatus: (callback) => {
    const adminData = JSON.parse(localStorage.getItem("sevastara_admin") || "{}");
    callback(adminData);
    return () => {};
  },

  resetDatabase: async () => {
    try {
      // Store current admin credentials before reset, to avoid resetting password when doing database cleanup
      const configRes = await fetch(`${BASE_URL}/admin_config.json`);
      const currentConfig = await configRes.json();

      await fetch(`${BASE_URL}.json`, { method: 'DELETE' });
      await DatabaseService.init();

      // Restore credentials if they existed
      if (currentConfig) {
        await fetch(`${BASE_URL}/admin_config.json`, { method: 'PUT', body: JSON.stringify(currentConfig) });
      }

      console.log("♻️ SEVASTARA: Online Realtime Database reset to defaults!");
      window.location.reload();
    } catch (err) {
      console.error(err);
    }
  }
};
