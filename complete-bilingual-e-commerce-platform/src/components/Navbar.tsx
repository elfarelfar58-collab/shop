import { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Search, Sun, Moon, Globe, Menu, X, Shield, Star } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const { isDarkMode, toggleDarkMode, language, toggleLanguage, getCartCount, wishlist, setCartOpen, searchQuery, setSearchQuery, isAdminLoggedIn } = useStore();
  const t = translations[language];
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isRTL = language === 'ar';

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { key: 'home', label: t.navHome, page: 'home' },
    { key: 'shop', label: t.shop, page: 'shop' },
    { key: 'about', label: t.about, page: 'about' },
    { key: 'contact', label: t.contact, page: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? isDarkMode
          ? 'bg-gray-900/95 backdrop-blur-md shadow-2xl shadow-black/50 border-b border-gray-700/50'
          : 'bg-white/95 backdrop-blur-md shadow-2xl shadow-black/10 border-b border-gray-200/50'
        : isDarkMode
          ? 'bg-gray-900/80 backdrop-blur-sm'
          : 'bg-white/80 backdrop-blur-sm'
    }`} dir={isRTL ? 'rtl' : 'ltr'} style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
      {/* Top bar */}
      <div className={`hidden md:block text-center py-2 text-xs font-medium ${isDarkMode ? 'bg-gradient-to-r from-purple-900/50 via-blue-900/50 to-purple-900/50 text-purple-300' : 'bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 text-white'}`}>
        🚀 {language === 'en' ? 'Free shipping on orders over $100 | Use code WELCOME10 for 10% off your first order!' : 'شحن مجاني للطلبات فوق 100$ | استخدم كود WELCOME10 للحصول على خصم 10% على طلبك الأول!'}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Star className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <span className={`text-xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Shop<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Lux</span>
              </span>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} hidden sm:block`}>
                {language === 'en' ? 'Premium Store' : 'متجر فاخر'}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => setCurrentPage(link.page)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  currentPage === link.page
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-white hover:bg-gray-800'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {link.label}
              </button>
            ))}
            {isAdminLoggedIn && (
              <button
                onClick={() => setCurrentPage('admin')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition-all duration-200 ${
                  currentPage === 'admin'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : isDarkMode
                      ? 'text-orange-400 hover:bg-orange-900/30'
                      : 'text-orange-600 hover:bg-orange-50'
                }`}
              >
                <Shield className="w-4 h-4" />
                {t.admin}
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Search */}
            <div className={`relative ${searchOpen ? 'w-48 sm:w-64' : 'w-10'} transition-all duration-300 overflow-hidden`}>
              {searchOpen ? (
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage('shop'); }}
                  placeholder={t.search}
                  className={`w-full pl-3 pr-8 py-2 rounded-lg text-sm border outline-none transition-all ${
                    isDarkMode
                      ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
                      : 'bg-gray-100 border-gray-200 text-gray-900 placeholder-gray-500 focus:border-purple-500'
                  }`}
                  onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                />
              ) : null}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`${searchOpen ? 'absolute right-2 top-1/2 -translate-y-1/2' : 'w-10 h-10 flex items-center justify-center rounded-lg'} transition-all ${
                  isDarkMode ? 'text-gray-300 hover:text-white hover:bg-gray-800' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 ${
                isDarkMode
                  ? 'text-yellow-400 hover:bg-gray-800 hover:text-yellow-300'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language */}
            <button
              onClick={toggleLanguage}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
                isDarkMode
                  ? 'text-gray-300 hover:bg-gray-800 hover:text-white border border-gray-700 hover:border-purple-500'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 border border-gray-200 hover:border-purple-400'
              }`}
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'عربي' : 'EN'}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setCurrentPage('wishlist')}
              className={`relative w-10 h-10 flex items-center justify-center rounded-lg transition-all ${
                isDarkMode ? 'text-gray-300 hover:text-pink-400 hover:bg-gray-800' : 'text-gray-600 hover:text-pink-500 hover:bg-gray-100'
              }`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/30 hover:scale-105"
            >
              <ShoppingCart className="w-5 h-5" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce">
                  {getCartCount()}
                </span>
              )}
            </button>

            {/* Admin Login */}
            {!isAdminLoggedIn && (
              <button
                onClick={() => setCurrentPage('adminLogin')}
                className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  isDarkMode ? 'text-gray-400 hover:text-orange-400 hover:bg-gray-800' : 'text-gray-500 hover:text-orange-600 hover:bg-gray-100'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                {t.admin}
              </button>
            )}

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!isMenuOpen)}
              className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-all ${
                isDarkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden border-t py-4 px-4 space-y-2 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => { setCurrentPage(link.page); setMenuOpen(false); }}
              className={`w-full text-${isRTL ? 'right' : 'left'} px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                currentPage === link.page
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : isDarkMode
                    ? 'text-gray-300 hover:bg-gray-800'
                    : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="flex items-center gap-2 pt-2 border-t border-gray-700/50">
            <button
              onClick={() => { toggleLanguage(); setMenuOpen(false); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold border transition-all ${
                isDarkMode ? 'text-gray-300 border-gray-700 hover:border-purple-500' : 'text-gray-600 border-gray-200'
              }`}
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'عربي' : 'EN'}
            </button>
            {!isAdminLoggedIn && (
              <button
                onClick={() => { setCurrentPage('adminLogin'); setMenuOpen(false); }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold border transition-all ${
                  isDarkMode ? 'text-orange-400 border-orange-800 hover:bg-orange-900/20' : 'text-orange-600 border-orange-200'
                }`}
              >
                <Shield className="w-4 h-4" />
                {t.admin}
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
