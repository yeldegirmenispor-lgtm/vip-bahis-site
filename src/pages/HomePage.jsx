import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

const platforms = [
  { name: 'Bet365 VIP', slug: 'bet365', feature: 'Tier puanlı sadakat sistemi ve özel VIP bonusları' },
  { name: 'Bets10 VIP', slug: 'bets10', feature: 'Türkçe VIP destek ve hızlı çekim imkanı' },
  { name: '1xBet VIP', slug: '1xbet', feature: '8 seviyeli VIP programı ve yüksek oranlar' },
  { name: 'Betboo VIP', slug: 'betboo', feature: 'Özel cashback oranları ve VIP turnuvalar' },
  { name: 'Sekabet VIP', slug: 'sekabet', feature: 'Kişisel hesap yöneticisi ve öncelikli destek' },
  { name: 'Superbetin VIP', slug: 'superbetin', feature: 'Yüksek limitli bahis ve hızlı ödeme' },
  { name: 'Mobilbahis VIP', slug: 'mobilbahis', feature: 'Mobil odaklı VIP deneyimi ve anlık çekim' },
  { name: 'Betway VIP', slug: 'betway', feature: 'Global VIP programı ve özel etkinlik davetleri' },
];

const advantages = [
  { title: 'Hızlı Para Çekme', desc: '1-4 saat içinde VIP çekim işlemi. Standart üyelerde günlerce süren işlemler VIP\'lerde saatler içinde tamamlanır.', icon: '⚡' },
  { title: 'Yüksek Limitler', desc: 'Günlük 100.000 TL+ çekim ve yatırım limitleri. VIP üyeler standart limitlerin çok üzerinde işlem yapabilir.', icon: '📊' },
  { title: 'Kişisel Hesap Yöneticisi', desc: '7/24 size özel VIP temsilci desteği. Her türlü sorunuz ve talebiniz için ayrılmış kişisel danışman.', icon: '👤' },
  { title: 'Özel Bonus Teklifleri', desc: 'Cashback %5-25 arası VIP bonus oranları. Kayıplarınızın önemli bir kısmı geri iade edilir.', icon: '🎁' },
  { title: 'VIP Odds Boost', desc: 'Seçili maçlarda özel oran artışı imkanı. VIP üyelere sunulan geliştirilmiş oranlarla daha fazla kazanın.', icon: '📈' },
  { title: 'Öncelikli Destek', desc: 'Ayrı VIP kuyruk ile bekleme süresi sıfır. Destek talepleriniz her zaman öncelikli olarak işleme alınır.', icon: '🏆' },
];

const blogPosts = [
  { slug: 'vip-bahis-siteleri', title: 'VIP Bahis Siteleri: 2025 Tam Rehber', desc: 'En güvenilir VIP bahis sitelerini karşılaştırmalı olarak inceliyoruz. Hangi platform size uygun?' },
  { slug: 'vip-program-nedir', title: 'VIP Program Nedir?', desc: 'Bahis sitelerindeki VIP programların nasıl çalıştığını, seviye sistemlerini ve avantajlarını öğrenin.' },
  { slug: 'vip-bahis-bonuslari', title: 'VIP Bahis Bonusları 2025', desc: '2025 yılında sunulan en iyi VIP bonusları, hoşgeldin teklifleri ve sadakat ödüllerini keşfedin.' },
  { slug: 'vip-cashback-rakeback', title: 'VIP Cashback ve Rakeback Rehberi', desc: 'Cashback ve rakeback sistemleri nasıl çalışır? VIP üyelere özel geri ödeme oranlarını karşılaştırın.' },
  { slug: 'vip-canli-bahis', title: 'VIP Canlı Bahis Rehberi', desc: 'VIP canlı bahis avantajları, özel oranlar ve yüksek limitli canlı bahis stratejilerini öğrenin.' },
  { slug: 'vip-uyelik-nasil-kazanilir', title: 'VIP Üyelik Nasıl Kazanılır?', desc: 'Bahis sitelerinde VIP statüsüne ulaşmanın yolları, gereksinimler ve hızlı yükselme ipuçları.' },
];

const authors = [
  { name: 'Kerem Şahin', role: 'VIP Bahis & Sadakat Programları Uzmanı', articles: 6, slug: 'kerem-sahin' },
  { name: 'Elif Yılmaz', role: 'Bahis Platform İnceleme & Bonus Analisti', articles: 5, slug: 'elif-yilmaz' },
  { name: 'Barış Öztürk', role: 'Canlı Bahis & VIP Strateji Uzmanı', articles: 4, slug: 'baris-ozturk' },
];

const faqs = [
  {
    q: 'VIP bahis sitesi nedir?',
    a: 'VIP bahis sitesi, yüksek hacimli oyunculara özel ayrıcalıklar sunan platformlardır. Bu ayrıcalıklar arasında yüksek çekim limitleri, kişisel hesap yöneticisi, özel bonuslar, hızlı para çekme ve öncelikli müşteri desteği yer alır.',
  },
  {
    q: 'VIP üyelik nasıl kazanılır?',
    a: 'VIP üyelik genellikle belirli bir yatırım hacmine veya oyun aktivitesine ulaşarak kazanılır. Çoğu site puan tabanlı seviye sistemi kullanır. Düzenli oyun oynayarak ve yatırım yaparak VIP seviyelerine yükselebilirsiniz.',
  },
  {
    q: 'VIP bahis güvenilir mi?',
    a: 'Lisanslı ve köklü bahis sitelerinin VIP programları güvenilirdir. Curacao, Malta veya İngiltere lisansına sahip siteleri tercih etmeniz önerilir. Sitemizde yalnızca güvenilir olarak değerlendirdiğimiz platformlara yer veriyoruz.',
  },
  {
    q: 'VIP para çekme ne kadar sürer?',
    a: 'VIP üyeler için para çekme süresi genellikle 1-4 saat arasındadır. Standart üyelerde 24-72 saat sürebilen işlemler, VIP statüsü ile çok daha hızlı gerçekleştirilir. Bazı platformlar anlık çekim de sunmaktadır.',
  },
  {
    q: 'En iyi VIP bahis sitesi hangisi?',
    a: 'En iyi VIP bahis sitesi kişisel tercihlerinize göre değişir. Bet365, kapsamlı VIP programıyla öne çıkarken, Bets10 Türkçe destek avantajı sunar. Detaylı karşılaştırma için VIP Bahis Siteleri rehberimizi incelemenizi öneririz.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <SEOHead
        title="VIP Bahis Siteleri | VIP Program ve Yüksek Limit Bahis 2025"
        description="Türkiye'nin VIP bahis rehberi. Yüksek limitli siteler, özel VIP bonuslar, kişisel hesap yöneticisi ve hızlı çekim. VIP avantajını bul."
        canonical="https://sporsever.vip/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-vip-darker via-vip-dark to-vip-purple py-20 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-vip-gold rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-vip-purple rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            VIP Bahis Siteleri —{' '}
            <span className="text-vip-gold">2025 En Güvenilir Yüksek Limitli Platformlar</span>
          </h1>
          <p className="text-lg md:text-xl text-vip-text-muted max-w-3xl mx-auto mb-10">
            VIP bahis dünyasına adım atın. Yüksek limitler, kişisel hesap yöneticisi, özel bonuslar ve
            hızlı para çekme avantajlarıyla en seçkin bahis deneyimini yaşayın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/karsilastirma/en-iyi-vip-bahis"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl bg-vip-gold text-vip-darker hover:bg-vip-gold-light transition-all duration-300 shadow-lg shadow-vip-gold/20"
            >
              VIP Siteleri Keşfet
            </Link>
            <Link
              to="/blog/vip-bahis-siteleri"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl border-2 border-vip-gold text-vip-gold hover:bg-vip-gold hover:text-vip-darker transition-all duration-300"
            >
              VIP Rehberi Oku
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-vip-gold">10+</div>
              <div className="text-sm text-vip-text-muted mt-1">Platform</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-vip-gold">15</div>
              <div className="text-sm text-vip-text-muted mt-1">Uzman Makale</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-vip-gold">3</div>
              <div className="text-sm text-vip-text-muted mt-1">VIP Uzman Yazar</div>
            </div>
          </div>
        </div>
      </section>

      {/* VIP Platformlar Section */}
      <section className="bg-vip-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              <span className="text-vip-gold">VIP</span> Bahis Platformları
            </h2>
            <p className="text-vip-text-muted max-w-2xl mx-auto">
              Türkiye&apos;den erişilebilen en güvenilir VIP bahis platformlarını inceledik ve sizin için derledik.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {platforms.map((platform) => (
              <Link
                key={platform.slug}
                to={`/giris/${platform.slug}-vip`}
                className="group block bg-vip-card border border-vip-border rounded-2xl p-6 hover:border-vip-gold hover:bg-vip-card-hover transition-all duration-300 hover:shadow-lg hover:shadow-vip-gold/10"
              >
                <div className="w-12 h-12 bg-vip-purple rounded-xl flex items-center justify-center mb-4 group-hover:bg-vip-gold transition-colors duration-300">
                  <span className="text-xl font-bold text-white group-hover:text-vip-darker transition-colors duration-300">
                    {platform.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-vip-gold transition-colors duration-300">
                  {platform.name}
                </h3>
                <p className="text-sm text-vip-text-muted">{platform.feature}</p>
                <div className="mt-4 text-vip-gold text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  İncele &rarr;
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VIP Avantajlar Section */}
      <section className="bg-vip-darker py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              VIP Üyelik <span className="text-vip-gold">Avantajları</span>
            </h2>
            <p className="text-vip-text-muted max-w-2xl mx-auto">
              VIP bahis üyeliğinin size sunduğu ayrıcalıkları keşfedin. Standart üyelikten çok daha fazlası sizi bekliyor.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((item, idx) => (
              <div
                key={idx}
                className="bg-vip-card border border-vip-border rounded-2xl p-6 hover:border-vip-gold/50 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-vip-text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Son Blog Yazıları Section */}
      <section className="bg-vip-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Son <span className="text-vip-gold">Blog Yazıları</span>
            </h2>
            <p className="text-vip-text-muted max-w-2xl mx-auto">
              VIP bahis dünyası hakkında uzman yazarlarımızın hazırladığı güncel rehber ve analizler.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group block bg-vip-card border border-vip-border rounded-2xl overflow-hidden hover:border-vip-gold/50 hover:bg-vip-card-hover transition-all duration-300"
              >
                <div className="h-2 bg-gradient-to-r from-vip-gold to-vip-purple"></div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-vip-gold transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-sm text-vip-text-muted mb-4 leading-relaxed">{post.desc}</p>
                  <span className="text-vip-gold text-sm font-semibold group-hover:underline">
                    Devamını Oku &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Yazarlarımız Section */}
      <section className="bg-vip-darker py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              <span className="text-vip-gold">Uzman</span> Yazarlarımız
            </h2>
            <p className="text-vip-text-muted max-w-2xl mx-auto">
              VIP bahis alanında deneyimli yazarlarımız sizin için en güncel ve doğru bilgileri hazırlıyor.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {authors.map((author) => (
              <Link
                key={author.slug}
                to={`/yazarlar/${author.slug}`}
                className="group block bg-vip-card border border-vip-border rounded-2xl p-8 text-center hover:border-vip-gold hover:bg-vip-card-hover transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-vip-gold to-vip-purple rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {author.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-vip-gold transition-colors duration-300">
                  {author.name}
                </h3>
                <p className="text-sm text-vip-text-muted mb-3">{author.role}</p>
                <span className="inline-block bg-vip-purple-light text-vip-gold text-xs font-semibold px-3 py-1 rounded-full">
                  {author.articles} Makale
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-vip-dark py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Sıkça Sorulan <span className="text-vip-gold">Sorular</span>
            </h2>
            <p className="text-vip-text-muted">
              VIP bahis hakkında merak edilen soruların yanıtları.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-vip-card border border-vip-border rounded-xl overflow-hidden transition-all duration-300 hover:border-vip-gold/30"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                  aria-expanded={openFaq === idx}
                >
                  <span className="text-white font-semibold pr-4">{faq.q}</span>
                  <span
                    className={`text-vip-gold text-2xl flex-shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === idx ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-vip-text-muted text-sm leading-relaxed border-t border-vip-border pt-4">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
