export interface Testimonial {
  id: string
  name: string
  role: string
  type: 'retail' | 'custom'
  rating: number
  text: string
  avatar: string
  isDemo?: boolean
}

// NOTE: Testimonials marked with isDemo: true are sample content.
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sari Dewi',
    role: 'Ibu Rumah Tangga, Surabaya',
    type: 'retail',
    rating: 5,
    text: 'Dasternya nyaman banget! Bahannya adem dan motif batiknya cantik sekali. Sudah beli 3 kali dan selalu puas. Pengiriman juga cepat, dikemas dengan rapi.',
    avatar: 'SD',
    isDemo: true,
  },
  {
    id: 't2',
    name: 'Fitri Handayani',
    role: 'Guru, Yogyakarta',
    type: 'retail',
    rating: 5,
    text: 'Gamis batiknya elegan dan ukurannya pas! Saya beli untuk dipakai mengajar dan ternyata dapat banyak pujian dari rekan kerja. Motifnya autentik, bukan sablon biasa.',
    avatar: 'FH',
    isDemo: true,
  },
  {
    id: 't3',
    name: 'Rahma Aulia',
    role: 'Mahasiswi, Bandung',
    type: 'retail',
    rating: 4,
    text: 'Mukenanya ringan banget dan mudah dilipat masuk tas. Cocok untuk perjalanan atau ibadah di luar rumah. Motif batiknya modern, tidak terkesan kuno.',
    avatar: 'RA',
    isDemo: true,
  },
  {
    id: 't4',
    name: 'Budi Santoso',
    role: 'Manajer HRD — PT Nusantara Sejahtera [Demo]',
    type: 'custom',
    rating: 5,
    text: 'Proses konsultasi sangat profesional. Tim Batik Benhur membantu kami merancang motif yang mencerminkan nilai perusahaan. Hasilnya luar biasa — 150 karyawan bangga memakai seragam batik custom ini.',
    avatar: 'BS',
    isDemo: true,
  },
  {
    id: 't5',
    name: 'Dra. Anita Kusumawardani',
    role: 'Kepala Bagian Kepegawaian — Instansi Pemerintah [Demo]',
    type: 'custom',
    rating: 5,
    text: 'Kami memesan 300 potong untuk peringatan hari jadi dinas. Kualitasnya konsisten dari potong pertama hingga terakhir, pengiriman tepat waktu, dan layanannya sangat responsif.',
    avatar: 'AK',
    isDemo: true,
  },
  {
    id: 't6',
    name: 'Hendra Wijaya',
    role: 'Ketua Panitia Reuni — Alumni Universitas [Demo]',
    type: 'custom',
    rating: 5,
    text: 'Untuk acara reuni kami, Batik Benhur berhasil menerjemahkan visi kami menjadi seragam yang cantik. Semua teman angkatan senang dan merasa bersatu saat memakainya bersama.',
    avatar: 'HW',
    isDemo: true,
  },
]
