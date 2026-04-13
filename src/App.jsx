import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';

// Yazar Profilleri
import KeremSahin from './pages/authors/KeremSahin';
import ElifYilmaz from './pages/authors/ElifYilmaz';
import BarisOzturk from './pages/authors/BarisOzturk';

// Blog Makaleleri
import Article1VipBahisSiteleri from './pages/articles/Article1VipBahisSiteleri';
import Article2VipProgram from './pages/articles/Article2VipProgram';
import Article3VipBonus from './pages/articles/Article3VipBonus';
import Article4CashbackRakeback from './pages/articles/Article4CashbackRakeback';
import Article5CanliBahis from './pages/articles/Article5CanliBahis';
import Article6VipUyelik from './pages/articles/Article6VipUyelik';
import Article7VipStrateji from './pages/articles/Article7VipStrateji';
import Article8Bet365Vip from './pages/articles/Article8Bet365Vip';
import Article9ParaCekme from './pages/articles/Article9ParaCekme';
import Article10Guvenilirlik from './pages/articles/Article10Guvenilirlik';
import Article11PaparaKripto from './pages/articles/Article11PaparaKripto';
import Article12HighRoller from './pages/articles/Article12HighRoller';
import Article13OranAnaliz from './pages/articles/Article13OranAnaliz';
import Article14YatirimYontemleri from './pages/articles/Article14YatirimYontemleri';
import Article15SorumluBahis from './pages/articles/Article15SorumluBahis';

// Platform Giriş Sayfaları
import GirisBet365 from './pages/giris/GirisBet365';
import GirisBets10 from './pages/giris/GirisBets10';
import GirisBetboo from './pages/giris/GirisBetboo';
import GirisSekabet from './pages/giris/GirisSekabet';
import GirisSuperbetin from './pages/giris/GirisSuperbetin';
import GirisMobilbahis from './pages/giris/GirisMobilbahis';
import Giris1xbet from './pages/giris/Giris1xbet';
import GirisBetway from './pages/giris/GirisBetway';

// VIP Bonus Sayfaları
import VipBahisBonusu from './pages/bonus/VipBahisBonusu';
import VipHosgeldin from './pages/bonus/VipHosgeldin';
import VipCashback from './pages/bonus/VipCashback';
import VipRakeback from './pages/bonus/VipRakeback';
import VipFreeBet from './pages/bonus/VipFreeBet';
import VipReload from './pages/bonus/VipReload';
import VipKayip from './pages/bonus/VipKayip';
import VipOzelPromosyon from './pages/bonus/VipOzelPromosyon';
import VipYatirimBonusu from './pages/bonus/VipYatirimBonusu';
import HighRollerBonusu from './pages/bonus/HighRollerBonusu';

// Ödeme Sayfaları
import VipPapara from './pages/odeme/VipPapara';
import VipKripto from './pages/odeme/VipKripto';
import VipHavale from './pages/odeme/VipHavale';
import VipSkrill from './pages/odeme/VipSkrill';
import VipNeteller from './pages/odeme/VipNeteller';

// Para Çekme Sayfaları
import VipOncelik from './pages/para-cekme/VipOncelik';
import VipAninda from './pages/para-cekme/VipAninda';
import VipLimitsiz from './pages/para-cekme/VipLimitsiz';

// Platform İnceleme Sayfaları
import IncelemeBet365 from './pages/inceleme/IncelemeBet365';
import IncelemeBets10 from './pages/inceleme/IncelemeBets10';
import IncelemeBetboo from './pages/inceleme/IncelemeBetboo';
import IncelemeSekabet from './pages/inceleme/IncelemeSekabet';
import IncelemeSuperbetin from './pages/inceleme/IncelemeSuperbetin';
import Inceleme1xbet from './pages/inceleme/Inceleme1xbet';
import IncelemeMobilbahis from './pages/inceleme/IncelemeMobilbahis';
import IncelemeBetway from './pages/inceleme/IncelemeBetway';

// Karşılaştırma Sayfaları
import EnIyiVipBahis from './pages/karsilastirma/EnIyiVipBahis';
import GuvenilirVipBahis from './pages/karsilastirma/GuvenilirVipBahis';
import VipVsNormal from './pages/karsilastirma/VipVsNormal';
import VipCashbackKarsilastirma from './pages/karsilastirma/VipCashbackKarsilastirma';
import HighRollerBahis from './pages/karsilastirma/HighRollerBahis';
import VipParaCekmeHizi from './pages/karsilastirma/VipParaCekmeHizi';
import Bet365VsBets10 from './pages/karsilastirma/Bet365VsBets10';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* Yazar Profilleri */}
              <Route path="/yazarlar/kerem-sahin" element={<KeremSahin />} />
              <Route path="/yazarlar/elif-yilmaz" element={<ElifYilmaz />} />
              <Route path="/yazarlar/baris-ozturk" element={<BarisOzturk />} />

              {/* Blog Makaleleri */}
              <Route path="/blog/vip-bahis-siteleri" element={<Article1VipBahisSiteleri />} />
              <Route path="/blog/vip-program-nedir" element={<Article2VipProgram />} />
              <Route path="/blog/vip-bahis-bonuslari" element={<Article3VipBonus />} />
              <Route path="/blog/vip-cashback-rakeback" element={<Article4CashbackRakeback />} />
              <Route path="/blog/vip-canli-bahis" element={<Article5CanliBahis />} />
              <Route path="/blog/vip-uyelik-nasil-kazanilir" element={<Article6VipUyelik />} />
              <Route path="/blog/vip-bahis-stratejisi" element={<Article7VipStrateji />} />
              <Route path="/blog/bet365-vip-inceleme" element={<Article8Bet365Vip />} />
              <Route path="/blog/vip-bahis-para-cekme" element={<Article9ParaCekme />} />
              <Route path="/blog/vip-bahis-guvenilir-mi" element={<Article10Guvenilirlik />} />
              <Route path="/blog/vip-bahis-papara-kripto" element={<Article11PaparaKripto />} />
              <Route path="/blog/high-roller-bahis-siteleri" element={<Article12HighRoller />} />
              <Route path="/blog/vip-bahis-oranlar" element={<Article13OranAnaliz />} />
              <Route path="/blog/vip-bahis-yatirim" element={<Article14YatirimYontemleri />} />
              <Route path="/blog/sorumlu-vip-bahis" element={<Article15SorumluBahis />} />

              {/* Platform Giriş Sayfaları */}
              <Route path="/giris/bet365-vip" element={<GirisBet365 />} />
              <Route path="/giris/bets10-vip" element={<GirisBets10 />} />
              <Route path="/giris/betboo-vip" element={<GirisBetboo />} />
              <Route path="/giris/sekabet-vip" element={<GirisSekabet />} />
              <Route path="/giris/superbetin-vip" element={<GirisSuperbetin />} />
              <Route path="/giris/mobilbahis-vip" element={<GirisMobilbahis />} />
              <Route path="/giris/1xbet-vip" element={<Giris1xbet />} />
              <Route path="/giris/betway-vip" element={<GirisBetway />} />

              {/* VIP Bonus Sayfaları */}
              <Route path="/bonus/vip-bahis-bonusu" element={<VipBahisBonusu />} />
              <Route path="/bonus/vip-hosgeldin" element={<VipHosgeldin />} />
              <Route path="/bonus/vip-cashback" element={<VipCashback />} />
              <Route path="/bonus/vip-rakeback" element={<VipRakeback />} />
              <Route path="/bonus/vip-free-bet" element={<VipFreeBet />} />
              <Route path="/bonus/vip-reload" element={<VipReload />} />
              <Route path="/bonus/vip-kayip" element={<VipKayip />} />
              <Route path="/bonus/vip-ozel-promosyon" element={<VipOzelPromosyon />} />
              <Route path="/bonus/vip-yatirim" element={<VipYatirimBonusu />} />
              <Route path="/bonus/high-roller" element={<HighRollerBonusu />} />

              {/* Ödeme Sayfaları */}
              <Route path="/odeme/vip-papara" element={<VipPapara />} />
              <Route path="/odeme/vip-kripto" element={<VipKripto />} />
              <Route path="/odeme/vip-havale" element={<VipHavale />} />
              <Route path="/odeme/vip-skrill" element={<VipSkrill />} />
              <Route path="/odeme/vip-neteller" element={<VipNeteller />} />

              {/* Para Çekme Sayfaları */}
              <Route path="/para-cekme/vip-oncelik" element={<VipOncelik />} />
              <Route path="/para-cekme/vip-aninda" element={<VipAninda />} />
              <Route path="/para-cekme/vip-limitsiz" element={<VipLimitsiz />} />

              {/* Platform İnceleme Sayfaları */}
              <Route path="/inceleme/bet365-vip" element={<IncelemeBet365 />} />
              <Route path="/inceleme/bets10-vip" element={<IncelemeBets10 />} />
              <Route path="/inceleme/betboo-vip" element={<IncelemeBetboo />} />
              <Route path="/inceleme/sekabet-vip" element={<IncelemeSekabet />} />
              <Route path="/inceleme/superbetin-vip" element={<IncelemeSuperbetin />} />
              <Route path="/inceleme/1xbet-vip" element={<Inceleme1xbet />} />
              <Route path="/inceleme/mobilbahis-vip" element={<IncelemeMobilbahis />} />
              <Route path="/inceleme/betway-vip" element={<IncelemeBetway />} />

              {/* Karşılaştırma Sayfaları */}
              <Route path="/karsilastirma/en-iyi-vip-bahis" element={<EnIyiVipBahis />} />
              <Route path="/karsilastirma/guvenilir-vip-bahis" element={<GuvenilirVipBahis />} />
              <Route path="/karsilastirma/vip-vs-normal" element={<VipVsNormal />} />
              <Route path="/karsilastirma/vip-cashback-karsilastirma" element={<VipCashbackKarsilastirma />} />
              <Route path="/karsilastirma/high-roller-bahis" element={<HighRollerBahis />} />
              <Route path="/karsilastirma/vip-para-cekme-hizi" element={<VipParaCekmeHizi />} />
              <Route path="/karsilastirma/bet365-vip-vs-bets10-vip" element={<Bet365VsBets10 />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
