export interface PillarItem {
  id: 'wiraga' | 'wirama' | 'wirasa';
  title: string;
  sanskritRoot: string;
  summary: string;
  detail: string;
  culturalRole: string;
  exampleMotion: string;
}

export interface CulturalLens {
  id: 'identitas' | 'ekspresi' | 'sosial';
  title: string;
  subtitle: string;
  description: string;
  concreteExamples: string[];
}

export interface HistoryEra {
  id: string;
  order: string;
  period: string;
  title: string;
  subtitle: string;
  context: string;
  keyCharacteristics: string[];
  featuredDances: { name: string; origin: string; role: string }[];
  image?: string;
  imageCaption?: string;
}

export interface DanceComparisonRow {
  aspect: string;
  klasikIstana: string;
  tariRakyat: string;
}

export interface UniqueFact {
  id: string;
  index: string;
  category: string;
  region: string;
  title: string;
  lead: string;
  explanation: string;
  culturalNote: string;
  image?: string;
  imageCaption?: string;
}

export interface MicroGestureDemo {
  id: 'seledet' | 'nyekithing' | 'ngrayung';
  name: string;
  origin: string;
  bodyPart: string;
  philosophy: string;
  techniqueNote: string;
}

export interface ArchipelagoRegion {
  id: string;
  name: string;
  estimatedDances: string;
  signatureDances: string[];
  characteristics: string;
}

export interface DancerTip {
  id: string;
  number: string;
  category: 'mental' | 'teknik' | 'disiplin';
  categoryLabel: string;
  title: string;
  corePrinciple: string;
  practicalSteps: string[];
  reflectionPrompt: string;
}

export interface QuizQuestion {
  id: string;
  sectionRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_tari_tradisional_1797554623902.jpg',
  prasejarah: '/src/assets/images/era_prasejarah_ritual_1797554623795.jpg',
  seledet: '/src/assets/images/fakta_bali_seledet_1797554624529.jpg',
  saman: '/src/assets/images/fakta_aceh_saman_1797554624536.jpg',
  riasKopi: '/src/assets/images/tips_penari_rias_kopi_1797554624941.jpg',
};

export const TRILOGI_TATA_TARI: PillarItem[] = [
  {
    id: 'wiraga',
    title: 'Wiraga',
    sanskritRoot: 'Raga · Penguasaan Tubuh & Gerak',
    summary: 'Keterampilan teknis dalam membentuk sikap tubuh, garis tangan, kelenturan leher, hingga ketepatan kuda-kuda.',
    detail:
      'Dalam tradisi tari Nusantara, tubuh bukan sekadar alat gerak fisik melainkan medium arsitektural. Wiraga menuntut penari menghafal pola lantai, posisi jari, dan keseimbangan gravitasi hingga setiap sikap tampak menyatu secara organik.',
    culturalRole: 'Menjaga kemurnian pakem gerak yang diwariskan lintas generasi.',
    exampleMotion: 'Sikap mendhak (lutut merendah) pada Tari Jawa atau agem pada Tari Bali.',
  },
  {
    id: 'wirama',
    title: 'Wirama',
    sanskritRoot: 'Irama · Keselarasan Tempo & Musik',
    summary: 'Kepekaan penari membaca ketukan kendang, gong, atau ritme internal tubuh agar gerak tidak mendahului maupun tertinggal.',
    detail:
      'Tari tradisional Indonesia umumnya berdialog langsung dengan musik pengiring seperti gamelan, talempong, tifa, atau vokal kolektif. Wirama adalah kemampuan bernapas bersama tempo—termasuk saat tempo tiba-tiba melambat (ngembat) atau mempercepat secara serempak.',
    culturalRole: 'Menyatukan individu ke dalam harmoni ruang dan waktu kolektif.',
    exampleMotion: 'Perpindahan aksen seketika mengikuti tabuhan kendang dalam Tari Jaipong atau Saman.',
  },
  {
    id: 'wirasa',
    title: 'Wirasa',
    sanskritRoot: 'Rasa · Penghayatan Jiwa & Karakter',
    summary: 'Kedalaman batin yang menghidupkan ekspresi wajah, sorot mata, dan energi gerak sehingga tarian berbicara kepada penonton.',
    detail:
      'Tanpa wirasa, tarian yang secara teknis sempurna akan terasa hambar. Wirasa menyatukan niat, karakter tokoh (halus, gagah, jenaka, atau sakral), dan rasa syukur budaya sehingga audiens ikut merasakan getaran emosinya.',
    culturalRole: 'Mengubah rangkaian koreografi menjadi pesan batin dan doa budaya.',
    exampleMotion: 'Ketenangan meditatif pada Tari Bedhaya atau ketegasan wibawa Tari Topeng Klana.',
  },
];

export const CULTURAL_LENSES: CulturalLens[] = [
  {
    id: 'identitas',
    title: 'Penanda Identitas Budaya Daerah',
    subtitle: 'Cerminan geografi, bahasa tubuh, dan tata nilai masyarakat lokal',
    description:
      'Setiap gerak tari tradisional merekam jejak ekologis dan sosial tempat lahirnya. Masyarakat pesisir cenderung memiliki gerak lincah dan terbuka, masyarakat agraris menampilkan gerak membumi yang tenang, sementara masyarakat pegunungan menonjolkan ketangkasan komunal.',
    concreteExamples: [
      'Gerak mendhak dan alur mengalir pada tari agraris Jawa mencerminkan keselarasan dengan alam.',
      'Kuda-kuda tangkas berakar pencak silat dalam Tari Piring dan Randai mencerminkan budaya merantau Minangkabau.',
      'Tari Cakalele Maluku merepresentasikan spirit bahari dan perlindungan wilayah adat.',
    ],
  },
  {
    id: 'ekspresi',
    title: 'Media Ekspresi & Komunikasi Simbolis',
    subtitle: 'Menyampaikan doa, rasa syukur, kisah epos, hingga kritik sosial',
    description:
      'Sebelum budaya tulis meluas, masyarakat Nusantara menuturkan gagasan terdalam melalui tubuh. Tari menjadi medium untuk berkomunikasi dengan Sang Pencipta, mengenang leluhur, merayakan panen, sekaligus mengajarkan etika kehidupan lewat lakon.',
    concreteExamples: [
      'Tari Hudoq di Kalimantan memohon kesuburan lahan dan perlindungan dari hama sebelum musim tanam.',
      'Tari Pakarena dari Sulawesi Selatan menuturkan kelembutan budi perempuan Bugis-Makassar dalam menghadapi cobaan.',
      'Tari Topeng Cirebon mengisahkan fase perjalanan batin manusia dari lahir hingga kebijaksanaan.',
    ],
  },
  {
    id: 'sosial',
    title: 'Perekat Sosial & Pewarisan Nilai',
    subtitle: 'Ruang perjumpaan antargenerasi di balai adat dan sanggar',
    description:
      'Pementasan tari tradisional nyaris tidak pernah berdiri sendiri; ia melibatkan penari, penabuh musik, perajin busana, hingga warga yang bergotong royong menyiapkan panggung. Proses latihan bersama menjadi wadah menanamkan disiplin, empati, dan tanggung jawab sosial.',
    concreteExamples: [
      'Tari Tor-Tor dalam masyarakat Batak menata hubungan kekerabatan Dalihan Na Tolu.',
      'Tari Saman melatih kekompakan mutlak karena kesalahan satu penari akan menggeser ritme seluruh barisan.',
      'Latihan rutin di sanggar mempertemukan generasi senior sebagai penjaga pakem dengan generasi muda.',
    ],
  },
];

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'prasejarah',
    order: '01',
    period: 'Masa Prasejarah (± Sebelum Abad ke-4 M)',
    title: 'Akar Ritual, Magis-Religius & Upacara Adat',
    subtitle: 'Tari lahir sebagai permohonan keselamatan dan penghormatan roh leluhur',
    context:
      'Pada era prasejarah ketika masyarakat hidup dalam struktur agraris awal dan kepercayaan animisme-dinamisme, tari belum dipandang sebagai tontonan hiburan. Gerak dilakukan secara kolektif, berulang, dan ritmis di ruang terbuka untuk memanggil hujan, menyambut hasil panen, menyembuhkan penyakit, atau mengiringi upacara inisiasi.',
    keyCharacteristics: [
      'Pola gerak sederhana yang menghentak bumi dan diulang untuk membangun kesadaran kolektif atau trans.',
      'Iringan masih sangat minimal: tepukan tangan, hentakan kaki, nyanyian mantra, atau tabuhan bambu/gendang sederhana.',
      'Busana terbuat dari serat kulit kayu, dedaunan, bulu burung, serta hiasan alam bermakna simbolis.',
    ],
    featuredDances: [
      { name: 'Tari Sanghyang Dedari', origin: 'Bali', role: 'Ritual penolak bala dan penyucian desa' },
      { name: 'Tari Hudoq', origin: 'Kalimantan Timur', role: 'Upacara syukur dan permohonan kesuburan padi' },
      { name: 'Tari Ma’gellu', origin: 'Toraja, Sulawesi Selatan', role: 'Upacara adat Rambu Tuka’ (syukuran)' },
    ],
    image: IMAGES.prasejarah,
    imageCaption: 'Ilustrasi suasana tarian ritual komunal di pelataran batu adat pada senja hari.',
  },
  {
    id: 'hindu-buddha',
    order: '02',
    period: 'Masa Kerajaan Hindu-Buddha (Abad ke-4 – ke-15 M)',
    title: 'Kodifikasi Estetika Istana & Relief Candi',
    subtitle: 'Lahirnya dikotomi tari klasik keraton yang terukur dan tari rakyat yang merdeka',
    context:
      'Masuknya pengaruh peradaban Hindu-Buddha pada era Kerajaan Kutai, Tarumanegara, Sriwijaya, Mataram Kuno, hingga Majapahit membawa seni pertunjukan ke dalam tembok istana. Gerakan mulai distandardisasi menjadi pakem halus yang terinspirasi kisah Ramayana, Mahabharata, dan ajaran filosofis, seperti terekam pada relief Candi Borobudur dan Prambanan.',
    keyCharacteristics: [
      'Terbentuknya tari klasik istana (keraton) dengan aturan sudut siku, garis jari, dan tata busana emas yang ketat.',
      'Gamelan perunggu berkembang pesat sebagai pengiring utama struktur gending yang teratur.',
      'Di luar istana, masyarakat desa tetap memelihara tari rakyat yang lebih spontan dan egaliter.',
    ],
    featuredDances: [
      { name: 'Sendratari Epik Candi', origin: 'Jawa Tengah & Timur', role: 'Pementasan lakon Ramayana dan Mahabharata' },
      { name: 'Tari Gambuh', origin: 'Bali (warisan Majapahit)', role: 'Induk teater tari klasik Bali dengan dialog sastra Kawi' },
      { name: 'Tari Gending Sriwijaya', origin: 'Sumatra Selatan', role: 'Penyambutan agung tamu kerajaan' },
    ],
  },
  {
    id: 'islam',
    order: '03',
    period: 'Masa Kesultanan Islam & Akulturasi (Abad ke-13 – ke-19 M)',
    title: 'Akulturasi Spiritualitas & Dakwah Budaya',
    subtitle: 'Penyerapan nilai-nilai Islam ke dalam estetika keraton dan seni pesisir Nusantara',
    context:
      'Penyebaran Islam di Nusantara berlangsung melalui pendekatan kultural yang damai. Para wali dan sultan tidak menghapus tradisi tari yang telah ada, melainkan menyelaraskan makna filosofisnya dengan nilai tauhid, ketertiban adab, dan syair pujian. Di sisi lain, tari keraton di Mataram (Surakarta dan Yogyakarta) mencapai puncak kehalusan gerak dan simbolisme kosmologis.',
    keyCharacteristics: [
      'Munculnya tarian bernapas syiar dan zikir kolektif seperti Tari Saman dan Seudati di Aceh serta Tari Zapin di rumpun Melayu.',
      'Pengembangan tari keraton sakral seperti Bedhaya yang memadukan falsafah Jawa dengan refleksi ketuhanan.',
      'Tumbuhnya tari pergaulan rakyat seperti Tayub, Ronggeng, dan Lenong yang dekat dengan kehidupan pasar dan panen.',
    ],
    featuredDances: [
      { name: 'Tari Saman', origin: 'Gayo, Aceh', role: 'Media syiar, nasihat moral, dan solidaritas komunal' },
      { name: 'Tari Bedhaya Ketawang', origin: 'Keraton Surakarta', role: 'Tarian sakral penobatan raja dan kontemplasi spiritual' },
      { name: 'Tari Zapin', origin: 'Riau & Pesisir Melayu', role: 'Tarian pergaulan santun dengan syair petuah' },
    ],
    image: IMAGES.hero,
    imageCaption: 'Tari klasik pendopo dengan tata busana beludru, batik parang, dan gerak jari nyekithing hasil akulturasi keraton.',
  },
  {
    id: 'modern',
    order: '04',
    period: 'Era Modern & Masa Kini (Abad ke-20 – Sekarang)',
    title: 'Pelestarian Akademik, UNESCO & Panggung Global',
    subtitle: 'Dari ruang eksklusif istana menuju sanggar rakyat, kurikulum pendidikan, dan arsip digital',
    context:
      'Memasuki abad ke-20, akses terhadap tari klasik istana mulai dibuka untuk masyarakat luas melalui berdirinya lembaga seperti Kridha Beksa Wirama (1918) dan sekolah tinggi seni (ISI/IKJ). Di era kontemporer, tantangan arus globalisasi dijawab melalui penetapan Warisan Budaya Takbenda UNESCO, diplomasi budaya internasional, serta kolaborasi kreatif tanpa meninggalkan akar tradisi.',
    keyCharacteristics: [
      'Dokumentasi gerak, notasi tari, dan pembelajaran formal melalui sanggar tari serta perguruan tinggi seni.',
      'Pengakuan dunia internasional melalui daftar Warisan Budaya Takbenda UNESCO (Tari Saman 2011, Tiga Genre Tari Bali 2015).',
      'Adaptasi format pementasan yang ringkas dan komunikatif bagi generasi muda dan audiens lintas negara.',
    ],
    featuredDances: [
      { name: 'Tari Kreasi Nusantara', origin: 'Berbagai Daerah', role: 'Pengembangan pijakan tradisi untuk panggung modern' },
      { name: 'Tari Merak (Raden Tjetje Somantri)', origin: 'Jawa Barat (1950-an)', role: 'Contoh sukses tari kreasi berakar klasik Sunda' },
      { name: 'Festival & Sanggar Muda', origin: 'Seluruh Indonesia', role: 'Regenerasi penari dan pelestarian digital' },
    ],
  },
];

export const DANCE_COMPARISON: DanceComparisonRow[] = [
  {
    aspect: 'Tempat Tumbuh',
    klasikIstana: 'Lingkungan keraton, pura agung, dan pendopo bangsawan.',
    tariRakyat: 'Desa, pelataran panen, pesisir, dan balai pertemuan warga.',
  },
  {
    aspect: 'Aturan Gerak (Pakem)',
    klasikIstana: 'Sangat terukur, baku, simetris, dengan detail hingga ujung jari dan lirikan mata.',
    tariRakyat: 'Lebih luwes, dinamis, spontan, dan mudah diikuti bersama oleh masyarakat.',
  },
  {
    aspect: 'Tata Busana & Rias',
    klasikIstana: 'Mewah, simbolis (batik larangan, emas prada, gelungan bertingkat, rias halus terstandar).',
    tariRakyat: 'Sederhana, fungsional, mencerminkan pakaian kerja atau adat sehari-hari setempat.',
  },
  {
    aspect: 'Fungsi Utama',
    klasikIstana: 'Upacara kenegaraan raja, penghormatan tamu agung, dan kontemplasi spiritual.',
    tariRakyat: 'Rasa syukur panen, pergaulan muda-mudi, penyambutan warga, dan hiburan komunal.',
  },
];

export const UNIQUE_FACTS: UniqueFact[] = [
  {
    id: 'gerak-mikro',
    index: '01',
    category: 'Filosofi Gerak Mikro',
    region: 'Bali & Jawa',
    title: 'Makna Besar di Balik Lirikan Mata Seledet dan Lekukan Jari',
    lead: 'Satu kedipan atau sudut ibu jari mampu mengubah watak tokoh dan pesan emosional tarian.',
    explanation:
      'Pada Tari Bali, lirikan mata cepat ke sudut atas disertai gerakan dagu bernama seledet—yang berfungsi memberi tekanan dramatis seakan menyalakan percikan energi ruang. Sementara pada Tari Klasik Jawa, gerak jari seperti nyekithing (ibu jari bertemu jari tengah membentuk lingkaran lembut) dan ukel melambangkan kehalusan budi, pengendalian hawa nafsu, dan ketelitian sikap hidup.',
    culturalNote: 'Gerak mikro melatih penari mengendalikan kesadaran dari ujung kepala hingga ujung jari, bukan sekadar bergerak besar.',
    image: IMAGES.seledet,
    imageCaption: 'Fig. 3 — Penari Legong Bali memperagakan lirikan tajam seledet dengan hiasan kepala gelungan.',
  },
  {
    id: 'tari-sakral',
    index: '02',
    category: 'Sakralitas & Keraton',
    region: 'Surakarta & Bali',
    title: 'Tarian Terlarang yang Hanya Boleh Dipentaskan di Momen Sakral',
    lead: 'Tari Bedhaya Ketawang dan Tari Sanghyang tidak pernah digelar sembarangan sebagai tontonan komersial.',
    explanation:
      'Tari Bedhaya Ketawang di Keraton Kasunanan Surakarta hanya dipentaskan setahun sekali saat upacara Tingalan Dalem Jumenengan (peringatan penobatan raja) oleh sembilan penari putri dengan syarat kesucian khusus. Di Bali, Tari Sanghyang termasuk kelompok tari Wali yang hanya digelar di dalam pura saat desa menghadapi wabah atau krisis keseimbangan alam.',
    culturalNote: 'Durasi Bedhaya Ketawang dapat mencapai sekitar 1,5 jam dengan alunan tembang sakral yang mengundang suasana hening.',
  },
  {
    id: 'unesco',
    index: '03',
    category: 'Pengakuan Dunia',
    region: 'Aceh & Bali',
    title: 'Diakui UNESCO sebagai Warisan Budaya Takbenda Dunia',
    lead: 'Tari tradisional Indonesia mendapat pengakuan resmi dunia internasional atas nilai kemanusiaan dan kekompakannya.',
    explanation:
      'Pada 24 November 2011, UNESCO menetapkan Tari Saman dari masyarakat Gayo, Aceh, sebagai Warisan Budaya Takbenda yang Memerlukan Perlindungan Mendesak. Disusul pada 2 Desember 2015, Tiga Genre Tari Tradisional di Bali—yaitu Wali (sakral), Bebali (pengiring upacara), dan Balih-balihan (sosial/hiburan)—resmi masuk daftar Representatif Warisan Budaya Takbenda Kemanusiaan UNESCO.',
    culturalNote: 'Pengakuan ini tidak sekadar menjadi kebanggaan, melainkan komitmen Indonesia menjaga regenerasi penari dan ekosistem budayanya.',
    image: IMAGES.saman,
    imageCaption: 'Fig. 4 — Formasi sejajar penari Saman Gayo yang memadukan ketukan tubuh dan syair secara serempak.',
  },
  {
    id: 'ritual-pantangan',
    index: '04',
    category: 'Etika & Laku Batin',
    region: 'Nusantara',
    title: 'Puasa, Melukat, dan Pantangan Penari Sebelum Naik Pentas',
    lead: 'Persiapan pementasan sakral dimulai jauh sebelum penari mengenakan riasan dan busana.',
    explanation:
      'Dalam tradisi keraton Jawa dan pura di Bali, penari yang membawakan repertoar sakral menjalani laku penyucian diri. Di Jawa, penari Bedhaya Ketawang secara tradisional berpuasa sebelum pementasan serta menjaga kebersihan hati dan ucapan. Di Bali, penari tari Wali menjalani upacara melukat (penyucian dengan air suci) dan dilarang menari ketika berada dalam kondisi sebel (tidak suci secara adat).',
    culturalNote: 'Ritual ini menanamkan sikap rendah hati: penari menyadari dirinya hanyalah penyampai pesan budaya dan doa.',
  },
  {
    id: 'ribuan-ragam',
    index: '05',
    category: 'Kekayaan Nusantara',
    region: 'Sabang – Merauke',
    title: 'Lebih dari 3.000 Ragam Tari Tradisional di Seluruh Kepulauan',
    lead: 'Keberagaman ratusan suku bangsa melahirkan khazanah gerak tari yang tak pernah seragam.',
    explanation:
      'Indonesia memiliki ribuan tarian tradisional yang tercatat oleh lembaga kebudayaan dan terus hidup di masyarakat—dari ujung barat Aceh dengan Tari Seudati hingga ujung timur Papua dengan Tari Yospan dan Perang. Perbedaan bentang alam (pesisir, gunung, hutan tropis), struktur sosial, serta instrumen musik lokal membuat setiap kabupaten dapat memiliki langgam gerak dan busana yang khas.',
    culturalNote: 'Jelajahi peta wilayah di bawah ini untuk melihat ragam fungsi dan contoh tarian dari enam kawasan Nusantara.',
  },
  {
    id: 'musik-internal',
    index: '06',
    category: 'Ritme Tubuh & Akustik',
    region: 'Aceh & Sumatra Barat',
    title: 'Menari Tanpa Alat Musik: Tubuh Sebagai Orkestra Ritme',
    lead: 'Pada Tari Saman dan Tari Indang, suara tepukan dada, paha, dan jentikan jari menggantikan gamelan.',
    explanation:
      'Tidak semua tari tradisional bergantung pada ansambel instrumen. Tari Saman mengandalkan perkusi tubuh (body percussion) berupa tepukan telapak tangan ke dada, paha, serta petikan jari yang berpadu dengan syair berbalas-balasan. Kecepatan tempo bisa meningkat drastis dari tenang menjadi sangat cepat tanpa satu pun ketukan meleset, karena setiap penari mendengar ritme satu sama lain.',
    culturalNote: 'Teknik ini menuntut konsentrasi pendengaran kolektif yang setara dengan kemampuan menghafal koreografi.',
  },
];

export const MICRO_GESTURES: MicroGestureDemo[] = [
  {
    id: 'seledet',
    name: 'Seledet',
    origin: 'Tari Klasik Bali (Legong, Condong, Baris)',
    bodyPart: 'Bola Mata, Kelopak & Leher',
    philosophy: 'Melambangkan ketajaman kesadaran, kewaspadaan batin, dan nyala semangat hidup yang dinamis.',
    techniqueNote:
      'Bola mata digerakkan cepat ke sudut kanan atau kiri atas bertepatan dengan aksen gong/kendang, disertai hentakan dagu halus tanpa memiringkan seluruh bahu.',
  },
  {
    id: 'nyekithing',
    name: 'Nyekithing',
    origin: 'Tari Klasik Jawa (Serimpi, Bedhaya, Gambyong)',
    bodyPart: 'Ujung Ibu Jari & Jari Tengah',
    philosophy: 'Simbol kelembutan tutur, kehalusan budi pekerti, serta pengendalian ego sebelum bertindak.',
    techniqueNote:
      'Ruas ujung ibu jari menempel ringan pada ruas tengah jari tengah membentuk lengkung bulat, sementara jari lainnya melengkung anggun mengikuti arah pergelangan (ukel).',
  },
  {
    id: 'ngrayung',
    name: 'Ngrayung (Ngeruji)',
    origin: 'Tari Klasik Jawa & Sunda',
    bodyPart: 'Seluruh Telapak & Lima Jari',
    philosophy: 'Menggambarkan keteguhan sikap, keterbukaan menerima restu, dan kesiapan menyambut arah gerak baru.',
    techniqueNote:
      'Keempat jari merapat tegak lurus ke atas sementara ibu jari ditekuk menempel rapi ke pangkal telapak tangan; pergelangan tetap lentur agar garis lengan tidak kaku.',
  },
];

export const ARCHIPELAGO_REGIONS: ArchipelagoRegion[] = [
  {
    id: 'sumatra',
    name: 'Sumatra & Melayu',
    estimatedDances: '600+ ragam tari tercatat',
    signatureDances: ['Tari Saman (Aceh)', 'Tari Tor-Tor (Sumatra Utara)', 'Tari Piring (Sumatra Barat)', 'Tari Zapin (Riau)'],
    characteristics: 'Dominan pola langkah kaki lincah, hentakan ritmis pencak silat, serta perpaduan syair dan nilai kekerabatan adat.',
  },
  {
    id: 'jawa',
    name: 'Jawa & Madura',
    estimatedDances: '750+ ragam tari tercatat',
    signatureDances: ['Bedhaya Ketawang (Surakarta)', 'Gambyong (Jawa Tengah)', 'Jaipong (Jawa Barat)', 'Remo (Jawa Timur)'],
    characteristics: 'Spektrum kontras antara kehalusan gerak meditatif keraton (alusan) hingga dinamika enerjik tarian pesisir dan rakyat.',
  },
  {
    id: 'bali-nusra',
    name: 'Bali & Nusa Tenggara',
    estimatedDances: '550+ ragam tari tercatat',
    signatureDances: ['Tari Legong & Kecak (Bali)', 'Tari Caci (Manggarai, NTT)', 'Tari Likurai (Timor)', 'Tari Gandrung (Lombok)'],
    characteristics: 'Struktur tegas antara tari sakral upacara dan pertunjukan sosial; kaya akan ekspresi wajah, jari bergetar (jeriring), dan busana tenun/prada.',
  },
  {
    id: 'kalimantan',
    name: 'Kalimantan',
    estimatedDances: '400+ ragam tari tercatat',
    signatureDances: ['Tari Hudoq (Dayak)', 'Tari Giring-Giring (Kalimantan Tengah)', 'Tari Kancet Papatai (Kalimantan Timur)', 'Tari Radap Rahayu (Banjar)'],
    characteristics: 'Terinspirasi langsung dari gerak burung enggang, ritme hutan tropis, tongkat bambu berbunyi, dan perisai kayu.',
  },
  {
    id: 'sulawesi',
    name: 'Sulawesi',
    estimatedDances: '380+ ragam tari tercatat',
    signatureDances: ['Tari Pakarena (Sulawesi Selatan)', 'Tari Ma’gellu (Toraja)', 'Tari Kabasaran (Minahasa)', 'Tari Lumense (Sulawesi Tengah)'],
    characteristics: 'Kelembutan kipas yang mengalir di atas iringan gendang bertempo tinggi (Pakarena) hingga ketangkasan keprajuritan Minahasa.',
  },
  {
    id: 'maluku-papua',
    name: 'Maluku & Papua',
    estimatedDances: '420+ ragam tari tercatat',
    signatureDances: ['Tari Cakalele (Maluku)', 'Tari Lenso (Maluku)', 'Tari Yospan (Papua)', 'Tari Perang (Papua Pegunungan)'],
    characteristics: 'Formasi lingkaran komunal penuh semangat kebersamaan, langkah melonjak ritmis seiring tabuhan tifa dan nyanyian adat.',
  },
];

export const DANCER_TIPS: DancerTip[] = [
  {
    id: 'motivasi',
    number: '01',
    category: 'mental',
    categoryLabel: 'Mental & Panggung',
    title: 'Menjaga Motivasi di Tengah Kelelahan Fisik',
    corePrinciple:
      'Tetap menyalakan api semangat meski tubuh terasa lelah karena setiap tetes keringat adalah bentuk nyata menjaga budaya Indonesia agar tidak punah.',
    practicalSteps: [
      'Ingat kembali alasan awal Anda menari: bukan sekadar mengejar tepuk tangan, melainkan menjadi jembatan agar generasi berikut masih mengenal tari daerahnya.',
      'Catat kemajuan kecil setiap pekan—seperti kuda-kuda yang lebih stabil atau napas yang lebih panjang—agar lelah terasa bermakna.',
      'Bergabunglah dengan komunitas atau sanggar yang saling menguatkan saat semangat sedang surut.',
    ],
    reflectionPrompt: 'Tarian daerah mana yang paling membuat Anda bangga saat menarikannya?',
  },
  {
    id: 'demam-panggung',
    number: '02',
    category: 'mental',
    categoryLabel: 'Mental & Panggung',
    title: 'Mengatasi Demam Panggung dengan Fokus Internal',
    corePrinciple:
      'Berdamai dengan rasa gugup dengan cara tidak menatap langsung mata audiens dan memusatkan seluruh kesadaran pada alur tarian—seolah penonton tiada.',
    practicalSteps: [
      'Arahkan pandangan sedikit di atas garis kepala audiens atau fokus ke titik imajiner di ujung ruangan agar kontak mata langsung tidak memecah konsentrasi.',
      'Lakukan tiga tarikan napas perut yang lambat di balik layar sebelum gamelan atau musik pembuka berbunyi.',
      'Alihkan perhatian dari "apa kata penonton?" menjadi "bagaimana saya menyampaikan cerita tarian ini dengan utuh?".',
    ],
    reflectionPrompt: 'Titik fokus pandang mana yang membuat Anda merasa paling tenang di atas panggung?',
  },
  {
    id: 'percaya-diri',
    number: '03',
    category: 'mental',
    categoryLabel: 'Mental & Panggung',
    title: 'Membangun Kepercayaan Diri Saat Audisi & Kompetisi',
    corePrinciple:
      'Tetap melangkah optimis dan yakin menghadapi seleksi atau kompetisi meskipun selalu ada risiko penolakan.',
    practicalSteps: [
      'Pisahkan nilai diri Anda sebagai manusia dari hasil satu kali audisi; penolakan sering kali soal kesesuaian karakter peran, bukan kurangnya bakat Anda.',
      'Siapkan materi gerak dan busana beberapa hari sebelumnya agar rasa percaya diri tumbuh dari kesiapan nyata.',
      'Masuki ruang audisi dengan postur tegak, salam yang santun, dan keyakinan bahwa Anda layak berada di panggung tersebut.',
    ],
    reflectionPrompt: 'Bagaimana Anda mempersiapkan mental sebelum menghadapi penilaian juri?',
  },
  {
    id: 'cedera-kegagalan',
    number: '04',
    category: 'teknik',
    categoryLabel: 'Teknik & Penampilan',
    title: 'Belajar dari Cedera dan Kegagalan Teknis',
    corePrinciple:
      'Menjadikan cedera otot atau kesalahan di panggung sebagai guru berharga agar jauh lebih berhati-hati sehingga kejadian serupa tidak terulang.',
    practicalSteps: [
      'Jangan pernah melewatkan pemanasan sendi pergelangan kaki, lutut, pinggul, dan leher sebelum masuk ke gerak inti.',
      'Saat terjadi kesalahan langkah di panggung, jangan panik atau berhenti—segera sambut ketukan musik berikutnya dengan sikap tenang.',
      'Evaluasi penyebab cedera (seperti kurang pemanasan atau salah tumpuan mendarat) dan perbaiki teknik dasarnya bersama pelatih.',
    ],
    reflectionPrompt: 'Bagian sendi atau teknik tumpuan mana yang paling perlu Anda jaga selama latihan?',
  },
  {
    id: 'tata-rias',
    number: '05',
    category: 'teknik',
    categoryLabel: 'Teknik & Penampilan',
    title: 'Tata Rias Karakter yang Anggun dan Lembut',
    corePrinciple:
      'Merias wajah dengan garis yang halus, proporsional, dan anggun untuk memancarkan watak tokoh serta keindahan estetika budaya Indonesia.',
    practicalSteps: [
      'Pahami karakter tarian terlebih dahulu: riasan tokoh putri alusan menuntut lengkung alis lembut dan warna natural yang bercahaya, bukan riasan tebal yang kaku.',
      'Pastikan tata rias dan busana selaras—termasuk kerapian sanggul, paes, atau hiasan bunga segar agar menyatu dari sudut pandang audiens jauh maupun dekat.',
      'Latih diri merias wajah sendiri secara rapi sehingga Anda mandiri saat jadwal pementasan padat.',
    ],
    reflectionPrompt: 'Apakah tata rias yang Anda kenakan sudah mewakili watak tokoh tarian?',
  },
  {
    id: 'pengorbanan-waktu',
    number: '06',
    category: 'disiplin',
    categoryLabel: 'Disiplin & Keseimbangan',
    title: 'Pengorbanan Waktu dan Kesabaran Menempa Gerak',
    corePrinciple:
      'Berani mengatur prioritas waktu pribadi maupun acara sosial demi menjalani latihan berulang dengan penuh kesabaran.',
    practicalSteps: [
      'Sadarilah bahwa keluwesan jari dan ketepatan wirama tidak lahir dalam semalam; pengulangan gerak yang sama ratusan kali adalah bagian dari pendewasaan seniman.',
      'Komunikasikan jadwal latihan penting kepada keluarga dan sahabat agar mereka memahami komitmen seni yang Anda jalani.',
      'Gunakan waktu luang singkat untuk mengulang pola lantai di kepala (visualisasi) tanpa membebani tubuh.',
    ],
    reflectionPrompt: 'Pengorbanan waktu apa yang paling berdampak pada peningkatan kualitas gerak Anda?',
  },
  {
    id: 'relaksasi-kopi',
    number: '07',
    category: 'disiplin',
    categoryLabel: 'Disiplin & Keseimbangan',
    title: 'Ritual Relaksasi Pasca-Latihan dengan Secangkir Kopi',
    corePrinciple:
      'Memberi jeda tenang setelah latihan intens dengan duduk sejenak dan menikmati secangkir kopi hangat untuk memulihkan pikiran.',
    practicalSteps: [
      'Setelah pendinginan (cooling down) dan berganti pakaian kering, luangkan 15–20 menit tanpa tergesa-gesa memeriksa ponsel.',
      'Duduk tenang sambil menikmati secangkir kopi atau minuman hangat membantu menurunkan ketegangan mental pasca-konsentrasi tinggi.',
      'Gunakan momen hening ini untuk merefleksikan apa yang sudah berjalan baik hari ini sebelum kembali ke aktivitas rumah.',
    ],
    reflectionPrompt: 'Bagaimana Anda menutup sesi latihan yang berat agar esok hari kembali segar?',
  },
  {
    id: 'perfeksionisme',
    number: '08',
    category: 'mental',
    categoryLabel: 'Mental & Panggung',
    title: 'Menyeimbangkan Perfeksionisme dan Penerimaan Diri',
    corePrinciple:
      'Berusaha memberikan persembahan terbaik untuk audiens tanpa menyalahkan atau membenci kekurangan fisik maupun keterbatasan diri sendiri.',
    practicalSteps: [
      'Ganti dialog batin yang menghakimi ("lenganku kurang panjang") menjadi fokus teknis ("bagaimana memaksimalkan garis bahu dan arah pandangku").',
      'Setiap penari memiliki keunikan postur; penari profesional tahu bagaimana menonjolkan kelebihan ekspresi dan kelenturannya.',
      'Setelah turun panggung, evaluasi secara objektif tanpa meruntuhkan rasa syukur atas usaha yang sudah diberikan.',
    ],
    reflectionPrompt: 'Keunikan apa dalam diri Anda yang justru menjadi kekuatan di atas panggung?',
  },
  {
    id: 'kebugaran-fisik',
    number: '09',
    category: 'teknik',
    categoryLabel: 'Teknik & Penampilan',
    title: 'Menjaga Kebugaran, Kelenturan & Berat Badan Ideal',
    corePrinciple:
      'Mempertahankan kelenturan sendi, kekuatan otot inti, dan keseimbangan tubuh dengan menjaga berat badan yang sehat dan proporsional.',
    practicalSteps: [
      'Kombinasikan latihan tari dengan peregangan rutin, penguatan otot kaki (kuda-kuda/mendhak), serta latihan pernapasan untuk stamina panggung panjang.',
      'Atur pola makan bergizi seimbang—cukup protein, serat, dan air putih—bukan diet ekstrem yang justru membuat tubuh lemas saat pentas.',
      'Jaga kualitas tidur 7–8 jam setiap malam agar pemulihan otot dan kejernihan hafalan koreografi tetap prima.',
    ],
    reflectionPrompt: 'Latihan penguatan fisik ringan apa yang dapat Anda lakukan 15 menit setiap pagi?',
  },
  {
    id: 'manajemen-waktu',
    number: '10',
    category: 'disiplin',
    categoryLabel: 'Disiplin & Keseimbangan',
    title: 'Manajemen Waktu: Seniman Tari & Anggota Masyarakat',
    corePrinciple:
      'Menyeimbangkan peran sebagai seniman profesional dengan kehidupan bermasyarakat lewat jadwal latihan yang rapi serta tetap aktif berbaur.',
    practicalSteps: [
      'Susun jadwal mingguan tertulis yang membagi jelas jam kerja/kuliah, jam latihan sanggar, waktu istirahat, dan waktu bersama keluarga atau tetangga.',
      'Tetap hadir dalam kegiatan sosial di lingkungan sekitar agar seni tari yang Anda tekuni tetap membumi dan dekat dengan realitas masyarakat.',
      'Berlatihlah secara fokus dan berkualitas selama 90 menit daripada berjam-jam tanpa arah hingga mengorbankan tanggung jawab lain.',
    ],
    reflectionPrompt: 'Apakah jadwal latihan Anda pekan ini sudah memberi ruang untuk istirahat dan bersosialisasi?',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    sectionRef: 'Bagian 01 · Hakikat Tari',
    question: 'Dalam trilogi estetika tari tradisional Nusantara, unsur yang merujuk pada penghayatan jiwa, ekspresi wajah, dan penjiwaan karakter adalah…',
    options: ['Wiraga', 'Wirama', 'Wirasa', 'Wirupa'],
    correctIndex: 2,
    explanation: 'Wirasa adalah penghayatan batin atau rasa yang menghidupkan karakter gerak sehingga tarian memiliki jiwa, melengkapi Wiraga (tubuh) dan Wirama (irama).',
  },
  {
    id: 'q2',
    sectionRef: 'Bagian 02 · Sejarah Tari',
    question: 'Pada masa prasejarah di Nusantara, tujuan utama masyarakat melakukan tarian secara kolektif adalah…',
    options: [
      'Hiburan komersial di gedung pertunjukan',
      'Ritual magis-religius seperti memanggil hujan, panen, dan penghormatan leluhur',
      'Kompetisi antar-sanggar tari daerah',
      'Diplomasi budaya dengan kerajaan Eropa',
    ],
    correctIndex: 1,
    explanation: 'Pada era prasejarah, tari berfungsi sebagai bagian tak terpisahkan dari upacara adat, ritual kesuburan, penyembuhan, dan penghormatan roh leluhur.',
  },
  {
    id: 'q3',
    sectionRef: 'Bagian 03 · Fakta Unik',
    question: 'Istilah lirikan mata cepat dan tajam ke sudut atas dalam Tari Bali yang memberi tekanan dramatis disebut…',
    options: ['Nyekithing', 'Seledet', 'Mendhak', 'Ngrayung'],
    correctIndex: 1,
    explanation: 'Seledet merupakan gerak lirikan mata khas Tari Bali yang dilakukan selaras dengan aksen musik gamelan untuk menghidupkan karakter ekspresif penari.',
  },
  {
    id: 'q4',
    sectionRef: 'Bagian 03 · Fakta Unik',
    question: 'Tarian tradisional asal Gayo, Aceh, yang ditetapkan UNESCO sebagai Warisan Budaya Takbenda pada tahun 2011 dan mengandalkan ritme tepukan tubuh tanpa alat musik adalah…',
    options: ['Tari Zapin', 'Tari Saman', 'Tari Bedhaya Ketawang', 'Tari Pakarena'],
    correctIndex: 1,
    explanation: 'Tari Saman dari Gayo, Aceh diakui UNESCO pada 24 November 2011. Penarinya menghasilkan irama serempak lewat tepukan dada, paha, dan syair vokal.',
  },
  {
    id: 'q5',
    sectionRef: 'Bagian 03 · Fakta Unik',
    question: 'Mengapa Tari Bedhaya Ketawang dari Keraton Surakarta tergolong tari sakral yang sangat dijaga?',
    options: [
      'Hanya dipentaskan saat upacara peringatan penobatan raja dengan syarat laku penyucian penari',
      'Menggunakan kostum modern dan lampu sorot warna-warni',
      'Ditarikan secara spontan oleh seluruh penonton di alun-alun',
      'Berasal dari tarian pergaulan pesisir abad ke-20',
    ],
    correctIndex: 0,
    explanation: 'Bedhaya Ketawang hanya digelar pada momen Tingalan Dalem Jumenengan di Keraton Surakarta dan para penarinya menjalani persiapan spiritual termasuk puasa.',
  },
  {
    id: 'q6',
    sectionRef: 'Bagian 04 · Tips Penari Profesional',
    question: 'Salah satu cara efektif mengatasi demam panggung menurut panduan penari profesional adalah…',
    options: [
      'Menatap mata satu per satu penonton di baris terdepan agar terlihat akrab',
      'Mempercepat tempo tarian agar cepat selesai',
      'Tidak menatap langsung mata audiens dan memusatkan fokus pada tarian (menganggap penonton tiada)',
      'Menghentikan tarian jika merasa gugup di tengah musik',
    ],
    correctIndex: 2,
    explanation: 'Mengalihkan pandangan sedikit di atas garis mata audiens membantu penari berdamai dengan rasa takut sehingga konsentrasi tetap terjaga pada alur tarian.',
  },
];
