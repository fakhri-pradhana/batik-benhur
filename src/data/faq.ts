export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqCategory {
  id: string
  label: string
  items: FaqItem[]
}

export const faqData: FaqCategory[] = [
  {
    id: 'retail',
    label: 'Belanja',
    items: [
      {
        id: 'r1',
        question: 'Cara membeli',
        answer:
          'Pilih produk, klik Beli di Shopee, lalu selesaikan pembayaran di Shopee.',
      },
      {
        id: 'r2',
        question: 'Ukuran',
        answer: 'Pilihan ukuran tertera di halaman produk Shopee.',
      },
      {
        id: 'r3',
        question: 'Pembayaran dan pengiriman',
        answer: 'Mengikuti metode yang tersedia di Shopee.',
      },
    ],
  },
  {
    id: 'custom',
    label: 'Seragam',
    items: [
      {
        id: 'c1',
        question: 'Motif khusus',
        answer: 'Motif dapat disesuaikan. [KONFIRMASI KEMAMPUAN PRODUKSI]',
      },
      {
        id: 'c2',
        question: 'Model seragam',
        answer: 'Pilih di konfigurator, detail akhir dikonfirmasi bersama tim.',
      },
      {
        id: 'c3',
        question: 'Minimum order',
        answer: '[ISI MOQ]',
      },
      {
        id: 'c4',
        question: 'Waktu produksi',
        answer: '[ISI ESTIMASI]',
      },
      {
        id: 'c5',
        question: 'Penawaran harga',
        answer: 'Kirim spesifikasi dari konfigurator via WhatsApp.',
      },
    ],
  },
]
