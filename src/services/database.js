import { isConfigured, db, auth } from "../firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  getDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  setDoc,
  arrayUnion
} from "firebase/firestore";
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";

// --- PRELOADED MOCK DATA ---
const defaultEducation = [
  {
    id: "kenakalan-remaja",
    title: "Memahami Kenakalan Remaja",
    subtitle: "Bukan sekadar pemberontakan, melainkan sinyal yang butuh dipahami.",
    category: "Kenakalan Remaja",
    content: `<h3>Apa Itu Kenakalan Remaja?</h3>
    <p>Kenakalan remaja (juvenile delinquency) adalah perilaku menyimpang dari norma hukum, sosial, maupun agama yang dilakukan oleh anak usia remaja (biasanya 12-18 tahun). Masa remaja adalah fase transisi badai (storm and stress) di mana pencarian identitas berada pada titik puncaknya.</p>
    
    <h3>Faktor Penyebab</h3>
    <ul>
      <li><strong>Faktor Internal:</strong> Krisis identitas, kontrol diri yang lemah, serta kesulitan mengelola emosi.</li>
      <li><strong>Faktor Eksternal:</strong> Kurangnya kehangatan di keluarga, tekanan teman sebaya (peer pressure), serta paparan konten negatif di media sosial tanpa filter.</li>
    </ul>

    <h3>Bentuk-Bentuk Umum</h3>
    <p>Kenakalan remaja dapat berupa tindakan ringan seperti membolos sekolah dan melanggar jam malam, hingga tindakan serius seperti perundungan (bullying), vandalisme, dan pencurian ringan.</p>
    
    <blockquote>
      "Remaja yang bermasalah sering kali bukan anak nakal yang butuh dihukum, melainkan anak yang terluka dan butuh didengar."
    </blockquote>`
  },
  {
    id: "pergaulan-bebas",
    title: "Mengurai Benang Kusut Pergaulan Bebas",
    subtitle: "Ketika batasan diri pudar demi pengakuan sosial yang semu.",
    category: "Pergaulan Bebas",
    content: `<h3>Definisi Pergaulan Bebas</h3>
    <p>Pergaulan bebas adalah bentuk pertemanan atau interaksi sosial yang melewati batas-batas norma kesusilaan, agama, dan hukum. Ini sering kali terjadi karena keinginan kuat untuk diterima (sense of belonging) di kelompok sosial tertentu.</p>
    
    <h3>Bentuk Pergaulan Bebas</h3>
    <p>Beberapa manifestasi dari pergaulan bebas meliputi:</p>
    <ul>
      <li>Penyalahgunaan narkoba, zat adiktif, dan minuman keras.</li>
      <li>Pola hidup hedonistik ekstrem dan tawuran antarpelajar.</li>
      <li>Perilaku seksual pranikah tanpa pemahaman risiko kesehatan reproduksi.</li>
    </ul>

    <h3>Mengapa Remaja Terjebak?</h3>
    <p>Kebutuhan untuk terlihat "keren" atau dewasa di depan teman sering kali melumpuhkan logika jangka panjang remaja. Ditambah lagi, minimnya edukasi seksual dan bahaya narkoba yang komprehensif membuat mereka mudah termakan mitos.</p>`
  },
  {
    id: "dampak-sosial-mental",
    title: "Dampak Nyata: Mental, Sosial, dan Keluarga",
    subtitle: "Keputusan sesaat yang meninggalkan bekas mendalam bagi kehidupan.",
    category: "Dampak",
    content: `<h3>1. Dampak Mental & Kesehatan Psikologis</h3>
    <p>Terlibat dalam pergaulan bebas atau kenakalan remaja sering kali memicu rasa bersalah yang ditekan, kecemasan akut, depresi, hingga trauma emosional. Kecanduan zat adiktif juga secara fisik merusak struktur otak remaja yang masih berkembang.</p>
    
    <h3>2. Dampak Sosial & Lingkungan</h3>
    <p>Kehilangan kepercayaan dari lingkungan sekitar adalah harga mahal yang harus dibayar. Remaja sering kali mendapatkan label negatif (stigma) dari masyarakat, yang justru menyulitkan mereka untuk kembali ke jalan yang positif.</p>
    
    <h3>3. Keretakan Keluarga</h3>
    <p>Keluarga menjadi pihak yang paling terluka. Komunikasi yang hancur, pertengkaran terus-menerus, dan hilangnya rasa aman di rumah sering kali menjadi akibat sekaligus penyebab lingkaran setan kenakalan remaja ini.</p>
    
    <h3>4. Ancaman Masa Depan</h3>
    <p>Putus sekolah, kehamilan di luar nikah, tertular penyakit menular seksual (PMS), hingga catatan kriminal di kepolisian (SKCK) dapat menutup berbagai peluang karir dan pendidikan di masa depan.</p>`
  },
  {
    id: "pencegahan-bijak",
    title: "Pencegahan & Langkah Bijak",
    subtitle: "Membangun benteng pertahanan diri dari dalam dan luar.",
    category: "Pencegahan",
    content: `<h3>Bagaimana Membentengi Diri?</h3>
    <p>Mencegah jauh lebih baik daripada mengobati. Berikut beberapa langkah bijak yang dapat diambil oleh remaja, orang tua, maupun sekolah:</p>
    
    <h3>1. Bagi Remaja: Regulasi Diri & Filter Sosial</h3>
    <ul>
      <li><strong>Pahami Batasan Diri:</strong> Ketahuilah apa nilai-nilai hidup Anda dan beranilah berkata "TIDAK" pada ajakan merusak.</li>
      <li><strong>Pilih Lingkaran Pertemanan (Circle) yang Sehat:</strong> Bertemanlah dengan orang-orang yang saling mendukung untuk tumbuh positif.</li>
      <li><strong>Salurkan Energi pada Hobi:</strong> Olahraga, seni, menulis, coding, atau kegiatan sosial organisasi adalah wadah terbaik.</li>
    </ul>
    
    <h3>2. Bagi Keluarga: Komunikasi Asertif & Cinta Tanpa Syarat</h3>
    <p>Orang tua perlu menjadi pendengar yang baik (active listener) bukan hanya hakim yang menghakimi. Rumah harus menjadi tempat paling aman bagi anak untuk pulang dan bercerita tentang kerapuhan mereka.</p>`
  }
];

const defaultForumPosts = [
  {
    id: "post-1",
    title: "Merasa kesepian di rumah, akhirnya terikut teman nongkrong sampai jam 2 pagi",
    content: "Halo semua, saya cuma mau cerita anonim aja. Di rumah saya jarang diajak ngobrol sama orang tua. Mereka sibuk kerja dan kalau ketemu cuma nanya soal nilai sekolah. Akhirnya saya cari pelarian di luar, gabung sama circle motor yang suka nongkrong malam. Jujur, awalnya seru karena ngerasa punya 'keluarga baru'. Tapi lama-kelamaan mereka mulai ngajak minum alkohol dan bolos sekolah. Saya takut nolaknya karena gak mau dikeluarin dari grup. Ada saran?",
    category: "Tekanan Teman Sebaya",
    author: "BintangSunyi",
    likes: 12,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    comments: [
      {
        id: "c-1",
        author: "CahayaPenuntun",
        content: "Halo BintangSunyi. Aku ngerti banget rasanya pengen diterima. Tapi inget, 'keluarga' yang baik gak akan menjerumuskan kamu ke hal merusak. Coba perlahan batasi kontak, cari alasan tugas atau ngantuk. Kamu berhak dapet circle yang dukung masa depanmu.",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      },
      {
        id: "c-2",
        author: "TemanPeduli",
        content: "Betul kata CahayaPenuntun. Coba ikut kegiatan ekskul di sekolah deh, biasanya di sana circlenya lebih positif dan kegiatannya terarah.",
        createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
      }
    ]
  },
  {
    id: "post-2",
    title: "Bagaimana cara menolak ajakan bolos sekolah tanpa dibilang cupu?",
    content: "Di kelas ada kelompok yang lumayan dominan. Besok mereka rencana mau cabut ke rental PS pas jam pelajaran BK dan sejarah. Mereka ngajak aku. Masalahnya, kalau aku nolak, aku takut bakal dijauhin atau dibully secara verbal di kelas. Gimana ya cara nolak yang elegan tapi tetep aman?",
    category: "Masalah Sekolah",
    author: "SiswaCemas",
    likes: 8,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    comments: [
      {
        id: "c-3",
        author: "LangkahPasti",
        content: "Bilang aja secara santai: 'Aduh sori banget bro, besok bokap mau tiba-tiba nelpon/dateng ke sekolah ada urusan berkas,' atau bilang 'Nilai sejarah gw lagi mepet nih, kalo bolos lagi bisa gak lulus.' Pakai alasan eksternal biar mereka gak tersinggung.",
        createdAt: new Date(Date.now() - 3600000 * 22).toISOString()
      }
    ]
  }
];

const defaultQuestions = [
  {
    id: "q-1",
    questionText: "Bagaimana cara menyadarkan sahabat dekat yang mulai coba-coba menggunakan vape dan rokok di sekolah? Saya takut dia kena sanksi dan merusak kesehatannya.",
    category: "Kesehatan & Adiksi",
    author: "SahabatSetia",
    status: "dijawab",
    answerText: "Halo SahabatSetia. Kepedulianmu sangat luar biasa sebagai seorang sahabat. Cara terbaik membicarakannya adalah secara privat (empat mata) agar dia tidak merasa diadili di depan umum. Fokuskan obrolan pada rasa khawatirmu terhadap kesehatannya dan impian-impiannya, bukan memarahinya. Beritahu dia bahwa kamu ada untuk menemaninya mencari aktivitas lain saat dia merasa bosan atau stres, karena biasanya rokok/vape digunakan remaja sebagai pelarian stres. Jika kondisinya memburuk, jangan ragu untuk berdiskusi dengan guru BK secara rahasia demi keselamatannya.",
    answeredBy: "Kayyisah Nacita Suryaman (Tim SEVASTARA)",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    answeredAt: new Date(Date.now() - 3600000 * 40).toISOString()
  },
  {
    id: "q-2",
    questionText: "Pacar saya mulai meminta hal-hal yang membuat saya tidak nyaman di luar batas kewajaran. Saya takut kalau menolak, dia akan memutuskan hubungan kita. Apa yang harus saya lakukan?",
    category: "Hubungan & Pacaran",
    author: "MawarRapuh",
    status: "dijawab",
    answerText: "Halo Mawar. Ini adalah tanda bahaya (red flag) yang sangat serius dalam hubungan. Hubungan yang sehat dibangun di atas rasa hormat, rasa aman, dan persetujuan bersama (consent). Seseorang yang tulus mencintaimu akan menghargai batasanmu dan tidak akan pernah memaksamu melakukan hal yang membuatmu tidak nyaman, apalagi mengancam putus. Jangan pernah mengorbankan harga diri dan masa depanmu demi mempertahankan seseorang yang manipulatif. Katakan dengan tegas batasanmu. Jika dia memutuskan hubungan karena hal itu, ketahuilah bahwa kamu telah menyelamatkan dirimu sendiri dari bahaya yang lebih besar. Bicarakan juga hal ini dengan orang dewasa yang kamu percayai (orang tua, guru BK, atau konselor).",
    answeredBy: "Radithya Harssya Arkananta (Ketua SEVASTARA)",
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    answeredAt: new Date(Date.now() - 3600000 * 10).toISOString()
  },
  {
    id: "q-3",
    questionText: "Saya merasa sangat tertekan dengan ekspektasi orang tua yang menuntut nilai akademik harus selalu sempurna. Saya mulai merasa burnout dan ingin kabur saja dari rumah. Bagaimana solusinya?",
    category: "Tekanan Keluarga",
    author: "ButuhNafas",
    status: "menunggu",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  }
];

const defaultWebinars = [
  {
    id: "webinar-1",
    title: "Navigasi Diri di Era Digital: Membangun Karakter & Menghindari Pergaulan Bebas",
    date: "2026-08-20",
    time: "15:00 - 17:00 WIB",
    speaker: "Dr. Seto Mulyadi, S.Psi., M.Si. (Kak Seto) & Tim SEVASTARA",
    link: "https://zoom.us/j/sevastara-sdgs-webinar1",
    type: "Online via Zoom Meeting",
    description: "Webinar interaktif bersama psikolog anak dan remaja legendaris Indonesia tentang bagaimana membentengi diri dari pergaulan bebas dan memanfaatkan internet secara positif.",
    rsvps: [
      { name: "Andi Saputra", email: "andi@gmail.com" },
      { name: "Siti Rahma", email: "siti@yahoo.com" }
    ]
  },
  {
    id: "webinar-2",
    title: "Overcoming Peer Pressure: Cara Keren Bilang 'TIDAK' pada Ajakan Negatif",
    date: "2026-09-05",
    time: "13:00 - 15:00 WIB",
    speaker: "Analisa Widyaningrum, S.Psi., M.Psi. (Psikolog Klinis)",
    link: "https://zoom.us/j/sevastara-sdgs-webinar2",
    type: "Online via Zoom Meeting",
    description: "Sering canggung menolak ajakan nongkrong liar, vape, atau bolos? Temukan metode psikologi praktis untuk menolak dengan sopan namun tegas tanpa takut dikucilkan circle.",
    rsvps: []
  }
];

const defaultSolutions = [
  {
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
  {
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
  },
  {
    id: "sol-3",
    title: "Membangun Jembatan Komunikasi dengan Orang Tua",
    category: "Hubungan Keluarga",
    summary: "Tips mencairkan kecanggungan dan membangun rasa percaya dengan orang tua.",
    steps: [
      "1. Pilih Waktu yang Tepat: Cari momen saat orang tua sedang santai (misal akhir pekan atau setelah makan malam).",
      "2. Mulai dengan Hal Kecil: Ceritakan hal lucu atau pencapaian kecil di sekolah, jangan hanya bicara saat ada masalah saja.",
      "3. Ungkapkan Perasaan, Bukan Tuduhan: Hindari kalimat 'Mama gak pernah ngertiin aku', ganti dengan 'Aku merasa sedikit cemas belakangan ini karena tugas sekolah menumpuk.'",
      "4. Minta Pendapat Mereka: Libatkan mereka dalam keputusan kecil untuk menunjukkan bahwa kamu menghargai pengalaman mereka."
    ]
  }
];

// --- LOCAL STORAGE HELPERS ---
const initLocalStorage = () => {
  if (!localStorage.getItem("sevastara_initialized")) {
    localStorage.setItem("sevastara_education", JSON.stringify(defaultEducation));
    localStorage.setItem("sevastara_forum", JSON.stringify(defaultForumPosts));
    localStorage.setItem("sevastara_questions", JSON.stringify(defaultQuestions));
    localStorage.setItem("sevastara_webinars", JSON.stringify(defaultWebinars));
    localStorage.setItem("sevastara_solutions", JSON.stringify(defaultSolutions));
    localStorage.setItem("sevastara_initialized", "true");
    localStorage.setItem("sevastara_admin", JSON.stringify({ loggedIn: false, email: null }));
    console.log("📦 SEVASTARA: LocalStorage DB initialized with default mock data!");
  }
};

// --- DATABASE SERVICE LAYER ---
export const DatabaseService = {
  // Check Mode
  isFirebase: () => isConfigured,

  init: () => {
    if (!isConfigured) {
      initLocalStorage();
    }
  },

  // 1. EDUKASI SERVICES
  getEducation: async () => {
    if (isConfigured) {
      try {
        const querySnapshot = await getDocs(collection(db, "education"));
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        if (data.length === 0) {
          // Populate default if Firestore is empty
          for (const edu of defaultEducation) {
            await setDoc(doc(db, "education", edu.id), {
              title: edu.title,
              subtitle: edu.subtitle,
              category: edu.category,
              content: edu.content
            });
            data.push(edu);
          }
        }
        return data;
      } catch (err) {
        console.error("Firestore getEducation error, using mock:", err);
        return JSON.parse(localStorage.getItem("sevastara_education") || "[]");
      }
    } else {
      initLocalStorage();
      return JSON.parse(localStorage.getItem("sevastara_education") || "[]");
    }
  },

  updateEducation: async (id, title, subtitle, category, content) => {
    if (isConfigured) {
      const docRef = doc(db, "education", id);
      await updateDoc(docRef, { title, subtitle, category, content, updatedAt: new Date().toISOString() });
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_education") || "[]");
      const index = list.findIndex(item => item.id === id);
      if (index !== -1) {
        list[index] = { ...list[index], title, subtitle, category, content, updatedAt: new Date().toISOString() };
        localStorage.setItem("sevastara_education", JSON.stringify(list));
      }
    }
  },

  // 2. FORUM ANONIM SERVICES
  getForumPosts: async () => {
    if (isConfigured) {
      try {
        // Query ordered by date descending
        const q = query(collection(db, "forum_posts"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        return data;
      } catch (err) {
        console.error("Firestore getForum error, using mock:", err);
        return JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      }
    } else {
      initLocalStorage();
      const data = JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      return data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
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
      comments: []
    };

    if (isConfigured) {
      const docRef = await addDoc(collection(db, "forum_posts"), newPost);
      return docRef.id;
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      const id = "post-" + Date.now();
      const postWithId = { id, ...newPost };
      list.push(postWithId);
      localStorage.setItem("sevastara_forum", JSON.stringify(list));
      return id;
    }
  },

  likeForumPost: async (postId) => {
    if (isConfigured) {
      const docRef = doc(db, "forum_posts", postId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const currentLikes = docSnap.data().likes || 0;
        await updateDoc(docRef, { likes: currentLikes + 1 });
      }
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      const index = list.findIndex(item => item.id === postId);
      if (index !== -1) {
        list[index].likes = (list[index].likes || 0) + 1;
        localStorage.setItem("sevastara_forum", JSON.stringify(list));
      }
    }
  },

  addForumComment: async (postId, content, author = "Anonim") => {
    const cleanAuthor = author.trim() === "" ? "Anonim" : author;
    const newComment = {
      id: "comment-" + Date.now(),
      author: cleanAuthor,
      content,
      createdAt: new Date().toISOString()
    };

    if (isConfigured) {
      const docRef = doc(db, "forum_posts", postId);
      await updateDoc(docRef, {
        comments: arrayUnion(newComment)
      });
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      const index = list.findIndex(item => item.id === postId);
      if (index !== -1) {
        if (!list[index].comments) list[index].comments = [];
        list[index].comments.push(newComment);
        localStorage.setItem("sevastara_forum", JSON.stringify(list));
      }
    }
  },

  deleteForumPost: async (postId) => {
    if (isConfigured) {
      await deleteDoc(doc(db, "forum_posts", postId));
    } else {
      initLocalStorage();
      let list = JSON.parse(localStorage.getItem("sevastara_forum") || "[]");
      list = list.filter(item => item.id !== postId);
      localStorage.setItem("sevastara_forum", JSON.stringify(list));
    }
  },

  // 3. TANYA JAWAB SERVICES
  getQuestions: async () => {
    if (isConfigured) {
      try {
        const q = query(collection(db, "questions"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        return data;
      } catch (err) {
        console.error("Firestore getQuestions error, using mock:", err);
        return JSON.parse(localStorage.getItem("sevastara_questions") || "[]");
      }
    } else {
      initLocalStorage();
      const data = JSON.parse(localStorage.getItem("sevastara_questions") || "[]");
      return data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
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

    if (isConfigured) {
      const docRef = await addDoc(collection(db, "questions"), newQuestion);
      return docRef.id;
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_questions") || "[]");
      const id = "q-" + Date.now();
      const questionWithId = { id, ...newQuestion };
      list.push(questionWithId);
      localStorage.setItem("sevastara_questions", JSON.stringify(list));
      return id;
    }
  },

  answerQuestion: async (questionId, answerText, answeredBy) => {
    const updates = {
      status: "dijawab",
      answerText,
      answeredBy,
      answeredAt: new Date().toISOString()
    };

    if (isConfigured) {
      const docRef = doc(db, "questions", questionId);
      await updateDoc(docRef, updates);
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_questions") || "[]");
      const index = list.findIndex(item => item.id === questionId);
      if (index !== -1) {
        list[index] = { ...list[index], ...updates };
        localStorage.setItem("sevastara_questions", JSON.stringify(list));
      }
    }
  },

  deleteQuestion: async (questionId) => {
    if (isConfigured) {
      await deleteDoc(doc(db, "questions", questionId));
    } else {
      initLocalStorage();
      let list = JSON.parse(localStorage.getItem("sevastara_questions") || "[]");
      list = list.filter(item => item.id !== questionId);
      localStorage.setItem("sevastara_questions", JSON.stringify(list));
    }
  },

  // 4. JADWAL WEBINAR SERVICES
  getWebinars: async () => {
    if (isConfigured) {
      try {
        const q = query(collection(db, "webinars"), orderBy("date", "asc"));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        return data;
      } catch (err) {
        console.error("Firestore getWebinars error, using mock:", err);
        return JSON.parse(localStorage.getItem("sevastara_webinars") || "[]");
      }
    } else {
      initLocalStorage();
      const data = JSON.parse(localStorage.getItem("sevastara_webinars") || "[]");
      return data.sort((a, b) => new Date(a.date) - new Date(b.date));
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
      rsvps: [],
      createdAt: new Date().toISOString()
    };

    if (isConfigured) {
      const docRef = await addDoc(collection(db, "webinars"), newWebinar);
      return docRef.id;
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_webinars") || "[]");
      const id = "webinar-" + Date.now();
      const webinarWithId = { id, ...newWebinar };
      list.push(webinarWithId);
      localStorage.setItem("sevastara_webinars", JSON.stringify(list));
      return id;
    }
  },

  rsvpWebinar: async (webinarId, name, email) => {
    const newRsvp = { name, email, rsvpAt: new Date().toISOString() };
    if (isConfigured) {
      const docRef = doc(db, "webinars", webinarId);
      await updateDoc(docRef, {
        rsvps: arrayUnion(newRsvp)
      });
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_webinars") || "[]");
      const index = list.findIndex(item => item.id === webinarId);
      if (index !== -1) {
        if (!list[index].rsvps) list[index].rsvps = [];
        // Check if already registered
        const exists = list[index].rsvps.some(r => r.email === email);
        if (!exists) {
          list[index].rsvps.push(newRsvp);
          localStorage.setItem("sevastara_webinars", JSON.stringify(list));
        }
      }
    }
  },

  deleteWebinar: async (webinarId) => {
    if (isConfigured) {
      await deleteDoc(doc(db, "webinars", webinarId));
    } else {
      initLocalStorage();
      let list = JSON.parse(localStorage.getItem("sevastara_webinars") || "[]");
      list = list.filter(item => item.id !== webinarId);
      localStorage.setItem("sevastara_webinars", JSON.stringify(list));
    }
  },

  // 5. SOLUSI SERVICES
  getSolutions: async () => {
    if (isConfigured) {
      try {
        const querySnapshot = await getDocs(collection(db, "solutions"));
        const data = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() });
        });
        if (data.length === 0) {
          for (const sol of defaultSolutions) {
            await setDoc(doc(db, "solutions", sol.id), {
              title: sol.title,
              category: sol.category,
              summary: sol.summary,
              steps: sol.steps
            });
            data.push(sol);
          }
        }
        return data;
      } catch (err) {
        console.error("Firestore getSolutions error, using mock:", err);
        return JSON.parse(localStorage.getItem("sevastara_solutions") || "[]");
      }
    } else {
      initLocalStorage();
      return JSON.parse(localStorage.getItem("sevastara_solutions") || "[]");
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
    if (isConfigured) {
      const docRef = await addDoc(collection(db, "solutions"), newSol);
      return docRef.id;
    } else {
      initLocalStorage();
      const list = JSON.parse(localStorage.getItem("sevastara_solutions") || "[]");
      const id = "sol-" + Date.now();
      list.push({ id, ...newSol });
      localStorage.setItem("sevastara_solutions", JSON.stringify(list));
      return id;
    }
  },

  deleteSolution: async (id) => {
    if (isConfigured) {
      await deleteDoc(doc(db, "solutions", id));
    } else {
      initLocalStorage();
      let list = JSON.parse(localStorage.getItem("sevastara_solutions") || "[]");
      list = list.filter(item => item.id !== id);
      localStorage.setItem("sevastara_solutions", JSON.stringify(list));
    }
  },

  // 6. ADMIN AUTH SERVICES
  loginAdmin: async (email, password) => {
    if (isConfigured) {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } else {
      initLocalStorage();
      // Default offline admin check
      if (email === "admin@sevastara.org" && password === "sevastara2026") {
        const adminData = { loggedIn: true, email: email };
        localStorage.setItem("sevastara_admin", JSON.stringify(adminData));
        return { success: true, user: { email, uid: "offline-admin-uid" } };
      } else {
        throw new Error("Email atau password admin salah (Mode Offline).");
      }
    }
  },

  logoutAdmin: async () => {
    if (isConfigured) {
      await signOut(auth);
    } else {
      initLocalStorage();
      localStorage.setItem("sevastara_admin", JSON.stringify({ loggedIn: false, email: null }));
    }
  },

  checkAdminStatus: (callback) => {
    if (isConfigured) {
      return onAuthStateChanged(auth, (user) => {
        if (user) {
          callback({ loggedIn: true, email: user.email, user });
        } else {
          callback({ loggedIn: false, email: null });
        }
      });
    } else {
      initLocalStorage();
      const adminData = JSON.parse(localStorage.getItem("sevastara_admin") || "{}");
      callback(adminData);
      // Return a dummy unsubscribe function
      return () => {};
    }
  },

  resetDatabase: () => {
    localStorage.removeItem("sevastara_initialized");
    localStorage.removeItem("sevastara_education");
    localStorage.removeItem("sevastara_forum");
    localStorage.removeItem("sevastara_questions");
    localStorage.removeItem("sevastara_webinars");
    localStorage.removeItem("sevastara_solutions");
    localStorage.removeItem("sevastara_admin");
    initLocalStorage();
    console.log("♻️ SEVASTARA: Database reset to defaults!");
    window.location.reload();
  }
};
