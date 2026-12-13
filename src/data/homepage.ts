export interface HomePageContent {
  hero: {
    label: string
    headlinePrefix1: string
    headlineHighlight1: string
    headlinePrefix2: string
    headlineHighlight2: string
    subtitle: string
    primaryCtaText: string
    secondaryCtaText: string
    trustCues: string[]
    image: string
  }
  categorySection: {
    label: string
    title: string
  }
  featuredSection: {
    label: string
    title: string
    subtitle: string
    linkText: string
  }
  customUniform: {
    label: string
    title: string
    description: string
    bullets: string[]
    ctaText: string
    secondaryCtaText: string
  }
  processTimeline: {
    label: string
    title: string
    ctaText: string
    steps: { no: string; title: string; desc: string }[]
  }
  whyBenhur: {
    label: string
    title: string
    values: { title: string; desc: string }[]
  }
  portfolioSection: {
    label: string
    title: string
    note: string
    show: boolean
  }
  faqSection: {
    label: string
    title: string
  }
  finalCta: {
    label: string
    title: string
    description: string
    primaryCtaText: string
    secondaryCtaText: string
  }
}

export const defaultHomePageContent: HomePageContent = {
  hero: {
    label: 'Batik & Seragam Custom',
    headlinePrefix1: 'Batik untuk',
    headlineHighlight1: 'Menemani Hari.',
    headlinePrefix2: 'Batik untuk',
    headlineHighlight2: 'Menyatukan Identitas.',
    subtitle:
      'Daster, gamis, dan mukena batik yang nyaman dipakai setiap hari. Atau rancang seragam batik untuk tim Anda dan lihat hasilnya sebelum dipesan.',
    primaryCtaText: 'Belanja di Shopee',
    secondaryCtaText: 'Rancang Seragam',
    trustCues: [
      'Checkout aman di Shopee',
      'Daster, Gamis, Mukena',
      'Seragam sesuai spesifikasi',
    ],
    image:
      'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80',
  },
  categorySection: {
    label: 'Koleksi Kami',
    title: 'Temukan Batik untuk Keseharianmu',
  },
  featuredSection: {
    label: 'Koleksi Siap Pakai',
    title: 'Pilihan Favorit',
    subtitle: 'Lihat detailnya, lalu checkout langsung di Shopee.',
    linkText: 'Lihat semua koleksi',
  },
  customUniform: {
    label: 'Seragam Custom',
    title: 'Identitas yang Dikenakan Bersama',
    description:
      'Pilih model, lengan, kerah, motif, dan warna. Lihat mockup-nya langsung, lalu kirim spesifikasinya ke kami.',
    bullets: [
      'Pria dan wanita',
      'Lengan pendek, ¾, atau panjang',
      'Kerah kemeja, Shanghai, atau bulat',
      'Motif dan warna pilihan',
    ],
    ctaText: 'Rancang Seragam Anda',
    secondaryCtaText: 'Konsultasi via WhatsApp',
  },
  processTimeline: {
    label: 'Cara Kerja',
    title: 'Dari Ide Menjadi Seragam',
    ctaText: 'Mulai Rancang',
    steps: [
      {
        no: '01',
        title: 'Rancang',
        desc: 'Atur model, motif, dan warna di konfigurator.',
      },
      {
        no: '02',
        title: 'Konsultasi',
        desc: 'Kirim spesifikasi via WhatsApp, terima penawaran.',
      },
      {
        no: '03',
        title: 'Setujui',
        desc: 'Cek desain dan spesifikasi sebelum produksi.',
      },
      {
        no: '04',
        title: 'Produksi & kirim',
        desc: 'Pemeriksaan kualitas, lalu pengiriman ke Anda.',
      },
    ],
  },
  whyBenhur: {
    label: 'Mengapa Batik Benhur',
    title: 'Dibuat dengan Perhatian pada Setiap Kebutuhan',
    values: [
      {
        title: 'Untuk berbagai kebutuhan',
        desc: 'Koleksi siap pakai dan seragam custom.',
      },
      {
        title: 'Motif dengan karakter',
        desc: 'Batik yang memberi identitas pada setiap potong.',
      },
      {
        title: 'Nyaman dipakai',
        desc: 'Fungsi dan kenyamanan untuk pemakaian sehari-hari.',
      },
      {
        title: 'Dari satu hingga banyak',
        desc: 'Satu pakaian hingga produksi seragam dalam jumlah besar.',
      },
    ],
  },
  portfolioSection: {
    label: 'Portofolio',
    title: 'Contoh Proyek Seragam Custom',
    note: '* Seluruh proyek di bawah merupakan contoh/sampel ilustrasi — bukan klaim klien nyata.',
    show: true,
  },
  faqSection: {
    label: 'FAQ',
    title: 'Pertanyaan yang Sering Diajukan',
  },
  finalCta: {
    label: 'Mulai Sekarang',
    title: 'Temukan Batik yang Sesuai Kebutuhan Anda',
    description: 'Untuk keseharian atau untuk tim, kami siap membantu.',
    primaryCtaText: 'Belanja di Shopee',
    secondaryCtaText: 'Rancang Seragam',
  },
}
