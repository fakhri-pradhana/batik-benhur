export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const retailFaqs: FaqItem[] = [
  {
    id: 'rf1',
    question: 'Bagaimana cara memesan produk dari Batik Benhur?',
    answer:
      'Anda dapat memesan melalui website ini — pilih produk, tambahkan ke keranjang, lalu lanjutkan ke checkout. Sistem kami akan membuatkan pesan pesanan yang sudah terformat dan dikirimkan langsung ke WhatsApp kami. Anda juga bisa langsung menghubungi kami via WhatsApp atau Shopee.',
  },
  {
    id: 'rf2',
    question: 'Berapa lama proses pengiriman?',
    answer:
      'Produk ready-to-wear biasanya diproses dalam 1–2 hari kerja setelah konfirmasi pembayaran. Estimasi pengiriman 2–5 hari kerja untuk wilayah Jawa, dan 5–10 hari kerja untuk luar Jawa tergantung ekspedisi yang dipilih.',
  },
  {
    id: 'rf3',
    question: 'Apakah bisa tukar ukuran jika tidak pas?',
    answer:
      'Kami menerima penukaran ukuran dalam 7 hari setelah barang diterima, selama produk masih dalam kondisi baru, belum dicuci, dan tag masih terpasang. Biaya pengiriman penukaran ditanggung pembeli. Silakan hubungi kami terlebih dahulu sebelum mengembalikan barang.',
  },
  {
    id: 'rf4',
    question: 'Apakah tersedia pilihan kado/gift wrapping?',
    answer:
      'Ya! Kami menyediakan layanan pengemasan kado (gift wrapping) untuk produk Mukena Premium. Silakan cantumkan permintaan tersebut di kolom catatan saat checkout, atau hubungi kami langsung via WhatsApp.',
  },
  {
    id: 'rf5',
    question: 'Bagaimana cara memilih ukuran yang tepat?',
    answer:
      'Setiap produk dilengkapi dengan panduan ukuran (size guide) berdasarkan lingkar dada dan panjang baju. Kami menyarankan untuk mengukur tubuh terlebih dahulu dan membandingkan dengan tabel ukuran kami. Jika ragu, hubungi tim kami via WhatsApp dan kami siap membantu.',
  },
]

export const uniformFaqs: FaqItem[] = [
  {
    id: 'uf1',
    question: 'Berapa minimum order quantity (MOQ) untuk seragam kustom?',
    answer:
      'Minimum order untuk seragam batik kustom adalah 25 potong per desain/motif. Untuk pesanan lebih dari 100 potong, kami menawarkan harga dan layanan prioritas khusus. Hubungi kami untuk mendapatkan penawaran yang sesuai kebutuhan Anda.',
  },
  {
    id: 'uf2',
    question: 'Berapa lama proses produksi seragam kustom?',
    answer:
      'Estimasi waktu produksi standar adalah 14–21 hari kerja setelah desain dan spesifikasi disetujui serta DP diterima. Untuk pesanan besar (>500 potong) atau dengan detail khusus, waktu produksi bisa lebih lama. Kami selalu konfirmasi estimasi tepat berdasarkan kebutuhan Anda.',
  },
  {
    id: 'uf3',
    question: 'Apakah bisa membuat motif batik yang sepenuhnya baru/kustom?',
    answer:
      'Tentu! Kami menyediakan layanan desain motif kustom dari nol, termasuk menyelipkan elemen logo, nama instansi, atau simbol khusus ke dalam motif batik. Tim desainer kami akan berkolaborasi dengan Anda untuk menciptakan motif yang benar-benar unik dan merepresentasikan identitas organisasi Anda.',
  },
  {
    id: 'uf4',
    question: 'Pilihan bahan apa saja yang tersedia untuk seragam?',
    answer:
      'Kami menawarkan berbagai pilihan bahan sesuai kebutuhan dan anggaran: Katun Prima (adem, ekonomis), Wolfis Premium (formal, anti kusut), Rayon (jatuh indah), Dobby (bertekstur), hingga Sutra ATBM (premium/mewah). Tim kami akan membantu memilih bahan yang paling sesuai dengan fungsi dan budget Anda.',
  },
  {
    id: 'uf5',
    question: 'Bagaimana sistem pembayaran untuk pesanan seragam?',
    answer:
      'Kami menerapkan sistem DP (Down Payment) sebesar 50% di awal untuk memulai proses produksi, dan pelunasan 50% sebelum pengiriman. Untuk pesanan dari instansi pemerintah atau lembaga besar, kami terbuka untuk mendiskusikan skema pembayaran yang sesuai prosedur pengadaan.',
  },
  {
    id: 'uf6',
    question: 'Apakah ada layanan pengiriman ke luar Jawa atau ke luar negeri?',
    answer:
      'Ya, kami melayani pengiriman ke seluruh wilayah Indonesia melalui berbagai jasa ekspedisi terpercaya. Untuk pengiriman ke luar negeri (diaspora Indonesia atau keperluan lainnya), silakan hubungi kami langsung untuk mendiskusikan opsi pengiriman dan biaya tambahan yang berlaku.',
  },
]
