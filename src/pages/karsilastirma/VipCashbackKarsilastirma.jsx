import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

const platforms = [
  { name: 'Bet365', sporCashback: '%20', casinoCashback: '%15', slotCashback: '%25', minTutar: '100 TL', maxIade: '50.000 TL', odemeGunu: 'Pazartesi' },
  { name: 'Bets10', sporCashback: '%15', casinoCashback: '%20', slotCashback: '%20', minTutar: '50 TL', maxIade: '30.000 TL', odemeGunu: 'Pazartesi' },
  { name: '1xBet', sporCashback: '%25', casinoCashback: '%10', slotCashback: '%15', minTutar: '200 TL', maxIade: '100.000 TL', odemeGunu: 'Salı' },
  { name: 'Mobilbahis', sporCashback: '%15', casinoCashback: '%15', slotCashback: '%20', minTutar: '100 TL', maxIade: '25.000 TL', odemeGunu: 'Pazartesi' },
  { name: 'Youwin', sporCashback: '%10', casinoCashback: '%15', slotCashback: '%18', minTutar: '75 TL', maxIade: '20.000 TL', odemeGunu: 'Çarşamba' },
  { name: 'Tipobet', sporCashback: '%12', casinoCashback: '%12', slotCashback: '%15', minTutar: '100 TL', maxIade: '15.000 TL', odemeGunu: 'Pazartesi' },
  { name: 'Superbetin', sporCashback: '%10', casinoCashback: '%18', slotCashback: '%22', minTutar: '50 TL', maxIade: '20.000 TL', odemeGunu: 'Perşembe' },
];

export default function VipCashbackKarsilastirma() {
  return (
    <>
      <SEOHead
        title="En İyi VIP Cashback Bahis Siteleri 2025 — Cashback Oranları | SporSever"
        description="2025 yılında en yüksek cashback oranı sunan VIP bahis sitelerini karşılaştırın. Spor, casino ve slot cashback oranları detaylı tablo ile analiz edildi."
        canonical="https://sporsever.vip/karsilastirma/vip-cashback-karsilastirma"
      />
      <article className="min-h-screen bg-vip-dark text-vip-text">
        <section className="bg-gradient-to-br from-vip-purple via-vip-darker to-vip-dark py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-vip-text-muted mb-6">
              <Link to="/" className="hover:text-vip-gold transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link to="/karsilastirma/en-iyi-vip-bahis" className="hover:text-vip-gold transition-colors">Karşılaştırma</Link>
              <span>/</span>
              <span className="text-vip-gold">VIP Cashback</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              En İyi VIP Cashback Bahis Siteleri — Cashback Oranları Karşılaştırma 2025
            </h1>
            <p className="text-vip-text-muted text-lg">Son güncelleme: Nisan 2025</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-invert max-w-none">

            <h2 className="text-2xl font-bold text-white mb-4">VIP Cashback Oranları Karşılaştırma Tablosu</h2>
            <p className="text-vip-text-muted mb-6">
              Cashback (kayıp iadesi), VIP üyelerin en çok değer verdiği avantajlardan biridir. Aşağıdaki tabloda her platformun spor, casino ve slot kategorilerindeki cashback oranlarını, minimum tutar ve maksimum iade limitleriyle birlikte karşılaştırabilirsiniz.
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-vip-purple">
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Platform</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Spor</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Casino</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Slot</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Min Tutar</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Max İade</th>
                    <th className="px-4 py-3 text-left text-white font-semibold border border-vip-border">Ödeme Günü</th>
                  </tr>
                </thead>
                <tbody>
                  {platforms.map((p, i) => (
                    <tr key={i} className="bg-vip-card hover:bg-vip-card-hover transition-colors">
                      <td className="px-4 py-3 border border-vip-border text-white font-medium">{p.name}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-green font-semibold">{p.sporCashback}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-green font-semibold">{p.casinoCashback}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-green font-semibold">{p.slotCashback}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-text">{p.minTutar}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-gold font-bold">{p.maxIade}</td>
                      <td className="px-4 py-3 border border-vip-border text-vip-text">{p.odemeGunu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">Cashback Sistemi Nasıl Çalışır?</h2>
            <p className="text-vip-text-muted mb-4">
              Cashback, belirli bir dönemde (genellikle haftalık) yaşadığınız net kayıpların belirli bir yüzdesinin hesabınıza iade edilmesidir. VIP üyeler bu oranlardan çok daha yüksek seviyede faydalanır. Örneğin, haftalık 10.000 TL kayıp yaşadığınızda %20 cashback ile 2.000 TL geri alırsınız.
            </p>
            <p className="text-vip-text-muted mb-8">
              Cashback genellikle çevrimsiz veya düşük çevrimli olarak verilir. Bu da iade edilen tutarı doğrudan çekebileceğiniz anlamına gelir. Bazı platformlarda cashback bonusu olarak verilir ve 1x çevrim şartı uygulanır.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4">En Yüksek Cashback Hangi Platformda?</h2>
            <p className="text-vip-text-muted mb-4">
              Spor bahislerinde en yüksek cashback oranını %25 ile 1xBet sunmaktadır. Casino oyunlarında Bets10 %20 ile öne çıkarken, slot oyunlarında Bet365 %25 oranıyla lider konumdadır. Ancak sadece oran değil, maksimum iade limiti ve çevrim şartları da değerlendirmeye dahil edilmelidir.
            </p>
            <p className="text-vip-text-muted mb-8">
              Maksimum iade limiti açısından 1xBet 100.000 TL ile en yüksek limiti sunarken, Bet365 50.000 TL ile ikinci sıradadır. Yüksek hacimli oyuncular için bu limitler büyük önem taşır.
            </p>

            <h2 className="text-2xl font-bold text-white mb-4">Cashback Seçerken Nelere Dikkat Etmeli?</h2>
            <p className="text-vip-text-muted mb-8">
              Cashback oranı tek başına yeterli değildir. Çevrim şartı, minimum kayıp tutarı, maksimum iade limiti ve ödeme günü gibi detayları da mutlaka kontrol edin. Bazı platformlar yüksek oran gösterip düşük limit koyabilir. Tablomuzda tüm bu detayları şeffaf olarak paylaşıyoruz.
            </p>

            <h2 className="text-2xl font-bold text-white mb-6">Sıkça Sorulan Sorular</h2>
            <div className="space-y-4 mb-8">
              <div className="bg-vip-card border border-vip-border rounded-lg p-5">
                <h3 className="text-lg font-bold text-white mb-2">Cashback çevrim şartı var mı?</h3>
                <p className="text-vip-text-muted">
                  VIP üyelerde genellikle cashback çevrimsiz veya 1x çevrim şartıyla verilir. Normal üyelerde ise 3-5x çevrim şartı uygulanabilir. Çevrimsiz cashback doğrudan çekilebilir.
                </p>
              </div>
              <div className="bg-vip-card border border-vip-border rounded-lg p-5">
                <h3 className="text-lg font-bold text-white mb-2">Cashback ne zaman hesabıma yansır?</h3>
                <p className="text-vip-text-muted">
                  Çoğu platform haftalık cashback uygular ve belirli bir günde (genellikle Pazartesi) hesabınıza otomatik olarak yatırır. Bazı platformlarda talep etmeniz gerekebilir.
                </p>
              </div>
              <div className="bg-vip-card border border-vip-border rounded-lg p-5">
                <h3 className="text-lg font-bold text-white mb-2">Hangi oyunlar cashback kapsamında?</h3>
                <p className="text-vip-text-muted">
                  Genellikle spor bahisleri, canlı casino ve slot oyunları cashback kapsamındadır. Ancak bazı platformlarda belirli oyunlar kapsam dışı bırakılabilir. Detaylar için platformun VIP koşullarını incelemenizi öneririz.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4">İlgili Karşılaştırmalar</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link to="/karsilastirma/en-iyi-vip-bahis" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:bg-vip-card-hover transition-colors block">
                <span className="text-vip-gold font-semibold">En İyi VIP Bahis Siteleri</span>
                <p className="text-vip-text-muted text-sm mt-1">Top 8 platform karşılaştırma</p>
              </Link>
              <Link to="/karsilastirma/vip-vs-normal" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:bg-vip-card-hover transition-colors block">
                <span className="text-vip-gold font-semibold">VIP vs Normal Üyelik</span>
                <p className="text-vip-text-muted text-sm mt-1">Hangisi daha avantajlı?</p>
              </Link>
              <Link to="/karsilastirma/high-roller-bahis" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:bg-vip-card-hover transition-colors block">
                <span className="text-vip-gold font-semibold">High Roller Bahis Siteleri</span>
                <p className="text-vip-text-muted text-sm mt-1">Yüksek limitli platformlar</p>
              </Link>
              <Link to="/karsilastirma/vip-para-cekme-hizi" className="bg-vip-card border border-vip-border rounded-lg p-4 hover:bg-vip-card-hover transition-colors block">
                <span className="text-vip-gold font-semibold">VIP Para Çekme Hızları</span>
                <p className="text-vip-text-muted text-sm mt-1">Platform bazlı çekim süresi</p>
              </Link>
            </div>

          </div>
        </div>
      </article>
    </>
  );
}
