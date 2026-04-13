import { Link } from "react-router-dom";

const quickLinks = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/blog", label: "Blog" },
  { to: "/bonus/vip-bahis-bonusu", label: "Bonuslar" },
  { to: "/inceleme/bet365-vip", label: "İncelemeler" },
  { to: "/karsilastirma/en-iyi-vip-bahis", label: "Karşılaştırma" },
  { to: "/yazarlar/kerem-sahin", label: "Yazarlar" },
];

const blogLinks = [
  { to: "/blog/vip-bahis-siteleri", label: "VIP Bahis Siteleri Rehberi" },
  { to: "/blog/vip-bahis-guvenilir-mi", label: "VIP Bahis Güvenilir Mi?" },
  { to: "/blog/vip-bahis-bonuslari", label: "VIP Bahis Bonusları 2025" },
  { to: "/blog/vip-canli-bahis", label: "VIP Canlı Bahis Rehberi" },
  { to: "/blog/vip-bahis-para-cekme", label: "VIP Para Çekme Rehberi" },
];

export default function Footer() {
  return (
    <footer className="bg-vip-dark border-t border-vip-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hakkımızda */}
          <div>
            <h3 className="text-vip-gold font-bold text-lg mb-4">Hakkımızda</h3>
            <p className="text-vip-text-muted text-sm leading-relaxed">
              VIP Bahis Rehberi, Türkiye'nin en kapsamlı bahis bilgi platformudur.
              Güvenilir bahis siteleri, güncel bonuslar ve uzman incelemeleri ile
              kullanıcılarımıza en doğru bilgiyi sunmayı hedefliyoruz.
            </p>
          </div>

          {/* Hızlı Linkler */}
          <div>
            <h3 className="text-vip-gold font-bold text-lg mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-vip-text-muted hover:text-vip-gold-light transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog */}
          <div>
            <h3 className="text-vip-gold font-bold text-lg mb-4">Blog</h3>
            <ul className="space-y-2">
              {blogLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-vip-text-muted hover:text-vip-gold-light transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h3 className="text-vip-gold font-bold text-lg mb-4">İletişim</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:info@sporsever.vip"
                  className="text-vip-text-muted hover:text-vip-gold-light transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@sporsever.vip
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href="#"
                  aria-label="Twitter"
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-vip-card hover:bg-vip-gold/20 text-vip-text-muted hover:text-vip-gold transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-vip-card hover:bg-vip-gold/20 text-vip-text-muted hover:text-vip-gold transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="#"
                  aria-label="Telegram"
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-vip-card hover:bg-vip-gold/20 text-vip-text-muted hover:text-vip-gold transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Partner Links */}
      <div className="border-t border-vip-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <a href="https://bedavaslotoyunlarioyna1.com/" target="_blank" rel="noopener noreferrer" className="text-vip-text-muted hover:text-vip-gold-light transition-colors">Bedava Slot Oyunları</a>
            <a href="https://demoslotoyunlarioyna1.top/" target="_blank" rel="noopener noreferrer" className="text-vip-text-muted hover:text-vip-gold-light transition-colors">Demo Slot Oyunları</a>
            <a href="https://anatoljhr.org/" target="_blank" rel="noopener noreferrer" className="text-vip-text-muted hover:text-vip-gold-light transition-colors">Anatol JHR</a>
            <a href="https://demoslotoyna.org/" target="_blank" rel="noopener noreferrer" className="text-vip-text-muted hover:text-vip-gold-light transition-colors">Demo Slot Oyna</a>
            <a href="https://www.biosimilars-congress.com/" target="_blank" rel="noopener noreferrer" className="text-vip-text-muted hover:text-vip-gold-light transition-colors">Biosimilars Congress</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-vip-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-vip-text-muted text-sm">
              &copy; 2025 Sporsever VIP. Tüm hakları saklıdır.
            </p>
            <p className="text-vip-text-muted text-xs max-w-md">
              Bu site 18+ içerik barındırır. Kumar bağımlılığı için:{" "}
              <span className="text-vip-gold font-semibold">182</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
