import { ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, Zap, TrendingUp } from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  setCurrentPage: (page: string) => void;
  setSelectedProduct: (p: Product) => void;
}

export default function Home({ setCurrentPage, setSelectedProduct }: HomeProps) {
  const { isDarkMode, language, products, setSelectedCategory } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const featuredProducts = products.filter((p) => p.featured);

  const categories = [
    { name: 'Electronics', nameAr: 'إلكترونيات', emoji: '📱', count: products.filter(p => p.category === 'Electronics').length, color: 'from-blue-600 to-cyan-600', bg: 'from-blue-900/40 to-cyan-900/40' },
    { name: 'Fashion', nameAr: 'أزياء', emoji: '👗', count: products.filter(p => p.category === 'Fashion').length, color: 'from-pink-600 to-rose-600', bg: 'from-pink-900/40 to-rose-900/40' },
    { name: 'Sports', nameAr: 'رياضة', emoji: '⚽', count: products.filter(p => p.category === 'Sports').length, color: 'from-green-600 to-emerald-600', bg: 'from-green-900/40 to-emerald-900/40' },
    { name: 'Home', nameAr: 'منزل', emoji: '🏠', count: products.filter(p => p.category === 'Home').length, color: 'from-orange-600 to-amber-600', bg: 'from-orange-900/40 to-amber-900/40' },
    { name: 'Beauty', nameAr: 'جمال', emoji: '💄', count: products.filter(p => p.category === 'Beauty').length, color: 'from-purple-600 to-violet-600', bg: 'from-purple-900/40 to-violet-900/40' },
  ];

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
      <Hero setCurrentPage={setCurrentPage} />

      {/* Categories Section */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className={`text-2xl sm:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {t.allCategories}
              </h2>
              <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {language === 'en' ? 'Find products by category' : 'اعثر على المنتجات حسب الفئة'}
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('shop')}
              className={`hidden sm:flex items-center gap-2 text-sm font-semibold transition-colors ${isDarkMode ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-700'}`}
            >
              {t.shop}
              {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => { setSelectedCategory(cat.name); setCurrentPage('shop'); }}
                className={`group relative p-6 rounded-2xl text-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  isDarkMode
                    ? `bg-gradient-to-br ${cat.bg} border border-gray-700 hover:border-gray-600`
                    : 'bg-gray-50 border border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300 text-2xl`}>
                  {cat.emoji}
                </div>
                <h3 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'ar' ? cat.nameAr : cat.name}
                </h3>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {cat.count} {language === 'en' ? 'items' : 'منتج'}
                </p>
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <h2 className={`text-2xl sm:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {t.featuredProducts}
                </h2>
              </div>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {language === 'en' ? 'Hand-picked products just for you' : 'منتجات مختارة خصيصاً لك'}
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('shop')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/30"
            >
              {language === 'en' ? 'View All' : 'عرض الكل'}
              {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                setCurrentPage={setCurrentPage}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-blue-700 to-cyan-700 p-8 sm:p-12 text-center">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="relative">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold mb-4 backdrop-blur-sm border border-white/20">
                🔥 {language === 'en' ? 'LIMITED TIME OFFER' : 'عرض لفترة محدودة'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
                {language === 'en' ? 'Up to 50% OFF' : 'حتى 50% خصم'}
              </h2>
              <p className="text-white/80 text-lg mb-6">
                {language === 'en' ? 'On selected electronics and fashion items' : 'على منتجات الإلكترونيات والأزياء المختارة'}
              </p>
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-8 py-4 rounded-2xl bg-white text-purple-700 font-black text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-2xl"
              >
                {t.shopNow}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-purple-500" />
                <h2 className={`text-2xl sm:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {t.allProducts}
                </h2>
              </div>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {language === 'en' ? 'Discover our complete collection' : 'اكتشف مجموعتنا الكاملة'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                setCurrentPage={setCurrentPage}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setCurrentPage('shop')}
              className={`px-10 py-4 rounded-2xl font-bold text-base border-2 transition-all hover:scale-105 ${
                isDarkMode
                  ? 'border-purple-500 text-purple-400 hover:bg-purple-900/30'
                  : 'border-purple-500 text-purple-600 hover:bg-purple-50'
              }`}
            >
              {language === 'en' ? 'Load More Products' : 'عرض المزيد من المنتجات'}
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-4xl mb-4">📧</div>
          <h2 className={`text-2xl sm:text-3xl font-black mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.newsletter}
          </h2>
          <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {t.newsletterDesc}
          </p>
          <div className={`flex max-w-md mx-auto rounded-2xl overflow-hidden border ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} shadow-lg`}>
            <input
              type="email"
              placeholder={t.enterEmail}
              className={`flex-1 px-5 py-4 text-sm outline-none bg-transparent ${isDarkMode ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-400'}`}
            />
            <button className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm hover:from-purple-700 hover:to-blue-700 transition-all">
              {t.subscribe}
            </button>
          </div>
          <p className={`text-xs mt-3 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            {language === 'en' ? 'No spam, unsubscribe anytime.' : 'لا رسائل مزعجة، إلغاء الاشتراك في أي وقت.'}
          </p>
        </div>
      </section>
    </div>
  );
}
