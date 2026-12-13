export interface PortfolioProject {
  id: string
  clientName: string
  clientType: string
  quantity: number
  motif: string
  colors: string[]
  material: string
  description: string
  image: string
  tags: string[]
}

// NOTE: All portfolio entries below are DEMO DATA (Contoh/Sampel).
// No real client names are claimed. Replace with actual project data before launch.
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'pp1',
    clientName: 'PT Nusantara Sejahtera [Demo]',
    clientType: 'Perusahaan Swasta',
    quantity: 150,
    motif: 'Parang Kombinasi Logo Perusahaan',
    colors: ['#3B2921', '#A86446', '#F8F5EF'],
    material: 'Katun Prima',
    description:
      'Seragam batik korporat dengan motif parang modifikasi yang menyelipkan elemen logo perusahaan secara halus. Digunakan untuk seluruh karyawan di hari Jumat. Proses desain kolaboratif bersama tim HRD dalam 2 iterasi.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    tags: ['Korporat', 'Parang', 'Custom Logo'],
  },
  {
    id: 'pp2',
    clientName: 'Dinas Pariwisata Daerah [Demo]',
    clientType: 'Instansi Pemerintah',
    quantity: 300,
    motif: 'Mega Mendung & Flora Lokal',
    colors: ['#2563eb', '#77785B', '#FFFFFF'],
    material: 'Wolfis Premium',
    description:
      'Seragam batik untuk aparatur sipil negara pada acara promosi pariwisata. Motif menggabungkan Mega Mendung dengan flora khas daerah setempat sebagai identitas lokal yang kuat dan representatif.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    tags: ['Pemerintah', 'Mega Mendung', 'Flora Lokal'],
  },
  {
    id: 'pp3',
    clientName: 'SMA Bina Bangsa [Demo]',
    clientType: 'Institusi Pendidikan',
    quantity: 500,
    motif: 'Kawung Geometris dengan Aksen Sekolah',
    colors: ['#1e3a5f', '#F8F5EF', '#A86446'],
    material: 'Katun Dobby',
    description:
      'Seragam batik untuk siswa, guru, dan staf administrasi sekolah. Desain kawung geometris kontemporer yang cocok untuk usia remaja hingga dewasa, dengan warna navy biru identitas sekolah.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    tags: ['Pendidikan', 'Kawung', 'Sekolah'],
  },
  {
    id: 'pp4',
    clientName: 'Komunitas Alumni Universitas [Demo]',
    clientType: 'Komunitas & Organisasi',
    quantity: 80,
    motif: 'Truntum Kontemporer',
    colors: ['#56392D', '#F8F5EF', '#77785B'],
    material: 'Rayon Premium',
    description:
      'Seragam reuni alumni dengan motif truntum kontemporer yang melambangkan persatuan dan kasih sayang antar anggota komunitas. Potongan modern yang cocok digunakan setelah acara reuni.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    tags: ['Komunitas', 'Truntum', 'Alumni'],
  },
  {
    id: 'pp5',
    clientName: 'Hotel Boutique Nusantara [Demo]',
    clientType: 'Perhotelan & Hospitality',
    quantity: 120,
    motif: 'Sidomukti & Sulur Kembang',
    colors: ['#8B4513', '#D4AF37', '#F8F5EF'],
    material: 'Sutera ATBM',
    description:
      'Seragam batik mewah untuk staf front office dan concierge hotel butik. Menggunakan motif sidomukti dengan detail sulur kembang yang dikerjakan dengan bahan sutra ATBM untuk kesan premium.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    tags: ['Perhotelan', 'Sidomukti', 'Premium'],
  },
  {
    id: 'pp6',
    clientName: 'Koperasi Wanita Mandiri [Demo]',
    clientType: 'UMKM & Koperasi',
    quantity: 60,
    motif: 'Ceplok Bunga & Lurik Kombinasi',
    colors: ['#A86446', '#F1EBDD', '#3B2921'],
    material: 'Katun Prima',
    description:
      'Seragam batik untuk anggota koperasi wanita dengan motif ceplok bunga yang feminin dan cerah. Dikombinasikan dengan lurik vertikal sebagai aksen modern yang tetap merayakan tradisi tekstil lokal.',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80',
    tags: ['UMKM', 'Ceplok', 'Kombinasi'],
  },
]
