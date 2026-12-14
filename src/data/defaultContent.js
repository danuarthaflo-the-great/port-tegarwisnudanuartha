export const defaultContent = {
  hero: {
    sectionNumber: '01',
    monoLabel: 'AR / WEBAR / INTERACTIVE MULTIMEDIA',
    title: 'AR & Interactive Multimedia Developer',
    tagline: 'Membangun pengalaman AR yang bisa langsung dicoba.',
    subtitle: 'WebAR · Unity AR · Aplikasi Multimedia Interaktif',
    owner: 'Tegar Wisnu Danuartha',
    location: 'Yogyakarta, Indonesia',
    ctaPrimary: 'Lihat Proyek',
    ctaSecondary: 'Coba Demo AR',
  },
  projects: {
    sectionNumber: '02',
    badge: 'PROYEK UNGGULAN',
    heading: 'Proyek Pilihan & Spec Sheet',
    subheading: 'Implementasi WebAR, Unity AR, dan multimedia interaktif.',
    list: [
      {
        id: 1,
        code: 'PRJ-01',
        title: 'MANGGOLO FIGURA',
        subtitle: 'Aplikasi Pratinjau Bingkai Foto AR',
        badges: ['UNITY', 'MARKERLESS', 'MARKER'],
        spec: {
          platform: 'Android (.apk)',
          engine: 'Unity, AR Foundation + ARCore, uGUI',
          tracking: 'Markerless (deteksi dinding) + Marker',
          status: 'Selesai (V1, skripsi S1)',
        },
        problem:
          'Pembeli bingkai foto sering bingung memilih ukuran dan warna bingkai terhadap dinding rumah.',
        solution:
          'Aplikasi AR untuk pratinjau bingkai di dinding. Mode markerless (tap untuk menaruh bingkai di dinding), mode marker (cetak marker), katalog produk, kustomisasi foto dari galeri, dan tombol konsultasi/pesan langsung ke WhatsApp toko dengan pesan otomatis sesuai produk.',
        technicalDetail:
          'Model 3D dibuat di Blender, UI dirancang di Figma lalu diimplementasikan di Unity Canvas, 5 varian produk.',
        resultLabel: 'Hasil',
        result:
          'Divalidasi 3 dosen ahli AR dan multimedia interaktif dengan skor 84,7% (kategori sangat baik).',
        demoUrl: '',
        githubUrl: 'https://github.com/danuarthaflo-the-great/ar-manggolo-figura',
        image: '',
        imageAlt: 'Tangkapan layar aplikasi AR Manggolo Figura',
        isFirstDemo: false,
        comingSoon: false,
      },
      {
        id: 2,
        code: 'PRJ-02',
        title: 'AR GEOMETRI',
        subtitle: 'Edukasi Matematika Interaktif',
        badges: ['WEBAR', 'MARKER'],
        spec: {
          platform: 'Web (mobile browser)',
          engine: 'three.js, MindAR, Vite',
          tracking: 'Marker (logo sebagai marker)',
          status: 'Live',
        },
        problem:
          'Bangun ruang sulit dibayangkan hanya dari gambar 2D di buku.',
        solution:
          'WebAR berbasis marker. Scan marker, bangun ruang 3D muncul, dilengkapi panel info mengambang (nama dan rumus), slider ukuran yang tersinkron dengan kolom ukuran, dan katalog bangun ruang. Marker bisa diunduh langsung dari aplikasi.',
        technicalDetail: '',
        resultLabel: 'Hasil',
        result: 'Berjalan di browser HP tanpa instal aplikasi.',
        demoUrl: 'https://ar-geometri-theta.vercel.app',
        githubUrl: 'https://github.com/danuarthaflo-the-great/ar-geometri',
        image: '',
        imageAlt: 'Tangkapan layar aplikasi WebAR AR Geometri',
        isFirstDemo: true,
        comingSoon: false,
      },
      {
        id: 3,
        code: 'PRJ-03',
        title: 'AR-INFOINTERAKTIF',
        subtitle: 'Atlas Interaktif Nusantara',
        badges: ['WEBAR'],
        spec: {
          platform: 'Web (mobile browser)',
          engine: 'three.js, MindAR, Vite',
          tracking: 'Image target',
          status: 'Prototipe',
        },
        problem:
          'Informasi landmark dan karya di museum biasanya statis dan terbatas pada papan teks.',
        solution:
          'Arahkan kamera ke gambar target (image targets terdaftar : Tugu Yogyakarta, Prambanan, Monas, Jam Gadang, lukisan Penangkapan Diponegoro), panel info mengambang muncul dengan efek partikel bintang. Ketuk panel untuk membuka detail lengkap.',
        technicalDetail: '',
        resultLabel: 'Potensi',
        result: 'Info interaktif untuk museum dan wisata edukasi.',
        demoUrl: 'https://ar-infointeraktif.vercel.app/',
        githubUrl: 'https://github.com/danuarthaflo-the-great/ar-infointeraktif',
        image: '',
        imageAlt: 'Tangkapan layar prototipe WebAR AR-InfoInteraktif',
        isFirstDemo: false,
        comingSoon: false,
      },
      {
        id: 4,
        code: 'PRJ-04',
        title: 'AR KEMASAN',
        subtitle: 'Coming Soon',
        badges: ['WEBAR'],
        spec: {
          platform: 'Web',
          engine: 'WebAR',
          tracking: 'Image target',
          status: 'Dalam pengembangan',
        },
        problem: '',
        solution: '',
        technicalDetail: '',
        resultLabel: 'Konsep',
        result:
          'Scan kemasan produk, animasi video muncul di atas kemasan. Ditujukan untuk brand makanan dan minuman.',
        demoUrl: '',
        githubUrl: '',
        image: '',
        imageAlt: 'Pratinjau konsep AR Kemasan',
        isFirstDemo: false,
        comingSoon: true,
      },
    ],
  },
  capabilities: {
    sectionNumber: '03',
    badge: 'KAPABILITAS',
    heading: 'Fokus Pengembangan',
    items: [
      {
        number: '01',
        title: 'Marker-based AR',
        description:
          'Objek 3D muncul saat kamera mengenali marker. Dipakai di AR Geometri (MindAR) dan mode marker Manggolo Figura.',
      },
      {
        number: '02',
        title: 'Markerless AR',
        description:
          'Objek ditempatkan di permukaan nyata lewat deteksi bidang, tanpa marker. Dipakai di Manggolo Figura untuk pratinjau bingkai di dinding.',
      },
      {
        number: '03',
        title: 'WebAR',
        description:
          'AR langsung di browser HP tanpa instal aplikasi, dibangun dengan three.js dan MindAR, seperti AR Geometri dan ar-infointeraktif.',
      },
      {
        number: '04',
        title: 'Aset 3D (Blender)',
        description:
          'Pemodelan dan ekspor aset 3D siap pakai di Unity dan web, termasuk model bingkai Manggolo Figura.',
      },
      {
        number: '05',
        title: 'UI/UX (Figma)',
        description:
          'Desain antarmuka dan alur pengguna di Figma, lalu diimplementasikan ke Unity Canvas dan web, termasuk UI mengambang untuk mode AR.',
      },
      {
        number: '06',
        title: 'Aplikasi Multimedia Interaktif',
        description:
          'Perpaduan visual, animasi, dan interaksi menjadi aplikasi edukasi, katalog, dan informasi yang bisa langsung dicoba.',
      },
    ],
  },
  tools: {
    sectionNumber: '04',
    badge: 'TOOLS',
    heading: 'Perangkat & Teknologi',
    categories: [
      {
        label: 'AR / 3D',
        items: ['Unity', 'C#', 'AR Foundation', 'Vuforia', 'ARCore', 'three.js', 'MindAR', 'Blender'],
      },
      {
        label: 'Desain',
        items: ['Figma'],
      },
      {
        label: 'Web (Proyek Ini)',
        items: ['Vite', 'React', 'Tailwind CSS', 'Framer Motion', 'HTML', 'JavaScript'],
      },
    ],
    otherLabel: 'Lainnya',
    otherItems: ['Laravel', 'PostgreSQL','XAMPP', 'Kotlin'],
  },
  about: {
    sectionNumber: '05',
    badge: 'TENTANG',
    heading: 'Tegar Wisnu Danuartha',
    bio: 'Mahasiswa S1 Sistem Informasi (transfer) Universitas AMIKOM Yogyakarta, berfokus membuat pengalaman AR dan aplikasi multimedia interaktif dari prototipe hingga bisa dicoba pengguna. Terbuka untuk kolaborasi dengan UMKM, museum, pameran, brand F&B, dan sektor edukasi.',
    location: 'Yogyakarta, Indonesia',
    image: '/profile.jpg',
    imageAlt: 'Foto profil Tegar Wisnu Danuartha — AR & Interactive Multimedia Developer',
  },
  contact: {
    sectionNumber: '06',
    badge: 'KONTAK',
    heading: 'Punya ide AR? Ayo bahas.',
    email: 'tegarwisnudanuartha@gmail.com',
    whatsappDisplay: '085158129774',
    whatsappHref: 'https://wa.me/6285158129774',
    linkedinName: 'Tegar Wisnu Danuartha',
    linkedinUrl: 'https://www.linkedin.com/in/tegarwisnudanuartha',
    githubUrl: 'https://github.com/danuarthaflo-the-great',
  },
  footer: {
    copyright: '© 2026 Tegar Wisnu Danuartha',
    location: 'Yogyakarta',
  },
  auth: {
    username: 'tegar',
    password: 'tegarportfolio',
  },
};
