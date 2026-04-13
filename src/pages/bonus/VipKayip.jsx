import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

export default function VipKayip() {
  return (
    <>
      <SEOHead
        title="VIP Kayıp Bonusu — Kayıp İadesi ve Geri Ödeme Rehberi 2025 | SporSever"
        description="VIP kayıp bonusu rehberi: Kayıp iadesi oranları, geri ödeme koşulları ve 2025'in en avantajlı VIP kayıp bonusu tekliflerini inceleyin."
        canonical="https://sporsever.vip/bonus/vip-kayip"
      />
      <article className="min-h-screen bg-vip-dark text-vip-text">
        <section className="bg-gradient-to-br from-vip-purple via-vip-darker to-vip-dark py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-vip-text-muted mb-6">
              <Link to="/" className="hover:text-vip-gold transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link to="/bonus/vip-bahis-bonusu" className="hover:text-vip-gold transition-colors">Bonuslar</Link>
              <span>/</span>
              <span className="text-vip-gold">VIP Kayıp Bonusu</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              VIP Kayıp Bonusu — Kayıp İadesi ve Geri Ödeme Rehberi 2025
            </h1>
            <p className="text-vip-text-muted text-lg">Son güncelleme: Nisan 2025</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-invert max-w-none">

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">VIP Kayıp Bonusu Nedir?</h2>
              <p className="text-vip-text mb-4">
                VIP kayıp bonusu, belirli bir dönem içindeki net kayıplarınızın bir yüzdesinin bonus olarak hesabınıza iade edilmesidir. Cashback bonusuna benzer şekilde çalışan kayıp bonusu, özellikle yüksek riskli bahis yapan VIP oyuncular için güvenlik ağı görevi görür.
              </p>
              <p className="text-vip-text mb-4">
                2025 yılında VIP kayıp bonusları %10 ile %30 arasında değişen oranlarda sunulmaktadır. En üst düzey VIP oyuncular için bu oran %50'ye kadar çıkabilir ve çevrim şartsız olarak sunulabilir.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Kayıp İadesi Oranları</h2>
              <p className="text-vip-text mb-4">
                VIP kayıp iadesi oranları üyelik seviyesine ve platforma göre değişir. Genel VIP seviye bazlı oranlar şu şekildedir:
              </p>
              <ul className="list-disc list-inside text-vip-text space-y-2 mb-4">
                <li><strong className="text-vip-gold-light">Bronze VIP:</strong> %10 haftalık kayıp iadesi</li>
                <li><strong className="text-vip-gold-light">Silver VIP:</strong> %15 haftalık kayıp iadesi</li>
                <li><strong className="text-vip-gold-light">Gold VIP:</strong> %20 haftalık kayıp iadesi</li>
                <li><strong className="text-vip-gold-light">Platinum VIP:</strong> %25-30 haftalık kayıp iadesi</li>
                <li><strong className="text-vip-gold-light">Diamond VIP:</strong> %30-50 haftalık kayıp iadesi (çevrimsiz)</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Kayıp Bonusu Nasıl Hesaplanır?</h2>
              <p className="text-vip-text mb-4">
                Kayıp bonusu hesaplamasında net kayıp esas alınır. Net kayıp, belirli dönem içinde toplam yatırılan tutardan toplam çekilen tutar ve bonus kazançlarının çıkarılmasıyla bulunur. Pozitif bakiyeniz varsa kayıp bonusu uygulanmaz.
              </p>
              <p className="text-vip-text mb-4">
                Örneğin: Hafta boyunca 50.000 TL yatırıp 35.000 TL çektiyseniz, net kaybınız 15.000 TL'dir. Gold VIP olarak %20 kayıp iadesi ile 3.000 TL bonus alırsınız. Bu tutar genellikle haftanın belirli bir günü otomatik olarak hesabınıza tanımlanır.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-4">Kayıp Bonusu ve Cashback Farkı</h2>
              <p className="text-vip-text mb-4">
                Kayıp bonusu ve cashback sıklıkla karıştırılsa da aralarında bazı farklar vardır. Cashback genellikle otomatik olarak uygulanırken, kayıp bonusu bazen talep edilmesi gerekebilir. Ayrıca kayıp bonusu bazı platformlarda bonus bakiyesi olarak verilirken, cashback doğrudan nakit olarak sunulabilir. Her iki bonus türünü de sunan platformlarda koşulları dikkatlice karşılaştırmanız önerilir.
              </p>
            </section>

            {/* FAQ Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-6">Sıkça Sorulan Sorular</h2>
              <div className="space-y-4">
                <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Kayıp bonusu otomatik mi tanımlanır?</h3>
                  <p className="text-vip-text-muted">
                    Çoğu platformda VIP kayıp bonusu otomatik olarak hesaplanır ve hesabınıza tanımlanır. Ancak bazı platformlarda canlı destek veya VIP yöneticiniz aracılığıyla talep etmeniz gerekebilir. Platformunuzun kurallarını kontrol etmeniz önerilir.
                  </p>
                </div>
                <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Kayıp bonusunun çevrim şartı var mı?</h3>
                  <p className="text-vip-text-muted">
                    VIP kayıp bonuslarında çevrim şartları genellikle 1x ile 5x arasında değişir. Üst düzey VIP üyelerde çevrim şartsız kayıp iadesi sunulur. Bu, standart kayıp bonuslarının 10x-15x çevrim şartlarından çok daha avantajlıdır.
                  </p>
                </div>
                <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">Kayıp bonusu ne zaman hesabıma geçer?</h3>
                  <p className="text-vip-text-muted">
                    Kayıp bonusu genellikle haftalık olarak pazartesi veya salı günleri hesabınıza tanımlanır. Aylık kayıp bonusları ise ayın ilk haftasında ödenir. Bazı VIP programlarda günlük kayıp iadesi seçeneği de mevcuttur.
                  </p>
                </div>
              </div>
            </section>

            {/* Related Links */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-vip-gold mb-6">İlgili Sayfalar</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/bonus/vip-cashback" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:border-vip-gold transition-colors block">
                  <span className="text-vip-gold-light font-semibold">VIP Cashback Bonusu</span>
                  <p className="text-vip-text-muted text-sm mt-1">Haftalık ve aylık geri ödeme rehberi</p>
                </Link>
                <Link to="/bonus/vip-rakeback" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:border-vip-gold transition-colors block">
                  <span className="text-vip-gold-light font-semibold">VIP Rakeback Bonusu</span>
                  <p className="text-vip-text-muted text-sm mt-1">Bahis rakeback sistemi rehberi</p>
                </Link>
                <Link to="/bonus/vip-bahis-bonusu" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:border-vip-gold transition-colors block">
                  <span className="text-vip-gold-light font-semibold">VIP Bahis Bonusu</span>
                  <p className="text-vip-text-muted text-sm mt-1">2025'in en iyi VIP bonus teklifleri</p>
                </Link>
                <Link to="/bonus/vip-ozel-promosyon" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:border-vip-gold transition-colors block">
                  <span className="text-vip-gold-light font-semibold">VIP Özel Promosyon</span>
                  <p className="text-vip-text-muted text-sm mt-1">Kişiye özel kampanya ve teklifler</p>
                </Link>
              </div>
            </section>

          </div>
        </div>
      </article>
    </>
  );
}
