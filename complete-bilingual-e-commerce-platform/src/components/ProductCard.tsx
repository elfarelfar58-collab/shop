import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
  setCurrentPage: (page: string) => void;
  setSelectedProduct: (p: Product) => void;
}

export default function ProductCard({ product, setCurrentPage, setSelectedProduct }: ProductCardProps) {
  const { isDarkMode, language, addToCart, toggleWishlist, wishlist } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const isWishlisted = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast.success(
      language === 'en'
        ? `${product.name} added to cart!`
        : `تمت إضافة ${product.nameAr} للسلة!`,
      {
        icon: '🛒',
        style: {
          borderRadius: '12px',
          background: isDarkMode ? '#1f2937' : '#fff',
          color: isDarkMode ? '#fff' : '#111',
          border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb',
        },
      }
    );
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(
      isWishlisted
        ? (language === 'en' ? 'Removed from wishlist' : 'تمت الإزالة من المفضلة')
        : (language === 'en' ? 'Added to wishlist!' : 'تمت الإضافة للمفضلة!'),
      {
        icon: isWishlisted ? '💔' : '❤️',
        style: {
          borderRadius: '12px',
          background: isDarkMode ? '#1f2937' : '#fff',
          color: isDarkMode ? '#fff' : '#111',
        },
      }
    );
  };

  const handleView = () => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
        isDarkMode
          ? 'bg-gray-800/80 border border-gray-700/50 hover:border-purple-500/50 hover:shadow-purple-500/20'
          : 'bg-white border border-gray-100 hover:border-purple-200 hover:shadow-purple-100'
      }`}
      onClick={handleView}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={product.images[0]}
          alt={language === 'ar' ? product.nameAr : product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />

        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleView}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all duration-200 shadow-lg transform translate-y-4 group-hover:translate-y-0"
            style={{ transitionDelay: '50ms' }}
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={handleWishlist}
            className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-200 shadow-lg transform translate-y-4 group-hover:translate-y-0 ${
              isWishlisted ? 'bg-pink-500 text-white' : 'bg-white/90 text-gray-900 hover:bg-pink-500 hover:text-white'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Badges */}
        <div className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} flex flex-col gap-2`}>
          {product.badge && (
            <span className={`px-2.5 py-1 rounded-full text-xs font-black text-white shadow-lg ${
              product.badge === 'New' || product.badgeAr === 'جديد' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
              product.badge === 'Sale' || product.badgeAr === 'تخفيض' ? 'bg-gradient-to-r from-red-500 to-orange-500' :
              product.badge === 'Hot Deal' || product.badgeAr === 'عرض ساخن' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
              product.badge === 'Premium' || product.badgeAr === 'مميز' ? 'bg-gradient-to-r from-purple-500 to-violet-500' :
              'bg-gradient-to-r from-green-500 to-emerald-500'
            }`}>
              {language === 'ar' ? product.badgeAr : product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-full text-xs font-black bg-red-500 text-white shadow-lg">
              -{discount}%
            </span>
          )}
        </div>

        {/* Stock indicator */}
        {product.stock <= 10 && product.stock > 0 && (
          <div className={`absolute bottom-3 ${isRTL ? 'right-3' : 'left-3'} px-2 py-1 rounded-lg bg-orange-500/90 backdrop-blur-sm text-white text-xs font-semibold`}>
            {language === 'en' ? `Only ${product.stock} left!` : `${product.stock} قطعة فقط!`}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4">
        <p className={`text-xs font-medium mb-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
          {language === 'ar' ? product.categoryAr : product.category}
        </p>

        <h3 className={`font-bold text-sm sm:text-base mb-2 line-clamp-2 leading-snug ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {language === 'ar' ? product.nameAr : product.name}
        </h3>

        {/* Rating */}
        <div className={`flex items-center gap-2 mb-3`}>
          <div className="flex gap-0.5">
            {Array(5).fill(0).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {product.rating} ({product.reviews} {t.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className={`text-xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className={`text-sm line-through ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Colors preview */}
        {product.colors && product.colors.length > 0 && (
          <div className={`flex items-center gap-1.5 mb-4 ${isRTL ? '' : ''}`}>
            {product.colors.slice(0, 4).map((color) => (
              <div
                key={color}
                className="w-4 h-4 rounded-full border-2 border-white shadow-md"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>+{product.colors.length - 4}</span>
            )}
          </div>
        )}

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`mt-auto w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
            product.stock === 0
              ? isDarkMode ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/30 hover:scale-[1.02] active:scale-95'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? t.outOfStock : t.addToCart}
        </button>
      </div>
    </div>
  );
}
