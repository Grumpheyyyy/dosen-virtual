import { useState } from "react";

// ============================================================
// DATA MODUL BERDASARKAN BMP ASLI UNIVERSITAS TERBUKA
// ============================================================
const SUBJECTS = [
  {
    id: "MKWN410101",
    title: "Pendidikan Agama Islam",
    sks: 3, icon: "🕌",
    color: "from-green-700 to-green-500",
    badge: "bg-green-100 text-green-800",
    accent: "#16a34a",
    totalModul: 9,
    schedule: { days: ["Rabu", "Sabtu"], time: "Malam (hafalan)" },
    modules: [
      {
        no: 1, judul: "Berketuhanan Yang Maha Esa",
        kb: [
          { no: 1, judul: "Konsep Ketuhanan dalam Islam", ringkasan: "Tauhid adalah inti aqidah Islam — mengesakan Allah dalam Rububiyyah (pencipta & pengatur), Uluhiyyah (yang berhak disembah), dan Asma wa Sifat (nama & sifat sempurna). Lawan tauhid adalah syirik, dosa terbesar yang tidak diampuni. Allah memiliki 99 Asmaul Husna yang mencerminkan sifat-sifat-Nya. Dalil adanya Allah: dalil fitrah, akal (kosmologis, ontologis, teleologis), dan naqli (Al-Qur'an & Hadis).", poin: ["Pengertian tauhid & 3 jenisnya (Rububiyyah, Uluhiyyah, Asma wa Sifat)", "Syirik: pengertian, jenis, dan bahayanya", "Dalil-dalil keberadaan Allah", "99 Asmaul Husna dan maknanya"] },
          { no: 2, judul: "Implementasi Tauhid dalam Kehidupan", ringkasan: "Bertauhid bukan hanya keyakinan dalam hati, tetapi harus tercermin dalam perilaku. Implementasi tauhid: ikhlas dalam beribadah, tidak bergantung selain Allah, menjauhi takhayul & klenik, menjadikan Allah sebagai satu-satunya tujuan hidup. Hubungan tauhid dengan ilmu pengetahuan: Allah adalah sumber ilmu, sains dan agama tidak bertentangan.", poin: ["Hubungan tauhid dengan perilaku sehari-hari", "Tauhid sebagai dasar motivasi bekerja & belajar", "Menghindari perbuatan syirik kecil (riya, sum'ah)", "Tauhid dan sains/IPTEK"] }
        ],
        soal: ["Jelaskan 3 jenis tauhid dan bedakan satu sama lain!", "Mengapa syirik disebut dosa terbesar? Jelaskan dengan dalil!", "Bagaimana tauhid mempengaruhi motivasi belajar mahasiswa?"]
      },
      {
        no: 2, judul: "Hakikat, Martabat dan Tanggung Jawab Manusia",
        kb: [
          { no: 1, judul: "Hakikat dan Martabat Manusia", ringkasan: "Manusia dalam Islam terdiri dari unsur jasmani (tanah) dan ruhani (ruh dari Allah). Manusia adalah makhluk terbaik (ahsani taqwim) sekaligus paling mudah tersesat. Manusia memiliki fitrah: cenderung kepada kebaikan dan mengenal Allah. Potensi manusia: akal (berpikir), qalbu (merasa), nafsu (keinginan), dan ruh (spiritual). Martabat manusia ditentukan oleh ketaqwaannya, bukan ras atau kekayaan.", poin: ["Unsur pembentuk manusia (jasmani & ruhani)", "Konsep fitrah dalam Islam", "4 potensi manusia: akal, qalbu, nafsu, ruh", "Manusia sebagai makhluk terbaik (QS At-Tin: 4)"] },
          { no: 2, judul: "Tanggung Jawab Manusia", ringkasan: "Manusia memiliki 3 tanggung jawab utama: sebagai hamba Allah (beribadah), sebagai khalifah di bumi (mengelola & memakmurkan), dan sebagai anggota masyarakat (bermasyarakat & berkeadilan). Konsep khalifah: manusia sebagai wakil Allah di bumi harus menjaga keseimbangan alam. Setiap tanggung jawab akan dimintai pertanggungjawaban di akhirat.", poin: ["Manusia sebagai hamba ('abd)", "Manusia sebagai khalifah fil ardh", "Tanggung jawab sosial dalam Islam", "Konsep amanah dan pertanggungjawaban"] }
        ],
        soal: ["Jelaskan 4 potensi yang dimiliki manusia menurut Islam!", "Apa bedanya peran manusia sebagai 'abd dan sebagai khalifah?", "Bagaimana konsep khalifah berhubungan dengan pelestarian lingkungan?"]
      },
      {
        no: 3, judul: "Kontribusi Islam dalam Peradaban",
        kb: [
          { no: 1, judul: "Islam dan Perkembangan Ilmu Pengetahuan", ringkasan: "Islam mendorong umatnya untuk menuntut ilmu ('thalabul ilmi faridhah'). Peradaban Islam pernah menjadi pusat ilmu pengetahuan dunia (abad 8-13 M): Baitul Hikmah di Baghdad, ilmuwan Muslim seperti Al-Khawarizmi (matematika/algoritma), Ibnu Sina (kedokteran), Al-Biruni (fisika & astronomi). Al-Qur'an mengandung ayat-ayat kauniyah yang mendorong penelitian ilmiah.", poin: ["Perintah menuntut ilmu dalam Islam", "Masa keemasan Islam (Golden Age 8-13 M)", "Ilmuwan Muslim dan kontribusinya", "Hubungan Al-Qur'an dan sains"] },
          { no: 2, judul: "Islam di Indonesia", ringkasan: "Islam masuk ke Indonesia melalui perdagangan (abad 7-13 M) oleh pedagang Arab, Persia, dan Gujarat. Penyebaran damai melalui: perdagangan, pernikahan, pendidikan (pesantren), dan seni budaya (wayang, gamelan). Walisongo berperan besar dalam islamisasi Jawa. Islam berkontribusi pada budaya, hukum, bahasa Indonesia. Islam Indonesia bersifat moderat, toleran, dan rahmatan lil 'alamin.", poin: ["Teori masuknya Islam ke Indonesia", "Peran Walisongo dalam penyebaran Islam", "Kontribusi Islam pada budaya Indonesia", "Islam moderat dan Pancasila"] }
        ],
        soal: ["Sebutkan 3 ilmuwan Muslim dan kontribusinya pada ilmu pengetahuan!", "Jelaskan bagaimana Islam masuk dan berkembang di Indonesia!", "Apa yang dimaksud Islam rahmatan lil 'alamin dalam konteks Indonesia?"]
      },
      {
        no: 4, judul: "Kesadaran Taat Terhadap Hukum Allah SWT",
        kb: [
          { no: 1, judul: "Sumber Hukum Islam", ringkasan: "Sumber hukum Islam (urutan prioritas): Al-Qur'an (wahyu Allah, sumber utama), Hadis/Sunnah (perkataan, perbuatan, ketetapan Nabi), Ijma' (kesepakatan ulama), Qiyas (analogi). Pembagian hukum: Wajib (fardhu ain & kifayah), Sunnah, Mubah, Makruh, Haram. Fiqh = ilmu yang membahas hukum-hukum syariat secara rinci.", poin: ["4 sumber hukum Islam (Al-Qur'an, Hadis, Ijma', Qiyas)", "5 hukum taklifi (wajib, sunnah, mubah, makruh, haram)", "Perbedaan fardhu ain dan fardhu kifayah", "Pengertian fiqh dan ushul fiqh"] },
          { no: 2, judul: "Ibadah dan Muamalah", ringkasan: "Ibadah mahdhah (ritual): shalat, zakat, puasa, haji — tata caranya sudah baku dari syariat. Ibadah ghairu mahdhah (sosial): bekerja, belajar, menolong orang — niatnya ibadah. Muamalah: aturan Islam dalam hubungan antar manusia (jual beli, pernikahan, waris, dll). Prinsip muamalah: halal, tidak merugikan, tidak riba, adil.", poin: ["Ibadah mahdhah vs ghairu mahdhah", "Rukun Islam dan pelaksanaannya", "Prinsip muamalah dalam ekonomi Islam", "Larangan riba dan alternatifnya (bank syariah)"] }
        ],
        soal: ["Jelaskan 4 sumber hukum Islam secara berurutan!", "Apa perbedaan ibadah mahdhah dan ghairu mahdhah? Beri 3 contoh masing-masing!", "Mengapa riba dilarang dalam Islam? Apa alternatifnya?"]
      },
      {
        no: 5, judul: "Agama sebagai Sumber Moral dan Akhlak Mulia",
        kb: [
          { no: 1, judul: "Akhlak dalam Islam", ringkasan: "Akhlak = perilaku yang sudah menjadi kebiasaan (karakter). Tujuan utama Nabi Muhammad diutus: menyempurnakan akhlak. Akhlak mahmudah (terpuji): jujur (shidq), amanah, sabar, tawadhu, dermawan, pemaaf. Akhlak madzmumah (tercela): bohong, khianat, sombong (takabbur), hasad, bakhil. Akhlak bersumber dari Al-Qur'an dan Sunnah — contoh terbaik adalah Rasulullah SAW.", poin: ["Pengertian akhlak, moral, dan etika", "Akhlak mahmudah: shidq, amanah, sabar, tawadhu", "Akhlak madzmumah: kizb, khianat, takabbur, hasad", "Nabi Muhammad sebagai uswah hasanah"] },
          { no: 2, judul: "Moral dalam Kehidupan Berbangsa", ringkasan: "Dekadensi moral = kemerosotan nilai-nilai moral di masyarakat. Penyebab: globalisasi, hedonisme, lemahnya pendidikan agama. Islam menawarkan solusi: pendidikan karakter berbasis agama, keluarga sebagai madrasah pertama, lingkungan sosial yang kondusif. Korelasi antara iman yang kuat dan akhlak yang mulia — iman tanpa akhlak adalah kemunafikan.", poin: ["Dekadensi moral dan penyebabnya", "Peran agama dalam membangun moral bangsa", "Keluarga sebagai lembaga moral pertama", "Hubungan iman dan akhlak"] }
        ],
        soal: ["Jelaskan 5 akhlak mahmudah beserta contoh dalam kehidupan mahasiswa!", "Apa yang dimaksud dekadensi moral? Sebutkan penyebab dan solusinya!", "Bagaimana Islam memandang hubungan antara iman dan akhlak?"]
      },
      {
        no: 6, judul: "IPTEKS dalam Pandangan Islam",
        kb: [
          { no: 1, judul: "Islam dan Ilmu Pengetahuan Teknologi Seni", ringkasan: "IPTEKS (Ilmu Pengetahuan, Teknologi, dan Seni) dalam Islam harus berlandaskan tauhid — tujuannya untuk kemaslahatan umat dan tidak melanggar syariat. Islam tidak menolak kemajuan IPTEKS, tetapi mengarahkannya agar bermanfaat dan tidak merusak. Ayat-ayat Al-Qur'an banyak yang mendorong observasi dan penelitian alam (ayat kauniyah).", poin: ["Pandangan Islam terhadap IPTEKS", "Ayat-ayat kauniyah sebagai dasar sains", "IPTEKS yang halal vs yang haram", "Teknologi sebagai sarana ibadah"] },
          { no: 2, judul: "Tanggung Jawab Ilmuwan Muslim", ringkasan: "Ilmuwan Muslim bertanggung jawab: mengembangkan ilmu yang bermanfaat, menjaga etika penelitian, tidak menyebarkan ilmu yang merusak. Konsep 'amar ma'ruf nahi munkar' dalam konteks IPTEKS: mendorong inovasi yang baik dan mencegah teknologi yang merusak moral/lingkungan. Integrasi ilmu agama dan ilmu umum — tidak ada dikotomi.", poin: ["Tanggung jawab ilmuwan Muslim", "Etika penelitian dalam Islam", "Integrasi ilmu agama dan ilmu umum", "Teknologi dan dampak sosial-moralnya"] }
        ],
        soal: ["Bagaimana pandangan Islam terhadap perkembangan teknologi modern?", "Apa yang dimaksud integrasi ilmu agama dan ilmu umum?", "Berikan contoh penggunaan teknologi yang sesuai dan tidak sesuai nilai Islam!"]
      },
      {
        no: 7, judul: "Budaya Akademik dan Budaya Kerja dalam Islam",
        kb: [
          { no: 1, judul: "Budaya Akademik Islami", ringkasan: "Budaya akademik Islami: iqra' (membaca/mencari ilmu), tafakkur (berpikir kritis), tadabbur (merenungkan), berdiskusi dengan adab. Islam sangat menghargai orang yang berilmu (QS Al-Mujadilah: 11). Etika akademik: jujur, tidak plagiat, menghargai pendapat orang lain, terbuka terhadap kritik. Semangat belajar sepanjang hayat ('uthlubu al-'ilma minal mahdi ilal lahdi').", poin: ["Konsep iqra' dan kewajiban menuntut ilmu", "Etika akademik dalam Islam", "Berpikir kritis (tafakkur) dalam Islam", "Adab dalam diskusi ilmiah"] },
          { no: 2, judul: "Etos Kerja Islam", ringkasan: "Etos kerja Islam: profesional, ikhlas, amanah, istiqomah. Bekerja adalah ibadah jika diniatkan dengan benar. Islam melarang kerja yang haram, curang, dan merugikan. Konsep itqan (kerja berkualitas tinggi) — 'Allah mencintai seseorang yang jika bekerja maka ia menyempurnakannya'. Keseimbangan antara kerja dunia dan akhirat.", poin: ["Bekerja sebagai ibadah", "4 karakter etos kerja Islam: profesional, ikhlas, amanah, istiqomah", "Konsep itqan dalam bekerja", "Keseimbangan dunia dan akhirat (work-life balance Islami)"] }
        ],
        soal: ["Jelaskan mengapa menuntut ilmu wajib hukumnya dalam Islam!", "Apa yang dimaksud etos kerja Islam? Sebutkan 4 karakternya!", "Bagaimana seorang mahasiswa menerapkan budaya akademik Islami?"]
      },
      {
        no: 8, judul: "Kontribusi Agama dalam Kehidupan Politik",
        kb: [
          { no: 1, judul: "Islam dan Politik", ringkasan: "Hubungan Islam dan negara: 3 pandangan (integrasi: Islam=negara, sekularisasi: Islam & negara terpisah, simbiotik: saling mendukung). Indonesia menganut model simbiotik — Pancasila sebagai dasar negara, bukan berdasarkan syariat formal, namun nilai Islam terserap dalam Pancasila. Konsep ahlul halli wal 'aqdi (lembaga perwakilan) dalam Islam = parlemen modern.", poin: ["3 pandangan hubungan Islam-negara", "Indonesia: model simbiotik Islam-Pancasila", "Konsep syura (musyawarah) dalam pemerintahan", "Ahlul halli wal 'aqdi dan lembaga perwakilan"] },
          { no: 2, judul: "Partisipasi Politik Muslim", ringkasan: "Muslim wajib berpartisipasi dalam kehidupan politik untuk menegakkan keadilan. Kriteria pemimpin dalam Islam: muslim, adil, amanah, berilmu, mampu. Hak dan kewajiban warga negara Muslim: memilih pemimpin yang baik, mengkritik yang salah, taat selama tidak bertentangan dengan syariat. Korupsi adalah dosa besar — bertentangan dengan nilai amanah.", poin: ["Kewajiban berpartisipasi dalam politik", "Kriteria pemimpin ideal dalam Islam", "Kritik terhadap penguasa dalam Islam", "Islam dan pemberantasan korupsi"] }
        ],
        soal: ["Jelaskan 3 pandangan hubungan Islam dan negara!", "Apa kriteria pemimpin yang ideal menurut Islam?", "Bagaimana pandangan Islam terhadap korupsi?"]
      },
      {
        no: 9, judul: "Kerukunan dalam Keberagaman",
        kb: [
          { no: 1, judul: "Toleransi dan Kerukunan Beragama", ringkasan: "Toleransi (tasamuh) = menghargai perbedaan tanpa harus membenarkan semua keyakinan. Islam mengakui keberagaman sebagai sunnatullah (QS Al-Hujurat: 13). Tri Kerukunan Umat Beragama: intern umat beragama, antar umat beragama, antara umat beragama dan pemerintah. Konsep 'lakum dinukum wali'yadiin' — toleransi dalam muamalah, bukan aqidah.", poin: ["Pengertian toleransi dalam Islam (tasamuh)", "QS Al-Hujurat: 13 tentang keberagaman", "Tri Kerukunan Umat Beragama", "Batas toleransi: muamalah vs aqidah"] },
          { no: 2, judul: "Islam dan Pluralisme", ringkasan: "Pluralisme ≠ sinkretisme. Islam mengakui plural (banyak agama ada) tapi tidak menyamakan semua agama (sinkretisme). Dialog antar agama: untuk kerjasama sosial, bukan untuk mencampuradukkan aqidah. Peran Islam dalam menjaga NKRI: merawat kebhinnekaan, menolak radikalisme, mendukung persatuan nasional.", poin: ["Perbedaan pluralisme dan sinkretisme", "Dialog antar agama yang tepat", "Radikalisme dan Islam moderat", "Peran Muslim dalam menjaga NKRI"] }
        ],
        soal: ["Apa perbedaan toleransi dan sinkretisme dalam Islam?", "Jelaskan Tri Kerukunan Umat Beragama dan implementasinya!", "Bagaimana Islam moderat berkontribusi menjaga keutuhan NKRI?"]
      }
    ]
  },
  {
    id: "EMBS432101",
    title: "Sistem Informasi Manajemen",
    sks: 3, icon: "💼",
    color: "from-blue-700 to-blue-500",
    badge: "bg-blue-100 text-blue-800",
    accent: "#1d4ed8",
    totalModul: 9,
    schedule: { days: ["Selasa", "Jumat"], time: "Sore" },
    modules: [
      {
        no: 1, judul: "Teknologi Informasi & Keunggulan Kompetitif",
        kb: [
          { no: 1, judul: "Perkembangan Teknologi Informasi", ringkasan: "TI berkembang dari mainframe → PC → internet → cloud/mobile. Tren baru: Big Data, IoT, AI, Cloud Computing. TI mengubah cara berbisnis secara fundamental (disruptif). Perusahaan yang tidak beradaptasi akan kalah bersaing. Contoh: Gojek mengalahkan taksi konvensional berkat TI.", poin: ["Era perkembangan TI: mainframe → cloud", "Tren TI terkini: AI, Big Data, IoT, Cloud", "Dampak TI terhadap industri (disruption)", "Contoh transformasi digital bisnis Indonesia"] },
          { no: 2, judul: "Model Keunggulan Kompetitif Porter", ringkasan: "5 Kekuatan Porter: (1) ancaman pendatang baru, (2) kekuatan tawar pemasok, (3) kekuatan tawar pembeli, (4) ancaman produk substitusi, (5) persaingan antar pesaing. Strategi TI untuk keunggulan: cost leadership (TI menurunkan biaya), differentiation (TI membedakan produk), focus (TI menargetkan segmen). Value chain Porter: aktivitas primer & pendukung yang bisa dioptimalkan TI.", poin: ["5 Kekuatan Kompetitif Porter", "3 strategi generik Porter (cost, diff, focus)", "Value chain dan peran TI", "Contoh perusahaan menerapkan keunggulan via TI"] }
        ],
        soal: ["Jelaskan 5 kekuatan kompetitif Porter dan beri contoh!", "Bagaimana TI dapat membantu sebuah perusahaan mencapai keunggulan kompetitif?", "Sebutkan 3 tren teknologi informasi terkini dan dampaknya pada bisnis!"]
      },
      {
        no: 2, judul: "Prinsip dan Komponen Dasar Sistem",
        kb: [
          { no: 1, judul: "Konsep Dasar Sistem", ringkasan: "Sistem = kumpulan elemen yang saling berinteraksi untuk mencapai tujuan. Karakteristik sistem: memiliki komponen, batas (boundary), lingkungan luar, penghubung, masukan, keluaran, pengolah, dan tujuan. Sistem terbuka vs tertutup. Subsistem dan supersistem. Contoh: manusia sebagai sistem, organisasi sebagai sistem.", poin: ["Definisi dan karakteristik sistem (8 elemen)", "Sistem terbuka vs tertutup", "Subsistem, sistem, supersistem", "Feedback dan kontrol dalam sistem"] },
          { no: 2, judul: "Komponen Sistem Informasi", ringkasan: "SI terdiri dari: Hardware (perangkat keras), Software (perangkat lunak), Data (bahan baku informasi), Prosedur (aturan penggunaan), People (pengguna). Informasi = data yang sudah diolah dan bermakna. Kualitas informasi: akurat, tepat waktu, relevan, lengkap. Hierarki data: bit → byte → field → record → file → database.", poin: ["5 komponen SI: Hardware, Software, Data, Prosedur, People", "Perbedaan data dan informasi", "3 kualitas informasi: akurat, tepat waktu, relevan", "Hierarki data sampai database"] }
        ],
        soal: ["Sebutkan dan jelaskan 8 karakteristik sistem!", "Apa perbedaan data dan informasi? Beri contoh konkret!", "Jelaskan 5 komponen sistem informasi!"]
      },
      {
        no: 3, judul: "Jaringan dan Komunikasi Data",
        kb: [
          { no: 1, judul: "Jaringan Komputer", ringkasan: "Jaringan = sistem komunikasi antar komputer. Jenis: LAN (lokal, kantor), MAN (kota), WAN (antarnegara), Internet (global). Topologi: bus, ring, star, mesh. Model OSI 7 layer: Physical, Data Link, Network, Transport, Session, Presentation, Application. Protokol TCP/IP adalah standar internet.", poin: ["LAN, MAN, WAN, Internet — perbedaan & contoh", "Topologi jaringan: bus, ring, star, mesh", "Model OSI 7 layer (hafal urutannya!)", "Protokol TCP/IP dan DNS"] },
          { no: 2, judul: "Manajemen Data dan Basis Data", ringkasan: "DBMS (Database Management System) = perangkat lunak untuk mengelola database. Keunggulan DBMS dibanding file biasa: tidak redundan, konsisten, mudah diakses, aman. Model data: relasional (tabel), hierarki, jaringan, objek. SQL (Structured Query Language) untuk mengakses database relasional. Contoh DBMS: MySQL, Oracle, PostgreSQL.", poin: ["DBMS vs file biasa — keunggulan DBMS", "Model data relasional (tabel, baris, kolom)", "Perintah SQL dasar: SELECT, INSERT, UPDATE, DELETE", "Contoh DBMS: MySQL, Oracle, MS SQL Server"] }
        ],
        soal: ["Jelaskan perbedaan LAN, MAN, dan WAN beserta contoh!", "Apa itu DBMS? Jelaskan keunggulannya dibanding penyimpanan file biasa!", "Sebutkan 7 layer model OSI secara berurutan!"]
      },
      {
        no: 4, judul: "Sistem Perusahaan dan Sistem Pendukung Manajerial",
        kb: [
          { no: 1, judul: "ERP dan Sistem Transaksi", ringkasan: "TPS (Transaction Processing System) = memproses transaksi harian secara otomatis (kasir, ATM). ERP (Enterprise Resource Planning) = sistem terintegrasi yang menghubungkan semua fungsi bisnis (keuangan, SDM, produksi, distribusi). Contoh ERP: SAP, Oracle ERP, Odoo. MRP (Material Requirements Planning) = sistem perencanaan kebutuhan material produksi.", poin: ["TPS: fungsi dan contoh", "ERP: pengertian, modul, dan contoh", "Keunggulan dan tantangan implementasi ERP", "MRP dalam manajemen produksi"] },
          { no: 2, judul: "DSS dan Sistem Pendukung Keputusan", ringkasan: "DSS (Decision Support System) = sistem untuk membantu manajer membuat keputusan semi-terstruktur. Komponen DSS: model manajemen, data manajemen, dialog manajemen. ESS (Executive Support System) = DSS untuk level tertinggi, berupa dashboard. Analisis what-if: simulasi 'bagaimana jika kondisi X terjadi'. OLAP (Online Analytical Processing) untuk analisis multidimensi.", poin: ["DSS: komponen dan fungsi", "Perbedaan MIS, DSS, ESS", "Analisis what-if dalam DSS", "Business Intelligence dan OLAP"] }
        ],
        soal: ["Apa perbedaan TPS, MIS, DSS, dan ESS? Jelaskan dengan piramida manajemen!", "Jelaskan apa itu ERP dan mengapa perusahaan besar membutuhkannya!", "Apa yang dimaksud analisis what-if dalam DSS?"]
      },
      {
        no: 5, judul: "Pengelolaan Aset Informasi",
        kb: [
          { no: 1, judul: "Manajemen Pengetahuan (Knowledge Management)", ringkasan: "Pengetahuan > Informasi > Data. Tacit knowledge (dalam kepala manusia, sulit ditransfer) vs Explicit knowledge (terdokumentasi). Model SECI Nonaka: Socialization, Externalization, Combination, Internalization. KMS (Knowledge Management System) = sistem untuk menangkap, menyimpan, dan berbagi pengetahuan organisasi.", poin: ["Hierarki: Data → Informasi → Pengetahuan → Kebijaksanaan", "Tacit vs Explicit knowledge", "Model SECI Nonaka", "KMS dan contohnya (wiki perusahaan, forum internal)"] },
          { no: 2, judul: "Sistem Informasi Eksekutif & GIS", ringkasan: "EIS/ESS memberikan ringkasan informasi strategis untuk top management dalam format dashboard yang mudah dibaca. GIS (Geographic Information System) = sistem informasi yang mengelola data spasial/geografis. GIS digunakan untuk logistik, retail site selection, analisis pasar berdasarkan wilayah. Contoh: Google Maps API sebagai GIS.", poin: ["Fitur EIS/ESS: drill down, exception reporting", "GIS: pengertian dan komponen", "Aplikasi GIS dalam bisnis", "Dashboard executive dan KPI"] }
        ],
        soal: ["Jelaskan perbedaan tacit dan explicit knowledge dengan contoh!", "Apa itu model SECI Nonaka? Jelaskan 4 prosesnya!", "Bagaimana GIS dapat digunakan dalam keputusan bisnis?"]
      },
      {
        no: 6, judul: "Keamanan Sistem Informasi",
        kb: [
          { no: 1, judul: "Ancaman dan Kerentanan SI", ringkasan: "Ancaman SI: malware (virus, worm, trojan, ransomware), hacking, phishing, denial of service (DoS). Kerentanan: software bug, kelemahan password, human error. Dampak: kerugian finansial, kebocoran data, reputasi. Contoh kasus: ransomware WannaCry 2017, kebocoran data Tokopedia/BCA digital.", poin: ["Jenis ancaman: malware, hacking, phishing, DoS", "Kerentanan teknis vs manusiawi", "Dampak insiden keamanan SI", "Contoh kasus nyata di Indonesia"] },
          { no: 2, judul: "Kontrol dan Pengamanan SI", ringkasan: "Kontrol preventif: firewall, enkripsi, access control, autentikasi. Kontrol detektif: audit log, intrusion detection system. Kontrol korektif: backup & recovery, disaster recovery plan. Enkripsi: simetris (kunci sama) dan asimetris (public-private key). ISO 27001 = standar keamanan informasi internasional.", poin: ["Kontrol preventif, detektif, korektif", "Enkripsi simetris vs asimetris", "Backup, recovery, dan disaster recovery plan", "ISO 27001 dan GDPR/UU PDP Indonesia"] }
        ],
        soal: ["Sebutkan 4 jenis ancaman keamanan SI dan jelaskan masing-masing!", "Apa perbedaan enkripsi simetris dan asimetris?", "Jelaskan 3 jenis kontrol keamanan: preventif, detektif, dan korektif!"]
      },
      {
        no: 7, judul: "Pengembangan dan Akuisisi Sistem",
        kb: [
          { no: 1, judul: "SDLC dan Metode Pengembangan", ringkasan: "SDLC (System Development Life Cycle) = proses terstruktur pengembangan SI. Tahap: Perencanaan → Analisis → Desain → Implementasi → Pemeliharaan. Metode: Waterfall (linear, dokumentasi lengkap), Prototyping (model awal dulu), Agile (iteratif, fleksibel), RAD (Rapid Application Development). Peran: sistem analis, programmer, tester, project manager.", poin: ["5 tahap SDLC", "Waterfall vs Agile vs Prototyping", "Peran tim dalam pengembangan SI", "Dokumen SDLC: feasibility study, SRS, SDD"] },
          { no: 2, judul: "Akuisisi dan Outsourcing SI", ringkasan: "Pilihan pengembangan SI: build (buat sendiri), buy (beli paket jadi), atau outsource (serahkan ke pihak ketiga). Pertimbangan: biaya, waktu, keahlian, kebutuhan kustomisasi. Cloud computing sebagai alternatif: SaaS (beli langganan software), PaaS (platform cloud), IaaS (infrastruktur cloud). Kontrak outsourcing: SLA (Service Level Agreement).", poin: ["Build vs Buy vs Outsource", "Cloud: SaaS, PaaS, IaaS (beri contoh!)", "SLA dalam outsourcing TI", "Open source sebagai pilihan alternatif"] }
        ],
        soal: ["Jelaskan 5 tahap SDLC secara lengkap!", "Apa perbedaan metode Waterfall dan Agile? Kapan masing-masing digunakan?", "Jelaskan perbedaan SaaS, PaaS, dan IaaS beserta contohnya!"]
      },
      {
        no: 8, judul: "E-Business dan E-Commerce",
        kb: [
          { no: 1, judul: "E-Commerce dan Model Bisnis Digital", ringkasan: "E-commerce = transaksi jual beli via internet. Model: B2C (bisnis ke konsumen, contoh: Tokopedia), B2B (bisnis ke bisnis), C2C (konsumen ke konsumen, contoh: OLX), G2C (pemerintah ke warga). E-business lebih luas dari e-commerce: meliputi semua proses bisnis yang menggunakan internet. Ekosistem digital Indonesia: Gojek, Tokopedia, Bukalapak.", poin: ["4 model e-commerce: B2C, B2B, C2C, G2C", "E-commerce vs e-business", "Ekosistem startup Indonesia (unicorn)", "Pembayaran digital: e-wallet, QRIS"] },
          { no: 2, judul: "Transformasi Digital Organisasi", ringkasan: "Transformasi digital = integrasi teknologi digital ke semua aspek bisnis, mengubah cara organisasi beroperasi dan memberikan nilai. Tantangan: resistensi budaya, biaya, keamanan. Framework transformasi: 4 pilar (strategi, budaya, operasi, teknologi). Digital maturity model: level 1 (digitizing) → level 5 (digital native).", poin: ["Definisi transformasi digital", "4 pilar transformasi digital", "Hambatan transformasi digital", "Digital maturity model dan posisi Indonesia"] }
        ],
        soal: ["Jelaskan 4 model e-commerce dan beri contoh bisnis Indonesia!", "Apa perbedaan e-commerce dan e-business?", "Apa saja tantangan utama transformasi digital organisasi di Indonesia?"]
      },
      {
        no: 9, judul: "Etika dan Implikasi Sosial Sistem Informasi",
        kb: [
          { no: 1, judul: "Etika dalam Penggunaan SI", ringkasan: "Isu etika SI: privasi (hak data pribadi), akurasi (tanggung jawab informasi yang benar), property (hak cipta & IP), access (kesempatan akses yang adil). Framework etika: utilitarian (manfaat terbesar), deontological (aturan moral), virtue ethics (karakter). Kode etik profesi TI: ACM Code of Ethics, IEEE Code of Ethics.", poin: ["4 isu etika SI: PAPA (Privacy, Accuracy, Property, Access)", "Framework pengambilan keputusan etis", "UU ITE Indonesia dan implikasinya", "Kode etik profesi TI"] },
          { no: 2, judul: "Implikasi Sosial SI", ringkasan: "Kesenjangan digital (digital divide) = ketidaksetaraan akses teknologi antar kelompok/wilayah. SI mengubah pola kerja: WFH, gig economy, otomasi pekerjaan. Dampak AI: menggantikan pekerjaan rutin, membutuhkan skill baru. Tanggung jawab sosial perusahaan teknologi. Regulasi data: GDPR (Eropa), UU PDP (Indonesia 2022).", poin: ["Kesenjangan digital dan solusinya", "Perubahan dunia kerja akibat digitalisasi", "Dampak AI terhadap ketenagakerjaan", "UU PDP 2022 dan perlindungan data pribadi"] }
        ],
        soal: ["Jelaskan 4 isu etika SI (PAPA) beserta contoh kasusnya!", "Apa yang dimaksud kesenjangan digital? Bagaimana solusinya di Indonesia?", "Apa isi pokok UU PDP Indonesia 2022 dan mengapa penting?"]
      }
    ]
  },
  {
    id: "MKWN410901",
    title: "Pendidikan Kewarganegaraan",
    sks: 2, icon: "🇮🇩",
    color: "from-red-700 to-red-500",
    badge: "bg-red-100 text-red-800",
    accent: "#dc2626",
    totalModul: 6,
    schedule: { days: ["Rabu", "Sabtu"], time: "Malam (hafalan)" },
    modules: [
      {
        no: 1, judul: "Dinamika Pendidikan Kewarganegaraan",
        kb: [
          { no: 1, judul: "Sejarah dan Urgensi PKn", ringkasan: "PKn merupakan amanat UU No. 12 Tahun 2012 tentang Pendidikan Tinggi. PKn wajib bagi semua mahasiswa S1 dan Diploma. Tujuan: membentuk warga negara yang cerdas, bertanggung jawab, dan berkarakter. Landasan hukum: UUD 1945, Pancasila, UU Sisdiknas. Perkembangan PKn: dari Civics (1950-an) → Pendidikan Moral Pancasila → PKn saat ini.", poin: ["Dasar hukum PKn di PT: UU No. 12/2012 Pasal 35 ayat 3", "Tujuan PKn: smart and good citizen", "Sejarah perkembangan PKn di Indonesia", "PKn sebagai pendidikan karakter bangsa"] },
          { no: 2, judul: "Identitas Nasional", ringkasan: "Identitas nasional = ciri khas bangsa yang membedakan dari bangsa lain. Unsur identitas nasional Indonesia: Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI. Identitas primordial (etnik, agama, bahasa daerah) vs identitas nasional. Proses pembentukan bangsa Indonesia: perjuangan bersama melawan penjajah. Globalisasi mengancam identitas nasional → perlu penguatan.", poin: ["Pengertian identitas nasional", "4 pilar identitas: Pancasila, UUD 1945, Bhinneka TI, NKRI", "Primordialisme vs nasionalisme", "Tantangan identitas di era globalisasi"] }
        ],
        soal: ["Jelaskan dasar hukum PKn di perguruan tinggi!", "Sebutkan 4 unsur identitas nasional Indonesia!", "Apa ancaman globalisasi terhadap identitas nasional dan bagaimana mengatasinya?"]
      },
      {
        no: 2, judul: "Hakikat Warga Negara dan Kewarganegaraan",
        kb: [
          { no: 1, judul: "Warga Negara dan Kewarganegaraan", ringkasan: "Warga negara = anggota sah suatu negara yang memiliki hak dan kewajiban. Asas kewarganegaraan: ius soli (tempat lahir, contoh: AS, Brasil), ius sanguinis (keturunan, contoh: Indonesia, Jerman). Apatride = tidak memiliki kewarganegaraan. Bipatride = memiliki dua kewarganegaraan. UU No. 12 Tahun 2006 tentang Kewarganegaraan RI.", poin: ["Asas ius soli vs ius sanguinis", "Apatride dan bipatride", "UU No. 12/2006 tentang Kewarganegaraan", "Kewarganegaraan ganda terbatas di Indonesia"] },
          { no: 2, judul: "Hak dan Kewajiban Warga Negara", ringkasan: "Hak warga negara (UUD 1945 Pasal 27-34): hak pekerjaan, pendidikan, kesehatan, bela negara, persamaan hukum, kebebasan beragama. Kewajiban: membayar pajak, bela negara, mentaati hukum, menghormati HAM orang lain. Hubungan hak-kewajiban: timbal balik, tidak bisa hanya menuntut hak tanpa kewajiban. Konsep warga negara aktif vs pasif.", poin: ["Hak warga negara (Pasal 27-34 UUD 1945)", "Kewajiban warga negara", "Hubungan hak dan kewajiban", "Warga negara aktif dalam demokrasi"] }
        ],
        soal: ["Jelaskan perbedaan asas ius soli dan ius sanguinis dengan contoh negara!", "Sebutkan 5 hak dan 3 kewajiban warga negara dalam UUD 1945!", "Apa yang dimaksud apatride dan bagaimana solusinya menurut hukum Indonesia?"]
      },
      {
        no: 3, judul: "Negara, Konstitusi, dan Penegakan Hukum",
        kb: [
          { no: 1, judul: "Konsep Negara dan Konstitusi", ringkasan: "Negara = organisasi manusia dengan 4 unsur: rakyat, wilayah, pemerintah, pengakuan. Teori asal-usul negara: teokrasi, kekuatan, perjanjian sosial (Locke, Rousseau, Hobbes). Konstitusi = hukum dasar tertinggi. UUD 1945 sebagai konstitusi RI mengalami 4 amandemen (1999-2002). Sistem pemerintahan: presidensial (RI) vs parlementer (Inggris).", poin: ["4 unsur negara", "Teori perjanjian sosial: Locke, Rousseau, Hobbes", "UUD 1945 dan 4 amandemennya (perubahan penting)", "Presidensial vs parlementer"] },
          { no: 2, judul: "Lembaga Negara dan Penegakan Hukum", ringkasan: "Lembaga negara RI pasca amandemen: MPR, DPR, DPD (legislatif), Presiden+Wapres (eksekutif), MA+MK+KY (yudikatif), BPK. Trias politica: pemisahan kekuasaan legislatif-eksekutif-yudikatif (Montesquieu). Penegakan hukum: Kepolisian, Kejaksaan, Pengadilan, KPK, LPSK. Independensi peradilan penting untuk rule of law.", poin: ["Lembaga negara RI lengkap dan fungsinya", "Trias politica Montesquieu", "Lembaga penegak hukum: Polisi, Jaksa, Hakim, KPK", "Rule of law vs rule of man"] }
        ],
        soal: ["Sebutkan 4 unsur terbentuknya negara!", "Jelaskan lembaga-lembaga negara RI beserta fungsinya!", "Apa perbedaan sistem pemerintahan presidensial dan parlementer?"]
      },
      {
        no: 4, judul: "Demokrasi di Indonesia",
        kb: [
          { no: 1, judul: "Konsep dan Nilai Demokrasi", ringkasan: "Demokrasi = pemerintahan dari rakyat, oleh rakyat, untuk rakyat. Nilai demokrasi: kebebasan, persamaan, partisipasi, pluralisme, akuntabilitas. Sejarah demokrasi Indonesia: Demokrasi Liberal (1950-1959), Demokrasi Terpimpin (1959-1966), Demokrasi Pancasila Orba (1966-1998), Demokrasi Reformasi (1998-kini). Ciri demokrasi Pancasila: musyawarah mufakat, gotong royong.", poin: ["Definisi dan nilai-nilai demokrasi", "Sejarah 4 periode demokrasi Indonesia", "Ciri khas Demokrasi Pancasila", "Demokrasi prosedural vs substansial"] },
          { no: 2, judul: "Pemilu dan Partisipasi Politik", ringkasan: "Pemilu = mekanisme demokrasi untuk memilih pemimpin dan wakil rakyat. Asas Pemilu: LUBER JURDIL (Langsung, Umum, Bebas, Rahasia, Jujur, Adil). Lembaga penyelenggara: KPU, Bawaslu. Partai politik: fungsi (rekrutmen, agregasi kepentingan, sosialisasi politik). Partisipasi politik warga: memilih, demonstrasi damai, petisi, keterlibatan partai.", poin: ["Asas Pemilu: LUBER JURDIL", "KPU, Bawaslu, dan DKPP", "Fungsi partai politik", "Bentuk partisipasi politik warga negara"] }
        ],
        soal: ["Jelaskan 4 periode perkembangan demokrasi di Indonesia!", "Apa kepanjangan dan makna LUBER JURDIL dalam Pemilu?", "Sebutkan 3 fungsi partai politik dalam sistem demokrasi!"]
      },
      {
        no: 5, judul: "Hak Asasi Manusia di Indonesia",
        kb: [
          { no: 1, judul: "Konsep dan Sejarah HAM", ringkasan: "HAM = hak dasar yang dimiliki setiap manusia sejak lahir, bersifat universal, tidak dapat dicabut. Generasi HAM: Gen 1 (sipil & politik: bebas berbicara, memilih), Gen 2 (ekonomi, sosial, budaya: hak kerja, pendidikan), Gen 3 (kolektif: hak pembangunan, lingkungan). Sejarah: Magna Carta (1215) → Deklarasi Perancis (1789) → UDHR PBB (1948). Perkembangan HAM di Indonesia: UUD 1945 Pasal 28A-28J.", poin: ["Pengertian dan ciri HAM (universal, tidak dapat dicabut)", "3 generasi HAM", "Sejarah HAM: Magna Carta → UDHR", "HAM dalam UUD 1945 Pasal 28A-28J"] },
          { no: 2, judul: "Penegakan HAM di Indonesia", ringkasan: "Lembaga HAM: Komnas HAM, Komnas Perempuan, KPAI. Pelanggaran HAM berat: genosida dan kejahatan terhadap kemanusiaan. Pengadilan HAM Ad Hoc untuk kasus masa lalu (Tanjung Priok, Timtim). UU No. 39 Tahun 1999 tentang HAM, UU No. 26 Tahun 2000 tentang Pengadilan HAM. HAM harus diimbangi dengan kewajiban — tidak absolut.", poin: ["Komnas HAM, Komnas Perempuan, KPAI", "Pelanggaran HAM ringan vs berat", "UU No. 39/1999 dan UU No. 26/2000", "Kasus pelanggaran HAM di Indonesia"] }
        ],
        soal: ["Jelaskan 3 generasi HAM beserta contoh hak di setiap generasi!", "Sebutkan lembaga penegak HAM di Indonesia beserta tugasnya!", "Jelaskan perbedaan pelanggaran HAM ringan dan berat!"]
      },
      {
        no: 6, judul: "Wawasan Nusantara, Integrasi Nasional & Globalisasi",
        kb: [
          { no: 1, judul: "Wawasan Nusantara dan Integrasi Nasional", ringkasan: "Wawasan Nusantara = cara pandang dan sikap bangsa Indonesia tentang diri dan lingkungannya, mengutamakan persatuan dan kesatuan wilayah. Dasar hukum: TAP MPR No. II/MPR/1983. Indonesia sebagai archipelagic state: 17.504 pulau, 1.340 suku, 652 bahasa daerah. Integrasi nasional: proses menyatukan perbedaan menjadi kesatuan NKRI. Ancaman integrasi: separatisme (GAM, OPM), konflik SARA.", poin: ["Pengertian dan dasar hukum Wawasan Nusantara", "Indonesia sebagai negara kepulauan", "Integrasi nasional: pengertian dan proses", "Ancaman: separatisme, konflik SARA, radikalisme"] },
          { no: 2, judul: "Ketahanan Nasional dan Globalisasi", ringkasan: "Ketahanan nasional = kondisi dinamis yang mengandung kemampuan mengembangkan kekuatan nasional. ASTAGATRA: 8 gatra ketahanan nasional (alam: geografi, SDA, penduduk; sosial: ideologi, politik, ekonomi, sosial-budaya, hankam). Globalisasi: peluang (pasar global, transfer teknologi) dan ancaman (westernisasi, dominasi asing). Bela negara bukan hanya militer — termasuk menjaga budaya, ekonomi, dan ideologi.", poin: ["ASTAGATRA: 8 gatra ketahanan nasional", "Globalisasi: peluang dan ancaman", "Bela negara non-militer", "Peran mahasiswa dalam menjaga ketahanan nasional"] }
        ],
        soal: ["Jelaskan konsep Wawasan Nusantara dan dasar hukumnya!", "Sebutkan dan jelaskan ASTAGATRA dalam ketahanan nasional!", "Apa peluang dan ancaman globalisasi bagi Indonesia?"]
      }
    ]
  },
  {
    id: "MSIM420302",
    title: "Algoritma & Pemrograman",
    sks: 3, icon: "💻",
    color: "from-purple-700 to-purple-500",
    badge: "bg-purple-100 text-purple-800",
    accent: "#7c3aed",
    totalModul: 9,
    schedule: { days: ["Senin", "Kamis"], time: "Pagi (aktif berpikir)" },
    modules: [
      { no: 1, judul: "Algoritma dan Bahasa Pemrograman", kb: [
        { no: 1, judul: "Konsep Algoritma", ringkasan: "Algoritma = urutan langkah-langkah logis, sistematis, dan terbatas untuk menyelesaikan masalah. Ciri wajib algoritma: (1) Input ≥ 0, (2) Output ≥ 1, (3) Definiteness (jelas tidak ambigu), (4) Finiteness (pasti berhenti), (5) Effectiveness (setiap langkah dapat dilaksanakan). Contoh sederhana: algoritma menukar nilai dua variabel (perlu variabel sementara/temp!).", poin: ["5 ciri algoritma yang baik (IDFFE)", "Perbedaan algoritma dan program", "Contoh algoritma menukar 2 variabel (butuh temp!)", "Kompleksitas algoritma: O(n), O(n²), O(log n)"] },
        { no: 2, judul: "Bahasa Pemrograman Java", ringkasan: "Java adalah bahasa OOP (Object Oriented Programming). Prinsip Java: platform independent (Write Once Run Anywhere via JVM). Struktur program Java dasar: public class NamaKelas { public static void main(String[] args) { ... } }. Tipe data: int, double, boolean, char, String. Operator: aritmatika (+,-,*,/,%), relasi (==,!=,<,>), logika (&&, ||, !).", poin: ["Sejarah dan keunggulan Java", "Struktur program Java (class, main method)", "Tipe data primitif Java: int, double, char, boolean", "JDK, JRE, JVM — bedanya apa?"] }
      ], soal: ["Tuliskan algoritma untuk menukar nilai variabel A dan B tanpa kehilangan nilai!", "Apa 5 ciri algoritma yang baik? Jelaskan masing-masing!", "Buat program Java sederhana yang menampilkan 'Halo, saya mahasiswa UT!'"] },
      { no: 2, judul: "Representasi Algoritma", kb: [
        { no: 1, judul: "Flowchart", ringkasan: "Flowchart = representasi grafis algoritma menggunakan simbol standar. Simbol: Terminal/Oval (Mulai/Selesai), Proses/Persegi panjang (operasi), Keputusan/Belah ketupat (percabangan Ya/Tidak), I/O/Jajar genjang (input/output), Konektor/Lingkaran. Aturan: satu alur masuk per proses, tidak boleh ada loop tak terhingga tanpa kondisi berhenti.", poin: ["5 simbol flowchart dan fungsinya", "Aturan menggambar flowchart", "Flowchart percabangan (if-else)", "Flowchart perulangan (while, for)"] },
        { no: 2, judul: "Pseudocode", ringkasan: "Pseudocode = penulisan algoritma menggunakan bahasa campuran (Indonesia/Inggris) yang menyerupai struktur program. Keunggulan: mudah dibaca manusia, mudah dikonversi ke bahasa pemrograman. Struktur: BEGIN...END, IF...THEN...ELSE...ENDIF, WHILE...DO...ENDWHILE, FOR...TO...ENDFOR, READ (input), WRITE/PRINT (output).", poin: ["Sintaks pseudocode standar", "Konversi flowchart → pseudocode → Java", "Pseudocode percabangan dan perulangan", "Praktik: tulis pseudocode mencari nilai max 3 angka"] }
      ], soal: ["Gambarkan flowchart untuk menentukan bilangan positif, negatif, atau nol!", "Tuliskan pseudocode untuk menghitung faktorial n!", "Konversikan flowchart pencarian bilangan genap ke pseudocode!"] },
      { no: 3, judul: "Praktikum 1", kb: [
        { no: 1, judul: "Implementasi Algoritma Dasar di Java", ringkasan: "Praktikum: implementasi algoritma dasar ke Java. Input dengan Scanner: Scanner sc = new Scanner(System.in); int x = sc.nextInt(); Output: System.out.println(). Latihan: program konversi suhu (Celcius ke Fahrenheit: F = C×9/5 + 32), program luas segitiga (L = 0.5×a×t), program konversi detik ke jam-menit-detik.", poin: ["Penggunaan Scanner untuk input", "System.out.println() vs System.out.print()", "Program konversi sederhana", "Kompilasi dan eksekusi program Java"] },
        { no: 2, judul: "Debugging dan Testing", ringkasan: "Bug = kesalahan dalam program. Jenis error: syntax error (grammar Java salah, terdeteksi saat kompilasi), runtime error (crash saat berjalan, contoh: divide by zero), logic error (program jalan tapi hasil salah). Debugging: proses menemukan dan memperbaiki bug. Teknik: print debugging, step-by-step dengan IDE debugger.", poin: ["3 jenis error: syntax, runtime, logic", "Teknik debugging: print & IDE debugger", "Test case: input biasa, input batas, input ekstrem", "Komentar dalam kode (// dan /* */)"] }
      ], soal: ["Buat program Java menghitung BMI (berat/tinggi²) dan kategorikannya!", "Apa perbedaan syntax error, runtime error, dan logic error? Beri contoh!", "Buat test case untuk program yang menentukan nilai huruf (A/B/C/D/E)!"] },
      { no: 4, judul: "Bahasa Pemrograman Java (Lanjutan)", kb: [
        { no: 1, judul: "Struktur Kontrol: Percabangan", ringkasan: "If-else: percabangan sederhana. If-else if-else: percabangan bertingkat untuk banyak kondisi. Switch-case: percabangan berdasarkan nilai tunggal (efisien untuk menu). Operator ternary: (kondisi) ? nilaiBenar : nilaiSalah. Contoh: String ket = (nilai>=60) ? 'Lulus' : 'Tidak Lulus';", poin: ["Sintaks if, if-else, if-else if-else di Java", "Switch-case dan kapan digunakannya", "Operator ternary (? :)", "Nested if (percabangan bersarang)"] },
        { no: 2, judul: "Struktur Kontrol: Perulangan", ringkasan: "For loop: untuk jumlah iterasi yang diketahui. for(int i=0; i<n; i++). While loop: selama kondisi true. Do-while: minimal satu kali dieksekusi. Break: keluar dari loop. Continue: lompat ke iterasi berikutnya. Nested loop: for di dalam for (untuk matriks, pola bintang).", poin: ["Sintaks for, while, do-while di Java", "Kapan pakai for vs while", "Break dan continue", "Nested loop dan contoh penggunaannya"] }
      ], soal: ["Buat program Java menampilkan tabel perkalian 1-10 dengan nested loop!", "Buat program konversi nilai angka ke huruf menggunakan if-else if!", "Kapan menggunakan switch-case lebih baik daripada if-else? Beri contoh!"] },
      { no: 5, judul: "Operator, Perulangan, dan Kondisi if di Java", kb: [
        { no: 1, judul: "Operator Java Lengkap", ringkasan: "Operator aritmatika: +, -, *, /, % (modulo). Operator penugasan: =, +=, -=, *=, /=. Increment/decrement: ++x (pre), x++ (post). Operator relasi: ==, !=, <, >, <=, >=. Operator logika: && (AND), || (OR), ! (NOT). Operator bitwise: &, |, ^, ~, <<, >>. Precedence (prioritas): () > ! > */ % > +- > relasi > && > ||.", poin: ["Operator aritmatika dan contohnya", "Perbedaan ++x dan x++", "Operator relasi dan logika", "Operator precedence (aturan prioritas)"] },
        { no: 2, judul: "Latihan Soal Gabungan", ringkasan: "Pola soal ujian algoritma: (1) trace algoritma (lacak nilai variabel), (2) buat flowchart dari deskripsi, (3) tulis pseudocode/Java dari flowchart, (4) temukan error dalam kode. Tips trace: buat tabel kolom (variabel, nilai, kondisi, output). Selalu periksa kondisi loop: kapan mulai, kapan berhenti, berapa kali iterasi.", poin: ["Teknik trace algoritma dengan tabel", "Menghitung jumlah iterasi loop", "Konversi antar representasi algoritma", "Pola soal ujian yang sering muncul"] }
      ], soal: ["Trace kode berikut: int x=1; while(x<10){if(x%2==0) System.out.print(x+' '); x+=3;}", "Berapa output: int a=5, b=3; System.out.println(a++ + ++b);", "Buat flowchart untuk FizzBuzz (1-20, %3='Fizz', %5='Buzz', %15='FizzBuzz')!"] },
      { no: 6, judul: "Praktikum 2", kb: [
        { no: 1, judul: "Program Percabangan dan Perulangan", ringkasan: "Praktikum implementasi: program menu menggunakan switch-case dan while, program pola bintang menggunakan nested for, program deret angka (Fibonacci, prima, faktorial). Pola bintang contoh: untuk n=4 cetak: * ** *** ****. Fibonacci: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).", poin: ["Program menu interaktif (switch + while)", "Pola bintang dengan nested for", "Deret Fibonacci dengan loop", "Program mencari bilangan prima dengan perulangan"] },
        { no: 2, judul: "Studi Kasus Kompleks", ringkasan: "Studi kasus: program kasir sederhana (input nama barang, harga, qty; hitung total; diskon jika >500rb). Program konversi nilai akhir mahasiswa (rata-rata UTS 30%, UAS 40%, Tugas 30%; output nilai huruf). Program absensi (input 5 data, hitung persentase hadir).", poin: ["Program kasir dengan diskon", "Program perhitungan nilai akhir", "Validasi input (input tidak boleh negatif)", "Formatasi output dengan printf"] }
      ], soal: ["Buat program Java menampilkan bilangan prima dari 1-100!", "Buat program kasir yang menghitung total belanja dan diskon 10% jika total > 500.000!", "Buat program menghitung nilai akhir dengan bobot UTS 30%, UAS 40%, Tugas 30%!"] },
      { no: 7, judul: "Array, Method, dan Eksepsi", kb: [
        { no: 1, judul: "Array di Java", ringkasan: "Array = kumpulan elemen bertipe sama dengan indeks. Deklarasi: int[] nilai = new int[5]; atau int[] nilai = {80, 75, 90, 85, 70}; Indeks mulai dari 0! Array 2D: int[][] matriks = new int[3][4]; Iterasi array dengan for atau for-each. Algoritma pada array: cari max/min, urutkan (bubble sort), cari elemen (linear search).", poin: ["Deklarasi dan inisialisasi array", "Indeks array dimulai dari 0", "Array 2D dan traversalnya", "Algoritma: cari max, cari min, linear search, bubble sort"] },
        { no: 2, judul: "Method (Fungsi) dan Eksepsi", ringkasan: "Method = blok kode yang bisa dipanggil berulang kali. Sintaks: tipeReturn namaMethod(parameter) { ... return nilai; }. void = tidak return nilai. Method overloading: nama sama, parameter berbeda. Eksepsi = kondisi error yang bisa ditangani. try-catch-finally: try {kode berisiko} catch(Exception e) {tangani error} finally {selalu dieksekusi}.", poin: ["Sintaks method: return type, nama, parameter, body", "Method void vs method dengan return value", "Method overloading", "try-catch-finally untuk exception handling"] }
      ], soal: ["Buat method Java untuk mencari nilai maksimum dari array integer!", "Jelaskan perbedaan method dengan return value dan void, beri contoh!", "Buat program dengan try-catch untuk menangani pembagian dengan nol!"] },
      { no: 8, judul: "String, StringBuffer, dan Math", kb: [
        { no: 1, judul: "Manipulasi String di Java", ringkasan: "String di Java adalah objek, bukan tipe primitif. Method String penting: length() panjang string, charAt(i) karakter ke-i, substring(a,b) potong string, indexOf('x') posisi karakter, toLowerCase()/toUpperCase() ubah huruf, trim() hapus spasi, split() pecah string, equals()/equalsIgnoreCase() bandingkan. StringBuffer/StringBuilder: untuk manipulasi string yang sering diubah (lebih efisien dari String).", poin: ["String adalah objek di Java (immutable)", "Method String: length, charAt, substring, indexOf, split", "String vs StringBuffer vs StringBuilder", "Konversi: Integer.parseInt(), String.valueOf()"] },
        { no: 2, judul: "Kelas Math di Java", ringkasan: "Kelas Math menyediakan fungsi matematika. Method penting: Math.abs(x) nilai mutlak, Math.pow(x,y) perpangkatan, Math.sqrt(x) akar kuadrat, Math.max(a,b) nilai terbesar, Math.min(a,b), Math.round(x) pembulatan, Math.floor(x) bulatkan ke bawah, Math.ceil(x) bulatkan ke atas, Math.random() bilangan acak 0.0-1.0.", poin: ["Math.pow, Math.sqrt, Math.abs", "Math.round, Math.floor, Math.ceil", "Math.random() dan penggunaannya", "Konstanta: Math.PI, Math.E"] }
      ], soal: ["Buat program yang membalikkan string input pengguna!", "Jelaskan perbedaan String dan StringBuffer dalam Java!", "Buat program yang menghasilkan 5 bilangan acak antara 1-100 menggunakan Math.random()!"] },
      { no: 9, judul: "Praktikum 3", kb: [
        { no: 1, judul: "OOP Dasar: Class dan Object", ringkasan: "OOP = paradigma pemrograman berbasis objek. Class = blueprint/cetak biru. Object = instansi dari class. Komponen class: attribute (field/variabel), method (perilaku), constructor (inisialisasi). 4 pilar OOP: Encapsulation (sembunyikan detail), Inheritance (pewarisan), Polymorphism (banyak bentuk), Abstraction (sembunyikan kompleksitas). Contoh: Class Mahasiswa {String nim; String nama; void tampilInfo(){}}", poin: ["Class vs Object", "Attribute, method, constructor", "4 pilar OOP (EIPA)", "Contoh class sederhana di Java"] },
        { no: 2, judul: "Proyek Mini: Sistem Nilai Mahasiswa", ringkasan: "Studi kasus integrasi: sistem nilai mahasiswa menggunakan array dan method. Class Mahasiswa dengan attribute: nim, nama, nilai[]. Method: hitungRata(), getNilaiHuruf(). Main program: input data 5 mahasiswa, tampilkan laporan nilai, cari nilai tertinggi. Review semua materi Java: tipe data, kontrol alur, array, method, string, OOP.", poin: ["Integrasi array, method, dan String", "Desain class sederhana", "Input/output terformat", "Review seluruh materi untuk ujian"] }
      ], soal: ["Buat class Mahasiswa dengan attribute nim, nama, dan array nilai 3 mata kuliah, tambahkan method hitungRataRata()!", "Jelaskan 4 pilar OOP beserta contoh sederhana di Java!", "Buat program lengkap: input data 3 mahasiswa, tampilkan nama dan rata-rata nilainya!"] }
    ]
  },
  {
    id: "MSIM420102",
    title: "Sistem Operasi",
    sks: 3, icon: "🖥️",
    color: "from-orange-700 to-orange-500",
    badge: "bg-orange-100 text-orange-800",
    accent: "#ea580c",
    totalModul: 9,
    schedule: { days: ["Selasa", "Jumat"], time: "Sore" },
    modules: [
      { no: 1, judul: "Pengenalan Sistem Operasi", kb: [
        { no: 1, judul: "Konsep Dasar SO", ringkasan: "SO = perangkat lunak yang mengelola hardware dan menyediakan layanan untuk aplikasi. Fungsi SO: resource manager (CPU, memori, I/O), extended machine (menyembunyikan kompleksitas hardware), lingkungan eksekusi program. Komputer tidak bisa digunakan tanpa SO. Layering: Hardware → Kernel → Shell/Library → Aplikasi → User.", poin: ["Definisi dan 3 fungsi SO", "Layering sistem komputer", "Sejarah SO: batch → multiprogramming → time-sharing → PC", "SO populer: Windows, Linux, Android, iOS"] },
        { no: 2, judul: "Struktur Sistem Operasi", ringkasan: "Kernel = inti SO yang berjalan di mode privileged. Jenis kernel: monolithic (semua dalam satu kernel, contoh: Linux), microkernel (minimal, layanan di user space, contoh: Minix), hybrid (kompromi, contoh: Windows NT). System call = antarmuka antara program user dan kernel. Contoh system call: open(), read(), write(), fork(), exit().", poin: ["Kernel: monolithic vs microkernel vs hybrid", "System call dan contohnya", "User mode vs kernel mode", "Shell sebagai antarmuka pengguna"] }
      ], soal: ["Jelaskan 3 fungsi utama sistem operasi!", "Apa perbedaan monolithic kernel dan microkernel? Beri contoh masing-masing!", "Apa itu system call? Sebutkan 5 contoh system call!"] },
      { no: 2, judul: "Manajemen Proses", kb: [
        { no: 1, judul: "Konsep Proses dan Thread", ringkasan: "Proses = program yang sedang dieksekusi, memiliki PCB (Process Control Block) yang berisi PID, status, program counter, register, memori. 5 status proses: New → Ready → Running → Waiting → Terminated. Transisi: New→Ready (admitted), Ready→Running (scheduler dispatch), Running→Waiting (I/O request), Waiting→Ready (I/O complete), Running→Terminated (exit). Thread = unit eksekusi terkecil dalam proses. Multithread: efisien berbagi resource.", poin: ["PCB: isi dan fungsinya", "5 status proses dan transisinya (hafal diagram!)", "Proses vs Thread", "Keuntungan multithreading"] },
        { no: 2, judul: "Penjadwalan CPU", ringkasan: "Penjadwalan CPU = memutuskan proses mana yang dapat CPU. Kriteria: CPU utilization (max), throughput (max), turnaround time (min), waiting time (min), response time (min). Algoritma: FCFS (non-preemptive, adil tapi convoy effect), SJF (optimal avg waiting time, tapi starvation), Round Robin (time quantum, preemptive, adil), Priority Scheduling (bisa starvation → aging).", poin: ["5 kriteria penjadwalan CPU", "FCFS: cara kerja, Gantt chart, hitung avg waiting time", "SJF: cara kerja dan masalah starvation", "Round Robin: time quantum dan tradeoff", "Priority Scheduling dan aging"] }
      ], soal: ["Gambarkan diagram transisi status proses (5 status)!", "Hitung average waiting time: P1(burst=6ms), P2(burst=3ms), P3(burst=8ms) dengan FCFS dan SJF!", "Jelaskan Round Robin dengan time quantum=2 untuk P1(5ms), P2(3ms), P3(4ms)!"] },
      { no: 3, judul: "Sinkronisasi Proses", kb: [
        { no: 1, judul: "Critical Section dan Race Condition", ringkasan: "Race condition = kondisi ketika hasil bergantung urutan eksekusi proses concurrent. Critical section = bagian kode yang mengakses resource bersama. Syarat solusi critical section: (1) Mutual exclusion (hanya 1 proses masuk), (2) Progress (tidak block jika tidak ada di CS), (3) Bounded waiting (batas maksimal menunggu). Solusi: Peterson's algorithm (2 proses), semaphore, mutex.", poin: ["Race condition dan contohnya", "3 syarat solusi critical section", "Mutex (binary semaphore)", "Semaphore: wait(S) dan signal(S)"] },
        { no: 2, judul: "Deadlock", ringkasan: "Deadlock = kondisi saling tunggu permanen antar proses. 4 kondisi Coffman (semua harus ada untuk deadlock): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Metode penanganan: Prevention (hilangkan 1 kondisi Coffman), Avoidance (Banker's Algorithm), Detection & Recovery (izinkan terjadi lalu recovery), Ignorance (algoritma ostrich — abaikan, dipakai Windows/Linux).", poin: ["4 kondisi Coffman — hafal!", "Prevention: hilangkan mana yang paling mudah", "Avoidance: Banker's Algorithm (safe state)", "Detection & Recovery vs Ignorance"] }
      ], soal: ["Jelaskan 4 kondisi Coffman untuk terjadinya deadlock!", "Apa perbedaan deadlock prevention dan deadlock avoidance?", "Jelaskan konsep semaphore dan berikan contoh penggunaannya!"] },
      { no: 4, judul: "Manajemen Memori", kb: [
        { no: 1, judul: "Teknik Manajemen Memori", ringkasan: "Manajemen memori = mengalokasikan memori fisik ke proses-proses yang berjalan. Teknik: Contiguous allocation (satu blok berurutan: first fit, best fit, worst fit), Paging (memori dibagi frame sama besar; proses dibagi page; page table memetakan page ke frame), Segmentation (berdasarkan segmen logis: code, data, stack). Fragmentasi: internal (terbuang dalam alokasi) dan eksternal (terbuang antar alokasi).", poin: ["Contiguous allocation: first fit, best fit, worst fit", "Paging: page, frame, page table", "Segmentation: segmen logis program", "Fragmentasi internal vs eksternal"] },
        { no: 2, judul: "Virtual Memory", ringkasan: "Virtual memory = teknik yang memungkinkan eksekusi proses meski memori fisik tidak cukup (menggunakan disk sebagai backing store). Demand paging: page dimuat ke memori hanya saat dibutuhkan. Page fault = page yang dibutuhkan tidak ada di memori → load dari disk. Algoritma penggantian page: FIFO (tertua keluar), Optimal (yang paling lama tidak dipakai), LRU (Least Recently Used). Thrashing: terlalu banyak page fault → kinerja menurun drastis.", poin: ["Konsep virtual memory", "Demand paging dan page fault", "Algoritma page replacement: FIFO, Optimal, LRU", "Thrashing dan cara mengatasinya"] }
      ], soal: ["Jelaskan perbedaan paging dan segmentation!", "Apa yang dimaksud page fault? Bagaimana SO menanganinya?", "Jelaskan algoritma penggantian page FIFO, Optimal, dan LRU!"] },
      { no: 5, judul: "Sistem Penyimpanan", kb: [
        { no: 1, judul: "Manajemen Disk", ringkasan: "Disk = media penyimpanan sekunder. Struktur disk: platter, track, sector, cylinder. Waktu akses disk: seek time (gerak head) + rotational latency + transfer time. Seek time paling dominan. Algoritma penjadwalan disk: FCFS (urutan datang), SSTF/SCAN (cari terdekat), SCAN/elevator (bolak-balik), C-SCAN (satu arah), C-LOOK.", poin: ["Struktur fisik disk: platter, track, sector, cylinder", "Komponen waktu akses: seek + rotasi + transfer", "Algoritma disk scheduling: FCFS, SSTF, SCAN, C-SCAN", "Hitung total head movement"] },
        { no: 2, judul: "RAID dan Penyimpanan Modern", ringkasan: "RAID (Redundant Array of Inexpensive Disks) = teknik menggabungkan beberapa disk. RAID 0 (striping: cepat, tidak ada redundansi), RAID 1 (mirroring: duplikat, aman), RAID 5 (striping + parity: keseimbangan), RAID 10 (RAID 1+0: cepat dan aman). SSD vs HDD: SSD lebih cepat (no moving parts), tidak bisa di-defragment. Cloud storage.", poin: ["RAID 0, 1, 5, 10 — fungsi dan trade-off", "SSD vs HDD: kelebihan dan kekurangan", "IOPS (I/O per second) sebagai metrik", "Penyimpanan cloud dan hybrid"] }
      ], soal: ["Jelaskan perbedaan RAID 0, RAID 1, dan RAID 5!", "Hitung total head movement dengan SSTF: head=50, antrian=[82,170,43,140,24,16,190]!", "Apa komponen waktu akses disk dan mana yang paling mempengaruhi performa?"] },
      { no: 6, judul: "Manajemen File dan Direktori", kb: [
        { no: 1, judul: "Sistem File", ringkasan: "File = kumpulan data yang diberi nama. Atribut file: nama, tipe, lokasi, ukuran, proteksi, waktu. Operasi file: create, open, read, write, close, delete. Struktur direktori: single level, two level, tree (hirarki), acyclic graph, general graph. Path absolut vs relatif. Mounting: menggabungkan sistem file ke dalam struktur direktori.", poin: ["Atribut dan operasi file", "Jenis struktur direktori (single, two level, tree)", "Path absolut vs path relatif", "Mounting dan unmounting"] },
        { no: 2, judul: "Implementasi Sistem File", ringkasan: "Sistem file: FAT (File Allocation Table, Windows lama), NTFS (New Technology File System, Windows modern, support permission), ext4 (Linux, journaling), APFS (macOS). Alokasi file: contiguous (cepat akses sequential, fragmentasi), linked (mudah tambah, lambat random), indexed (indexed block, fleksibel). Journaling: mencatat perubahan sebelum dilakukan → recovery lebih cepat setelah crash.", poin: ["FAT32 vs NTFS vs ext4 vs APFS", "Alokasi file: contiguous, linked, indexed", "Journaling file system", "Free space management: bit vector, linked list"] }
      ], soal: ["Jelaskan perbedaan NTFS dan FAT32!", "Apa kelebihan dan kekurangan masing-masing metode alokasi file (contiguous, linked, indexed)?", "Apa itu journaling file system dan mengapa penting?"] },
      { no: 7, judul: "Keamanan Sistem Operasi", kb: [
        { no: 1, judul: "Keamanan dan Proteksi", ringkasan: "Proteksi = mekanisme kontrol akses terhadap resource komputer. Keamanan = mencegah akses tidak sah, melindungi data. Access control matrix: subjek (user/proses) × objek (file/resource) = operasi yang diizinkan. ACL (Access Control List): per objek, daftar siapa yang boleh apa. Capability: per subjek, daftar resource yang boleh diakses. Prinsip least privilege.", poin: ["Perbedaan proteksi dan keamanan", "Access control matrix", "ACL vs Capability", "Prinsip least privilege"] },
        { no: 2, judul: "Ancaman dan Pertahanan SO", ringkasan: "Ancaman: Trojan horse (program berbahaya tersembunyi), trap door/backdoor (akses tersembunyi), logic bomb (aktif saat kondisi tertentu), buffer overflow (kode berbahaya via input), rootkit (modifikasi SO). Pertahanan: firewall (filter traffic), antivirus (deteksi malware), enkripsi, update rutin, sandboxing (isolasi program). Audit log: rekam semua aktivitas untuk forensik.", poin: ["Jenis ancaman SO: Trojan, trap door, buffer overflow, rootkit", "Buffer overflow: cara kerja dan pencegahan", "Antivirus dan cara kerjanya", "Audit log dan sistem deteksi intrusi"] }
      ], soal: ["Jelaskan perbedaan ACL dan Capability dalam sistem proteksi!", "Apa itu buffer overflow dan bagaimana cara kerjanya?", "Sebutkan 5 jenis ancaman keamanan SO dan cara mengatasinya!"] },
      { no: 8, judul: "Sistem Operasi: Linux, Windows, Android", kb: [
        { no: 1, judul: "Sistem Operasi Linux", ringkasan: "Linux = SO open source berbasis Unix, kernel oleh Linus Torvalds (1991). Distribusi: Ubuntu (desktop), CentOS/RHEL (server), Android (mobile). Struktur Linux: monolithic kernel + modul yang bisa di-load. Perintah dasar: ls (list), cd (pindah direktori), mkdir (buat folder), cp (copy), mv (move), rm (hapus), chmod (ubah hak akses), ps (lihat proses), kill (terminasi proses). Hak akses: rwx (read-write-execute) untuk owner-group-others.", poin: ["Sejarah Linux dan distribusi populer", "Struktur kernel Linux (monolithic + modul)", "Perintah Linux dasar yang sering diujikan", "Hak akses file Linux: chmod, rwx"] },
        { no: 2, judul: "Sistem Operasi Windows dan Android", ringkasan: "Windows NT architecture: HAL (Hardware Abstraction Layer), Executive (kernel services), Subsystem. Registry = database konfigurasi Windows. NTFS, Active Directory untuk manajemen user enterprise. Android: berbasis Linux kernel, stack: Linux kernel → HAL → Android Runtime (ART) → Framework → Apps. ART menggantikan Dalvik VM. APK = format paket aplikasi Android.", poin: ["Arsitektur Windows NT: HAL, Executive, Subsystem", "Registry Windows dan fungsinya", "Stack Android: Linux kernel → ART → Apps", "Perbedaan Android vs iOS (open vs closed)"] }
      ], soal: ["Sebutkan 10 perintah Linux dasar beserta fungsinya!", "Jelaskan arsitektur sistem operasi Android dari bawah ke atas!", "Apa peran HAL (Hardware Abstraction Layer) dalam Windows?"] },
      { no: 9, judul: "Perkembangan Sistem Operasi", kb: [
        { no: 1, judul: "SO Terdistribusi dan Real-Time", ringkasan: "SO Terdistribusi = SO yang mengelola komputer-komputer yang terhubung jaringan sebagai satu sistem. Transparansi: akses, lokasi, replikasi, kegagalan. Contoh: Hadoop (big data), Kubernetes (container orchestration). RTOS (Real-Time Operating System) = SO yang menjamin respons dalam batas waktu tertentu. Hard real-time (gagal = bencana: pacemaker, pesawat) vs soft real-time (gagal = penurunan kualitas: streaming video).", poin: ["SO terdistribusi: konsep dan contoh", "4 transparansi dalam SO terdistribusi", "RTOS: hard vs soft real-time", "Contoh RTOS: VxWorks, FreeRTOS, QNX"] },
        { no: 2, judul: "Virtualisasi dan Cloud OS", ringkasan: "Virtualisasi = menjalankan beberapa SO di satu hardware. Hypervisor type 1 (bare metal, langsung di hardware: VMware ESXi, Hyper-V) vs type 2 (di atas SO host: VirtualBox, VMware Workstation). Kontainer vs VM: kontainer lebih ringan (berbagi kernel OS host), VM lebih terisolasi. Docker = platform kontainer. Container OS: CoreOS, RancherOS. Cloud-native OS.", poin: ["Hypervisor type 1 vs type 2", "VM vs Container (Docker)", "Keunggulan virtualisasi", "Cloud-native dan microservices"] }
      ], soal: ["Jelaskan perbedaan hypervisor type 1 dan type 2 beserta contohnya!", "Apa perbedaan Virtual Machine dan Container (Docker)?", "Apa itu RTOS? Jelaskan perbedaan hard dan soft real-time beserta contoh!"] }
    ]
  },
  {
    id: "MATA410103",
    title: "Pengantar Matematika",
    sks: 3, icon: "📐",
    color: "from-teal-700 to-teal-500",
    badge: "bg-teal-100 text-teal-800",
    accent: "#0f766e",
    totalModul: 9,
    schedule: { days: ["Senin", "Kamis"], time: "Pagi (butuh fokus tinggi)" },
    modules: [
      { no: 1, judul: "Konsep Himpunan", kb: [
        { no: 1, judul: "Dasar-Dasar Himpunan", ringkasan: "Himpunan = kumpulan objek yang terdefinisi dengan jelas (tidak ambigu). Anggota ditulis dengan ∈, bukan anggota dengan ∉. Cara mendefinisikan: tabulasi {1,2,3}, kaidah pembentuk {x | x < 5, x ∈ N}. Jenis: kosong (∅), semesta (S/U), berhingga, tak berhingga. Himpunan bagian: A ⊆ B (setiap anggota A ada di B). Himpunan kuasa P(A): semua subset A termasuk ∅. |P(A)| = 2ⁿ jika |A|=n.", poin: ["Notasi: ∈, ∉, ⊆, ⊂, ∅", "3 cara mendefinisikan himpunan", "Himpunan kosong, semesta, berhingga, tak berhingga", "Himpunan kuasa: |P(A)| = 2ⁿ"] },
        { no: 2, judul: "Operasi Himpunan", ringkasan: "Gabungan (A∪B): semua anggota A atau B. Irisan (A∩B): anggota yang di A DAN di B. Selisih (A−B): di A tapi tidak di B. Komplemen (A'): di semesta tapi tidak di A. Selisih simetris (A△B): (A−B)∪(B−A). Perkalian Cartesius (A×B): pasangan berurutan {(a,b)|a∈A, b∈B}. Hukum De Morgan: (A∪B)'=A'∩B' dan (A∩B)'=A'∪B'. Hukum Distributif: A∩(B∪C)=(A∩B)∪(A∩C).", poin: ["6 operasi himpunan: ∪, ∩, −, ', △, ×", "Hukum De Morgan (wajib hafal!)", "Hukum distributif dan asosiatif", "Diagram Venn untuk visualisasi"] }
      ], soal: ["Jika A={1,2,3,4,5} dan B={3,4,5,6,7}, tentukan A∪B, A∩B, A−B, dan A△B!", "Buktikan Hukum De Morgan (A∪B)'=A'∩B' dengan diagram Venn!", "Jika |A|=4, berapa banyak anggota himpunan kuasa P(A)?"] },
      { no: 2, judul: "Sistem Bilangan", kb: [
        { no: 1, judul: "Jenis-Jenis Bilangan", ringkasan: "Hierarki bilangan: N ⊂ W ⊂ Z ⊂ Q ⊂ R ⊂ C. Bilangan asli N={1,2,3,...}, Cacah W={0,1,2,...}, Bulat Z={...,-2,-1,0,1,2,...}, Rasional Q={p/q | p,q∈Z, q≠0}, Irasional (tidak bisa ditulis p/q, contoh: √2, π, e), Real R=Q∪Irasional, Kompleks C={a+bi | a,b∈R, i=√−1}. Bilangan prima: hanya dibagi 1 dan dirinya. Bilangan komposit: memiliki faktor selain 1 dan dirinya.", poin: ["Hierarki bilangan: N⊂W⊂Z⊂Q⊂R⊂C", "Perbedaan rasional dan irasional", "Bilangan prima vs komposit", "Bilangan kompleks: a+bi"] },
        { no: 2, judul: "Bilangan Prima dan Faktorisasi", ringkasan: "Teorema Fundamental Aritmatika: setiap bilangan bulat >1 dapat difaktorkan menjadi perkalian bilangan prima secara unik. FPB (Faktor Persekutuan Terbesar) dan KPK (Kelipatan Persekutuan Terkecil). Algoritma Euclid untuk FPB: FPB(a,b)=FPB(b, a mod b). Sieve of Eratosthenes untuk mencari semua bilangan prima ≤ n.", poin: ["Teorema Fundamental Aritmatika", "Faktorisasi prima", "FPB dengan algoritma Euclid", "KPK = (a×b)/FPB(a,b)"] }
      ], soal: ["Klasifikasikan: 0, -3, ½, √3, 2+3i, π ke dalam jenis bilangan yang tepat!", "Cari FPB(48, 180) menggunakan algoritma Euclid!", "Buktikan bahwa √2 adalah bilangan irasional!"] },
      { no: 3, judul: "Logika Matematika", kb: [
        { no: 1, judul: "Proposisi dan Operator Logika", ringkasan: "Proposisi = pernyataan yang bernilai benar (T) atau salah (F). Bukan proposisi: pertanyaan, perintah, kalimat yang nilainya tergantung variabel bebas. Operator: negasi ¬p (membalik), konjungsi p∧q (AND), disjungsi p∨q (OR), implikasi p→q (IF p THEN q), biimplikasi p↔q (IFF). Krusial: implikasi p→q SALAH hanya jika p=T dan q=F. Biimplikasi benar jika p dan q sama nilai.", poin: ["Pengertian proposisi (bukan kalimat tanya/perintah)", "5 operator: ¬, ∧, ∨, →, ↔", "Tabel kebenaran 5 operator (hafal!)", "Implikasi: hanya salah jika p=T, q=F"] },
        { no: 2, judul: "Kuantor, Tautologi, dan Argumen", ringkasan: "Kuantor universal ∀ ('untuk semua'): ∀x P(x). Kuantor eksistensial ∃ ('ada/terdapat'): ∃x P(x). Negasi kuantor: ¬∀x P(x) = ∃x ¬P(x); ¬∃x P(x) = ∀x ¬P(x). Tautologi: selalu benar (contoh: p∨¬p). Kontradiksi: selalu salah (p∧¬p). Kontijensi: tidak keduanya. Argumen sah (valid): jika premis-premis benar maka kesimpulan pasti benar. Aturan inferensi: Modus Ponens, Modus Tollens, Silogisme.", poin: ["Kuantor ∀ dan ∃, negasinya", "Tautologi vs kontradiksi vs kontijensi", "Argumen sah: premis→kesimpulan", "Modus Ponens, Modus Tollens, Silogisme Hipotetis"] }
      ], soal: ["Buat tabel kebenaran untuk (p→q) ↔ (¬q→¬p)!", "Tentukan negasi dari: 'Semua mahasiswa UT lulus ujian'", "Tunjukkan bahwa argumen berikut sah/tidak sah: premis p→q, ¬p; kesimpulan ¬q!"] },
      { no: 4, judul: "Sistem Bilangan Real", kb: [
        { no: 1, judul: "Sifat-sifat Bilangan Real", ringkasan: "Sifat lapangan (field) pada R: Komutatif (a+b=b+a, a×b=b×a), Asosiatif ((a+b)+c=a+(b+c)), Distributif (a×(b+c)=a×b+a×c), Unsur identitas (+:0, ×:1), Unsur invers (+: -a, ×: 1/a untuk a≠0). Sifat urutan: trikotomi (a<b, a=b, atau a>b), transitif. Relasi: x-y=(x+(-y)) mendefinisikan pengurangan; x÷y=x×(1/y) mendefinisikan pembagian.", poin: ["6 sifat lapangan bilangan real", "Hubungan pengurangan dan invers aditif", "Hubungan pembagian dan invers multiplikatif", "Sifat urutan: trikotomi dan transitivitas"] },
        { no: 2, judul: "Persamaan, Pertidaksamaan, dan Barisan", ringkasan: "Solusi persamaan: nilai yang memenuhi. Solusi pertidaksamaan: himpunan interval. Nilai mutlak |x| = x jika x≥0, -x jika x<0. |x|<a ⟺ -a<x<a. |x|>a ⟺ x<-a atau x>a. Supremum = batas atas terkecil. Infimum = batas bawah terbesar. Barisan terbatas (bounded): ada M dan m. Barisan monoton naik/turun. Sifat kelengkapan R: setiap himpunan tidak kosong yang terbatas atas punya supremum.", poin: ["Solusi pertidaksamaan linear dan kuadrat", "Nilai mutlak dan penyelesaiannya", "Supremum dan infimum", "Barisan terbatas dan monoton"] }
      ], soal: ["Selesaikan pertidaksamaan: |2x - 3| < 5!", "Selesaikan: x² - 5x + 6 < 0 (tentukan interval solusinya)!", "Jika A = {x ∈ R | x² < 9}, tentukan supremum dan infimum A!"] },
      { no: 5, judul: "Relasi", kb: [
        { no: 1, judul: "Konsep Relasi", ringkasan: "Relasi dari A ke B = himpunan bagian dari A×B. Jika (a,b)∈R maka 'a berelasi dengan b', ditulis aRb. Domain R = {a | ∃b, (a,b)∈R}. Range R = {b | ∃a, (a,b)∈R}. Relasi universal = semua pasangan terurut. Relasi invers: R⁻¹ = {(b,a) | (a,b)∈R}. Representasi: himpunan pasangan terurut, matriks, graf berarah (digraf).", poin: ["Relasi sebagai himpunan bagian A×B", "Domain dan range relasi", "3 representasi relasi: pasangan, matriks, digraf", "Relasi invers"] },
        { no: 2, judul: "Sifat Relasi dan Relasi Ekuivalen", ringkasan: "Sifat: Refleksif (∀a, aRa), Simetris (aRb → bRa), Antisimetris (aRb ∧ bRa → a=b), Transitif (aRb ∧ bRc → aRc). Relasi ekuivalen = refleksif + simetris + transitif. Kelas ekuivalen [a] = {x | xRa}. Partisi = pembagian himpunan menjadi kelas-kelas yang tidak beririsan. Relasi order parsial = refleksif + antisimetris + transitif.", poin: ["4 sifat relasi: refleksif, simetris, antisimetris, transitif", "Relasi ekuivalen = R + S + T", "Kelas ekuivalen dan partisi", "Relasi order parsial (poset)"] }
      ], soal: ["Diberikan R = {(1,1),(2,2),(3,3),(1,2),(2,1)} pada A={1,2,3}. Periksa sifat refleksif, simetris, dan transitifnya!", "Apakah R = {(a,b) | a habis membagi b} pada Z+ merupakan relasi ekuivalen? Jelaskan!", "Gambarkan matriks dan digraf untuk relasi R = {(1,2),(2,3),(1,3)} pada A={1,2,3}!"] },
      { no: 6, judul: "Konsep Fungsi", kb: [
        { no: 1, judul: "Definisi dan Jenis Fungsi", ringkasan: "Fungsi f: A→B adalah relasi khusus dimana setiap a∈A dipasangkan tepat satu b∈B. Domain = A (himpunan asal), Kodomain = B (himpunan kawan), Range = {f(a)|a∈A} ⊆ B. Fungsi injektif (1-1): a₁≠a₂ → f(a₁)≠f(a₂). Fungsi surjektif (onto): range=kodomain (semua b ada pasangannya). Fungsi bijektif = injektif + surjektif (ada invers).", poin: ["Definisi fungsi: setiap input tepat 1 output", "Domain, kodomain, range — bedanya!", "Injektif (1-1): berbeda input → berbeda output", "Surjektif (onto): range = kodomain", "Bijektif = injektif + surjektif"] },
        { no: 2, judul: "Grafik Fungsi dan Operasi Fungsi", ringkasan: "Grafik fungsi: himpunan titik (x, f(x)) di bidang koordinat. Menentukan domain dari grafik: proyeksi ke sumbu-x. Menentukan range dari grafik: proyeksi ke sumbu-y. Operasi fungsi: (f+g)(x)=f(x)+g(x), (fg)(x)=f(x)·g(x), (f/g)(x)=f(x)/g(x) untuk g(x)≠0. Domain hasil operasi = irisan domain f dan g.", poin: ["Menggambar grafik fungsi sederhana", "Membaca domain dan range dari grafik", "Operasi penjumlahan, perkalian fungsi", "Domain hasil operasi fungsi"] }
      ], soal: ["Tentukan apakah f(x) = x² adalah fungsi injektif, surjektif, atau bijektif dari R ke R!", "Jika f(x)=2x+1 dan g(x)=x²−3, tentukan domain dan range (f+g), (fg)!", "Gambarlah grafik f(x) = |x−2| dan tentukan domain serta rangenya!"] },
      { no: 7, judul: "Sifat-Sifat Fungsi Lanjut", kb: [
        { no: 1, judul: "Fungsi Komposisi dan Invers", ringkasan: "Komposisi (f∘g)(x) = f(g(x)) — g dikerjakan dulu, hasilnya masuk f. Perhatian: f∘g ≠ g∘f (tidak komutatif umumnya). Domain f∘g = {x∈dom(g) | g(x)∈dom(f)}. Fungsi invers f⁻¹: ada jika dan hanya jika f bijektif. Cara mencari: tukar x dan y, lalu selesaikan y. Sifat: (f∘f⁻¹)(x) = (f⁻¹∘f)(x) = x (fungsi identitas).", poin: ["Komposisi fungsi: (f∘g)(x) = f(g(x))", "f∘g ≠ g∘f (umumnya)", "Syarat fungsi invers: harus bijektif", "Cara mencari f⁻¹(x)"] },
        { no: 2, judul: "Fungsi Ganjil, Genap, dan Khusus", ringkasan: "Fungsi genap: f(-x)=f(x), grafik simetris terhadap sumbu-y. Contoh: f(x)=x², cos(x). Fungsi ganjil: f(-x)=-f(x), grafik simetris terhadap titik asal (0,0). Contoh: f(x)=x³, sin(x). Fungsi nilai mutlak: f(x)=|x|, grafik berbentuk V. Fungsi tangga/lantai ⌊x⌋: bilangan bulat terbesar ≤ x. Pergeseran grafik: f(x-a) geser kanan a, f(x)+b geser naik b.", poin: ["Fungsi genap: f(-x)=f(x), simetri sumbu-y", "Fungsi ganjil: f(-x)=-f(x), simetri titik O", "Fungsi nilai mutlak dan grafiknya", "Pergeseran dan refleksi grafik fungsi"] }
      ], soal: ["Jika f(x)=3x+1 dan g(x)=x²-2, hitung (f∘g)(3) dan (g∘f)(3)!", "Tentukan invers dari f(x) = (2x-1)/(x+3) dan verifikasi!", "Tentukan apakah f(x)=x³+x fungsi ganjil, genap, atau keduanya tidak!"] },
      { no: 8, judul: "Kardinalitas Himpunan", kb: [
        { no: 1, judul: "Kesamaan dan Keekuivalenan Himpunan", ringkasan: "Dua himpunan sama (A=B) jika memiliki anggota yang persis sama (A⊆B dan B⊆A). Dua himpunan ekuivalen (A~B) jika ada korespondensi satu-satu (bijeksi) antara A dan B. Sama → ekuivalen, tetapi ekuivalen belum tentu sama. Contoh: {1,2,3}~{a,b,c} (ekuivalen), {1,2,3}≠{a,b,c} (tidak sama).", poin: ["Perbedaan himpunan sama vs ekuivalen", "Bijeksi sebagai syarat ekuivalen", "Contoh himpunan tak berhingga yang ekuivalen", "N ekuivalen dengan Z (Cantor)"] },
        { no: 2, judul: "Himpunan Terhingga dan Terhitung", ringkasan: "Himpunan terhingga: kardinalitas = n (bilangan asli). Himpunan terbilang (countable): bisa dipasangkan 1-1 dengan N. Contoh terbilang: N, Z, Q. Contoh tidak terbilang: R (interval (0,1)). Bilangan kardinal: 0 (himpunan kosong), 1, 2, ..., ℵ₀ (aleph-nol, kardinalitas N), c (kardinalitas R). Argumen diagonal Cantor: buktikan R tidak terbilang.", poin: ["Himpunan terbilang vs tidak terbilang", "Contoh himpunan terbilang: N, Z, Q", "R tidak terbilang (diagonal Cantor)", "Bilangan kardinal ℵ₀ dan c"] }
      ], soal: ["Tunjukkan bahwa himpunan bilangan genap positif ekuivalen dengan N!", "Jelaskan argumen diagonal Cantor untuk membuktikan R tidak terbilang!", "Apakah Q (bilangan rasional) terbilang? Jelaskan!"] },
      { no: 9, judul: "Metode Pembuktian", kb: [
        { no: 1, judul: "Pembuktian Langsung dan Tidak Langsung", ringkasan: "Pembuktian langsung: dari premis, dengan aturan logika, sampai kesimpulan. Contoh: buktikan 'jika n ganjil maka n² ganjil'. Pembuktian dengan kontrapositif: buktikan ¬q→¬p sebagai ganti p→q (keduanya ekuivalen). Pembuktian dengan kontradiksi (reductio ad absurdum): asumsikan ¬q benar, derivasikan kontradiksi. Contoh klasik: √2 irasional dibuktikan dengan kontradiksi.", poin: ["Pembuktian langsung: alur p → ... → q", "Kontrapositif: buktikan ¬q→¬p", "Kontradiksi: asumsikan ¬q → cari kontradiksi", "Contoh: buktikan 'n² ganjil → n ganjil' dengan kontrapositif"] },
        { no: 2, judul: "Induksi Matematika dan Rekursi", ringkasan: "Induksi matematika: untuk membuktikan P(n) berlaku ∀n≥n₀. Langkah: (1) Basis: buktikan P(n₀) benar, (2) Langkah induksi: asumsikan P(k) benar (hipotesis induksi), buktikan P(k+1) benar. Induksi kuat: asumsikan P(i) benar untuk semua i≤k. Rekursi: definisi yang merujuk pada dirinya sendiri. Contoh: F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2) (Fibonacci).", poin: ["2 langkah induksi: basis + langkah induksi", "Contoh klasik: buktikan Σi = n(n+1)/2", "Induksi kuat vs induksi biasa", "Definisi rekursif (Fibonacci, faktorial)"] }
      ], soal: ["Buktikan dengan induksi matematika: 1+2+3+...+n = n(n+1)/2!", "Buktikan dengan kontradiksi bahwa tidak ada bilangan rasional terbesar kurang dari 1!", "Berikan definisi rekursif untuk: (a) faktorial n!, (b) bilangan Fibonacci F(n)!"] }
    ]
  }
];

// ============================================================
// JADWAL MINGGUAN BERDASARKAN MODUL ASLI
// ============================================================
const WEEK_PLAN = [
  {
    week: 1,
    label: "Fondasi",
    focus: "Modul 1-3: Bangun pemahaman dasar",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    plan: [
      { subject: "Agama Islam", modul: "1-2", topik: "Tauhid + Hakikat Manusia" },
      { subject: "PKn", modul: "1-2", topik: "Identitas Nasional + Kewarganegaraan" },
      { subject: "SIM", modul: "1-2", topik: "TI & Porter + Komponen Sistem" },
      { subject: "Algoritma", modul: "1-2", topik: "Konsep Algoritma + Flowchart" },
      { subject: "Sistem Operasi", modul: "1-2", topik: "Pengenalan SO + Manajemen Proses" },
      { subject: "Matematika", modul: "1-2", topik: "Himpunan + Bilangan" },
    ]
  },
  {
    week: 2,
    label: "Pendalaman",
    focus: "Modul 3-6: Materi inti terberat",
    color: "bg-green-50 border-green-200 text-green-800",
    plan: [
      { subject: "Agama Islam", modul: "3-5", topik: "Peradaban Islam + Hukum + Akhlak" },
      { subject: "PKn", modul: "3-4", topik: "Negara & Konstitusi + Demokrasi" },
      { subject: "SIM", modul: "3-5", topik: "Jaringan + ERP + DSS + KM" },
      { subject: "Algoritma", modul: "3-5", topik: "Praktikum + Java + Perulangan" },
      { subject: "Sistem Operasi", modul: "3-5", topik: "Sinkronisasi + Memori + Disk" },
      { subject: "Matematika", modul: "3-5", topik: "Logika + Bilangan Real + Relasi" },
    ]
  },
  {
    week: 3,
    label: "Ringkasan",
    focus: "Modul 6-8: Selesaikan dan buat mind map",
    color: "bg-orange-50 border-orange-200 text-orange-800",
    plan: [
      { subject: "Agama Islam", modul: "6-8", topik: "IPTEKS + Budaya Akademik + Politik" },
      { subject: "PKn", modul: "5-6", topik: "HAM + Wawasan Nusantara" },
      { subject: "SIM", modul: "6-8", topik: "Keamanan + SDLC + E-Commerce" },
      { subject: "Algoritma", modul: "6-8", topik: "Praktikum 2 + Array + String" },
      { subject: "Sistem Operasi", modul: "6-8", topik: "File System + Keamanan + Linux/Windows" },
      { subject: "Matematika", modul: "6-8", topik: "Fungsi + Sifat Fungsi + Kardinalitas" },
    ]
  },
  {
    week: 4,
    label: "Simulasi Ujian",
    focus: "Modul 9 + Review total + Simulasi",
    color: "bg-red-50 border-red-200 text-red-800",
    plan: [
      { subject: "Agama Islam", modul: "9", topik: "Kerukunan + Review Total" },
      { subject: "PKn", modul: "Review", topik: "Simulasi Soal PKn" },
      { subject: "SIM", modul: "9", topik: "Etika SI + Review Total" },
      { subject: "Algoritma", modul: "9", topik: "OOP + Review + Simulasi Kode" },
      { subject: "Sistem Operasi", modul: "9", topik: "SO Terdistribusi + Review" },
      { subject: "Matematika", modul: "9", topik: "Pembuktian Induksi + Review" },
    ]
  }
];

// ============================================================
// KOMPONEN UTAMA
// ============================================================
export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedModul, setSelectedModul] = useState(null);
  const [expandedKB, setExpandedKB] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedWeek, setSelectedWeek] = useState(0);

  const totalCheckable = SUBJECTS.reduce((s, subj) => s + subj.modules.length, 0);
  const totalChecked = Object.keys(checkedItems).filter(k => k.startsWith("done-") && checkedItems[k]).length;
  const progress = Math.round((totalChecked / totalCheckable) * 100);

  const toggleCheck = (key) => setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));

  const subjectProgress = (subj) => {
    const done = subj.modules.filter(m => checkedItems[`done-${subj.id}-${m.no}`]).length;
    return Math.round((done / subj.modules.length) * 100);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f8fafc", minHeight: "100vh" }}>
      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)", color: "white", padding: "16px 20px 12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "18px", fontWeight: 700 }}>🎓 Dosen Virtual UT</div>
            <div style={{ fontSize: "12px", color: "#93c5fd", marginTop: 2 }}>6 Mata Kuliah · 9 Modul/MK · Target 1 Bulan</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1 }}>{progress}%</div>
            <div style={{ fontSize: "11px", color: "#93c5fd" }}>{totalChecked}/{totalCheckable} modul</div>
          </div>
        </div>
        <div style={{ marginTop: 8, background: "rgba(255,255,255,0.2)", borderRadius: 99, height: 6 }}>
          <div style={{ background: "#fbbf24", height: 6, borderRadius: 99, width: `${progress}%`, transition: "width 0.5s" }} />
        </div>
      </div>

      {/* TABS */}
      <div style={{ background: "white", borderBottom: "1px solid #e2e8f0", display: "flex", overflowX: "auto", position: "sticky", top: 0, zIndex: 10 }}>
        {[["dashboard","🏠 Dashboard"], ["jadwal","📅 Jadwal"], ["modul","📚 Materi"], ["latihan","✏️ Latihan"]].map(([id, label]) => (
          <button key={id} onClick={() => { setActiveTab(id); setSelectedSubject(null); setSelectedModul(null); }}
            style={{ padding: "12px 16px", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", border: "none", background: "none", cursor: "pointer", borderBottom: activeTab === id ? "2px solid #2563eb" : "2px solid transparent", color: activeTab === id ? "#2563eb" : "#64748b" }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "16px" }}>

        {/* ===== DASHBOARD ===== */}
        {activeTab === "dashboard" && (
          <div>
            <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 12, padding: 14, marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "#1e40af", fontSize: 13 }}>👨‍🏫 Pesan Pembuka Dosen:</div>
              <div style={{ color: "#1e40af", fontSize: 13, marginTop: 6, lineHeight: 1.6 }}>
                "Baik, sekarang saya sudah punya BMP lengkap Anda! Materi di sini sudah <strong>100% sesuai modul UT Anda</strong> — dari Modul 1 sampai 9 untuk semua 6 mata kuliah. Belajar sistematis, kerjakan semua soal latihan, dan tandai setiap modul yang selesai!"
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              {SUBJECTS.map(subj => {
                const pct = subjectProgress(subj);
                return (
                  <button key={subj.id} onClick={() => { setSelectedSubject(subj); setActiveTab("modul"); }}
                    style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, textAlign: "left", cursor: "pointer" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 22 }}>{subj.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#1e293b", lineHeight: 1.3 }}>{subj.title}</div>
                        <div style={{ fontSize: 10, color: "#64748b" }}>{subj.totalModul} modul · {subj.sks} SKS</div>
                      </div>
                    </div>
                    <div style={{ background: "#f1f5f9", borderRadius: 99, height: 5 }}>
                      <div style={{ background: subj.accent, height: 5, borderRadius: 99, width: `${pct}%`, transition: "width 0.5s" }} />
                    </div>
                    <div style={{ fontSize: 10, color: "#64748b", marginTop: 4 }}>{pct}% selesai</div>
                  </button>
                );
              })}
            </div>

            <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 10 }}>📋 Fokus Minggu Ini:</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {WEEK_PLAN.map((w, i) => (
                <button key={i} onClick={() => { setActiveTab("jadwal"); setSelectedWeek(i); }}
                  style={{ background: "white", border: `1px solid #e2e8f0`, borderRadius: 10, padding: 12, textAlign: "left", cursor: "pointer", borderLeft: `4px solid ${["#3b82f6","#22c55e","#f97316","#ef4444"][i]}` }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#1e293b" }}>Minggu {w.week}: {w.label}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>{w.focus}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ===== JADWAL ===== */}
        {activeTab === "jadwal" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto" }}>
              {WEEK_PLAN.map((w, i) => (
                <button key={i} onClick={() => setSelectedWeek(i)}
                  style={{ flexShrink: 0, padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13, background: selectedWeek === i ? "#2563eb" : "#e2e8f0", color: selectedWeek === i ? "white" : "#475569" }}>
                  Minggu {w.week}
                </button>
              ))}
            </div>

            {(() => {
              const w = WEEK_PLAN[selectedWeek];
              return (
                <div>
                  <div style={{ background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: 12, padding: 12, marginBottom: 14 }}>
                    <div style={{ fontWeight: 700, color: "#0369a1" }}>🎯 Minggu {w.week}: {w.label}</div>
                    <div style={{ color: "#0369a1", fontSize: 13, marginTop: 4 }}>{w.focus}</div>
                  </div>
                  {w.plan.map((p, i) => {
                    const subj = SUBJECTS.find(s => s.title.includes(p.subject));
                    return (
                      <div key={i} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 22 }}>{subj?.icon || "📖"}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 13, color: "#1e293b" }}>{p.subject}</div>
                          <div style={{ fontSize: 12, color: "#64748b" }}>📌 Modul {p.modul}: {p.topik}</div>
                        </div>
                        <button onClick={() => { if(subj) { setSelectedSubject(subj); setActiveTab("modul"); } }}
                          style={{ background: "#2563eb", color: "white", border: "none", padding: "6px 12px", borderRadius: 8, fontSize: 12, cursor: "pointer" }}>
                          Belajar →
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })()}

            <div style={{ marginTop: 16, fontWeight: 700, color: "#1e293b", marginBottom: 10 }}>⏰ Rekomendasi Jadwal Harian</div>
            {[
              { day: "Senin & Kamis", items: ["🌅 Pagi 06:00-07:30 → Matematika (fokus tinggi)", "🌆 Sore 15:00-16:30 → Algoritma & Pemrograman"] },
              { day: "Selasa & Jumat", items: ["🌆 Sore 15:00-16:30 → Sistem Operasi", "🌙 Malam 20:00-21:00 → SIM"] },
              { day: "Rabu & Sabtu", items: ["🌙 Malam 20:00-21:00 → Agama Islam", "🌙 Malam 21:00-22:00 → PKn"] },
              { day: "Minggu", items: ["📝 Review mingguan + kerjakan semua soal latihan yang belum", "🎯 Simulasi ujian di minggu ke-4"] },
            ].map((d, i) => (
              <div key={i} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, marginBottom: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: "#1e293b", marginBottom: 6 }}>📅 {d.day}</div>
                {d.items.map((item, j) => <div key={j} style={{ fontSize: 12, color: "#475569", marginBottom: 3 }}>{item}</div>)}
              </div>
            ))}
          </div>
        )}

        {/* ===== MATERI ===== */}
        {activeTab === "modul" && !selectedSubject && (
          <div>
            <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 16, marginBottom: 12 }}>📚 Pilih Mata Kuliah</div>
            {SUBJECTS.map(subj => {
              const pct = subjectProgress(subj);
              return (
                <button key={subj.id} onClick={() => setSelectedSubject(subj)}
                  style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, marginBottom: 10, width: "100%", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: `linear-gradient(135deg, ${subj.accent}dd, ${subj.accent}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                    {subj.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{subj.title}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{subj.id} · {subj.totalModul} Modul · {subj.sks} SKS</div>
                    <div style={{ marginTop: 6, background: "#f1f5f9", borderRadius: 99, height: 4 }}>
                      <div style={{ background: subj.accent, height: 4, borderRadius: 99, width: `${pct}%` }} />
                    </div>
                    <div style={{ fontSize: 10, color: "#64748b", marginTop: 3 }}>{pct}% selesai ({subj.modules.filter(m => checkedItems[`done-${subj.id}-${m.no}`]).length}/{subj.totalModul} modul)</div>
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: 20 }}>›</span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === "modul" && selectedSubject && !selectedModul && (
          <div>
            <button onClick={() => setSelectedSubject(null)} style={{ color: "#2563eb", fontSize: 13, background: "none", border: "none", cursor: "pointer", marginBottom: 12 }}>
              ← Semua Mata Kuliah
            </button>
            <div style={{ background: `linear-gradient(135deg, ${selectedSubject.accent}dd, ${selectedSubject.accent}88)`, color: "white", borderRadius: 14, padding: 16, marginBottom: 14 }}>
              <div style={{ fontSize: 32 }}>{selectedSubject.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 18, marginTop: 4 }}>{selectedSubject.title}</div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>{selectedSubject.id} · {selectedSubject.totalModul} Modul · {selectedSubject.sks} SKS</div>
              <div style={{ fontSize: 11, opacity: 0.8, marginTop: 4 }}>📅 Jadwal: {selectedSubject.schedule.days.join(" & ")} — {selectedSubject.schedule.time}</div>
            </div>

            {selectedSubject.modules.map(modul => {
              const done = checkedItems[`done-${selectedSubject.id}-${modul.no}`];
              return (
                <button key={modul.no} onClick={() => setSelectedModul(modul)}
                  style={{ background: done ? "#f0fdf4" : "white", border: `1px solid ${done ? "#86efac" : "#e2e8f0"}`, borderRadius: 10, padding: 12, marginBottom: 8, width: "100%", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: done ? "#22c55e" : selectedSubject.accent, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                    {done ? "✓" : modul.no}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#1e293b" }}>Modul {modul.no}: {modul.judul}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{modul.kb.length} Kegiatan Belajar · {modul.soal.length} soal latihan</div>
                  </div>
                  <span style={{ color: "#94a3b8" }}>›</span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === "modul" && selectedSubject && selectedModul && (
          <div>
            <button onClick={() => setSelectedModul(null)} style={{ color: "#2563eb", fontSize: 13, background: "none", border: "none", cursor: "pointer", marginBottom: 12 }}>
              ← {selectedSubject.title}
            </button>

            <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 12, padding: 14, marginBottom: 12 }}>
              <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>Modul {selectedModul.no}</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#1e293b", marginTop: 2 }}>{selectedModul.judul}</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{selectedSubject.title}</div>
            </div>

            {selectedModul.kb.map(kb => (
              <div key={kb.no} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, marginBottom: 10 }}>
                <button onClick={() => setExpandedKB(expandedKB === `${selectedModul.no}-${kb.no}` ? null : `${selectedModul.no}-${kb.no}`)}
                  style={{ width: "100%", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ width: 28, height: 28, borderRadius: 6, background: selectedSubject.accent, color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                    KB{kb.no}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#1e293b" }}>{kb.judul}</div>
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: 16 }}>{expandedKB === `${selectedModul.no}-${kb.no}` ? "▲" : "▼"}</span>
                </button>
                {expandedKB === `${selectedModul.no}-${kb.no}` && (
                  <div style={{ padding: "0 14px 14px", borderTop: "1px solid #f1f5f9" }}>
                    <div style={{ background: "#f8fafc", borderRadius: 8, padding: 12, marginTop: 10, marginBottom: 10 }}>
                      <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.7, whiteSpace: "pre-line" }}>{kb.ringkasan}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: "#475569", marginBottom: 6 }}>📌 Poin Kunci:</div>
                    {kb.poin.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: 6, marginBottom: 5 }}>
                        <span style={{ color: selectedSubject.accent, flexShrink: 0, fontSize: 14, marginTop: -1 }}>•</span>
                        <span style={{ fontSize: 12, color: "#374151" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, padding: 14, marginTop: 4 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "#1e293b", marginBottom: 10 }}>✏️ Soal Latihan Modul {selectedModul.no}</div>
              {selectedModul.soal.map((q, i) => {
                const key = `soal-${selectedSubject.id}-${selectedModul.no}-${i}`;
                return (
                  <div key={i} onClick={() => toggleCheck(key)}
                    style={{ display: "flex", gap: 8, marginBottom: 10, cursor: "pointer", alignItems: "flex-start" }}>
                    <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${checkedItems[key] ? "#22c55e" : "#cbd5e1"}`, background: checkedItems[key] ? "#22c55e" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                      {checkedItems[key] && <span style={{ color: "white", fontSize: 11 }}>✓</span>}
                    </div>
                    <div style={{ fontSize: 13, color: checkedItems[key] ? "#94a3b8" : "#374151", textDecoration: checkedItems[key] ? "line-through" : "none", lineHeight: 1.5 }}>
                      <strong>{i+1}.</strong> {q}
                    </div>
                  </div>
                );
              })}
            </div>

            <button onClick={() => toggleCheck(`done-${selectedSubject.id}-${selectedModul.no}`)}
              style={{ marginTop: 12, width: "100%", padding: "12px", borderRadius: 10, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14, background: checkedItems[`done-${selectedSubject.id}-${selectedModul.no}`] ? "#dcfce7" : selectedSubject.accent, color: checkedItems[`done-${selectedSubject.id}-${selectedModul.no}`] ? "#16a34a" : "white" }}>
              {checkedItems[`done-${selectedSubject.id}-${selectedModul.no}`] ? "✅ Modul ini selesai!" : "Tandai Modul Ini Selesai"}
            </button>
          </div>
        )}

        {/* ===== LATIHAN ===== */}
        {activeTab === "latihan" && (
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: "#1e293b", marginBottom: 4 }}>✏️ Bank Soal Latihan</div>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 14 }}>Total {SUBJECTS.reduce((s,subj) => s + subj.modules.reduce((ss, m) => ss + m.soal.length, 0), 0)} soal dari semua modul — centang jika sudah dikerjakan</div>
            {SUBJECTS.map(subj => {
              const totalSoal = subj.modules.reduce((s, m) => s + m.soal.length, 0);
              const doneSoal = subj.modules.reduce((s, m) => s + m.soal.filter((_, i) => checkedItems[`soal-${subj.id}-${m.no}-${i}`]).length, 0);
              return (
                <div key={subj.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 18 }}>{subj.icon}</span>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{subj.title}</span>
                    <span style={{ fontSize: 11, color: "#64748b" }}>({doneSoal}/{totalSoal})</span>
                  </div>
                  {subj.modules.map(modul => (
                    <div key={modul.no} style={{ background: "white", border: "1px solid #e2e8f0", borderRadius: 10, padding: 10, marginBottom: 8 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: subj.accent, marginBottom: 8 }}>Modul {modul.no}: {modul.judul}</div>
                      {modul.soal.map((q, i) => {
                        const key = `soal-${subj.id}-${modul.no}-${i}`;
                        return (
                          <div key={i} onClick={() => toggleCheck(key)}
                            style={{ display: "flex", gap: 8, marginBottom: 6, cursor: "pointer", alignItems: "flex-start" }}>
                            <div style={{ width: 16, height: 16, borderRadius: 3, border: `2px solid ${checkedItems[key] ? "#22c55e" : "#cbd5e1"}`, background: checkedItems[key] ? "#22c55e" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                              {checkedItems[key] && <span style={{ color: "white", fontSize: 9 }}>✓</span>}
                            </div>
                            <div style={{ fontSize: 12, color: checkedItems[key] ? "#9ca3af" : "#374151", textDecoration: checkedItems[key] ? "line-through" : "none" }}>{i+1}. {q}</div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}
