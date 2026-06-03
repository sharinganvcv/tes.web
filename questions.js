// ============================================================
// QUESTIONS.JS — Data: Quiz Questions, Articles, Tips, Q&A
// SehatKita - Health Education Platform
// ============================================================

// ===========================
// QUIZ QUESTIONS (50+ total)
// ===========================
const quizQuestions = [
  // ---- NUTRISI & DIET ----
  {
    id: 'n01', category: 'nutrition',
    question: 'Berapa banyak serat yang direkomendasikan untuk orang dewasa per hari?',
    options: ['10-15 gram', '20-38 gram', '50-60 gram', '5-10 gram'],
    answerIndex: 1,
    explanation: 'WHO merekomendasikan asupan serat 25-38 gram per hari untuk orang dewasa. Serat membantu menjaga kesehatan pencernaan, menurunkan kadar kolesterol, dan mengontrol gula darah.'
  },
  {
    id: 'n02', category: 'nutrition',
    question: 'Vitamin apa yang paling banyak diproduksi tubuh saat terkena sinar matahari?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin B12'],
    answerIndex: 2,
    explanation: 'Vitamin D disintesis di kulit saat terpapar sinar UVB matahari. Vitamin ini penting untuk penyerapan kalsium, kesehatan tulang, dan sistem imun. Paparan 10-30 menit sehari sudah cukup.'
  },
  {
    id: 'n03', category: 'nutrition',
    question: 'Minuman apa yang PALING baik untuk menjaga hidrasi tubuh?',
    options: ['Jus buah kemasan', 'Air putih', 'Teh manis', 'Minuman olahraga'],
    answerIndex: 1,
    explanation: 'Air putih adalah pilihan terbaik untuk hidrasi karena bebas kalori, gula, dan bahan tambahan. Minuman lain mengandung gula atau zat yang justru bisa menghambat hidrasi optimal.'
  },
  {
    id: 'n04', category: 'nutrition',
    question: 'Makanan mana yang mengandung protein nabati tertinggi?',
    options: ['Wortel', 'Kedelai (tofu/tempe)', 'Nasi putih', 'Pisang'],
    answerIndex: 1,
    explanation: 'Kedelai mengandung 36-40g protein per 100g dan merupakan satu-satunya protein nabati "lengkap" (memiliki semua asam amino esensial). Tempe bahkan lebih mudah dicerna karena proses fermentasi.'
  },
  {
    id: 'n05', category: 'nutrition',
    question: 'Apa perbedaan utama antara karbohidrat sederhana dan kompleks?',
    options: [
      'Karbohidrat sederhana lebih sehat',
      'Karbohidrat kompleks dicerna lebih cepat',
      'Karbohidrat sederhana dicerna cepat dan menaikkan gula darah cepat',
      'Keduanya sama saja'
    ],
    answerIndex: 2,
    explanation: 'Karbohidrat sederhana (gula, tepung putih) dicerna cepat dan menyebabkan lonjakan gula darah. Karbohidrat kompleks (oat, ubi, beras merah) dicerna lambat dan memberikan energi stabil lebih lama.'
  },
  {
    id: 'n06', category: 'nutrition',
    question: 'Berapa gelas air putih yang sebaiknya diminum orang dewasa per hari?',
    options: ['2-3 gelas', '4-5 gelas', '8-10 gelas', '15-20 gelas'],
    answerIndex: 2,
    explanation: 'Orang dewasa dianjurkan minum sekitar 8 gelas (2 liter) air per hari. Kebutuhan bisa lebih tinggi saat beraktivitas, cuaca panas, atau sedang sakit. Hidrasi cukup penting untuk fungsi organ dan metabolisme.'
  },
  {
    id: 'n07', category: 'nutrition',
    question: 'Omega-3 banyak ditemukan dalam makanan apa?',
    options: ['Daging sapi', 'Ikan salmon', 'Ayam goreng', 'Kerupuk'],
    answerIndex: 1,
    explanation: 'Ikan berlemak seperti salmon, tuna, dan sarden kaya omega-3. Asam lemak ini penting untuk kesehatan jantung, fungsi otak, dan mengurangi peradangan dalam tubuh.'
  },
  {
    id: 'n08', category: 'nutrition',
    question: 'Apa fungsi utama kalsium dalam tubuh?',
    options: [
      'Membangun jaringan otot',
      'Menyimpan energi',
      'Membangun dan menjaga kekuatan tulang dan gigi',
      'Mengatur tekanan darah'
    ],
    answerIndex: 2,
    explanation: 'Kalsium adalah mineral utama pembentuk tulang dan gigi (99% kalsium tubuh ada di sana). Selain itu, kalsium penting untuk kontraksi otot, pembekuan darah, dan transmisi sinyal saraf.'
  },
  {
    id: 'n09', category: 'nutrition',
    question: 'Makanan mana yang TIDAK baik dikonsumsi berlebihan karena kandungan lemak trans-nya?',
    options: ['Alpukat', 'Margarin dan makanan gorengan', 'Kacang almond', 'Ikan tuna'],
    answerIndex: 1,
    explanation: 'Lemak trans dalam margarin, makanan cepat saji, dan gorengan meningkatkan kolesterol LDL (buruk) dan menurunkan HDL (baik), meningkatkan risiko penyakit jantung secara signifikan.'
  },
  {
    id: 'n10', category: 'nutrition',
    question: 'Apa itu "piring sehat" yang direkomendasikan WHO?',
    options: [
      '50% daging, 50% nasi',
      '½ sayur-buah, ¼ protein, ¼ karbohidrat',
      'Semua karbohidrat',
      '75% protein hewani'
    ],
    answerIndex: 1,
    explanation: '"Piring Sehat" WHO membagi makanan menjadi: ½ piring sayur dan buah (beragam warna), ¼ piring protein (ikan/daging tanpa lemak/kacang), ¼ piring karbohidrat kompleks. Ini mendukung keseimbangan nutrisi optimal.'
  },

  // ---- AKTIVITAS FISIK ----
  {
    id: 'p01', category: 'physical',
    question: 'Berapa menit olahraga aerobik intensitas sedang yang direkomendasikan WHO per minggu?',
    options: ['30 menit', '75 menit', '150 menit', '300 menit'],
    answerIndex: 2,
    explanation: 'WHO merekomendasikan minimal 150-300 menit aktivitas aerobik intensitas sedang per minggu (misalnya jalan cepat, bersepeda) ATAU 75-150 menit intensitas tinggi (lari, renang). Ini ekuivalen dengan 30 menit per hari, 5 kali seminggu.'
  },
  {
    id: 'p02', category: 'physical',
    question: 'Apa manfaat utama pemanasan (warm-up) sebelum olahraga?',
    options: [
      'Membakar lemak lebih cepat',
      'Mempersiapkan otot dan sendi, mencegah cedera',
      'Membuat olahraga lebih menyenangkan',
      'Meningkatkan kekuatan otot secara langsung'
    ],
    answerIndex: 1,
    explanation: 'Pemanasan meningkatkan suhu tubuh dan aliran darah ke otot, membuat jaringan lebih elastis, dan menyiapkan sistem kardiovaskular. Tanpa pemanasan, risiko robekan otot dan cedera meningkat signifikan.'
  },
  {
    id: 'p03', category: 'physical',
    question: 'Olahraga mana yang PALING efektif meningkatkan kepadatan tulang?',
    options: ['Renang', 'Bersepeda', 'Lari dan latihan beban', 'Yoga'],
    answerIndex: 2,
    explanation: 'Latihan weight-bearing (menahan berat badan) seperti lari, jalan kaki, dan latihan beban adalah yang paling efektif untuk meningkatkan kepadatan tulang. Renang dan bersepeda kurang efektif karena air/kursi menopang berat badan.'
  },
  {
    id: 'p04', category: 'physical',
    question: 'Apa yang dimaksud dengan "denyut jantung target" saat berolahraga?',
    options: [
      'Detak jantung maksimal saat istirahat',
      'Zona detak jantung optimal untuk manfaat kardiovaskular',
      'Detak jantung setelah olahraga',
      'Detak jantung minimum untuk tidur'
    ],
    answerIndex: 1,
    explanation: 'Denyut jantung target adalah zona 50-85% dari denyut maksimal (220 minus usia) yang memberikan manfaat kardiovaskular optimal. Di bawah zona ini kurang efektif, terlalu tinggi bisa berbahaya.'
  },
  {
    id: 'p05', category: 'physical',
    question: 'Berapa lama istirahat yang direkomendasikan antar sesi latihan otot yang sama?',
    options: ['12 jam', '24-48 jam', '72-96 jam', '7 hari'],
    answerIndex: 1,
    explanation: 'Otot membutuhkan 24-48 jam untuk pulih sepenuhnya (repair dan pertumbuhan) setelah latihan berat. Terlalu sedikit istirahat menyebabkan overtraining, risiko cedera, dan penurunan performa.'
  },
  {
    id: 'p06', category: 'physical',
    question: 'Apa manfaat terbesar olahraga rutin bagi kesehatan mental?',
    options: [
      'Tidak ada hubungannya',
      'Meningkatkan kecerdasan IQ',
      'Melepas endorfin yang mengurangi stres dan meningkatkan suasana hati',
      'Membuat tidur lebih singkat'
    ],
    answerIndex: 2,
    explanation: 'Olahraga memicu pelepasan endorfin, serotonin, dan dopamin — "hormon bahagia". Penelitian menunjukkan olahraga rutin sama efektifnya dengan antidepresan ringan dalam mengatasi depresi dan kecemasan.'
  },
  {
    id: 'p07', category: 'physical',
    question: 'Berapa langkah kaki per hari yang sering direkomendasikan sebagai target kesehatan?',
    options: ['2.000 langkah', '5.000 langkah', '10.000 langkah', '20.000 langkah'],
    answerIndex: 2,
    explanation: '10.000 langkah per hari (~7-8 km) adalah target populer yang dikaitkan dengan penurunan risiko penyakit kardiovaskular, diabetes, dan kematian dini. Namun, bahkan 7.500 langkah sudah memberikan manfaat signifikan.'
  },
  {
    id: 'p08', category: 'physical',
    question: 'Apa itu HIIT (High Intensity Interval Training)?',
    options: [
      'Olahraga dengan beban berat saja',
      'Pergantian periode intensitas tinggi dan istirahat untuk efisiensi waktu',
      'Olahraga kardio selama berjam-jam',
      'Teknik meditasi sambil berolahraga'
    ],
    answerIndex: 1,
    explanation: 'HIIT bergantian antara sprint/intensitas tinggi (20-40 detik) dan istirahat aktif. Metode ini terbukti membakar lebih banyak kalori dalam waktu singkat, meningkatkan metabolisme hingga 24 jam pasca-latihan (EPOC effect).'
  },
  {
    id: 'p09', category: 'physical',
    question: 'Latihan plank terutama menguatkan bagian tubuh mana?',
    options: ['Kaki dan paha', 'Otot inti (core) — perut, punggung bawah, panggul', 'Lengan dan bahu', 'Dada dan pundak'],
    answerIndex: 1,
    explanation: 'Plank secara isometrik mengaktifkan seluruh otot core: rektus abdominis, oblique, transversus abdominis, dan erector spinae. Core yang kuat mendukung postur tubuh, mencegah nyeri punggung bawah.'
  },
  {
    id: 'p10', category: 'physical',
    question: 'Kapan waktu terbaik untuk minum air saat berolahraga?',
    options: [
      'Hanya setelah selesai olahraga',
      'Hanya sebelum olahraga',
      'Sebelum, selama, dan sesudah olahraga secara teratur',
      'Tidak perlu minum air saat olahraga'
    ],
    answerIndex: 2,
    explanation: 'Hidrasi optimal membutuhkan minum sebelum (500ml, 2 jam sebelum), selama (150-250ml tiap 15-20 menit), dan sesudah olahraga. Dehidrasi 2% saja sudah menurunkan performa fisik dan kognitif secara signifikan.'
  },

  // ---- KESEHATAN MENTAL & TIDUR ----
  {
    id: 'm01', category: 'mental',
    question: 'Berapa jam tidur yang direkomendasikan untuk orang dewasa (18-64 tahun)?',
    options: ['4-5 jam', '6-7 jam', '7-9 jam', '10-12 jam'],
    answerIndex: 2,
    explanation: 'National Sleep Foundation merekomendasikan 7-9 jam tidur per malam untuk orang dewasa. Kurang tidur kronis dikaitkan dengan obesitas, diabetes, penyakit jantung, gangguan imun, dan penurunan kognitif.'
  },
  {
    id: 'm02', category: 'mental',
    question: 'Apa itu ritme sirkadian?',
    options: [
      'Jenis gangguan tidur',
      'Jam biologis internal 24 jam yang mengatur siklus tidur-bangun',
      'Teknik meditasi dari India',
      'Kondisi kekurangan vitamin D'
    ],
    answerIndex: 1,
    explanation: 'Ritme sirkadian adalah jam biologis internal yang berjalan ~24 jam, mengatur tidur, suhu tubuh, hormon, dan metabolisme. Cahaya matahari adalah "pengatur" utamanya. Gangguan ritme ini (shift kerja, jetlag) meningkatkan berbagai risiko kesehatan.'
  },
  {
    id: 'm03', category: 'mental',
    question: 'Teknik pernapasan 4-7-8 dilakukan dengan urutan:',
    options: [
      'Tarik napas 4 detik, tahan 7 detik, buang 8 detik',
      'Tarik 8 detik, tahan 4 detik, buang 7 detik',
      'Tarik 7 detik, tahan 4 detik, buang 8 detik',
      'Tarik 4 detik, buang 7 detik, tahan 8 detik'
    ],
    answerIndex: 0,
    explanation: 'Teknik 4-7-8 Dr. Andrew Weil: tarik napas 4 detik, tahan 7 detik, buang perlahan 8 detik. Teknik ini mengaktifkan sistem saraf parasimpatis, menurunkan kortisol, dan terbukti efektif mengurangi kecemasan dan membantu tidur.'
  },
  {
    id: 'm04', category: 'mental',
    question: 'Hormon apa yang dilepas tubuh untuk menginduksi kantuk di malam hari?',
    options: ['Kortisol', 'Adrenalin', 'Melatonin', 'Serotonin'],
    answerIndex: 2,
    explanation: 'Melatonin diproduksi kelenjar pineal saat gelap dan berfungsi sebagai "sinyal malam" bagi tubuh. Paparan cahaya biru (layar HP) menekan produksi melatonin, itulah mengapa scrolling media sosial sebelum tidur mengganggu kualitas tidur.'
  },
  {
    id: 'm05', category: 'mental',
    question: 'Apa tanda-tanda burnout (kelelahan emosional)?',
    options: [
      'Energi berlebih dan antusias',
      'Kelelahan mendalam, sinisme, penurunan produktivitas',
      'Semangat kerja tinggi tapi tidur berlebihan',
      'Tidak ada tanda yang jelas'
    ],
    answerIndex: 1,
    explanation: 'Burnout (WHO ICD-11) ditandai kelelahan mendalam, perasaan sinis/negatif terhadap pekerjaan, dan penurunan efisiensi. Berbeda dengan stres biasa, burnout adalah kondisi kronis yang perlu penanganan serius.'
  },
  {
    id: 'm06', category: 'mental',
    question: 'Aktivitas apa yang PALING terbukti meningkatkan kesejahteraan mental?',
    options: [
      'Menonton TV sepanjang hari',
      'Meditasi/mindfulness, olahraga, dan koneksi sosial',
      'Bermain game tanpa batas waktu',
      'Tidur lebih dari 12 jam'
    ],
    answerIndex: 1,
    explanation: 'Penelitian menunjukkan tiga pilar kesejahteraan mental terkuat: mindfulness/meditasi (mengurangi kortisol), olahraga (melepas endorfin), dan hubungan sosial yang bermakna. Ketiganya bersinergi untuk meningkatkan mood dan resiliensi.'
  },
  {
    id: 'm07', category: 'mental',
    question: 'Apa efek positif menulis jurnal (journaling) bagi kesehatan mental?',
    options: [
      'Tidak ada efeknya',
      'Memproses emosi, mengurangi kecemasan, dan meningkatkan kejelasan pikiran',
      'Membuat seseorang lebih cemas',
      'Hanya berguna untuk penulis profesional'
    ],
    answerIndex: 1,
    explanation: 'Penelitian James Pennebaker menunjukkan expressive writing selama 15-20 menit membantu memproses trauma dan emosi negatif. Menulis secara reguler dikaitkan dengan penurunan kortisol, peningkatan mood, dan bahkan peningkatan sistem imun.'
  },
  {
    id: 'm08', category: 'mental',
    question: 'Mengapa "screen time" berlebihan sebelum tidur sangat buruk?',
    options: [
      'Membuat mata lelah saja',
      'Cahaya biru layar menekan melatonin dan merangsang otak tetap waspada',
      'Tidak ada efek buruk asal kontennya positif',
      'Hanya berbahaya untuk anak-anak'
    ],
    answerIndex: 1,
    explanation: 'Cahaya biru (400-490nm) dari layar menekan produksi melatonin hingga 50% dan mengaktifkan area otak yang terkait kewaspadaan. Idealnya, hindari layar 1-2 jam sebelum tidur atau gunakan filter cahaya biru.'
  },
  {
    id: 'm09', category: 'mental',
    question: 'Apa manfaat utama meditasi mindfulness yang terbukti secara ilmiah?',
    options: [
      'Meningkatkan IQ secara permanen',
      'Mengurangi stres, kecemasan, dan meningkatkan fokus',
      'Menggantikan kebutuhan tidur',
      'Menyembuhkan semua penyakit fisik'
    ],
    answerIndex: 1,
    explanation: 'Ratusan studi klinis menunjukkan mindfulness mengurangi aktivitas amigdala (pusat kecemasan), menebalkan korteks prefrontal (pengambilan keputusan), dan menurunkan marker inflamasi seperti CRP. Cukup 10-15 menit per hari sudah efektif.'
  },
  {
    id: 'm10', category: 'mental',
    question: 'Apa itu "social battery" dan bagaimana mengisinya?',
    options: [
      'Baterai ponsel untuk media sosial',
      'Kapasitas energi sosial seseorang; isi dengan waktu sendiri (introvert) atau berinteraksi (ekstrovert)',
      'Jumlah followers di media sosial',
      'Kemampuan internet untuk bersosialisasi online'
    ],
    answerIndex: 1,
    explanation: '"Social battery" adalah metafora untuk energi yang digunakan dalam interaksi sosial. Introvert memulihkan energi dengan waktu sendiri; ekstrovert dengan bersosialisasi. Mengenali tipe diri sendiri membantu mengelola energi mental secara efektif.'
  },

  // ---- KEBERSIHAN & GAYA HIDUP ----
  {
    id: 'h01', category: 'hygiene',
    question: 'Berapa lama mencuci tangan yang benar dengan sabun untuk membunuh kuman efektif?',
    options: ['3-5 detik', '10 detik', '20 detik', '1 menit'],
    answerIndex: 2,
    explanation: 'CDC merekomendasikan mencuci tangan setidaknya 20 detik dengan sabun. Selama itu, gosok semua bagian: punggung tangan, sela jari, bawah kuku. Sabun memecah membran sel bakteri dan virus, termasuk COVID-19.'
  },
  {
    id: 'h02', category: 'hygiene',
    question: 'Nyamuk Aedes aegypti (penyebab DBD) berkembang biak di mana?',
    options: [
      'Genangan air kotor/got',
      'Genangan air bersih yang tergenang di wadah',
      'Air laut',
      'Tanah basah'
    ],
    answerIndex: 1,
    explanation: 'Aedes aegypti hanya berkembang biak di air bersih yang tergenang seperti ban bekas, pot tanaman, bak mandi yang jarang dikuras, atau tempat penampungan air. Pencegahan terbaik: 3M Plus (Menguras, Menutup, Mendaur ulang + menggunakan repelen).'
  },
  {
    id: 'h03', category: 'hygiene',
    question: 'Kapan saja waktu yang WAJIB untuk mencuci tangan?',
    options: [
      'Hanya setelah dari toilet',
      'Hanya sebelum makan',
      'Sebelum makan, setelah toilet, setelah batuk/bersin, setelah menyentuh benda publik',
      'Sekali sehari sudah cukup'
    ],
    answerIndex: 2,
    explanation: 'WHO menetapkan "5 Moments for Hand Hygiene" khusus untuk tenaga medis. Untuk masyarakat umum, cuci tangan kritis: sebelum/sesudah menyiapkan makanan, sebelum makan, setelah toilet, setelah batuk/bersin, setelah menyentuh hewan atau sampah.'
  },
  {
    id: 'h04', category: 'hygiene',
    question: 'Berapa kali minimal sikat gigi yang direkomendasikan per hari?',
    options: ['Sekali seminggu', 'Sekali sehari', 'Dua kali sehari (pagi + sebelum tidur)', 'Lima kali sehari'],
    answerIndex: 2,
    explanation: 'Dokter gigi merekomendasikan sikat gigi 2x sehari: pagi setelah sarapan dan malam sebelum tidur (yang terpenting). Saat tidur, produksi saliva berkurang sehingga bakteri mudah berkembang. Ganti sikat gigi setiap 3 bulan.'
  },
  {
    id: 'h05', category: 'hygiene',
    question: 'Apa efek buruk merokok bagi tubuh?',
    options: [
      'Tidak ada efek buruk jika merokok sedikit',
      'Hanya merusak paru-paru',
      'Merusak paru-paru, jantung, pembuluh darah, dan meningkatkan risiko 15+ jenis kanker',
      'Hanya berbahaya untuk perokok pasif'
    ],
    answerIndex: 2,
    explanation: 'Rokok mengandung 7.000+ zat kimia, 70+ di antaranya karsinogenik. Efek: kanker paru/mulut/tenggorokan, penyakit jantung koroner, stroke, PPOK, infertilitas, dan penuaan dini. Berhenti merokok pada usia berapa pun memberikan manfaat kesehatan segera.'
  },
  {
    id: 'h06', category: 'hygiene',
    question: 'Apa itu BAB (Buang Air Besar) yang sehat secara medis?',
    options: [
      'Harus setiap hari tanpa pengecualian',
      '1-3 kali sehari atau 3 kali seminggu, feses lunak, tidak sakit',
      'Setiap 2 minggu sekali itu normal',
      'Warna harus hitam'
    ],
    answerIndex: 1,
    explanation: 'Frekuensi BAB normal bervariasi dari 3 kali sehari hingga 3 kali seminggu. Yang penting: tidak nyeri, tidak berdarah, feses lunak dan mudah dikeluarkan (Skala Bristol 3-4). Diet tinggi serat dan cukup air sangat membantu.'
  },
  {
    id: 'h07', category: 'hygiene',
    question: 'Berapa suhu penyimpanan kulkas yang aman untuk makanan?',
    options: ['10-15°C', '0-4°C', '20-25°C', '-10°C'],
    answerIndex: 1,
    explanation: 'Kulkas harus dijaga di 0-4°C untuk menghambat pertumbuhan bakteri. Di atas 4°C (zona bahaya 4-60°C), bakteri berbahaya seperti Salmonella, E. coli, dan Listeria berkembang biak cepat dan bisa menyebabkan keracunan makanan.'
  },
  {
    id: 'h08', category: 'hygiene',
    question: 'Apa manfaat menggunakan masker saat sakit flu/batuk di tempat umum?',
    options: [
      'Tidak ada manfaatnya',
      'Melindungi orang lain dari droplet yang mengandung virus',
      'Hanya untuk gaya-gayaan',
      'Menyembuhkan flu lebih cepat'
    ],
    answerIndex: 1,
    explanation: 'Masker (terutama bedah) sangat efektif menahan droplet yang keluar saat bersin/batuk/bicara. Ini melindungi orang di sekitar kita. Penggunaan masker saat sakit adalah etika kesehatan dan tindakan preventif yang penting.'
  },
  {
    id: 'h09', category: 'hygiene',
    question: 'Mengapa kebersihan lingkungan sekitar rumah penting untuk kesehatan?',
    options: [
      'Hanya untuk estetika',
      'Mencegah berkembangbiaknya vektor penyakit (nyamuk, tikus, lalat)',
      'Tidak ada hubungannya dengan kesehatan',
      'Hanya penting di musim hujan saja'
    ],
    answerIndex: 1,
    explanation: 'Lingkungan kotor menjadi habitat ideal vektor penyakit: nyamuk (DBD, malaria), tikus (leptospirosis), lalat (tifus, diare). Membersihkan genangan air, mengelola sampah, dan menjaga drainase adalah pencegahan penyakit berbasis lingkungan yang efektif.'
  },
  {
    id: 'h10', category: 'hygiene',
    question: 'Berapa jam maksimal makanan siap makan boleh berada di suhu ruang?',
    options: ['30 menit', '1 jam', '2 jam', '6 jam'],
    answerIndex: 2,
    explanation: 'Makanan siap makan tidak boleh dibiarkan di suhu ruang (zona bahaya) lebih dari 2 jam (atau 1 jam jika suhu di atas 32°C). Setelah itu, bakteri berbahaya sudah berkembang biak hingga jumlah yang bisa menyebabkan keracunan.'
  }
];

// ===========================
// HEALTH TIPS (Rotasi Harian)
// ===========================
const healthTips = [
  'Mulai pagi dengan minum segelas air hangat untuk mengaktifkan metabolisme dan melancarkan pencernaan.',
  'Berjalan kaki 10.000 langkah per hari setara dengan menurunkan risiko penyakit jantung hingga 30%.',
  'Tidur di jam yang sama setiap malam membantu menjaga ritme sirkadian dan kualitas tidur yang lebih baik.',
  'Konsumsi 5 porsi sayur dan buah berwarna berbeda setiap hari untuk mendapatkan ragam antioksidan dan vitamin.',
  'Hindari ponsel 1 jam sebelum tidur — cahaya biru layar menghambat produksi melatonin yang membuat ngantuk.',
  'Lakukan teknik 20-20-20: setiap 20 menit, lihat benda berjarak 20 kaki selama 20 detik untuk mengurangi kelelahan mata.',
  'Duduk terlalu lama berbahaya! Berdiri dan gerakkan tubuh setiap 30-60 menit untuk melancarkan sirkulasi.',
  'Tertawa adalah obat alami — melepas endorfin, menurunkan kortisol, dan meningkatkan sistem imun.',
  'Meditasi 10 menit per hari secara konsisten lebih efektif dibanding 1 jam meditasi sekali seminggu.',
  'Ganti cemilan dengan kacang-kacangan, buah, atau yogurt untuk asupan nutrisi yang lebih baik.',
  'Makan perlahan dan kunyah 20-30 kali setiap suapan membantu pencernaan dan mencegah makan berlebihan.',
  'Paparan sinar matahari pagi (sebelum jam 10) selama 15-20 menit menyintesis vitamin D dan memperbaiki mood.',
  'Satu gelas air putih sebelum makan bisa mengurangi asupan kalori dan membantu mengontrol berat badan.',
  'Berteman dengan orang-orang yang suportif meningkatkan kesehatan mental dan bahkan memperpanjang usia harapan hidup.',
  'Cuci tangan sebelum makan dan setelah dari toilet adalah kebiasaan sederhana yang mencegah banyak penyakit.',
  'Sertakan protein dalam setiap makan untuk menjaga rasa kenyang lebih lama dan menstabilkan gula darah.',
  'Bernyanyi — bahkan sendirian — terbukti melepaskan hormon kebahagiaan dan mengurangi stres.',
  'Atur waktu layar anak maksimal 1-2 jam per hari dan ganti dengan aktivitas fisik atau bermain di luar.',
  'Hindari makan besar 2-3 jam sebelum tidur untuk kualitas tidur yang lebih baik dan mencegah asam lambung naik.'
];

// ===========================
// ENCYCLOPEDIA ARTICLES
// ===========================
const encyclopediaArticles = [
  // NUTRISI
  {
    id: 'art01', category: 'nutrition',
    title: '🌈 Makan Pelangi: Panduan Nutrisi Warna Warni',
    content: 'Prinsip "makan pelangi" menyarankan konsumsi sayuran dan buah dengan beragam warna karena setiap warna mengandung fitokimia berbeda: merah (likopen, anti-kanker), oranye/kuning (beta-karoten, vitamin C), hijau (klorofil, folat, lutein), biru/ungu (antosianin, anti-inflamasi), dan putih (allicin, quercetin). Dengan menggabungkan semua warna dalam piring makan, kamu mendapatkan perlindungan komprehensif dari berbagai penyakit degeneratif. Target: minimal 5 warna berbeda per hari!'
  },
  {
    id: 'art02', category: 'nutrition',
    title: '💧 Tanda-tanda Dehidrasi yang Sering Diabaikan',
    content: 'Haus adalah tanda dehidrasi yang sudah terlambat! Gejala awal yang sering diabaikan: urin berwarna kuning pekat (seharusnya kuning pucat), sakit kepala ringan tanpa sebab, kelelahan dan sulit konsentrasi, kulit kering, dan nyeri otot. Dehidrasi 2% saja sudah menurunkan performa fisik dan kognitif. Cara mudah: cek warna urin — kuning pucat (terhidrasi), kuning tua (minum segera), cokelat (segera cari pertolongan medis). Kebutuhan air bervariasi per individu, rata-rata 2-3 liter per hari termasuk dari makanan.'
  },
  {
    id: 'art03', category: 'nutrition',
    title: '🥦 Superfood Lokal Indonesia yang Terjangkau',
    content: 'Indonesia kaya superfood lokal yang tak kalah dengan makanan impor mahal. Tempe: sumber protein nabati lengkap, mengandung probiotik alami, vitamin B12, dan prebiotik untuk kesehatan usus. Bayam: kaya zat besi, vitamin K, dan folat. Ubi jalar: beta-karoten tinggi, serat, dan indeks glikemik rendah. Pisang: potasium untuk jantung, serotonin alami untuk mood. Kunyit: kurkumin sebagai anti-inflamasi kuat setara ibuprofen. Semua ini mudah didapat dengan harga terjangkau di pasar tradisional!'
  },
  {
    id: 'art04', category: 'nutrition',
    title: '⚠️ Bahaya Gula Tersembunyi dalam Makanan Sehari-hari',
    content: 'WHO merekomendasikan asupan gula tambahan maksimal 25 gram (6 sendok teh) per hari. Masalahnya, gula bersembunyi di banyak produk: satu kaleng minuman ringan = 35 gram gula, satu sajian sereal sarapan = 12-18 gram, saus tomat 1 sdm = 4 gram, roti tawar 2 lembar = 6-8 gram. Total bisa mencapai 50-80 gram sebelum makan siang! Konsumsi gula berlebih dikaitkan dengan obesitas, diabetes tipe 2, penyakit jantung, kerusakan gigi, dan bahkan gangguan mood. Tips: baca label, cari kata-kata: sukrosa, fruktosa, sirup jagung, maltosa, dekstrosa — semua adalah gula.'
  },

  // FISIK
  {
    id: 'art05', category: 'physical',
    title: '🏋️ Cara Mulai Olahraga Bagi Pemula Tanpa Cedera',
    content: 'Kesalahan terbesar pemula: langsung olahraga keras dan akhirnya cedera atau menyerah. Panduan aman: Minggu 1-2: jalan cepat 20-30 menit, 3x seminggu. Minggu 3-4: tambah satu sesi dan mulai jogging ringan. Bulan 2: tambah latihan kekuatan dasar (push-up dinding, squat, plank). Selalu lakukan pemanasan 5-10 menit dan pendinginan 5 menit. Investasi terbaik: sepatu lari yang tepat untuk mencegah nyeri lutut. Ingat: progressive overload — tingkatkan intensitas maksimal 10% per minggu!'
  },
  {
    id: 'art06', category: 'physical',
    title: '🧘 Yoga vs Pilates: Mana yang Cocok Untukmu?',
    content: 'Yoga dan Pilates sama-sama berguna tapi fokusnya berbeda. Yoga berasal dari tradisi Hindu kuno, menggabungkan postur (asana), pernapasan (pranayama), dan meditasi. Manfaat: fleksibilitas, keseimbangan, kesehatan mental, dan spiritual. Pilates diciptakan Joseph Pilates di awal 1900an, fokus pada penguatan otot inti (core), stabilitas tulang belakang, dan alignment tubuh. Pilates lebih terstruktur dan repetitif. Pilih Yoga jika: ingin meditasi dan fleksibilitas. Pilih Pilates jika: nyeri punggung, pemulihan cedera, atau ingin core kuat. Keduanya bisa dilakukan bersamaan!'
  },
  {
    id: 'art07', category: 'physical',
    title: '🚴 Bersepeda: Olahraga Low-Impact dengan Manfaat Tinggi',
    content: 'Bersepeda adalah olahraga sempurna untuk semua usia karena low-impact (tidak membebani sendi), mudah dilakukan, dan manfaatnya luar biasa. Manfaat ilmiah: meningkatkan kapasitas kardiovaskular (VO2 max), membakar 400-600 kalori/jam, menguatkan otot kaki dan bokong tanpa tekanan berlebih pada lutut, meningkatkan keseimbangan dan koordinasi, serta mengurangi risiko diabetes tipe 2 hingga 40%. Tips memulai: mulai 20-30 menit 3x seminggu, gunakan helm selalu, dan sesuaikan tinggi sadel dengan tinggi badan.'
  },
  {
    id: 'art08', category: 'physical',
    title: '💪 Latihan di Rumah Tanpa Alat: Program 4 Minggu',
    content: 'Tidak punya gym? Tidak masalah! Latihan bodyweight bisa sangat efektif. Program 4 minggu: Minggu 1-2: 3 set push-up (10 rep), 3 set squat (15 rep), plank 30 detik, 3 set lunges (10 per kaki). Minggu 3-4: Tingkatkan: push-up 15 rep, squat 20 rep, plank 45-60 detik, tambah mountain climber 30 detik. Istirahat 60 detik antar set. Lakukan 3-4x seminggu. Tambahkan cardio sederhana: jumping jacks, high knees, atau lompat tali 15 menit. Konsistensi adalah kunci — mulai kecil, naik perlahan.'
  },

  // MENTAL
  {
    id: 'art09', category: 'mental',
    title: '😴 Panduan Tidur Berkualitas: Science-Based Tips',
    content: 'Kualitas tidur sama pentingnya dengan kuantitas. Tips berbasis riset: 1) Konsistensi: tidur dan bangun jam yang sama setiap hari termasuk akhir pekan (menjaga ritme sirkadian). 2) Gelap: gunakan tirai blackout atau eye mask — kegelapan merangsang melatonin. 3) Dingin: suhu kamar 18-22°C optimal untuk tidur (tubuh perlu mendinginkan inti untuk masuk tidur). 4) No caffeine 6 jam sebelum tidur — kafein punya half-life 5-7 jam. 5) Wind-down routine: aktivitas menenangkan 30-60 menit sebelum tidur (baca buku, mandi air hangat). 6) Hindari alkohol — meski terasa mengantuk, alkohol merusak siklus REM sleep.'
  },
  {
    id: 'art10', category: 'mental',
    title: '🧠 Mengelola Stres: Strategi yang Terbukti Efektif',
    content: 'Stres kronis meningkatkan kortisol, yang jika berkepanjangan merusak memori (hippocampus), sistem imun, dan jantung. Strategi efektif berbasis bukti: 1) Olahraga aerobik — membakar kortisol dan adrenalin secara literal. 2) Mindfulness meditasi — mengurangi aktivitas amigdala dalam 8 minggu. 3) Journaling — menulis stres keluar dari kepala mengurangi ruminasi. 4) Koneksi sosial — berbagi dengan orang yang dipercaya terbukti melepas oksitosin yang meredakan stres. 5) Batasi berita/media sosial — terlalu banyak informasi negatif adalah stresor modern. 6) Belajar berkata "tidak" untuk menjaga boundaries.'
  },
  {
    id: 'art11', category: 'mental',
    title: '🌈 Kenali Gejala Gangguan Kecemasan Lebih Dini',
    content: 'Kecemasan adalah respons normal, tapi menjadi gangguan ketika berlebihan dan mengganggu fungsi sehari-hari. Tanda-tanda: rasa khawatir berlebih yang sulit dikontrol, gelisah dan tegang, mudah lelah, sulit konsentrasi, iritabilitas, nyeri otot, dan gangguan tidur. Jika berlangsung >6 bulan, bisa jadi Generalized Anxiety Disorder (GAD). Langkah pertama: sadari dan terima bahwa kamu sedang tidak baik-baik saja. Cari bantuan dari psikolog atau psikiater — ini bukan kelemahan. Terapi CBT (Cognitive Behavioral Therapy) adalah gold standard untuk kecemasan.'
  },
  {
    id: 'art12', category: 'mental',
    title: '🤝 Pentingnya Koneksi Sosial untuk Kesehatan',
    content: 'Penelitian Harvard selama 80 tahun menemukan bahwa kualitas hubungan sosial adalah prediktor kesehatan dan kebahagiaan terkuat — lebih kuat dari kekayaan, ketenaran, atau IQ. Kesepian kronis setara dengan merokok 15 batang per hari dalam hal dampak kesehatannya. Koneksi sosial meningkatkan: umur panjang (29%), kekebalan tubuh, pemulihan dari penyakit, dan kebahagiaan subjektif. Cara meningkatkan: investasikan waktu untuk hubungan yang bermakna, bergabung komunitas dengan minat yang sama, jadwalkan momen bersama orang yang kamu sayangi.'
  },

  // KEBERSIHAN
  {
    id: 'art13', category: 'hygiene',
    title: '🦠 Cara Mencuci Tangan yang Benar (WHO 7 Langkah)',
    content: 'Mencuci tangan dengan benar adalah intervensi kesehatan paling cost-effective sepanjang sejarah. 7 langkah WHO: 1) Basahi tangan dan tuangkan sabun. 2) Gosok telapak tangan bersamaan. 3) Gosok punggung tangan dengan jari saling bertautan. 4) Gosok sela-sela jari (telapak ke telapak). 5) Gosok punggung jari dengan mencengkram. 6) Gosok jempol memutar. 7) Gosok ujung jari memutar di telapak, bilas. Total waktu: minimal 20 detik. Kapan wajib: sebelum makan, menyiapkan makanan, setelah toilet, batuk/bersin, menyentuh sampah.'
  },
  {
    id: 'art14', category: 'hygiene',
    title: '🦟 Pencegahan Demam Berdarah (DBD): Panduan Lengkap',
    content: 'DBD adalah penyakit endemis Indonesia dengan 100-150 ribu kasus per tahun. Aedes aegypti aktif menggigit siang hari (pukul 8-12 dan 16-18). Pencegahan 3M Plus: Menguras tempat penampungan air minimal 1 minggu sekali, Menutup tempat penampungan air rapat-rapat, Mendaur ulang/menyingkirkan barang bekas yang bisa menampung air. Plus: gunakan lotion anti-nyamuk, pasang kawat kasa, gunakan kelambu, pelihara ikan pemangsa jentik. Kenali gejala: demam mendadak tinggi 2-7 hari, bintik merah, nyeri sendi — segera ke dokter!'
  },
  {
    id: 'art15', category: 'hygiene',
    title: '🏠 Kebersihan Rumah: Jadwal Pembersihan yang Efektif',
    content: 'Rumah yang bersih bukan hanya soal estetika — ini tentang kesehatan. Jadwal pembersihan berbasis sains: Harian: cuci piring, sapu/vakum lantai, bersihkan permukaan dapur dan kamar mandi. Mingguan: pel lantai, ganti sprei dan handuk, bersihkan toilet dan wastafel dalam, vakum furniture. Bulanan: bersihkan kulkas, oven, microwave, lap debu di furniture tinggi dan sudut-sudut tersembunyi. 3-6 bulanan: bersihkan AC/kipas angin (sarang tungau dan jamur), cuci gorden. Fokus khusus: dapur (mencegah kontaminasi makanan) dan kamar mandi (mencegah jamur dan bakteri).'
  },
  {
    id: 'art16', category: 'hygiene',
    title: '🚭 Dampak Rokok pada Kesehatan dan Cara Berhenti',
    content: 'Rokok membunuh lebih dari 8 juta orang per tahun di seluruh dunia, 1 juta di antaranya dari paparan asap rokok orang lain. Dampak jangka pendek: napas berbau, kulit pucat, energi turun, batuk kronis. Jangka panjang: kanker paru (90% disebabkan rokok), PPOK, penyakit jantung, stroke, disfungsi ereksi. Cara berhenti: 1) Tentukan tanggal berhenti. 2) Identifikasi pemicu (stres, minum kopi, teman perokok). 3) Cari pengganti: olahraga, kunyah permen karet, minum air. 4) Gunakan NRT (nicotine replacement therapy) jika perlu. 5) Minta dukungan keluarga/teman. 6) Konsultasikan ke dokter untuk resep obat jika dibutuhkan.'
  }
];

// ===========================
// Q&A KNOWLEDGE BASE
// ===========================
const qaKnowledgeBase = [
  // Nutrisi
  {
    keywords: ['makan sehat', 'makanan sehat', 'diet sehat', 'gizi'],
    answer: '🥗 **Makan Sehat Itu Mudah!**\n\nKunci makan sehat: \n✅ **½ piring** sayur dan buah berwarna-warni\n✅ **¼ piring** protein (ikan, ayam tanpa kulit, tempe, tahu)\n✅ **¼ piring** karbohidrat kompleks (nasi merah, oat, ubi)\n✅ Minum air putih 8 gelas/hari\n✅ Batasi gula, garam, dan lemak jenuh\n\nIngat: tidak ada makanan yang "super buruk" asal porsinya tepat. Konsistensi lebih penting daripada kesempurnaan!'
  },
  {
    keywords: ['turun berat badan', 'diet', 'langsing', 'gemuk', 'obesitas'],
    answer: '⚖️ **Cara Menurunkan Berat Badan yang Sehat**\n\nRumus dasar: kalori masuk < kalori keluar. Tapi caranya penting!\n\n🍽️ Kurangi 300-500 kalori/hari (bukan crash diet)\n🏃 Olahraga 150 menit/minggu\n💤 Tidur 7-9 jam (kurang tidur = hormon lapar meningkat)\n🥗 Perbanyak protein dan serat (bikin kenyang lebih lama)\n\n**Hindari:** diet ekstrem, skip makan, atau minuman pelangsing instan. Target realistis: 0.5-1 kg/minggu. Konsultasikan dengan ahli gizi untuk program personal!'
  },
  {
    keywords: ['vitamin', 'suplemen', 'multivitamin'],
    answer: '💊 **Perlukah Suplemen Vitamin?**\n\nIdeally, nutrisi dari makanan LEBIH baik dari suplemen karena:\n- Punya bioavailability lebih tinggi\n- Mengandung fiber, fitokimia, dan senyawa sinergis\n\n**Kapan suplemen mungkin diperlukan:**\n🌞 Vitamin D: jika jarang kena matahari\n🫀 Omega-3: jika jarang makan ikan\n🩸 Zat besi: untuk wanita hamil/menyusui\n🌿 B12: untuk vegetarian/vegan ketat\n\nKonsultasikan dengan dokter sebelum konsumsi suplemen — dosis berlebihan juga bisa berbahaya!'
  },
  {
    keywords: ['air putih', 'minum', 'hidrasi', 'dehidrasi'],
    answer: '💧 **Panduan Hidrasi yang Benar**\n\n**Berapa banyak?** Umumnya 8 gelas (2 liter) per hari, tapi kebutuhan bervariasi berdasarkan:\n- Berat badan dan aktivitas fisik\n- Cuaca dan suhu lingkungan\n- Kondisi kesehatan\n\n**Cek hidrasi:** warna urin kuning pucat = cukup terhidrasi\n\n**Tips:** Mulai hari dengan 1 gelas air, minum sebelum haus, bawa botol minum ke mana-mana, makan buah banyak air (semangka, mentimun, jeruk).'
  },

  // Olahraga
  {
    keywords: ['olahraga', 'gym', 'latihan', 'fitness', 'workout'],
    answer: '💪 **Panduan Olahraga untuk Pemula**\n\n**Rekomendasi WHO:** 150-300 menit aerobik sedang + 2 sesi latihan kekuatan per minggu\n\n**Mulai perlahan:**\n1️⃣ Minggu 1-2: Jalan cepat 20 menit, 3x/minggu\n2️⃣ Minggu 3-4: Tambah jogging ringan\n3️⃣ Bulan 2+: Tambah latihan kekuatan\n\n**Tips penting:**\n- Selalu pemanasan dan pendinginan\n- Tingkatkan intensitas max 10%/minggu\n- Istirahat cukup antar sesi\n- Pilih aktivitas yang kamu suka!'
  },
  {
    keywords: ['lari', 'jogging', 'berlari'],
    answer: '🏃 **Tips Lari yang Aman dan Efektif**\n\nLari adalah olahraga murah meriah dengan manfaat luar biasa!\n\n**Untuk pemula (C25K - Couch to 5K):**\n- Minggu 1: 1 menit lari, 2 menit jalan, ulangi 8x\n- Naikkan rasio setiap minggu\n\n**Tips mencegah cedera:**\n👟 Sepatu lari yang tepat sangat penting!\n🌡️ Pemanasan dinamis sebelum, stretching statis sesudah\n💧 Minum air sebelum, selama, sesudah\n🛌 Istirahatlah 1-2 hari antar sesi\n\nDetak jantung optimal lari ringan: 50-70% detak maksimal (220-usia)'
  },

  // Tidur
  {
    keywords: ['tidur', 'insomnia', 'susah tidur', 'begadang'],
    answer: '😴 **Solusi Susah Tidur (Insomnia)**\n\n**Hygiene tidur yang baik:**\n🌙 Tidur dan bangun jam sama setiap hari\n🌡️ Kamar gelap, sejuk (18-22°C), tenang\n📵 Matikan layar 1 jam sebelum tidur\n☕ Hindari kafein setelah jam 2 siang\n🛁 Mandi air hangat 1-2 jam sebelum tidur\n\n**Teknik relaksasi:**\n- Pernapasan 4-7-8 (tarik 4 detik, tahan 7 detik, buang 8 detik)\n- Body scan meditation\n- Progressive muscle relaxation\n\nJika insomnia > 3 bulan, konsultasikan dengan dokter karena mungkin ada faktor medis.'
  },
  {
    keywords: ['stres', 'cemas', 'anxious', 'khawatir', 'galau', 'panik'],
    answer: '🧘 **Mengatasi Stres dan Kecemasan**\n\n**Teknik cepat (saat stres akut):**\n1. Tarik napas dalam perlahan (4-7-8 technique)\n2. Grounding 5-4-3-2-1: nama 5 benda yang kamu lihat, 4 yang bisa disentuh, 3 suara, 2 aroma, 1 rasa\n3. Berjalan kaki singkat\n\n**Jangka panjang:**\n🧘 Meditasi 10 menit/hari\n🏃 Olahraga rutin (membakar kortisol)\n📓 Journaling\n🤝 Cerita ke orang yang dipercaya\n\n**Kapan ke profesional:** jika stres mengganggu pekerjaan/hubungan, berlangsung > 2 minggu, atau ada pikiran menyakiti diri sendiri.'
  },

  // Penyakit
  {
    keywords: ['demam', 'panas', 'fever'],
    answer: '🌡️ **Penanganan Demam**\n\n**Definisi:** suhu > 37.5°C (aksilar) atau > 38°C (rektal/oral)\n\n**Pertolongan pertama:**\n💧 Banyak minum air\n🛌 Istirahat cukup\n🧊 Kompres hangat (bukan dingin!) di dahi/ketiak\n💊 Parasetamol sesuai dosis\n\n**Segera ke dokter jika:**\n🚨 Suhu > 39°C pada dewasa\n🚨 Demam > 3 hari\n🚨 Disertai bintik merah, penurunan kesadaran, atau sesak napas\n🚨 Bayi < 3 bulan dengan suhu > 38°C\n\nJangan diberi antibiotik tanpa resep dokter!'
  },
  {
    keywords: ['flu', 'pilek', 'batuk', 'common cold'],
    answer: '🤧 **Mengatasi Flu dan Pilek**\n\nFlu disebabkan virus (influenza) — TIDAK perlu antibiotik!\n\n**Penanganan:**\n💧 Banyak minum cairan hangat (air, teh jahe, kaldu)\n🍊 Vitamin C dari buah segar\n🛌 Istirahat total 1-2 hari\n💊 Parasetamol untuk demam/nyeri\n🍯 Madu + lemon untuk sakit tenggorokan\n🧼 Cuci tangan untuk cegah penularan\n\n**Ke dokter jika:** demam > 39°C, sesak napas, batuk berdarah, atau gejala tidak membaik dalam 10 hari.\n\nPencegahan: vaksin flu tahunan sangat direkomendasikan!'
  },
  {
    keywords: ['hipertensi', 'tekanan darah', 'darah tinggi'],
    answer: '❤️ **Hipertensi: Penyakit Diam yang Berbahaya**\n\n**Tekanan darah normal:** < 120/80 mmHg\n**Hipertensi:** ≥ 130/80 mmHg (AHA 2017)\n\n**Gaya hidup untuk menurunkan tekanan darah:**\n🧂 Batasi garam < 5 gram/hari (1 sdt)\n🥗 DASH diet (sayur, buah, produk susu rendah lemak)\n🏃 Olahraga 30 menit, 5x/minggu\n🚭 Berhenti merokok\n🍺 Batasi alkohol\n😤 Kelola stres\n⚖️ Jaga berat badan ideal\n\nHipertensi sering tanpa gejala — cek tekanan darah rutin sangat penting!'
  },
  {
    keywords: ['diabetes', 'gula darah', 'kencing manis'],
    answer: '🩸 **Memahami Diabetes**\n\n**Gula darah normal:** puasa < 100 mg/dL, 2 jam setelah makan < 140 mg/dL\n\n**Gejala diabetes:** sering haus, sering kencing, luka lambat sembuh, penglihatan kabur, kelelahan\n\n**Pencegahan diabetes tipe 2:**\n⚖️ Jaga berat badan ideal\n🥦 Diet rendah gula dan karbohidrat olahan\n🏃 Olahraga rutin (meningkatkan sensitivitas insulin)\n🚭 Hindari merokok\n💊 Konsumsi serat tinggi\n\nJika didiagnosis diabetes, jangan panik — dengan manajemen gaya hidup dan obat yang tepat, kualitas hidup tetap bisa sangat baik!'
  },

  // Kesehatan Mental
  {
    keywords: ['depresi', 'sedih berkepanjangan', 'tidak bahagia', 'murung'],
    answer: '💙 **Tentang Depresi**\n\nDepresi bukan kelemahan karakter — ini kondisi medis yang bisa diobati!\n\n**Gejala utama (jika ≥ 2 minggu):**\n- Sedih/kosong hampir setiap hari\n- Kehilangan minat pada hal yang biasa disukai\n- Perubahan nafsu makan/tidur\n- Kelelahan, sulit konsentrasi\n- Rasa tidak berharga\n\n**Langkah pertama:**\n💬 Cerita ke orang yang dipercaya\n🤝 Cari bantuan profesional (psikolog/psikiater)\n🏃 Mulai bergerak, walau kecil\n☀️ Paparan sinar matahari\n\n**Into The Light Indonesia (konseling):** 119 ext 8'
  },
  {
    keywords: ['burnout', 'kelelahan kerja', 'exhausted', 'lelah mental'],
    answer: '🔥 **Mengenali dan Mengatasi Burnout**\n\n**Tanda burnout:** kelelahan mendalam, sinis terhadap pekerjaan, merasa tidak efektif.\n\n**Cara recovery:**\n🛌 Prioritaskan istirahat — izin sakit jika perlu\n📵 Digital detox: kurangi layar dan notifikasi\n🎨 Lakukan hobi yang memberi energi\n🤝 Reconnect dengan orang-orang yang suportif\n🚶 Jalan-jalan di alam (nature therapy terbukti efektif)\n📋 Review ulang beban kerja dan belajar berkata "tidak"\n\n**Pencegahan:** tetapkan boundaries jelas antara kerja dan istirahat, jaga ritual me-time, kenali tanda-tanda awal kelelahan.'
  },

  // Default fallback akan dihandle di JS
];

const quickQuestions = [
  '🥗 Apa itu pola makan sehat?',
  '💪 Berapa lama olahraga yang ideal?',
  '😴 Bagaimana cara tidur lebih nyenyak?',
  '🧘 Cara mengatasi stres sehari-hari?',
  '💧 Berapa banyak air yang harus diminum?',
  '🤧 Cara mengatasi flu tanpa antibiotik?',
  '❤️ Bagaimana mencegah hipertensi?',
  '🔥 Apa itu burnout dan cara mengatasinya?'
];
