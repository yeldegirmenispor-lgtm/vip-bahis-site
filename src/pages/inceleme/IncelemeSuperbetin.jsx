import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

export default function IncelemeSuperbetin() {
  return (
    <>
      <SEOHead
        title="Superbetin VIP İnceleme 2025 — VIP Program ve Hizmetler | SporSever"
        description="Superbetin VIP program incelemesi. VIP hizmetler, özel bonuslar, ödeme yöntemleri ve 2025 güncel kapsamlı değerlendirme."
        keywords="superbetin vip, superbetin vip program, superbetin inceleme, superbetin avantajları"
        canonical="https://sporsever.vip/inceleme/superbetin-vip"
      />

      <article className="min-h-screen bg-vip-dark text-vip-text">
        {/* Hero */}
        <section className="bg-gradient-to-br from-vip-purple via-vip-darker to-vip-dark py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-vip-text-muted mb-6">
              <Link to="/" className="hover:text-vip-gold transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link to="/inceleme/superbetin-vip" className="hover:text-vip-gold transition-colors">İncelemeler</Link>
              <span>/</span>
              <span className="text-vip-gold">Superbetin VIP</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Superbetin VIP İnceleme 2025 — VIP Program ve Hizmetler
            </h1>
            <div className="flex items-center gap-4 text-vip-text-muted">
              <Link to="/yazarlar/kerem-sahin" className="text-vip-gold hover:text-vip-gold-light transition-colors font-medium">
                Kerem Şahin
              </Link>
              <span>•</span>
              <time dateTime="2025-04-04">Nisan 2025</time>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-invert max-w-none">

            {/* Score Card */}
            <div className="bg-vip-card border border-vip-border rounded-xl p-6 mb-10">
              <h2 className="text-xl font-bold text-vip-gold mb-4">Superbetin VIP Puan Kartı</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-vip-green">8.3</div>
                  <div className="text-sm text-vip-text-muted mt-1">VIP Programı</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-vip-green">8.1</div>
                  <div className="text-sm text-vip-text-muted mt-1">Ödeme Hızı</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-vip-green">8.4</div>
                  <div className="text-sm text-vip-text-muted mt-1">Müşteri Hizmetleri</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-vip-green">8.3</div>
                  <div className="text-sm text-vip-text-muted mt-1">Genel Puan</div>
                </div>
              </div>
            </div>

            {/* Section 1: Platform Genel Bakış */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Platform Genel Bakış</h2>
              <p className="text-vip-text mb-4">
                Superbetin, 2012 yılından bu yana faaliyet gösteren ve Türk bahis pazarında tanınmış bir online bahis platformudur. Curacao lisansı altında hizmet veren Superbetin, spor bahisleri, canlı bahis, casino ve slot oyunları gibi geniş bir ürün yelpazesi sunmaktadır.
              </p>
              <p className="text-vip-text mb-4">
                Platform, yüksek oranları ve geniş bahis marketleriyle bilinmektedir. Superbetin VIP programı, düzenli kullanıcılarını ödüllendiren ve kişiselleştirilmiş hizmetler sunan bir sadakat sistemi olarak yapılandırılmıştır. Türkçe canlı destek hizmeti ve hızlı ödeme süreçleri, platformun güçlü yönleri arasında yer almaktadır.
              </p>
              <ul className="list-disc list-inside text-vip-text space-y-3 mb-4">
                <li><strong className="text-white">Kuruluş Yılı:</strong> 2012</li>
                <li><strong className="text-white">Lisans:</strong> Curacao eGaming</li>
                <li><strong className="text-white">Dil Desteği:</strong> Türkçe, İngilizce</li>
                <li><strong className="text-white">Mobil Uygulama:</strong> Android uygulaması ve mobil uyumlu site</li>
              </ul>
            </section>

            {/* Section 2: VIP Program Detayları */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">VIP Program Detayları</h2>
              <p className="text-vip-text mb-4">
                Superbetin VIP programı, kullanıcı aktivitesine dayalı üç kademeli bir yapıyla çalışmaktadır: Silver VIP, Gold VIP ve Diamond VIP. Her kademe, öncekine göre daha yüksek cashback oranları, daha büyük bonuslar ve daha hızlı işlem süreleri sunmaktadır.
              </p>
              <p className="text-vip-text mb-4">
                Diamond VIP seviyesine ulaşan kullanıcılar, platformun en kapsamlı hizmet paketinden yararlanır. Bu seviyedeki üyelere özel hesap yöneticisi atanır, aylık kayıp bonusu verilir ve tüm para çekme işlemleri öncelikli olarak değerlendirilir. Program, aylık yatırım hacmi ve bahis sıklığına göre değerlendirme yapmaktadır.
              </p>
              <ul className="list-disc list-inside text-vip-text space-y-3 mb-4">
                <li><strong className="text-white">Silver VIP:</strong> Haftalık %5 cashback, özel bonuslar</li>
                <li><strong className="text-white">Gold VIP:</strong> Haftalık %10 cashback, kişisel temsilci</li>
                <li><strong className="text-white">Diamond VIP:</strong> Haftalık %15 cashback, en yüksek limitler, özel etkinlikler</li>
                <li><strong className="text-white">Aylık Kayıp Bonusu:</strong> Tüm VIP seviyelerde geçerli</li>
              </ul>
            </section>

            {/* Section 3: Ödeme Yöntemleri */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Ödeme Yöntemleri</h2>
              <p className="text-vip-text mb-4">
                Superbetin, Türk kullanıcılarına hızlı ve güvenli ödeme çözümleri sunmaktadır. Papara, banka havalesi ve kripto para en çok tercih edilen yöntemlerdir. VIP üyeler için para çekme süreleri standart kullanıcılara göre önemli ölçüde kısadır.
              </p>
              <ul className="list-disc list-inside text-vip-text space-y-3 mb-4">
                <li><strong className="text-white">Papara:</strong> Anında yatırım, 15-30 dakika çekim</li>
                <li><strong className="text-white">Banka Havalesi:</strong> 1-3 iş günü, VIP için 12-24 saat</li>
                <li><strong className="text-white">Kripto Para:</strong> Bitcoin, USDT ile 1 saat içinde işlem</li>
                <li><strong className="text-white">E-Cüzdanlar:</strong> Skrill ve ecoPayz desteği</li>
                <li><strong className="text-white">Minimum Çekim:</strong> 100 TL</li>
              </ul>
            </section>

            {/* Section 4: Artılar ve Eksiler */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Artılar ve Eksiler</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-vip-card border border-vip-border rounded-xl p-5">
                  <h3 className="text-lg font-bold text-vip-green mb-3">Artılar</h3>
                  <ul className="list-disc list-inside text-vip-text space-y-2">
                    <li>Yüksek cashback oranları</li>
                    <li>Hızlı ve kolay VIP kademelendirme</li>
                    <li>Geniş spor bahis marketleri</li>
                    <li>Türkçe canlı destek</li>
                    <li>Android mobil uygulaması</li>
                    <li>Aylık kayıp bonusu</li>
                  </ul>
                </div>
                <div className="bg-vip-card border border-vip-border rounded-xl p-5">
                  <h3 className="text-lg font-bold text-red-400 mb-3">Eksiler</h3>
                  <ul className="list-disc list-inside text-vip-text space-y-2">
                    <li>iOS uygulaması mevcut değil</li>
                    <li>Canlı yayın hizmeti sınırlı</li>
                    <li>Banka havalesi çekim süresi uzun olabiliyor</li>
                    <li>Bazı slot sağlayıcıları eksik</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-6">Sıkça Sorulan Sorular</h2>
              <div className="space-y-4">
                <div className="bg-vip-card border border-vip-border rounded-xl p-5">
                  <h3 className="text-lg font-bold text-white mb-2">Superbetin VIP programına nasıl katılırım?</h3>
                  <p className="text-vip-text">Superbetin VIP programı otomatik bir kademelendirme sistemiyle çalışır. Aylık yatırım ve bahis hacminize göre Silver, Gold veya Diamond VIP seviyelerine otomatik olarak yükseltilirsiniz.</p>
                </div>
                <div className="bg-vip-card border border-vip-border rounded-xl p-5">
                  <h3 className="text-lg font-bold text-white mb-2">Superbetin cashback oranları ne kadar?</h3>
                  <p className="text-vip-text">VIP seviyenize göre haftalık cashback oranları değişmektedir. Silver VIP %5, Gold VIP %10 ve Diamond VIP %15 haftalık cashback oranına sahiptir. Cashback tutarı her hafta pazartesi hesabınıza yansıtılır.</p>
                </div>
                <div className="bg-vip-card border border-vip-border rounded-xl p-5">
                  <h3 className="text-lg font-bold text-white mb-2">Superbetin güvenilir mi?</h3>
                  <p className="text-vip-text">Superbetin, Curacao lisansıyla 2012'den beri faaliyet gösteren ve SSL şifreleme kullanan bir platformdur. Uzun süreli sektör deneyimi ve düzenli ödeme geçmişi güvenilirliğini desteklemektedir.</p>
                </div>
              </div>
            </section>

            {/* Related Links */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-6">İlgili İncelemeler</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Link to="/inceleme/bet365-vip" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-xl p-4 transition-colors block">
                  <span className="text-white font-medium">Bet365 VIP İnceleme</span>
                  <p className="text-vip-text-muted text-sm mt-1">VIP program ve değerlendirme</p>
                </Link>
                <Link to="/inceleme/1xbet-vip" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-xl p-4 transition-colors block">
                  <span className="text-white font-medium">1xBet VIP İnceleme</span>
                  <p className="text-vip-text-muted text-sm mt-1">VIP avantajları ve rehber</p>
                </Link>
                <Link to="/inceleme/sekabet-vip" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-xl p-4 transition-colors block">
                  <span className="text-white font-medium">Sekabet VIP İnceleme</span>
                  <p className="text-vip-text-muted text-sm mt-1">VIP nedir ve avantajları</p>
                </Link>
                <Link to="/inceleme/betway-vip" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-xl p-4 transition-colors block">
                  <span className="text-white font-medium">Betway VIP İnceleme</span>
                  <p className="text-vip-text-muted text-sm mt-1">VIP özellikleri ve detaylar</p>
                </Link>
              </div>
            </section>

            {/* Author Box */}
            <div className="bg-vip-card border border-vip-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-vip-purple rounded-full flex items-center justify-center text-2xl font-bold text-white shrink-0">
                  KŞ
                </div>
                <div>
                  <Link to="/yazarlar/kerem-sahin" className="text-vip-gold hover:text-vip-gold-light transition-colors font-bold text-lg">
                    Kerem Şahin
                  </Link>
                  <p className="text-vip-text-muted mt-1">
                    Online bahis platformları ve VIP programları konusunda uzmanlaşmış içerik yazarı. Türk kullanıcılar için güncel ve tarafsız platform incelemeleri hazırlamaktadır.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </article>
    </>
  );
}
