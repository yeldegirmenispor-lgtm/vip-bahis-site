import SEOHead from '../../components/SEOHead';
import { Link } from 'react-router-dom';

const articles = [
  { title: 'VIP Bahis Siteleri: 2025 Tam Rehber', link: '/blog/vip-bahis-siteleri' },
  { title: 'VIP Program Nedir? Nasıl Çalışır?', link: '/blog/vip-program-nedir' },
  { title: 'En İyi VIP Bahis Bonusları', link: '/blog/vip-bahis-bonuslari' },
  { title: 'VIP Bahis Stratejisi: Uzun Vade', link: '/blog/vip-bahis-stratejisi' },
  { title: 'VIP Cashback ve Rakeback Rehberi', link: '/blog/vip-cashback-rakeback' },
  { title: 'VIP Bahis Para Çekme Önceliği', link: '/blog/vip-bahis-para-cekme' },
];

const expertise = [
  'VIP Programları',
  'Sadakat Sistemi',
  'Yüksek Limitli Bahis',
  'Para Çekme Önceliği',
  'Kişisel Hesap Yönetimi',
];

export default function KeremSahin() {
  return (
    <>
      <SEOHead
        title="Kerem Şahin - VIP Bahis & Sadakat Programları Uzmanı"
        description="Kerem Şahin, 9 yıllık deneyimiyle VIP bahis programları, sadakat sistemleri ve yüksek limitli bahis konularında uzman içerik üreticisi."
      />

      <div className="min-h-screen bg-vip-dark">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-vip-darker via-vip-dark to-vip-purple/20 pt-24 pb-16">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-vip-gold rounded-full blur-[120px]" />
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-vip-purple rounded-full blur-[150px]" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Avatar */}
              <div className="flex justify-center mb-8">
                <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-vip-gold bg-gradient-to-br from-vip-gold/20 to-vip-purple/20 flex items-center justify-center shadow-lg shadow-vip-gold/20">
                  <span className="text-5xl md:text-6xl font-bold text-vip-gold">KŞ</span>
                </div>
              </div>

              {/* Name & Title */}
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Kerem Şahin</h1>
              <p className="text-lg md:text-xl text-vip-gold font-medium mb-4">VIP Bahis & Sadakat Programları Uzmanı</p>

              {/* Meta Info */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-vip-text-muted text-sm md:text-base">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                  İstanbul/Ankara/İzmir
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/></svg>
                  6 Makale
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>
                  9 Yıl Deneyim
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="max-w-4xl mx-auto grid gap-10">

            {/* Hakkımda */}
            <div className="bg-vip-card rounded-2xl border border-vip-border p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-vip-gold/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/></svg>
                </span>
                Hakkımda
              </h2>
              <p className="text-vip-text leading-relaxed text-base md:text-lg">
                9 yıldır online bahis siteleri VIP programları, yüksek limitli bahis ve sadakat sistemleri üzerine analiz ve içerik üretiyor. Türkiye'nin en büyük bahis forumlarında VIP danışmanlık yapan nadir içerik üreticilerinden biri.
              </p>
            </div>

            {/* Uzmanlık Alanları */}
            <div className="bg-vip-card rounded-2xl border border-vip-border p-6 md:p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-vip-purple/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                </span>
                Uzmanlık Alanları
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-vip-text">
                    <span className="w-2 h-2 rounded-full bg-vip-gold shrink-0" />
                    <span className="text-base md:text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Makaleler */}
            <div>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-vip-gold/10 flex items-center justify-center">
                  <svg className="w-5 h-5 text-vip-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/></svg>
                </span>
                Bu Yazara Ait Makaleler
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {articles.map((article, i) => (
                  <Link
                    key={i}
                    to={article.link}
                    className="group bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-xl p-5 transition-all duration-300 hover:border-vip-gold/40 hover:shadow-lg hover:shadow-vip-gold/5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="w-8 h-8 rounded-lg bg-vip-gold/10 flex items-center justify-center text-vip-gold font-bold text-sm shrink-0 group-hover:bg-vip-gold/20 transition-colors">
                        {i + 1}
                      </span>
                      <span className="text-vip-text group-hover:text-vip-gold-light transition-colors font-medium leading-snug">
                        {article.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </section>
      </div>
    </>
  );
}
