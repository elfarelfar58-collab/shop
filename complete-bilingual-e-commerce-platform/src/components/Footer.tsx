import { Star, Mail, Phone, MapPin } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const { isDarkMode, language } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  return (
    <footer
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`${isDarkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-900 border-t border-gray-800'} text-gray-400`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Star className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-black text-white">
                Shop<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Lux</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5">{t.footerDesc}</p>
            <div className="flex gap-3">
              {[
                { emoji: 'f', label: 'Facebook', color: 'hover:text-blue-400 hover:border-blue-400/50' },
                { emoji: '📸', label: 'Instagram', color: 'hover:text-pink-400 hover:border-pink-400/50' },
                { emoji: '𝕏', label: 'Twitter', color: 'hover:text-cyan-400 hover:border-cyan-400/50' },
                { emoji: '▶', label: 'Youtube', color: 'hover:text-red-400 hover:border-red-400/50' },
              ].map(({ emoji, label, color }) => (
                <a key={label} href="#" className={`w-9 h-9 rounded-xl border border-gray-700 flex items-center justify-center transition-all text-sm font-bold ${color}`}>
                  {emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {[
                { label: t.navHome, page: 'home' },
                { label: t.shop, page: 'shop' },
                { label: t.about, page: 'about' },
                { label: t.contact, page: 'contact' },
                { label: t.wishlist, page: 'wishlist' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => setCurrentPage(link.page)}
                    className="text-sm hover:text-purple-400 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">{t.customerService}</h3>
            <ul className="space-y-2 text-sm">
              {[t.faq, t.shippingPolicy, t.returnPolicy, t.privacyPolicy].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-purple-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">{t.contact}</h3>
            <ul className="space-y-3">
              {[
                { icon: Mail, text: 'contact@shoplux.com' },
                { icon: Phone, text: '+1 (555) 123-4567' },
                { icon: MapPin, text: language === 'en' ? '123 Commerce St, NY 10001' : '123 شارع التجارة، نيويورك' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm">
                  <Icon className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-400" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-gray-800 text-xs`}>
          <span>{t.allRights}</span>
          <span>{t.madeWith}</span>
        </div>
      </div>
    </footer>
  );
}
