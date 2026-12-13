import heroCommunityImg from '../assets/hero-community.jpg';
import aboutFellowshipImg from '../assets/about-fellowship.jpg';
import programPemuridanImg from '../assets/program-pemuridan.jpg';
import programPersekutuanImg from '../assets/program-persekutuan.jpg';
import programPelayananImg from '../assets/program-pelayanan.jpg';
import scriptureLightImg from '../assets/scripture-light.jpg';
import communityOneImg from '../assets/community-1.jpg';
import communityTwoImg from '../assets/community-2.jpg';

/**
 * ============================================================================
 * KONFIGURASI KONTEN PERKANTAS SALATIGA
 * ============================================================================
 * Catatan: Semua item yang bertanda [PLACEHOLDER] wajib diganti dengan data
 * resmi Perkantas Salatiga sebelum dipublikasikan secara resmi.
 * Foto-foto saat ini adalah aset visual sementara; ganti dengan dokumentasi
 * asli Perkantas Salatiga ketika tersedia.
 */

export const siteMetadata = {
  brandName: 'Perkantas Salatiga',
  shortTag: 'GERAKAN MAHASISWA & ALUMNI',
  locationLabel: 'Salatiga, Jawa Tengah',
};

export const navigationLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Gerakan', href: '#gerakan' },
  { label: 'Cerita', href: '#cerita' },
  { label: 'Kontak', href: '#kontak' },
];

export const heroContent = {
  eyebrow: 'PERKANTAS SALATIGA — KOMUNITAS KRISTEN',
  headlineLine1: 'Hidup yang',
  headlineItalic: 'berakar.',
  subheadline: 'Bertumbuh bersama. Diutus untuk sesama.',
  ctaPrimary: 'Jelajahi Gerakan',
  ctaHref: '#tentang',
  scrollHint: 'Scroll untuk menyelami',
  image: heroCommunityImg,
  imageAlt:
    '[PLACEHOLDER FOTO] Dokumentasi suasana kebersamaan komunitas mahasiswa Kristen dalam persekutuan di Salatiga.',
};

export const marqueeContent = {
  items: ['FAITH IN ACTION', 'GROW TOGETHER', 'LOVE THE CITY'],
};

export const aboutContent = {
  index: '01',
  label: 'Tentang Kami',
  tag: 'GERAKAN MAHASISWA & ALUMNI',
  headingStart: 'Iman bukan hanya tentang',
  headingItalic: 'percaya.',
  lead:
    'Perkantas Salatiga merupakan bagian dari gerakan pelayanan siswa, mahasiswa, dan alumni Kristen yang rindu melihat Injil membarui kehidupan pribadi, kampus, dan kota.',
  body:
    'Di tengah ritme studi, persahabatan, dan pencarian arah hidup, kami membangun ruang yang jujur untuk belajar Firman, saling menguatkan dalam doa, dan melangkah bersama sebagai murid Kristus.',
  pillars: [
    {
      number: '01',
      title: 'Berakar pada Firman',
      caption: 'Mengenal Kristus secara utuh melalui penggalian Alkitab yang relevan.',
    },
    {
      number: '02',
      title: 'Bertumbuh dalam Komunitas',
      caption: 'Berjalan bersama dalam kelompok kecil yang saling menopang.',
    },
  ],
  image: aboutFellowshipImg,
  imageAlt:
    '[PLACEHOLDER FOTO] Mahasiswa dan alumni berdiskusi hangat di sekitar meja bersama catatan dan Alkitab.',
  imageTag: 'Perjumpaan',
  imageCaption: 'Ruang perjumpaan, percakapan jujur, dan pertumbuhan iman.',
};

export const programsContent = {
  index: '02',
  label: 'Pilar Gerakan',
  tag: 'RITME PELAYANAN',
  headingStart: 'Bertumbuh dari dalam,',
  headingItalic: 'berdampak',
  headingEnd: 'keluar.',
  intro:
    'Tiga ritme kehidupan komunitas yang membentuk cara kami mengenal Tuhan, berjalan bersama sesama, dan mengasihi kota ini.',
  ctaCardLabel: 'Pelajari selengkapnya',
  items: [
    {
      id: 'pemuridan',
      number: '01',
      title: 'Pemuridan',
      subtitle: 'Kelompok Kecil & Pembinaan',
      description:
        'Belajar mengenal Kristus lebih dekat lewat kelompok kecil, pendampingan pribadi, dan penggalian Firman yang membentuk karakter serta cara pandang hidup.',
      detailNote:
        '[PLACEHOLDER] Jadwal dan mekanisme kelompok kecil Perkantas Salatiga dapat ditambahkan di sini.',
      image: programPemuridanImg,
      imageAlt:
        '[PLACEHOLDER FOTO] Dua mahasiswa berdiskusi dan belajar bersama dalam suasana pemuridan.',
    },
    {
      id: 'persekutuan',
      number: '02',
      title: 'Persekutuan',
      subtitle: 'Ibadah, Doa & Kebersamaan',
      description:
        'Berkumpul untuk beribadah, berdoa bagi kampus dan bangsa, serta merayakan persaudaraan yang tulus lintas latar belakang dan fakultas.',
      detailNote:
        '[PLACEHOLDER] Informasi agenda persekutuan rutin mahasiswa dan alumni dapat diperbarui di sini.',
      image: programPersekutuanImg,
      imageAlt:
        '[PLACEHOLDER FOTO] Suasana persekutuan mahasiswa yang hangat dalam doa dan pujian bersama.',
    },
    {
      id: 'pelayanan',
      number: '03',
      title: 'Pelayanan',
      subtitle: 'Misi & Kepedulian Sosial',
      description:
        'Mewujudkan kasih Kristus lewat aksi nyata di kampus, lingkungan sekitar, dan panggilan profesi agar kehadiran kita membawa damai sejahtera.',
      detailNote:
        '[PLACEHOLDER] Rincian bentuk pelayanan sosial atau kemahasiswaan lokal dapat dilengkapi di sini.',
      image: programPelayananImg,
      imageAlt:
        '[PLACEHOLDER FOTO] Mahasiswa terlibat aktif melayani dan berkolaborasi bersama masyarakat sekitar.',
    },
  ],
};

export const scriptureContent = {
  label: 'Panggilan',
  quoteStart: 'Bukan sekadar hadir di dunia, tetapi menjadi',
  quoteItalic: 'terang',
  quoteEnd: 'di dalamnya.',
  reference: 'Matius 5:14',
  image: scriptureLightImg,
  imageAlt:
    '[PLACEHOLDER FOTO] Cahaya pagi menembus pepohonan berkabut di perbukitan yang tenang.',
};

export const communityContent = {
  index: '03',
  label: 'Cerita & Kebersamaan',
  tag: 'KEHIDUPAN KOMUNITAS',
  headingStart: 'Kamu tidak harus berjalan',
  headingItalic: 'sendirian.',
  description:
    'Setiap perjalanan iman membutuhkan ruang untuk didengar, diteguhkan, dan diutus. Di Perkantas Salatiga, mahasiswa dan alumni saling menopang bukan hanya selama masa kuliah, tetapi dalam panggilan hidup seutuhnya.',
  highlightTitle: 'Ruang Terbuka',
  highlightText:
    'Terbuka bagi mahasiswa maupun alumni Kristen di Salatiga yang rindu bertumbuh dalam iman dan persaudaraan.',
  ctaLabel: 'Terhubung dengan Kami',
  ctaHref: '#kontak',
  images: [
    {
      number: '01',
      tag: 'Kebersamaan',
      src: communityOneImg,
      alt: '[PLACEHOLDER FOTO] Makan bersama dan tawa hangat komunitas mahasiswa saat retret.',
      caption: 'Meja makan yang terbuka, persahabatan yang bertumbuh.',
    },
    {
      number: '02',
      tag: 'Perjalanan Bersama',
      src: communityTwoImg,
      alt: '[PLACEHOLDER FOTO] Mahasiswa berjalan bersama di jalan setapak kampus yang sejuk.',
      caption: 'Langkah bersama di kampus dan kota Salatiga.',
    },
  ],
};

export const contactContent = {
  label: 'Mari Terhubung',
  headingStart: 'Mari bertumbuh',
  headingItalic: 'bersama.',
  description:
    'Apakah kamu mahasiswa baru di Salatiga, alumni yang rindu kembali terhubung, atau ingin mengenal pelayanan kami lebih jauh? Pintu percakapan selalu terbuka.',
  ctaPrimary: {
    label: 'Hubungi via WhatsApp [PLACEHOLDER]',
    href: '#kontak-info',
    placeholderNote: 'Ganti dengan tautan WhatsApp resmi Perkantas Salatiga',
  },
  ctaSecondary: {
    label: 'Kirim Email [PLACEHOLDER]',
    href: 'mailto:kontak-placeholder@perkantas-salatiga.example',
    placeholderNote: 'Ganti dengan alamat email resmi Perkantas Salatiga',
  },
  contactDetails: [
    {
      label: 'Email Resmi',
      value: '[PLACEHOLDER — email resmi Perkantas Salatiga]',
      isPlaceholder: true,
    },
    {
      label: 'WhatsApp / Narahubung',
      value: '[PLACEHOLDER — nomor kontak resmi]',
      isPlaceholder: true,
    },
    {
      label: 'Sekretariat',
      value: '[PLACEHOLDER — alamat sekretariat di Salatiga]',
      isPlaceholder: true,
    },
  ],
  socials: [
    {
      name: 'Instagram',
      handle: '@[PLACEHOLDER_INSTAGRAM]',
      url: '#instagram-placeholder',
      isPlaceholder: true,
    },
    {
      name: 'YouTube',
      handle: '[PLACEHOLDER_YOUTUBE_CHANNEL]',
      url: '#youtube-placeholder',
      isPlaceholder: true,
    },
    {
      name: 'Facebook',
      handle: '[PLACEHOLDER_FACEBOOK_PAGE]',
      url: '#facebook-placeholder',
      isPlaceholder: true,
    },
  ],
};

export const footerContent = {
  statement: 'Berakar dalam Firman. Bertumbuh bersama. Diutus untuk sesama.',
  copyright: 'Perkantas Salatiga',
  note: 'Seluruh data kontak, media sosial, dan foto dokumentasi bertanda placeholder siap diganti dengan informasi resmi.',
};
