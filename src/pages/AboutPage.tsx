import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Users, Sparkles, Shield, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'Tentang Kami | Batik Benhur'
  }, [])

  const values = [
    { icon: Heart, title: 'Autentik & Jujur', desc: 'Kami menjaga keaslian motif batik dan transparansi dalam setiap proses bisnis kami.' },
    { icon: Sparkles, title: 'Kualitas Kriya', desc: 'Setiap produk dikerjakan oleh pengrajin terampil dengan standar kualitas tinggi.' },
    { icon: Users, title: 'Berorientasi Pelanggan', desc: 'Layanan personal untuk pembeli individu maupun klien korporat skala besar.' },
    { icon: Shield, title: 'Kepercayaan', desc: 'Komitmen pada ketepatan waktu, kualitas konsisten, dan komunikasi yang responsif.' },
  ]

  return (
    <>
      <section className="bg-navy-800 text-cream-100 bb-on-navy py-20 md:py-28">
        <div className="section-container text-center max-w-3xl mx-auto">
          <span className="font-sans bb-eyebrow mb-3 inline-block">Tentang Kami</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-cream-100 mb-5">Menjaga Batik Tetap Relevan di Setiap Generasi</h1>
          <p className="font-sans text-base text-cream-100/80 leading-relaxed">
            Batik Benhur lahir dari keinginan sederhana: membuat batik menjadi bagian dari kehidupan sehari-hari, bukan sekadar warisan yang tersimpan di lemari.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80" alt="Proses pembuatan batik" className="w-full aspect-[4/5] object-cover" loading="lazy" />
            </div>
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-soga-500 mb-3 inline-block">Cerita Kami</span>
              <h2 className="font-serif text-3xl text-navy-900 mb-5">Dari Kriya Tradisi, untuk Kehidupan Modern</h2>
              <div className="space-y-4 font-sans text-sm text-ink-muted leading-relaxed">
                <p>
                  Batik Benhur percaya bahwa batik adalah lebih dari sekadar kain bermotif — ia adalah bahasa visual yang merekam sejarah, makna filosofis, dan keindahan estetika budaya Indonesia. Namun, keindahan itu seharusnya bisa dirasakan dalam keseharian, bukan hanya tersimpan untuk momen-momen langka.
                </p>
                <p>
                  Kami hadir dengan dua lini layanan yang saling melengkapi: koleksi batik siap pakai (daster, gamis, mukena) untuk individu yang menginginkan kenyamanan bertekstur budaya, dan layanan seragam batik kustom untuk organisasi yang ingin mengekspresikan identitasnya melalui pakaian.
                </p>
                <p>
                  Di balik setiap produk kami, ada tangan-tangan pengrajin batik yang mewarisi keahlian turun-temurun. Kami bekerja bersama mereka — bukan sekadar menjual produk, tetapi juga menjaga agar tradisi kriya batik Indonesia tetap hidup, diapresiasi, dan relevan bagi generasi mendatang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream-100 section-padding">
        <div className="section-container">
          <div className="text-center mb-10">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-soga-500 mb-3 inline-block">Nilai-Nilai Kami</span>
            <h2 className="font-serif text-3xl text-navy-900">Apa yang Kami Pegang Teguh</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-cream-50 border border-cream-200 p-6 text-center">
                <v.icon size={28} className="text-soga-500 mx-auto mb-3" />
                <h3 className="font-serif text-lg text-navy-900 mb-2">{v.title}</h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container max-w-3xl mx-auto text-center">
          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-soga-500 mb-3 inline-block">Dua Lini, Satu Misi</span>
          <h2 className="font-serif text-3xl text-navy-900 mb-5">Retail & Custom, Berdampingan</h2>
          <p className="font-sans text-base text-ink-muted leading-relaxed mb-8">
            Lini retail kami menghadirkan batik untuk individu — nyaman, terjangkau, dan mudah dipadukan dengan aktivitas sehari-hari. Lini seragam custom kami melayani organisasi — profesional, dapat dikustomisasi penuh, dan dikerjakan dengan presisi. Keduanya lahir dari misi yang sama: mendekatkan batik ke dalam kehidupan nyata.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/shop" className="btn-primary flex items-center justify-center gap-2">Jelajahi Koleksi <ArrowRight size={15} /></Link>
            <Link to="/custom-uniform" className="btn-secondary flex items-center justify-center gap-2">Layanan Custom <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}
