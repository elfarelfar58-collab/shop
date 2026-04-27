import { Heart, ShoppingBag } from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import ProductCard from '../components/ProductCard';

interface WishlistProps {
  setCurrentPage: (page: string) => void;
  setSelectedProduct: (p: Product) => void;
}

export default function Wishlist({ setCurrentPage, setSelectedProduct }: WishlistProps) {
  const { isDarkMode, language, products, wishlist } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <h1 className={`text-2xl sm:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {t.wishlist}
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {wishlistProducts.length} {language === 'en' ? 'items saved' : 'منتج محفوظ'}
            </p>
          </div>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className={`text-center py-24 rounded-3xl ${isDarkMode ? 'bg-gray-800/50 border border-gray-700' : 'bg-white border border-gray-100'}`}>
            <div className="text-7xl mb-4">💔</div>
            <h3 className={`text-xl font-black mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {language === 'en' ? 'Your wishlist is empty' : 'قائمة مفضلتك فارغة'}
            </h3>
            <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {language === 'en' ? 'Save products you love to your wishlist' : 'احفظ المنتجات التي تحبها في قائمة المفضلة'}
            </p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="flex items-center gap-2 mx-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              {t.shop}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {wishlistProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                setCurrentPage={setCurrentPage}
                setSelectedProduct={setSelectedProduct}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
