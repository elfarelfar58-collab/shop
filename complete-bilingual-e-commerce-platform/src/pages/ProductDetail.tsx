import { useState } from 'react';
import { ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, Share2, Minus, Plus } from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

interface ProductDetailProps {
  product: Product;
  setCurrentPage: (page: string) => void;
  setSelectedProduct: (p: Product) => void;
}

export default function ProductDetail({ product, setCurrentPage, setSelectedProduct }: ProductDetailProps) {
  const { isDarkMode, language, addToCart, toggleWishlist, wishlist, products } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const isWishlisted = wishlist.includes(product.id);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedColor, selectedSize);
    }
    toast.success(language === 'en' ? 'Added to cart!' : 'تمت الإضافة للسلة!', {
      icon: '🛒',
      style: { borderRadius: '12px', background: isDarkMode ? '#1f2937' : '#fff', color: isDarkMode ? '#fff' : '#111' },
    });
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8">
          {[
            { label: language === 'en' ? 'Home' : 'الرئيسية', page: 'home' },
            { label: language === 'en' ? 'Shop' : 'المتجر', page: 'shop' },
            { label: language === 'ar' ? product.categoryAr : product.category, page: 'shop' },
          ].map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(crumb.page)}
                className={`hover:text-purple-500 transition-colors ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
              >
                {crumb.label}
              </button>
              <span className={isDarkMode ? 'text-gray-600' : 'text-gray-300'}>/</span>
            </span>
          ))}
          <span className={`font-medium truncate max-w-[200px] ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {language === 'ar' ? product.nameAr : product.name}
          </span>
        </nav>

        {/* Product Main */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-3xl aspect-square bg-gray-100 group">
              <img
                src={product.images[activeImg]}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white text-sm font-black rounded-xl">
                  -{discount}% {t.discount}
                </div>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-11 h-11 rounded-xl flex items-center justify-center transition-all shadow-lg ${
                  isWishlisted ? 'bg-pink-500 text-white' : 'bg-white/90 backdrop-blur-sm text-gray-700 hover:bg-pink-50'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-purple-500 scale-105' : isDarkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className={`text-sm font-semibold mb-2 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                {language === 'ar' ? product.categoryAr : product.category}
              </p>
              <h1 className={`text-2xl sm:text-3xl font-black leading-tight mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {language === 'ar' ? product.nameAr : product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex gap-1">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{product.rating}</span>
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>({product.reviews} {t.reviews})</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className={`text-4xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>${product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className={`text-xl line-through ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>${product.originalPrice}</span>
                    <span className="px-2.5 py-1 rounded-lg bg-red-500 text-white text-sm font-black">
                      -{discount}% {t.discount}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Stock */}
            <div className={`flex items-center gap-2 text-sm font-semibold ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
              <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              {product.stock > 0
                ? `${t.inStock} (${product.stock} ${language === 'en' ? 'available' : 'متوفر'})`
                : t.outOfStock}
            </div>

            <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {language === 'ar' ? product.descriptionAr : product.description}
            </p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {t.selectColor}:
                </p>
                <div className="flex gap-3 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-9 h-9 rounded-full border-4 transition-all hover:scale-110 ${
                        selectedColor === color
                          ? 'border-purple-500 scale-110 shadow-lg shadow-purple-500/50'
                          : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <p className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {t.selectSize}:
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] px-3 py-2 rounded-xl text-sm font-bold border-2 transition-all ${
                        selectedSize === size
                          ? 'border-purple-500 bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                          : isDarkMode
                            ? 'border-gray-600 text-gray-300 hover:border-purple-500'
                            : 'border-gray-200 text-gray-700 hover:border-purple-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <p className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{t.quantity}:</p>
              <div className={`inline-flex items-center rounded-2xl border-2 overflow-hidden ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className={`w-12 h-12 flex items-center justify-center transition-all ${isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className={`w-14 text-center font-black text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className={`w-12 h-12 flex items-center justify-center transition-all ${isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-base flex items-center justify-center gap-2 hover:from-purple-700 hover:to-blue-700 transition-all shadow-2xl shadow-purple-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                {t.addToCart}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${
                  isWishlisted
                    ? 'border-pink-500 bg-pink-500 text-white'
                    : isDarkMode
                      ? 'border-gray-600 text-gray-300 hover:border-pink-500 hover:text-pink-400'
                      : 'border-gray-200 text-gray-600 hover:border-pink-400 hover:text-pink-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all ${isDarkMode ? 'border-gray-600 text-gray-300 hover:border-purple-500 hover:text-purple-400' : 'border-gray-200 text-gray-600 hover:border-purple-400'}`}>
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Guarantees */}
            <div className={`grid grid-cols-3 gap-3 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              {[
                { icon: Truck, text: language === 'en' ? 'Free Shipping' : 'شحن مجاني' },
                { icon: RotateCcw, text: language === 'en' ? '30-Day Returns' : 'إرجاع 30 يوم' },
                { icon: Shield, text: language === 'en' ? 'Secure Payment' : 'دفع آمن' },
              ].map((g) => (
                <div key={g.text} className={`flex flex-col items-center text-center p-3 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <g.icon className={`w-5 h-5 mb-1 ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`} />
                  <span className={`text-xs font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{g.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className={`text-2xl font-black mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.relatedProducts}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} setCurrentPage={setCurrentPage} setSelectedProduct={setSelectedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
