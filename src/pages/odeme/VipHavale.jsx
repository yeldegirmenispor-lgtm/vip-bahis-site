import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

export default function VipHavale() {
  return (
    <>
      <SEOHead
        title="VIP Bahis Havale — Banka Havalesi ile Yatırım Rehberi 2025"
        description="VIP bahis sitelerinde banka havalesi ile güvenli yatırım yapın. Havale limitleri, işlem süreleri ve avantajları hakkında detaylı rehber."
        canonical="https://sporsever.vip/odeme/vip-havale"
      />
      <article className="min-h-screen bg-vip-dark text-vip-text">
        <section className="bg-gradient-to-br from-vip-purple via-vip-darker to-vip-dark py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-vip-text-muted mb-6">
              <Link to="/" className="hover:text-vip-gold transition-colors">Ana Sayfa</Link>
              <span>/</span>
              <Link to="/odeme" className="hover:text-vip-gold transition-colors">Odeme</Link>
              <span>/</span>
              <span className="text-vip-gold">VIP Havale</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              VIP Bahis Havale — Banka Havalesi ile Yatırım Rehberi 2025
            </h1>
            <p className="text-vip-text-muted text-lg">Son güncelleme: Nisan 2025</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="prose prose-invert max-w-none">

            <h2 className="text-2xl font-bold text-vip-gold mb-4">Banka Havalesi ile VIP Yatırım</h2>
            <p className="text-vip-text mb-4">
              Banka havalesi, VIP bahis sitelerinde en güvenilir ödeme yöntemlerinden biridir. Türkiye'deki tüm büyük bankalar üzerinden EFT ve havale ile yatırım yapabilirsiniz. VIP üyeler için özel havale hesapları ve öncelikli işlem süreleri sunulmaktadır.
            </p>
            <p className="text-vip-text mb-4">
              Havale ile yatırım yapmak için bahis sitesinin ödeme bölümünden havale/EFT seçeneğini seçmeniz ve belirtilen banka hesabına transfer yapmanız yeterlidir. VIP üyeler için 7/24 havale kabul edilmektedir.
            </p>

            <h2 className="text-2xl font-bold text-vip-gold mb-4">Havale Yatırım Limitleri ve Süreleri</h2>
            <p className="text-vip-text mb-4">
              VIP üyelerin havale ile yatırım limitleri ve işlem süreleri standart kullanıcılara göre çok daha avantajlıdır:
            </p>
            <ul className="list-disc list-inside text-vip-text space-y-2 mb-4">
              <li>Minimum yatırım: 100 TL</li>
              <li>Maksimum tek seferde yatırım: 100.000 TL (VIP üyelere özel)</li>
              <li>Günlük yatırım limiti: 500.000 TL</li>
              <li>Havale işlem süresi: 5-15 dakika (VIP öncelikli)</li>
              <li>EFT işlem süresi: Mesai saatlerinde 10-30 dakika</li>
              <li>Komisyon: %0 (VIP üyelere özel)</li>
            </ul>

            <h2 className="text-2xl font-bold text-vip-gold mb-4">Desteklenen Bankalar</h2>
            <p className="text-vip-text mb-4">
              VIP bahis siteleri Türkiye'deki tüm büyük bankaları desteklemektedir. En yaygın kullanılan bankalar:
            </p>
            <ul className="list-disc list-inside text-vip-text space-y-2 mb-4">
              <li>Ziraat Bankası</li>
              <li>Garanti BBVA</li>
              <li>İş Bankası</li>
              <li>Yapı Kredi</li>
              <li>Akbank</li>
              <li>Halkbank</li>
              <li>Vakıfbank</li>
            </ul>

            <h2 className="text-2xl font-bold text-vip-gold mb-4">Sıkça Sorulan Sorular</h2>
            <div className="space-y-6">
              <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Havale ile yatırım güvenli mi?</h3>
                <p className="text-vip-text">Evet, banka havalesi en güvenli yatırım yöntemlerinden biridir. Tüm işlemler banka güvenlik protokolleri ile korunur. VIP bahis siteleri de SSL şifreleme ve güvenlik sertifikaları kullanmaktadır.</p>
              </div>
              <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Mesai saatleri dışında havale yapabilir miyim?</h3>
                <p className="text-vip-text">VIP üyeler için 7/24 havale kabul edilmektedir. Mesai saatleri dışında yapılan havaleler FAST sistemi üzerinden anında işlenir. EFT işlemleri ise bir sonraki iş gününde hesabınıza yansır.</p>
              </div>
              <div className="bg-vip-card border border-vip-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">Havale yatırımında bonus var mı?</h3>
                <p className="text-vip-text">VIP üyelere özel havale yatırım bonusları mevcuttur. İlk havale yatırımında %50'ye varan hoş geldin bonusu ve düzenli yatırımlarda %15 yatırım bonusu sunulmaktadır.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-vip-gold mb-4 mt-10">İlgili Sayfalar</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link to="/odeme/vip-papara" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-lg p-5 transition-colors">
                <h3 className="text-white font-semibold mb-1">VIP Papara Yatırım</h3>
                <p className="text-vip-text-muted text-sm">Papara ile anlık yatırım yapın</p>
              </Link>
              <Link to="/odeme/vip-kripto" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-lg p-5 transition-colors">
                <h3 className="text-white font-semibold mb-1">VIP Kripto Yatırım</h3>
                <p className="text-vip-text-muted text-sm">Bitcoin ve USDT ile yatırım</p>
              </Link>
              <Link to="/para-cekme/vip-oncelik" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-lg p-5 transition-colors">
                <h3 className="text-white font-semibold mb-1">VIP Öncelikli Çekim</h3>
                <p className="text-vip-text-muted text-sm">VIP üyelere özel hızlı çekim</p>
              </Link>
              <Link to="/para-cekme/vip-limitsiz" className="bg-vip-card hover:bg-vip-card-hover border border-vip-border rounded-lg p-5 transition-colors">
                <h3 className="text-white font-semibold mb-1">VIP Limitsiz Çekim</h3>
                <p className="text-vip-text-muted text-sm">Yüksek limitli para çekme</p>
              </Link>
            </div>

          </div>
        </div>
      </article>
    </>
  );
}