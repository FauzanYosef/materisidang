import type { Chapter, FlatSlide, SlideContent } from "@/types/presentation";

/* ------------------------------------------------------------------
 * Seluruh isi materi disimpan statis di sini.
 * Satu objek = satu slide. Satu slide = satu topik utama.
 * ------------------------------------------------------------------ */

export const chapters: Chapter[] = [
  /* ============================ BAB 01 ============================ */
  {
    id: "bab-01",
    number: "01",
    title: "Pengantar Persidangan",
    level: "Dasar",
    summary: "Pengertian, tujuan, prinsip, dan kedudukan persidangan dalam kehidupan organisasi HmI.",
    slides: [
      {
        type: "chapterCover",
        title: "Pengantar Persidangan",
        summary: "Memahami mengapa forum persidangan menjadi jantung pengambilan keputusan organisasi.",
        topics: ["Pengertian", "Tujuan & fungsi", "Prinsip", "Sidang di HmI"],
      },
      {
        type: "statement",
        kicker: "Pengertian",
        title: "Apa itu persidangan?",
        icon: "landmark",
        statement:
          "Persidangan adalah forum resmi organisasi untuk membahas dan memutuskan persoalan bersama secara musyawarah, berdasarkan tata tertib yang disepakati peserta.",
        points: ["Resmi dan terjadwal", "Diikuti peserta yang berhak", "Dipimpin pimpinan sidang", "Menghasilkan keputusan yang mengikat"],
        note: "Kata kuncinya: forum, aturan, dan keputusan bersama.",
      },
      {
        type: "points",
        kicker: "Tujuan & Fungsi",
        title: "Untuk apa sidang diadakan?",
        columns: 3,
        points: [
          { icon: "scale", title: "Mengambil keputusan", text: "Menetapkan sikap dan kebijakan organisasi secara bersama." },
          { icon: "search", title: "Evaluasi", text: "Menilai kinerja pengurus melalui laporan pertanggungjawaban." },
          { icon: "compass", title: "Arah gerak", text: "Menyusun program kerja, garis kebijakan, dan rekomendasi." },
          { icon: "crown", title: "Regenerasi", text: "Memilih ketua umum dan formatur kepengurusan baru." },
          { icon: "shield", title: "Legitimasi", text: "Memberi dasar sah bagi setiap keputusan organisasi." },
          { icon: "brain", title: "Kaderisasi", text: "Melatih kader berpikir kritis, berargumen, dan berdemokrasi." },
        ],
      },
      {
        type: "points",
        kicker: "Prinsip",
        title: "Prinsip-prinsip persidangan",
        columns: 3,
        points: [
          { icon: "handshake", title: "Musyawarah", text: "Keputusan diupayakan melalui mufakat sebelum pemungutan suara." },
          { icon: "users", title: "Kesetaraan", text: "Setiap peserta penuh memiliki hak bicara dan hak suara yang sama." },
          { icon: "scroll", title: "Taat aturan", text: "Seluruh jalannya sidang tunduk pada tata tertib yang disahkan." },
          { icon: "eye", title: "Keterbukaan", text: "Proses dan hasil sidang dapat diikuti dan dipertanggungjawabkan." },
          { icon: "badge", title: "Tanggung jawab", text: "Keputusan forum mengikat dan wajib dijalankan bersama." },
          { icon: "heart", title: "Akhlak", text: "Perbedaan disampaikan dengan santun dan adab yang Islami." },
        ],
      },
      {
        type: "twoColumn",
        kicker: "Konteks HmI",
        title: "Persidangan dalam kehidupan HmI",
        lead: "Setiap jenjang struktur HmI memiliki forum tertinggi yang diatur dalam AD/ART dan pedoman organisasi.",
        theoryTitle: "Forum di setiap jenjang",
        theory: [
          "Kongres — forum tertinggi di tingkat Pengurus Besar.",
          "Musyawarah Daerah — forum tertinggi di tingkat Badko.",
          "Konferensi Cabang — forum tertinggi di tingkat cabang.",
          "Rapat Anggota Komisariat — forum tertinggi di tingkat komisariat.",
          "Rapat harian dan pleno pengurus — forum rutin kepengurusan.",
        ],
        practiceTitle: "Contoh praktik",
        practice: [
          "RAK Komisariat membahas laporan pertanggungjawaban pengurus.",
          "Peserta membentuk komisi untuk merumuskan program kerja.",
          "Forum memilih ketua umum dan formatur yang baru.",
        ],
        practiceNote: "Rincian forum mengikuti AD/ART dan pedoman HmI yang berlaku.",
      },
    ],
  },

  /* ============================ BAB 02 ============================ */
  {
    id: "bab-02",
    number: "02",
    title: "Perangkat Persidangan",
    level: "Dasar",
    summary: "Pimpinan sidang, peserta, notulis, peninjau, hak dan kewajiban, serta kelengkapan sidang.",
    slides: [
      {
        type: "chapterCover",
        title: "Perangkat Persidangan",
        summary: "Siapa saja yang terlibat dalam sidang, apa perannya, dan apa yang harus disiapkan.",
        topics: ["Pimpinan sidang", "Peserta", "Notulis", "Peninjau", "Hak & kewajiban", "Kelengkapan"],
      },
      {
        type: "structure",
        kicker: "Struktur",
        title: "Susunan perangkat sidang",
        head: { title: "Pimpinan Sidang", text: "Presidium yang memimpin dan mengendalikan jalannya sidang." },
        side: [
          { title: "Notulis / Sekretaris Sidang", text: "Mencatat jalannya sidang dan menyusun berita acara." },
          { title: "Steering Committee", text: "Menyiapkan draf tata tertib, agenda, dan materi sidang." },
        ],
        base: [
          { title: "Peserta Penuh", text: "Utusan resmi yang membawa mandat.", rights: "Hak bicara + hak suara" },
          { title: "Peserta Peninjau", text: "Anggota yang hadir untuk mengikuti sidang.", rights: "Hak bicara terbatas" },
          { title: "Undangan", text: "Tamu, senior, atau pihak yang diundang.", rights: "Bicara bila dipersilakan" },
        ],
      },
      {
        type: "points",
        kicker: "Meja Pimpinan",
        title: "Pimpinan sidang dan notulis",
        columns: 2,
        points: [
          { icon: "gavel", title: "Pimpinan sidang", text: "Umumnya berbentuk presidium (ketua, sekretaris, anggota) yang dipilih oleh dan dari peserta sesuai tata tertib." },
          { icon: "listChecks", title: "Tugas pimpinan", text: "Membuka dan menutup sidang, mengatur giliran bicara, menjaga tata tertib, serta merumuskan dan mengesahkan keputusan." },
          { icon: "notebook", title: "Notulis", text: "Mencatat pokok pembicaraan, usulan, interupsi, dan hasil keputusan secara cermat dan netral." },
          { icon: "file", title: "Hasil kerja notulis", text: "Notulensi dan berita acara yang ditandatangani pimpinan sidang sebagai dokumen resmi." },
        ],
      },
      {
        type: "points",
        kicker: "Peserta",
        title: "Peserta, peninjau, dan undangan",
        columns: 3,
        points: [
          { icon: "userCheck", title: "Peserta penuh", text: "Utusan yang membawa surat mandat. Berhak bicara, memberi suara, memilih, dan dipilih." },
          { icon: "eye", title: "Peserta peninjau", text: "Anggota yang mengikuti sidang. Dapat berbicara bila diizinkan pimpinan, tanpa hak suara." },
          { icon: "userPlus", title: "Undangan", text: "Pihak yang diundang secara khusus. Berbicara hanya bila dipersilakan pimpinan sidang." },
        ],
      },
      {
        type: "twoColumn",
        kicker: "Hak & Kewajiban",
        title: "Hak dan kewajiban peserta",
        theoryTitle: "Hak peserta",
        theory: [
          "Menyampaikan pendapat, usul, dan interupsi.",
          "Memberikan suara (khusus peserta penuh).",
          "Memilih dan dipilih sesuai ketentuan.",
          "Memperoleh materi dan informasi sidang.",
        ],
        practiceTitle: "Kewajiban peserta",
        practice: [
          "Hadir tepat waktu dan mengisi daftar hadir.",
          "Mematuhi tata tertib dan keputusan pimpinan.",
          "Menjaga ketertiban dan menghormati peserta lain.",
          "Berbicara hanya setelah dipersilakan.",
        ],
      },
      {
        type: "points",
        kicker: "Kelengkapan",
        title: "Kelengkapan persidangan",
        columns: 3,
        points: [
          { icon: "scroll", title: "Tata tertib", text: "Aturan main sidang yang dibahas dan disahkan forum." },
          { icon: "calendar", title: "Agenda", text: "Susunan acara dan jadwal pembahasan." },
          { icon: "clipboardList", title: "Daftar hadir", text: "Dasar pemeriksaan quorum dan hak suara." },
          { icon: "file", title: "Surat mandat", text: "Bukti sah utusan sebagai peserta penuh." },
          { icon: "archive", title: "Draf materi", text: "LPJ, rancangan program, dan rancangan keputusan." },
          { icon: "gavel", title: "Palu sidang", text: "Simbol kewenangan pimpinan mengesahkan keputusan." },
        ],
      },
    ],
  },

  /* ============================ BAB 03 ============================ */
  {
    id: "bab-03",
    number: "03",
    title: "Jenis dan Bentuk Persidangan",
    level: "Dasar",
    summary: "Sidang pleno, komisi, paripurna, istimewa, dan formatur beserta perbedaannya.",
    slides: [
      {
        type: "chapterCover",
        title: "Jenis dan Bentuk Persidangan",
        summary: "Setiap jenis sidang punya peserta, fungsi, dan hasil yang berbeda.",
        topics: ["Pleno", "Komisi", "Paripurna", "Istimewa", "Formatur"],
      },
      {
        type: "points",
        kicker: "Lima Jenis Sidang",
        title: "Mengenal jenis persidangan",
        columns: 3,
        points: [
          { icon: "users", title: "Sidang pleno", text: "Dihadiri seluruh peserta untuk membahas dan mengesahkan hal-hal pokok." },
          { icon: "split", title: "Sidang komisi", text: "Kelompok peserta membahas satu materi secara mendalam, misalnya komisi organisasi atau program." },
          { icon: "landmark", title: "Sidang paripurna", text: "Sidang lengkap untuk mengesahkan hasil komisi dan menetapkan keputusan akhir forum." },
          { icon: "zap", title: "Sidang istimewa", text: "Diadakan di luar jadwal untuk persoalan mendesak atau luar biasa." },
          { icon: "network", title: "Sidang formatur", text: "Ketua terpilih bersama anggota formatur menyusun struktur kepengurusan." },
        ],
      },
      {
        type: "table",
        kicker: "Perbandingan",
        title: "Perbedaan setiap jenis sidang",
        columns: ["Jenis", "Peserta", "Fungsi utama", "Contoh di HmI"],
        rows: [
          ["Pleno", "Seluruh peserta", "Membahas & mengesahkan hal pokok", "Pengesahan tata tertib Konfercab"],
          ["Komisi", "Sebagian peserta", "Pembahasan mendalam per materi", "Komisi program kerja"],
          ["Paripurna", "Seluruh peserta", "Mengesahkan hasil komisi", "Pengesahan rekomendasi"],
          ["Istimewa", "Sesuai ketentuan", "Menyelesaikan hal mendesak", "Pergantian antarwaktu"],
          ["Formatur", "Tim formatur", "Menyusun kepengurusan", "Penyusunan struktur pengurus"],
        ],
      },
      {
        type: "flow",
        kicker: "Alur Antarsidang",
        title: "Bagaimana jenis sidang saling terhubung",
        nodes: [
          { title: "Pleno", text: "Tata tertib dan agenda disahkan." },
          { title: "Komisi", text: "Materi dibahas per kelompok." },
          { title: "Paripurna", text: "Hasil komisi disahkan forum." },
          { title: "Formatur", text: "Kepengurusan baru disusun." },
        ],
        exampleTitle: "Contoh",
        example: "Dalam Konferensi Cabang, pleno mengesahkan tata tertib, komisi merumuskan program, paripurna mengesahkan hasilnya, lalu formatur menyusun pengurus.",
      },
    ],
  },

  /* ============================ BAB 04 ============================ */
  {
    id: "bab-04",
    number: "04",
    title: "Mekanisme Persidangan",
    level: "Menengah",
    summary: "Sembilan tahap dari persiapan hingga penutupan sidang.",
    slides: [
      {
        type: "chapterCover",
        title: "Mekanisme Persidangan",
        summary: "Urutan langkah yang membuat sebuah forum berjalan tertib, sah, dan menghasilkan keputusan.",
        topics: ["Persiapan", "Quorum", "Tata tertib", "Agenda", "Keputusan", "Ketukan palu"],
      },
      {
        type: "timeline",
        kicker: "Alur Persidangan",
        title: "Sembilan tahap persidangan",
        phases: ["Pra-sidang", "Pembukaan & legitimasi forum", "Inti sidang", "Penutup"],
        steps: [
          { title: "Persiapan", text: "Undangan, materi, daftar hadir", phase: 0 },
          { title: "Pembukaan", text: "Dibuka presidium sementara", phase: 1 },
          { title: "Quorum", text: "Memeriksa peserta yang hadir", phase: 1 },
          { title: "Tata tertib", text: "Membahas dan mengesahkan tatib", phase: 1 },
          { title: "Pimpinan", text: "Memilih presidium sidang tetap", phase: 1 },
          { title: "Agenda", text: "Mengesahkan acara sidang", phase: 1 },
          { title: "Pembahasan", text: "Membahas materi per agenda", phase: 2 },
          { title: "Keputusan", text: "Merumuskan dan menetapkan hasil", phase: 2 },
          { title: "Penutupan", text: "Keputusan final ditetapkan (palu 3×)", phase: 3 },
        ],
        note: "Sidang yang tidak quorum tidak dapat mengambil keputusan yang sah.",
      },
      {
        type: "steps",
        kicker: "Tahap 1–3",
        title: "Persiapan, pembukaan, dan quorum",
        startAt: 1,
        steps: [
          { title: "Persiapan", text: "Panitia dan Steering Committee menyiapkan undangan, draf tata tertib, agenda, materi, dan daftar hadir." },
          { title: "Pembukaan", text: "Sidang dibuka oleh presidium sementara dengan basmalah dan tiga ketukan palu." },
          { title: "Pemeriksaan quorum", text: "Jumlah peserta penuh dihitung. Bila belum quorum, sidang diskors sesuai ketentuan tata tertib." },
        ],
      },
      {
        type: "steps",
        kicker: "Tahap 4–6",
        title: "Tata tertib, pimpinan, dan agenda",
        startAt: 4,
        steps: [
          { title: "Pembacaan tata tertib", text: "Draf tata tertib dibacakan dan dibahas pasal demi pasal, lalu disahkan dengan satu ketukan palu." },
          { title: "Pemilihan pimpinan sidang", text: "Presidium tetap dipilih dari dan oleh peserta, lalu palu diserahterimakan dari presidium sementara (palu 1×)." },
          { title: "Pengesahan agenda", text: "Susunan acara dan jadwal pembahasan disepakati agar sidang terarah." },
        ],
      },
      {
        type: "steps",
        kicker: "Tahap 7–9",
        title: "Pembahasan, keputusan, dan penutupan",
        startAt: 7,
        steps: [
          { title: "Pembahasan materi", text: "Materi dipaparkan, lalu ditanggapi peserta melalui termin bicara yang diatur pimpinan." },
          { title: "Perumusan keputusan", text: "Pendapat dirangkum, rumusan dibacakan, lalu diputuskan melalui mufakat atau pemungutan suara." },
          { title: "Penutupan sidang", text: "Ketetapan dibacakan dan ditetapkan sebagai keputusan final (palu 3×), lalu sidang ditutup dengan hamdalah." },
        ],
      },
      {
        type: "twoColumn",
        kicker: "Praktik",
        title: "Membuka sidang dengan benar",
        theoryTitle: "Langkah membuka sidang",
        theory: [
          "Pastikan peserta duduk tertib dan daftar hadir siap.",
          "Ucapkan salam dan basmalah.",
          "Nyatakan sidang dibuka dengan menyebut nama forumnya.",
          "Ketuk palu 3× (sidang pertama) atau 2× (sidang lanjutan).",
        ],
        practiceTitle: "Contoh kalimat pembuka",
        practice: [
          "“Bismillahirrahmanirrahim. Dengan memohon rida Allah SWT, sidang pleno I Konferensi Cabang kami nyatakan dibuka.”",
          "(Palu diketuk 3×)",
        ],
        practiceNote: "Makna setiap jumlah ketukan dibahas di slide berikutnya.",
      },
      {
        type: "gavel",
        kicker: "Ketukan Palu",
        title: "Arti setiap ketukan palu",
        lead: "Klik “Dengar” untuk membunyikan ketukannya. Bila tata tertib forum mengatur lain, tata tertib yang berlaku.",
        knocks: [
          {
            times: 1,
            title: "Satu kali",
            uses: ["Serah terima pimpinan sidang.", "Pengesahan keputusan.", "Menskors dan mencabut kembali skorsing."],
            example: "“Pasal 4 tata tertib disahkan.” (tok)",
          },
          {
            times: 2,
            title: "Dua kali",
            uses: ["Membuka dan menutup sidang lanjutan.", "Pending dan mencabut kembali pending."],
            example: "“Sidang pleno II kami buka.” (tok, tok)",
          },
          {
            times: 3,
            title: "Tiga kali",
            uses: ["Pembukaan sidang pertama.", "Penetapan keputusan final persidangan."],
            example: "“Konferensi Cabang kami nyatakan dibuka.” (tok, tok, tok)",
          },
          {
            times: 0,
            irregular: true,
            title: "Berkali-kali",
            uses: ["Lebih dari 3 kali, memakai gagang palu: meminta perhatian seluruh peserta atau peringatan keras atas keributan."],
            example: "Lalu: “Mohon perhatian, forum harap tenang.”",
          },
        ],
      },
      {
        type: "gavelTechnique",
        kicker: "Ketukan Palu",
        title: "Cara mengetuk palu sidang",
        height: "10–15 cm",
        angle: "50°–60°",
        steps: [
          "Angkat palu setinggi kurang lebih 10–15 cm dari meja.",
          "Miringkan palu dengan sudut kira-kira 50°–60°.",
          "Ketuk dengan suara yang dapat didengar oleh seluruh orang yang hadir.",
          "Bila situasi memungkinkan, letakkan palu dalam posisi tegak di meja pimpinan.",
          "Untuk menertibkan forum, ketuk berkali-kali dengan gagang palu.",
        ],
      },
      {
        type: "points",
        kicker: "Ketukan Palu",
        title: "Aturan dan etika mengetuk palu",
        columns: 3,
        points: [
          { icon: "gavel", title: "Hanya pimpinan", text: "Palu dipegang dan diketuk oleh pimpinan sidang, bukan peserta atau panitia." },
          { icon: "message", title: "Ucapkan dulu", text: "Bacakan keputusannya dengan jelas, baru ketuk palu setelah kalimat selesai." },
          { icon: "check", title: "Terdengar semua", text: "Ketukan harus dapat didengar oleh seluruh orang yang hadir sebagai tanda sah." },
          { icon: "handshake", title: "Serah terima palu", text: "Presidium sementara menyerahkan palu kepada pimpinan sidang tetap di hadapan forum, ditandai 1× ketukan." },
          { icon: "flag", title: "Posisi palu", text: "Jika situasi memungkinkan, palu diletakkan tegak di meja pimpinan sidang." },
          { icon: "zap", title: "Menertibkan forum", text: "Saat forum ribut, ketuk berkali-kali (lebih dari 3) dengan gagang palu, lalu minta perhatian peserta." },
        ],
      },
    ],
  },

  /* ============================ BAB 05 ============================ */
  {
    id: "bab-05",
    number: "05",
    title: "Istilah dalam Persidangan",
    level: "Menengah",
    summary: "Quorum, skorsing, lobi, deadlock, konsideran, dan istilah penting lainnya.",
    slides: [
      {
        type: "chapterCover",
        title: "Istilah dalam Persidangan",
        summary: "Bahasa forum yang wajib dipahami agar peserta tidak tertinggal jalannya sidang.",
        topics: ["Quorum", "Skorsing", "Pending", "Lobi", "Voting", "Deadlock", "Konsideran"],
      },
      {
        type: "terms",
        kicker: "Kamus Sidang",
        title: "Istilah yang wajib dipahami",
        counter: "1 dari 2",
        terms: [
          { term: "Quorum", icon: "users", definition: "Jumlah minimal peserta yang hadir agar sidang sah dan dapat mengambil keputusan, umumnya ½ + 1 peserta penuh." },
          { term: "Skorsing", icon: "pause", definition: "Waktu rehat sidang untuk keperluan tertentu; peserta tetap di area sidang dan lamanya harus ditentukan." },
          { term: "Pending", icon: "clock", definition: "Penundaan sidang; peserta boleh meninggalkan area sidang, dengan atau tanpa batas waktu yang jelas." },
          { term: "Lobi", icon: "messages", definition: "Jalan kompromi antarpihak yang berbeda pandangan saat musyawarah buntu (deadlock)." },
          { term: "Voting", icon: "vote", definition: "Pengambilan keputusan melalui pemungutan suara ketika musyawarah tidak mencapai mufakat." },
          { term: "Aklamasi", icon: "thumbsUp", definition: "Persetujuan bulat seluruh peserta tanpa pemungutan suara, biasanya untuk calon tunggal." },
        ],
      },
      {
        type: "terms",
        kicker: "Kamus Sidang",
        title: "Istilah yang wajib dipahami",
        counter: "2 dari 2",
        terms: [
          { term: "Walk Out", icon: "logout", definition: "Meninggalkan ruang sidang sebagai bentuk protes atau penolakan terhadap jalannya sidang." },
          { term: "Deadlock", icon: "ban", definition: "Kebuntuan ketika forum tidak mampu mencapai kesepakatan atas suatu pembahasan." },
          { term: "Interupsi", icon: "hand", definition: "Penyampaian pendapat di luar giliran bicara, diajukan melalui pimpinan sidang." },
          { term: "Konsideran", icon: "scroll", definition: "Bagian pertimbangan dalam surat keputusan: menimbang, mengingat, dan memperhatikan." },
          { term: "Berita Acara", icon: "stamp", definition: "Dokumen resmi tentang jalannya dan hasil sidang, ditandatangani pimpinan sidang." },
          { term: "Notulensi", icon: "notebook", definition: "Catatan rinci tentang proses dan isi pembicaraan selama sidang berlangsung." },
        ],
      },
      {
        type: "table",
        kicker: "Skorsing · Pending · Lobi",
        title: "Tiga jeda yang sering tertukar",
        lead: "Ketiganya dipakai saat sidang perlu rehat atau buntu, tetapi aturannya berbeda.",
        columns: ["Aspek", "Skorsing", "Pending", "Lobi"],
        rows: [
          ["Pengertian", "Waktu rehat untuk keperluan tertentu", "Penundaan sidang", "Langkah kompromi antarpihak yang berbeda pandangan"],
          ["Peserta", "Tetap berada di area persidangan", "Boleh meninggalkan area persidangan", "Pihak yang berbeda pandangan berunding"],
          ["Lama waktu", "Harus ditentukan", "Sampai batas waktu tertentu, atau tanpa batas yang jelas", "Selama skorsing atau pending berlangsung"],
          ["Contoh pemakaian", "Mencairkan suasana saat deadlock", "Sidang dilanjutkan esok hari", "Dilakukan saat skorsing atau pending, sesuai kebutuhan"],
          ["Ketukan palu", "1× (skors & cabut)", "2× (pending & cabut)", "Mengikuti skorsing / pending"],
        ],
      },
      {
        type: "document",
        kicker: "Contoh Konsideran",
        title: "Konsideran dalam surat keputusan",
        documentTitle: "Ketetapan Konferensi Cabang tentang Pengesahan Tata Tertib",
        sections: [
          { label: "Menimbang", lines: ["a. bahwa konferensi memerlukan aturan main yang disepakati;", "b. bahwa draf tata tertib telah dibahas dalam sidang pleno."] },
          { label: "Mengingat", lines: ["1. Anggaran Dasar dan Anggaran Rumah Tangga HmI;", "2. Pedoman organisasi yang berlaku."] },
          { label: "Memperhatikan", lines: ["Usulan dan pendapat peserta sidang pleno I."] },
          { label: "Memutuskan", lines: ["Mengesahkan tata tertib Konferensi Cabang sebagaimana terlampir."] },
        ],
        explanation: [
          "Menimbang berisi alasan mengapa keputusan perlu dibuat.",
          "Mengingat berisi dasar hukum atau aturan yang menjadi rujukan.",
          "Memperhatikan berisi masukan forum yang ikut dipertimbangkan.",
          "Memutuskan berisi isi keputusan itu sendiri.",
        ],
      },
    ],
  },

  /* ============================ BAB 06 ============================ */
  {
    id: "bab-06",
    number: "06",
    title: "Interupsi dalam Persidangan",
    level: "Menengah",
    summary: "Delapan jenis interupsi, tingkatannya, serta fungsi dan contoh kalimatnya.",
    slides: [
      {
        type: "chapterCover",
        title: "Interupsi dalam Persidangan",
        summary: "Menyela pembahasan dengan cara yang tepat, beralasan, dan beretika.",
        topics: ["Personal", "Clarification", "Information", "Order", "Justification", "Question", "Privilege", "Explanation"],
      },
      {
        type: "statement",
        kicker: "Pengertian",
        title: "Apa itu interupsi?",
        icon: "hand",
        statement:
          "Interupsi adalah hak seluruh peserta sidang untuk menyela pembahasan yang sedang dikaji, dengan meminta waktu kepada pimpinan sidang untuk menyampaikan argumentasinya.",
        points: [
          "Hak seluruh peserta sidang",
          "Angkat tangan dan sebut jenisnya",
          "Boleh kapan pun selama tidak mengganggu sidang",
        ],
        note: "Bila presidium tidak mampu mengendalikan sidang, SC berwenang mengambil alih atas izin presidium dan/atau peserta sidang.",
      },
      {
        type: "interruptionOverview",
        kicker: "Delapan Jenis Interupsi",
        title: "Interupsi punya jenis dan tujuan",
        rule: "Angkat tangan, ucapkan “Interupsi, Pimpinan!”, lalu sebutkan jenis interupsi yang akan disampaikan.",
        items: [
          { code: "POP", name: "Point of Personal", text: "Keperluan hak pribadi, misalnya izin ke toilet." },
          { code: "POC", name: "Point of Clarification", text: "Mengklarifikasi suatu permasalahan." },
          { code: "POI", name: "Point of Information", text: "Memberikan informasi atas pembahasan." },
          { code: "PO", name: "Point of Order", text: "Menyampaikan pendapat dan mengajukan usulan." },
          { code: "POJ", name: "Point of Justification", text: "Menyetujui suatu pendapat atau usulan." },
          { code: "POQ", name: "Point of Question", text: "Mengajukan suatu pertanyaan." },
          { code: "POPr", name: "Point of Privilege", text: "Argumentasi karena ketersinggungan; kerap disertai walk out." },
          { code: "POE", name: "Point of Explanation", text: "Menjelaskan kembali pernyataan agar tidak disalahpahami." },
        ],
      },
      {
        type: "flow",
        kicker: "Tingkatan Interupsi",
        title: "Clarification › Information › Order",
        lead: "Sebagian interupsi memiliki tingkatan yang berbeda.",
        nodeLabel: "Tingkat",
        nodes: [
          { title: "Point of Clarification", text: "Tingkatannya lebih tinggi dari point of information." },
          { title: "Point of Information", text: "Tingkatannya lebih tinggi dari point of order." },
          { title: "Point of Order", text: "Untuk menyampaikan pendapat dan mengajukan usulan." },
        ],
        exampleTitle: "Artinya",
        example: "Bila beberapa interupsi diajukan bersamaan, pimpinan sidang lazimnya mendahulukan interupsi yang tingkatannya lebih tinggi.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 1 dari 8",
        title: "Point of Personal",
        code: "POP",
        name: "Point of Personal",
        definition: "Interupsi yang disampaikan ketika ada keperluan yang berkaitan dengan hak pribadi peserta.",
        purpose: "Memberi ruang bagi kebutuhan pribadi peserta tanpa mengganggu jalannya sidang.",
        when: "Saat perlu izin ke toilet, beribadah, atau keperluan pribadi lainnya.",
        example: "Interupsi, Pimpinan. Point of personal. Kami mohon izin ke toilet sebentar.",
        tip: "Sampaikan singkat; keperluan pribadi tidak perlu dijelaskan panjang.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 2 dari 8",
        title: "Point of Clarification",
        code: "POC",
        name: "Point of Clarification",
        definition: "Interupsi yang disampaikan apabila ingin mengklarifikasi suatu permasalahan.",
        purpose: "Memperjelas persoalan agar forum tidak salah paham sebelum menanggapi atau memutuskan.",
        when: "Saat ada pernyataan, angka, atau maksud usulan yang perlu diklarifikasi.",
        example: "Point of clarification, Pimpinan. Mohon utusan Komisariat Fisip menjelaskan maksud “kuota peserta” pada usulannya.",
        tip: "Tingkatannya lebih tinggi daripada point of information.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 3 dari 8",
        title: "Point of Information",
        code: "POI",
        name: "Point of Information",
        definition: "Interupsi yang disampaikan untuk memberikan informasi terhadap pembahasan yang sedang dikaji.",
        purpose: "Melengkapi data agar forum memutuskan berdasarkan informasi yang utuh.",
        when: "Saat forum membahas sesuatu tanpa data yang lengkap atau akurat.",
        example: "Point of information, Pimpinan. Draf LPJ yang dibagikan belum memuat laporan keuangan Bidang PTKP.",
        tip: "Tingkatannya lebih tinggi daripada point of order.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 4 dari 8",
        title: "Point of Order",
        code: "PO",
        name: "Point of Order",
        definition: "Interupsi yang disampaikan untuk menyampaikan suatu pendapat dan mengajukan suatu usulan.",
        purpose: "Membawa gagasan atau usulan untuk dibahas dan diputuskan forum.",
        when: "Saat ingin berpendapat atau mengusulkan sesuatu atas pembahasan yang berjalan.",
        example: "Interupsi, Pimpinan! Point of order. Kami usulkan pembahasan pasal ini dibatasi dua termin agar sesuai jadwal.",
        tip: "Sampaikan usulan dengan redaksi yang jelas agar mudah disepakati forum.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 5 dari 8",
        title: "Point of Justification",
        code: "POJ",
        name: "Point of Justification",
        definition: "Interupsi yang disampaikan untuk menyetujui suatu pendapat ataupun usulan.",
        purpose: "Menjadi penentu apakah sebuah usulan disepakati menjadi kesepakatan bersama atau tidak.",
        when: "Saat ingin mendukung pendapat atau usulan yang sedang dibahas.",
        example: "Point of justification, Pimpinan. Kami menyetujui usulan Komisariat Fisip untuk membatasi dua termin.",
        tip: "Sebagian persidangan membatasi penggunaan interupsi ini dalam tata tertib.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 6 dari 8",
        title: "Point of Question",
        code: "POQ",
        name: "Point of Question",
        definition: "Interupsi yang disampaikan untuk mengajukan suatu pertanyaan.",
        purpose: "Memperoleh jawaban atas hal yang belum diketahui atau dipahami.",
        when: "Saat ingin bertanya kepada pimpinan sidang atau penyaji materi.",
        example: "Point of question, Pimpinan. Kapan batas waktu penyerahan berkas calon formatur?",
        tip: "Ajukan pertanyaan melalui pimpinan sidang, bukan langsung ke peserta lain.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 7 dari 8",
        title: "Point of Privilege",
        code: "POPr",
        name: "Point of Privilege",
        definition: "Interupsi hak istimewa untuk mengemukakan argumentasi karena ketersinggungan atas pendapat seseorang atau suatu hal tertentu.",
        purpose: "Membela kehormatan dan hak peserta yang merasa tersinggung.",
        when: "Saat pernyataan pihak lain menyinggung; penggunanya kerap mengajukan walk out.",
        example: "Point of privilege, Pimpinan. Pernyataan tadi menyinggung nama baik komisariat kami. Bila tidak diluruskan, kami akan walk out.",
        tip: "Pimpinan perlu segera menenangkan forum agar tidak berujung walk out.",
      },
      {
        type: "interruption",
        kicker: "Interupsi 8 dari 8",
        title: "Point of Explanation",
        code: "POE",
        name: "Point of Explanation",
        definition: "Interupsi yang disampaikan untuk menjelaskan kembali pernyataan sebelumnya agar pihak lain tidak keliru memahami argumentasi.",
        purpose: "Meluruskan tafsir yang keliru atas pendapat yang sudah disampaikan.",
        when: "Saat pendapat Anda dikutip atau ditanggapi dengan makna yang berbeda.",
        example: "Point of explanation, Pimpinan. Izinkan kami menjelaskan bahwa usulan kami bukan menghapus pasal, melainkan merevisinya.",
        tip: "Singkat dan fokus pada maksud awal, tanpa menambah argumen baru.",
      },
      {
        type: "doDont",
        kicker: "Etika Interupsi",
        title: "Interupsi yang tepat dan yang keliru",
        rows: [
          { dont: "Langsung berbicara tanpa izin pimpinan.", do: "Angkat tangan dan tunggu dipersilakan." },
          { dont: "Interupsi tanpa menyebut jenisnya.", do: "Sebutkan jenisnya, misalnya point of order." },
          { dont: "Menyela sampai mengganggu jalannya sidang.", do: "Gunakan saat tidak mengganggu persidangan." },
          { dont: "Memaksa saat interupsi ditolak.", do: "Hormati keputusan pimpinan sidang." },
        ],
      },
    ],
  },

  /* ============================ BAB 07 ============================ */
  {
    id: "bab-07",
    number: "07",
    title: "Teknik Argumentasi dan Komunikasi",
    level: "Menengah",
    summary: "Menyampaikan pendapat, membangun argumen, menyanggah, dan etika berbicara.",
    slides: [
      {
        type: "chapterCover",
        title: "Argumentasi dan Komunikasi",
        summary: "Yang meyakinkan forum bukan suara paling keras, melainkan argumen paling jernih.",
        topics: ["Menyampaikan pendapat", "Membangun argumen", "Menyanggah", "Etika", "Usulan"],
      },
      {
        type: "steps",
        kicker: "Menyampaikan Pendapat",
        title: "Empat langkah saat mendapat giliran",
        steps: [
          { title: "Sapa dan perkenalkan diri", text: "Sapa pimpinan sidang, sebutkan nama dan asal utusan.", example: "“Terima kasih, Pimpinan. Saya Ahmad, utusan Komisariat Dakwah.”" },
          { title: "Sampaikan satu pokok", text: "Fokus pada satu gagasan utama agar mudah diikuti forum." },
          { title: "Beri alasan dan data", text: "Dukung pendapat dengan aturan, fakta, atau pengalaman." },
          { title: "Tutup dengan usulan", text: "Akhiri dengan usulan konkret yang bisa diputuskan forum." },
        ],
      },
      {
        type: "flow",
        kicker: "Membangun Argumentasi",
        title: "Klaim, alasan, bukti, kesimpulan",
        nodes: [
          { title: "Klaim", text: "Pernyataan sikap yang ingin dibuktikan." },
          { title: "Alasan", text: "Mengapa klaim itu benar atau perlu." },
          { title: "Bukti", text: "Data, aturan, atau fakta pendukung." },
          { title: "Kesimpulan", text: "Usulan yang lahir dari argumen tadi." },
        ],
        exampleTitle: "Contoh",
        example: "Kami mengusulkan LDK digelar dua kali setahun (klaim), karena kebutuhan kader meningkat (alasan). Data kami: 64 calon peserta tidak tertampung tahun ini (bukti). Maka kami usulkan pasal program diubah (kesimpulan).",
      },
      {
        type: "twoColumn",
        kicker: "Menyanggah",
        title: "Teknik menyanggah pendapat",
        theoryTitle: "Langkah menyanggah",
        theory: [
          "Dengarkan pendapat lawan sampai selesai.",
          "Akui bagian yang benar dari pendapat itu.",
          "Tunjukkan kelemahan logika atau datanya.",
          "Tawarkan alternatif yang lebih baik.",
        ],
        practiceTitle: "Contoh kalimat",
        practice: [
          "“Kami menghargai usulan Komisariat Syariah. Namun, data kehadiran tiga bulan terakhir menunjukkan kegiatan pekanan kurang diminati. Karena itu kami mengusulkan kegiatan dua pekanan dengan materi yang lebih terarah.”",
        ],
      },
      {
        type: "points",
        kicker: "Etika Berbicara",
        title: "Adab berbicara di forum",
        columns: 3,
        points: [
          { icon: "hand", title: "Tunggu giliran", text: "Berbicara hanya setelah dipersilakan pimpinan sidang." },
          { icon: "gavel", title: "Sapa pimpinan", text: "Arahkan pembicaraan kepada pimpinan, bukan langsung ke peserta." },
          { icon: "message", title: "Bahasa santun", text: "Gunakan bahasa yang jelas, sopan, dan tidak merendahkan." },
          { icon: "ear", title: "Tidak memotong", text: "Biarkan pembicara lain menyelesaikan pendapatnya." },
          { icon: "timer", title: "Hemat waktu", text: "Patuhi batas waktu bicara yang ditetapkan." },
          { icon: "heart", title: "Kendalikan emosi", text: "Tetap tenang meski pendapat Anda ditolak." },
        ],
      },
      {
        type: "doDont",
        kicker: "Serangan Personal",
        title: "Serang argumennya, bukan orangnya",
        rows: [
          { dont: "“Saudara tidak paham organisasi.”", do: "“Argumen tersebut belum mempertimbangkan Pasal 12 ART.”" },
          { dont: "“Komisariat kalian memang selalu bermasalah.”", do: "“Data laporan menunjukkan target program belum tercapai.”" },
          { dont: "“Usulan ini asal-asalan.”", do: "“Usulan ini perlu dilengkapi rincian anggaran.”" },
        ],
      },
      {
        type: "steps",
        kicker: "Usulan & Rekomendasi",
        title: "Cara menyampaikan usulan",
        steps: [
          { title: "Tulis redaksinya", text: "Siapkan rumusan tertulis yang siap dibacakan dan disahkan." },
          { title: "Sebutkan dasarnya", text: "Jelaskan aturan, data, atau kebutuhan yang melatarbelakangi." },
          { title: "Jelaskan manfaatnya", text: "Tunjukkan dampak baik bagi organisasi dan kader." },
          { title: "Serahkan ke pimpinan", text: "Minta pimpinan membacakan dan meminta persetujuan forum.", example: "“Kami usulkan Pasal 7 ayat 2 berbunyi: ‘Peserta penuh adalah utusan yang membawa surat mandat.’”" },
        ],
      },
    ],
  },

  /* ============================ BAB 08 ============================ */
  {
    id: "bab-08",
    number: "08",
    title: "Teknik Menjadi Pimpinan Sidang",
    level: "Lanjutan",
    summary: "Mengendalikan forum, mengatur giliran bicara, menengahi debat, dan mengatasi deadlock.",
    slides: [
      {
        type: "chapterCover",
        title: "Menjadi Pimpinan Sidang",
        summary: "Pimpinan sidang adalah penjaga aturan, pengatur lalu lintas pendapat, dan perumus keputusan.",
        topics: ["Karakter", "Tugas", "Mengendalikan forum", "Interupsi", "Deadlock", "Merumuskan keputusan"],
      },
      {
        type: "points",
        kicker: "Karakter",
        title: "Karakter pimpinan sidang",
        columns: 3,
        points: [
          { icon: "scale", title: "Netral", text: "Tidak memihak kubu mana pun selama memimpin." },
          { icon: "gavel", title: "Tegas", text: "Berani memutuskan sesuai tata tertib." },
          { icon: "heart", title: "Tenang", text: "Tidak terpancing emosi saat forum memanas." },
          { icon: "book", title: "Paham aturan", text: "Menguasai tata tertib, AD/ART, dan agenda." },
          { icon: "megaphone", title: "Komunikatif", text: "Bahasa jelas, ringkas, dan mudah dipahami." },
          { icon: "award", title: "Berwibawa", text: "Dihormati karena konsisten dan adil." },
        ],
      },
      {
        type: "points",
        kicker: "Tugas",
        title: "Tugas dan tanggung jawab",
        columns: 2,
        points: [
          { icon: "door", title: "Membuka dan menutup sidang", text: "Memastikan sidang dimulai dan diakhiri secara sah." },
          { icon: "scroll", title: "Menjaga tata tertib", text: "Menegur pelanggaran dan mengembalikan forum ke agenda." },
          { icon: "listOrdered", title: "Mengatur giliran bicara", text: "Membagi kesempatan bicara secara adil dan tertib." },
          { icon: "pen", title: "Merumuskan keputusan", text: "Merangkum pendapat menjadi rumusan yang jelas." },
          { icon: "gavel", title: "Mengesahkan keputusan", text: "Mengetuk palu setelah forum menyetujui." },
          { icon: "signature", title: "Menandatangani dokumen", text: "Mengesahkan berita acara dan ketetapan sidang." },
        ],
      },
      {
        type: "steps",
        kicker: "Mengendalikan Forum",
        title: "Mengatur giliran bicara dengan termin",
        steps: [
          { title: "Buka termin", text: "Umumkan termin bicara dan catat nama peserta yang mengangkat tangan." },
          { title: "Batasi jumlah", text: "Batasi 3–5 pembicara per termin agar pembahasan tidak berlarut." },
          { title: "Batasi waktu", text: "Beri waktu 2–3 menit per pembicara dan ingatkan bila hampir habis." },
          { title: "Bagi secara adil", text: "Utamakan peserta yang belum berbicara dan utusan yang berbeda." },
        ],
      },
      {
        type: "twoColumn",
        kicker: "Menghadapi Interupsi",
        title: "Menerima atau menolak interupsi",
        theoryTitle: "Pegangan pimpinan",
        theory: [
          "Tanyakan jenis interupsi sebelum dipersilakan.",
          "Terima bila relevan dengan agenda dan aturan.",
          "Tolak dengan alasan bila tidak relevan.",
          "Jangan biarkan interupsi beruntun tanpa kendali.",
        ],
        practiceTitle: "Contoh kalimat",
        practice: [
          "“Interupsi diterima. Silakan, singkat saja.”",
          "“Mohon maaf, interupsi kami tolak karena tidak berkaitan dengan agenda. Silakan disampaikan pada termin berikutnya.”",
        ],
      },
      {
        type: "twoColumn",
        kicker: "Menengahi Perdebatan",
        title: "Saat forum mulai memanas",
        theoryTitle: "Langkah menengahi",
        theory: [
          "Hentikan sementara dan tenangkan forum.",
          "Rangkum pokok perbedaan secara netral.",
          "Cari titik temu dari kedua pendapat.",
          "Kembalikan pembahasan ke agenda.",
        ],
        practiceTitle: "Contoh kalimat",
        practice: [
          "“Kami minta forum tenang sejenak. Ada dua pandangan: kegiatan pekanan dan dua pekanan. Keduanya sepakat kegiatan perlu ada; perbedaannya pada frekuensi. Mari kita fokus pada pilihan yang paling realistis.”",
        ],
      },
      {
        type: "flow",
        kicker: "Menghadapi Deadlock",
        title: "Jalan keluar dari kebuntuan",
        nodes: [
          { title: "Identifikasi", text: "Petakan titik yang membuat forum buntu." },
          { title: "Skorsing & lobi", text: "Beri waktu kubu-kubu untuk berunding." },
          { title: "Kompromi", text: "Tawarkan rumusan jalan tengah." },
          { title: "Voting / pending", text: "Putuskan lewat suara, atau tunda bila tidak mendesak." },
        ],
        exampleTitle: "Pegangan",
        example: "Gunakan voting sebagai jalan terakhir, setelah musyawarah dan lobi tidak menghasilkan mufakat.",
      },
      {
        type: "twoColumn",
        kicker: "Merumuskan Keputusan",
        title: "Dari pendapat menjadi ketetapan",
        theoryTitle: "Langkah merumuskan",
        theory: [
          "Rangkum pendapat yang berkembang.",
          "Bacakan rumusan secara utuh dan jelas.",
          "Tanyakan persetujuan kepada forum.",
          "Ketuk palu satu kali bila disepakati.",
        ],
        practiceTitle: "Contoh kalimat",
        practice: [
          "“Dari pembahasan tadi, rumusannya: LDK dilaksanakan dua kali dalam satu periode. Apakah dapat disepakati?”",
          "Peserta: “Sepakat!”",
          "“Rumusan disahkan.” (Palu diketuk 1×)",
        ],
      },
    ],
  },

  /* ============================ BAB 09 ============================ */
  {
    id: "bab-09",
    number: "09",
    title: "Mekanisme Pengambilan Keputusan",
    level: "Lanjutan",
    summary: "Musyawarah mufakat, voting, aklamasi, penghitungan suara, dan legitimasi keputusan.",
    slides: [
      {
        type: "chapterCover",
        title: "Pengambilan Keputusan",
        summary: "Keputusan yang baik lahir dari proses yang benar dan diterima seluruh forum.",
        topics: ["Musyawarah mufakat", "Voting", "Aklamasi", "Penghitungan suara", "Legitimasi"],
      },
      {
        type: "points",
        kicker: "Tiga Cara",
        title: "Cara forum mengambil keputusan",
        columns: 3,
        points: [
          { icon: "handshake", title: "Musyawarah mufakat", text: "Cara utama. Forum berdialog hingga seluruh peserta menyetujui satu rumusan." },
          { icon: "vote", title: "Voting", text: "Pemungutan suara bila mufakat tidak tercapai. Ditentukan suara terbanyak sesuai tatib." },
          { icon: "thumbsUp", title: "Aklamasi", text: "Persetujuan bulat tanpa pemungutan suara, misalnya untuk calon tunggal." },
        ],
      },
      {
        type: "flow",
        kicker: "Urutan",
        title: "Musyawarah dahulu, voting terakhir",
        nodes: [
          { title: "Musyawarah", text: "Semua pendapat didengar dan dirumuskan." },
          { title: "Lobi", text: "Bila buntu, sidang diskors untuk berunding." },
          { title: "Mufakat?", text: "Bila sepakat, rumusan langsung disahkan." },
          { title: "Voting", text: "Bila tetap buntu, keputusan diambil lewat suara." },
        ],
        exampleTitle: "Ingat",
        example: "Voting bukan kegagalan musyawarah, tetapi cara sah untuk menyelesaikan perbedaan yang tidak bisa disatukan.",
      },
      {
        type: "voting",
        kicker: "Ilustrasi Voting",
        title: "Pemilihan ketua umum",
        lead: "Contoh hasil pemungutan suara tertutup di Konferensi Cabang dengan 40 peserta penuh.",
        totalVoters: 40,
        options: [
          { label: "Calon A", votes: 22, winner: true },
          { label: "Calon B", votes: 15 },
          { label: "Abstain", votes: 2 },
          { label: "Tidak sah", votes: 1 },
        ],
        notes: [
          "Calon A meraih 22 suara, lebih dari ½ + 1 (21 suara).",
          "Syarat kemenangan mengikuti ketentuan tata tertib forum.",
          "Voting terbuka: angkat tangan. Voting tertutup: surat suara.",
        ],
      },
      {
        type: "steps",
        kicker: "Penghitungan Suara",
        title: "Menghitung suara secara jujur",
        steps: [
          { title: "Siapkan perangkat", text: "Surat suara, kotak suara, dan daftar pemilih dari daftar hadir." },
          { title: "Tunjuk saksi", text: "Libatkan saksi dari peserta atau setiap calon." },
          { title: "Hitung terbuka", text: "Surat suara dibuka dan dihitung di depan forum." },
          { title: "Catat hasil", text: "Hasil diumumkan dan dicatat dalam berita acara." },
        ],
      },
      {
        type: "twoColumn",
        kicker: "Penetapan & Legitimasi",
        title: "Kapan keputusan forum sah?",
        theoryTitle: "Syarat legitimasi",
        theory: [
          "Sidang memenuhi quorum.",
          "Prosesnya sesuai tata tertib yang disahkan.",
          "Diambil oleh peserta yang berhak.",
          "Dicatat dalam berita acara dan ditandatangani.",
        ],
        practiceTitle: "Contoh penetapan",
        practice: [
          "“Berdasarkan hasil penghitungan suara, Saudara Calon A memperoleh 22 suara dan ditetapkan sebagai Ketua Umum terpilih.”",
          "(Palu diketuk 1×)",
        ],
        practiceNote: "Keputusan yang sah mengikat seluruh peserta, termasuk yang berbeda pendapat.",
      },
    ],
  },

  /* ============================ BAB 10 ============================ */
  {
    id: "bab-10",
    number: "10",
    title: "Simulasi Persidangan HmI",
    level: "Lanjutan",
    summary: "Sembilan skenario simulasi lengkap dengan contoh dialog sidang.",
    slides: [
      {
        type: "chapterCover",
        title: "Simulasi Persidangan HmI",
        summary: "Saatnya mempraktikkan. Setiap skenario dilengkapi contoh dialog pimpinan sidang dan peserta.",
        topics: ["Pembukaan", "Quorum", "Tata tertib", "Interupsi", "LPJ", "Skorsing & lobi", "Voting", "Ketua umum", "Penutupan"],
      },
      {
        type: "dialog",
        kicker: "Simulasi 1 dari 9",
        title: "Pembukaan sidang",
        scenario: "Presidium sementara membuka sidang pleno I.",
        context: [
          { label: "Forum", value: "Konferensi Cabang" },
          { label: "Sidang", value: "Pleno I" },
          { label: "Dipimpin", value: "Presidium sementara (SC)" },
        ],
        lines: [
          { speaker: "Presidium Sementara", role: "chair", text: "Assalamu’alaikum warahmatullahi wabarakatuh. Bismillahirrahmanirrahim, sidang pleno I Konferensi Cabang kami nyatakan dibuka." },
          { speaker: "Forum", role: "narrator", text: "(Palu diketuk 3×)" },
          { speaker: "Presidium Sementara", role: "chair", text: "Agenda pertama adalah pemeriksaan quorum. Kami persilakan sekretaris sidang." },
        ],
        gavel: "Palu diketuk 3×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 2 dari 9",
        title: "Pemeriksaan quorum",
        scenario: "Memastikan sidang sah sebelum mengambil keputusan.",
        context: [
          { label: "Peserta penuh", value: "40 utusan" },
          { label: "Syarat quorum", value: "½ + 1 = 21 utusan" },
          { label: "Hadir", value: "24 utusan" },
        ],
        lines: [
          { speaker: "Sekretaris Sidang", role: "secretary", text: "Peserta penuh yang hadir 24 dari 40 utusan, Pimpinan." },
          { speaker: "Peserta · Komisariat Dakwah", role: "participant", highlight: "Interupsi, Pimpinan. Point of clarification.", text: "Apakah utusan yang baru tiba sudah ikut dihitung?" },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Sudah, hingga pukul 09.15. Dengan 24 dari 40 utusan, sidang dinyatakan quorum." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 3 dari 9",
        title: "Pembahasan tata tertib",
        scenario: "Draf tata tertib dibahas pasal demi pasal.",
        context: [
          { label: "Materi", value: "Draf tata tertib" },
          { label: "Pembahasan", value: "Pasal demi pasal" },
          { label: "Pengesahan", value: "Palu 1× per pasal" },
        ],
        lines: [
          { speaker: "Pimpinan Sidang", role: "chair", text: "Pasal 4 tentang peserta: “Peserta penuh adalah utusan komisariat yang membawa mandat.” Ada tanggapan?" },
          { speaker: "Peserta · Komisariat Fisip", role: "participant", text: "Kami usulkan ditambah: “mandat yang ditandatangani ketua umum dan sekretaris umum.”" },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Ada keberatan atas usulan tersebut? Tidak ada. Pasal 4 dengan perubahan disahkan." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 4 dari 9",
        title: "Interupsi",
        scenario: "Peserta mengajukan usulan lewat interupsi, lalu peserta lain menyetujuinya.",
        context: [
          { label: "Agenda", value: "Pembahasan program kerja" },
          { label: "Masalah", value: "Waktu pembahasan terbatas" },
          { label: "Jenis", value: "Point of Order & Justification" },
        ],
        lines: [
          { speaker: "Peserta · Komisariat Syariah", role: "participant", highlight: "Interupsi, Pimpinan! Point of order.", text: "Kami usulkan pembahasan pasal ini dibatasi dua termin agar sesuai jadwal." },
          { speaker: "Peserta · Komisariat Fisip", role: "participant", highlight: "Point of justification, Pimpinan.", text: "Kami menyetujui usulan tersebut." },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Usulan pembatasan dua termin dapat disepakati? Baik, disahkan." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 5 dari 9",
        title: "Pembahasan LPJ",
        scenario: "Pengurus menyampaikan laporan pertanggungjawaban, lalu ditanggapi forum.",
        context: [
          { label: "Materi", value: "LPJ Pengurus Cabang" },
          { label: "Tahap", value: "Pemandangan umum" },
          { label: "Termin", value: "3 pembicara" },
        ],
        lines: [
          { speaker: "Pimpinan Sidang", role: "chair", text: "Laporan telah disampaikan. Termin pertama kami buka untuk tiga pembicara." },
          { speaker: "Peserta · Komisariat Ekonomi", role: "participant", text: "Kami mengapresiasi kaderisasi yang berjalan. Namun laporan keuangan belum dilampiri bukti. Kami minta dilengkapi." },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Catatan diterima. Kami persilakan pengurus menjawab di akhir termin." },
        ],
      },
      {
        type: "dialog",
        kicker: "Simulasi 6 dari 9",
        title: "Skorsing dan lobi",
        scenario: "Forum buntu, pimpinan memberi waktu untuk berunding.",
        context: [
          { label: "Situasi", value: "Dua usulan bertahan" },
          { label: "Langkah", value: "Skorsing 15 menit" },
          { label: "Tujuan", value: "Lobi antarkubu" },
        ],
        lines: [
          { speaker: "Pimpinan Sidang", role: "chair", text: "Pembahasan belum menemukan titik temu. Sidang kami skors 15 menit untuk lobi." },
          { speaker: "Forum", role: "narrator", text: "(Palu diketuk 1×)" },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Waktu skorsing telah habis. Skorsing kami cabut." },
          { speaker: "Forum", role: "narrator", text: "(Palu diketuk 1×)" },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Kami persilakan juru bicara menyampaikan hasil lobi." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 7 dari 9",
        title: "Voting",
        scenario: "Mufakat tidak tercapai, keputusan diambil melalui suara.",
        context: [
          { label: "Materi", value: "Frekuensi LDK" },
          { label: "Opsi", value: "1× atau 2× per periode" },
          { label: "Cara", value: "Voting terbuka" },
        ],
        lines: [
          { speaker: "Pimpinan Sidang", role: "chair", text: "Karena belum mufakat, kita lakukan voting terbuka. Yang memilih opsi dua kali, silakan angkat tangan." },
          { speaker: "Sekretaris Sidang", role: "secretary", text: "Opsi dua kali 26 suara, opsi satu kali 14 suara." },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Dengan 26 suara, LDK ditetapkan dua kali dalam satu periode." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 8 dari 9",
        title: "Pemilihan ketua umum",
        scenario: "Pemilihan dengan surat suara dan penghitungan terbuka.",
        context: [
          { label: "Calon", value: "Calon A dan Calon B" },
          { label: "Cara", value: "Voting tertutup" },
          { label: "Saksi", value: "Satu dari setiap calon" },
        ],
        lines: [
          { speaker: "Pimpinan Sidang", role: "chair", text: "Penghitungan suara selesai disaksikan kedua saksi. Kami persilakan sekretaris membacakan hasil." },
          { speaker: "Sekretaris Sidang", role: "secretary", text: "Calon A 22 suara, Calon B 15 suara, abstain 2, tidak sah 1." },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Saudara Calon A ditetapkan sebagai Ketua Umum terpilih." },
        ],
        gavel: "Palu diketuk 1×",
      },
      {
        type: "dialog",
        kicker: "Simulasi 9 dari 9",
        title: "Penutupan sidang",
        scenario: "Seluruh agenda selesai, keputusan final ditetapkan, dan sidang ditutup.",
        context: [
          { label: "Agenda", value: "Seluruhnya selesai" },
          { label: "Dokumen", value: "Berita acara" },
          { label: "Penutup", value: "Hamdalah" },
        ],
        lines: [
          { speaker: "Sekretaris Sidang", role: "secretary", text: "Seluruh ketetapan sidang telah kami bacakan, Pimpinan." },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Dengan demikian, seluruh ketetapan kami tetapkan sebagai keputusan final Konferensi Cabang." },
          { speaker: "Forum", role: "narrator", text: "(Palu diketuk 3×)" },
          { speaker: "Pimpinan Sidang", role: "chair", text: "Alhamdulillahirabbil’alamin, Konferensi Cabang kami nyatakan ditutup." },
        ],
      },
    ],
  },
];

/* ---------------- Slide pembuka dan penutup ---------------- */

const openingSlides: SlideContent[] = [
  {
    type: "opening",
    kicker: "Belajar · Bersidang · Memimpin",
    title: "Materi Persidangan HmI",
    subtitle: "Memahami Mekanisme, Teknik, dan Etika Persidangan Organisasi",
    description: "Pelatihan persidangan HmI Komisariat Sains dan Teknologi Cabang Kabupaten Bandung.",
  },
  {
    type: "agenda",
    kicker: "Peta Materi",
    title: "Sepuluh BAB pembelajaran",
  },
  {
    type: "videos",
    tone: "good",
    kicker: "Contoh Nyata · 1 dari 3",
    title: "Persidangan yang berjalan baik",
    lead: "Tonton cuplikannya, lalu perhatikan bagaimana forum dijalankan sesuai aturan.",
    videos: [
      {
        id: "t6gIwAhKXcg",
        title: "Kongres HMI ke-XXXII · Pleno 3, Sidang Paripurna Komisi",
        channel: "KAHMITV",
        watchFor: "cara pimpinan membacakan hasil komisi dan meminta persetujuan forum.",
      },
      {
        id: "tcLzz8J_I5I",
        title: "Kongres HMI ke-XXXII · Pemilihan Ketua Umum PB HMI",
        channel: "KAHMITV",
        watchFor: "tahapan pemungutan dan penghitungan suara di depan forum.",
      },
      {
        id: "-h8jnC3J4FA",
        title: "Sidang Pleno 1 · Konferensi Cabang NU Kabupaten Lumajang",
        channel: "NU Lumajang",
        watchFor: "pembahasan jadwal acara dan tata tertib sebelum masuk materi.",
      },
      {
        id: "NcGAKv3KQ9c",
        title: "Tata Cara Memimpin Sidang",
        channel: "MPM FEB UPNVJ",
        watchFor: "penjelasan peran dan teknik pimpinan sidang.",
      },
    ],
    pointsTitle: "Ciri sidang yang baik",
    points: [
      "Pimpinan sidang tenang, jelas, dan berpegang pada tata tertib.",
      "Peserta bicara setelah dipersilakan dan menyebut identitasnya.",
      "Interupsi singkat, sesuai jenis, dan diputuskan pimpinan.",
      "Setiap keputusan dibacakan ulang lalu disahkan dengan palu.",
    ],
  },
  {
    type: "videos",
    tone: "bad",
    kicker: "Contoh Nyata · 2 dari 3",
    title: "Forum kehilangan marwah",
    lead: "Pelajaran dari forum kita sendiri: kericuhan merusak nama organisasi.",
    videos: [
      {
        id: "N9tY6LmGjLM",
        title: "Kongres HMI di Surabaya Ricuh, Kursi Dilempar",
        channel: "KOMPASTV",
        watchFor: "bagaimana emosi yang tak terkendali berubah menjadi kekerasan.",
      },
      {
        id: "6xhtV5-4mb4",
        title: "Kongres HMI di Surabaya Ricuh",
        channel: "BeritaSatu",
        watchFor: "dampaknya bagi citra organisasi di mata publik.",
      },
      {
        id: "71U3NEKSYOE",
        title: "Kongres HMI di Pontianak Ricuh",
        channel: "Tribun Palu Official",
        watchFor: "kericuhan yang terjadi bahkan sebelum forum dimulai.",
      },
    ],
    pointsTitle: "Yang salah dan cara mencegahnya",
    points: [
      "Perbedaan pendapat diselesaikan dengan otot, bukan argumen.",
      "Tata tertib dan pimpinan sidang tidak lagi dihormati.",
      "Cegah dengan skorsing dan lobi saat suasana memanas.",
      "Panitia menyiapkan keamanan, mandat, dan aturan yang jelas sejak awal.",
    ],
  },
  {
    type: "videos",
    tone: "case",
    kicker: "Contoh Nyata · 3 dari 3 · Studi Kasus",
    title: "Interupsi dan walk out",
    lead: "Rapat paripurna DPR RI. Nilai mekanismenya, bukan sikap politiknya.",
    videos: [
      {
        id: "Vc_djcFFvog",
        title: "Hujan Interupsi Rapat Paripurna DPR soal Hak Angket",
        channel: "KOMPASTV",
        watchFor: "cara anggota meminta interupsi dan cara pimpinan mengatur giliran.",
      },
      {
        id: "U9pAjYZ4VSA",
        title: "Fraksi PKS Walkout dari Sidang Paripurna DPR",
        channel: "KOMPASTV",
        watchFor: "bagaimana sikap disampaikan sebelum meninggalkan ruang sidang.",
      },
    ],
    pointsTitle: "Pertanyaan diskusi",
    points: [
      "Apakah interupsi yang muncul sesuai jenis dan tujuannya?",
      "Bagaimana pimpinan menjaga sidang tetap berjalan?",
      "Kapan walk out menjadi sikap sah, dan kapan melemahkan forum?",
      "Apa yang akan kalian lakukan bila menjadi pimpinan sidang?",
    ],
  },
];

const closingSlides: SlideContent[] = [
  {
    type: "conclusion",
    kicker: "Kesimpulan",
    title: "Yang perlu dibawa pulang",
    points: [
      { icon: "scroll", title: "Aturan adalah pegangan", text: "Tata tertib menjadi dasar setiap langkah dan keputusan sidang." },
      { icon: "hand", title: "Interupsi ada jenisnya", text: "Gunakan delapan jenis interupsi sesuai tujuan dan tingkatannya." },
      { icon: "brain", title: "Argumen mengalahkan suara keras", text: "Bangun klaim, alasan, bukti, dan usulan yang jelas." },
      { icon: "gavel", title: "Pimpinan menjaga marwah", text: "Netral, tegas, dan tenang dalam mengendalikan forum." },
      { icon: "handshake", title: "Mufakat lebih dulu", text: "Voting adalah jalan terakhir yang tetap sah." },
      { icon: "shield", title: "Keputusan mengikat", text: "Hasil yang sah dijalankan bersama, termasuk oleh yang berbeda pendapat." },
    ],
  },
  {
    type: "closing",
    title: "Membangun kader yang kritis, demokratis, dan mampu memimpin forum.",
    quote:
      "Persidangan bukan tentang siapa yang paling keras berbicara, melainkan siapa yang mampu menyampaikan argumentasi dengan baik, memahami aturan, menghargai perbedaan, dan menjaga marwah forum.",
  },
];

/* ---------------- Slide yang sudah diratakan ---------------- */

export const slides: FlatSlide[] = [
  ...openingSlides.map((content) => ({ content })),
  ...chapters.flatMap((chapter) =>
    chapter.slides.map((content) => ({
      content,
      chapter: { id: chapter.id, number: chapter.number, title: chapter.title, level: chapter.level },
    })),
  ),
  ...closingSlides.map((content) => ({ content })),
].map((slide, index) => ({ ...slide, index }));

export const totalSlides = slides.length;

/** Indeks slide pertama setiap BAB */
export const chapterStartIndex: Record<string, number> = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, slides.findIndex((s) => s.chapter?.id === chapter.id)]),
);

export const videoIndex = slides.findIndex((s) => s.content.type === "videos");

export const conclusionIndex = slides.findIndex((s) => s.content.type === "conclusion");

export const levels = [
  { level: "Dasar", range: "BAB 1–3" },
  { level: "Menengah", range: "BAB 4–7" },
  { level: "Lanjutan", range: "BAB 8–10" },
] as const;
