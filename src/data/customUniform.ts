export interface CustomUniformPageContent {
  hero: {
    label: string
    title: string
    description: string
    ctaText: string
  }
  configurator: {
    title: string
    subtitle: string
    disclaimer: string
    submitText: string
    resetText: string
  }
  process: {
    label: string
    title: string
    steps: { no: string; title: string; desc: string }[]
  }
  portfolioSection: {
    label: string
    title: string
    note: string
    show: boolean
  }
  inquiryForm: {
    label: string
    title: string
    subtitle: string
    submitText: string
    successTitle: string
    successMessage: string
    kebutuhanOptions: string[]
  }
  faqSection: {
    label: string
    title: string
  }
}

export const defaultCustomUniformPageContent: CustomUniformPageContent = {
  hero: {
    label: 'Seragam Custom',
    title: 'Identitas yang Dikenakan Bersama',
    description:
      'Pilih model, lengan, kerah, motif, dan warna. Lihat hasilnya langsung, lalu kirim spesifikasi ke kami lewat WhatsApp.',
    ctaText: 'Rancang Seragam Anda',
  },
  configurator: {
    title: 'Rancang Seragam Timmu',
    subtitle:
      'Pilih model, lengan, kerah, motif, dan warna. Lihat hasilnya langsung, lalu kirim spesifikasi ke kami lewat WhatsApp.',
    disclaimer:
      'Ilustrasi untuk membantu menjelaskan kebutuhan. Spesifikasi akhir dikonfirmasi bersama tim Batik Benhur.',
    submitText: 'Kirim Spesifikasi via WhatsApp',
    resetText: 'Atur ulang',
  },
  process: {
    label: 'Cara Kerja',
    title: 'Dari Ide Menjadi Seragam',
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
  portfolioSection: {
    label: 'Portofolio',
    title: 'Contoh Proyek Seragam Custom',
    note: '* Seluruh proyek di bawah merupakan contoh/sampel ilustrasi — bukan klaim klien nyata.',
    show: true,
  },
  inquiryForm: {
    label: 'Formulir Alternatif',
    title: 'Konsultasi Seragam Custom',
    subtitle:
      'Jika Anda ingin menuliskan kebutuhan secara langsung, isi formulir di bawah ini. Spesifikasi dari konfigurator akan ikut terlampir otomatis.',
    submitText: 'Kirim Konsultasi via WhatsApp',
    successTitle: 'Permintaan Terkirim!',
    successMessage:
      'Detail konsultasi Anda telah disiapkan untuk WhatsApp Batik Benhur. Tim kami akan segera merespons.',
    kebutuhanOptions: ['Kemeja', 'Gamis', 'Daster', 'Blus', 'Lainnya'],
  },
  faqSection: {
    label: 'FAQ',
    title: 'Pertanyaan Seputar Seragam',
  },
}
