import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight, ArrowLeft, Package } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';

interface CartDrawerProps {
  setCurrentPage: (page: string) => void;
}

export default function CartDrawer({ setCurrentPage }: CartDrawerProps) {
  const { isDarkMode, language, cart, isCartOpen, setCartOpen, removeFromCart, updateCartQuantity, getCartTotal } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const subtotal = getCartTotal();
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  return (
    <>
      {/* Backdrop */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
        className={`fixed top-0 bottom-0 ${isRTL ? 'left-0' : 'right-0'} w-full sm:w-[420px] z-50 flex flex-col transition-transform duration-500 ease-in-out shadow-2xl ${
          isCartOpen ? 'translate-x-0' : isRTL ? '-translate-x-full' : 'translate-x-full'
        } ${isDarkMode ? 'bg-gray-900 border-l border-gray-700' : 'bg-white border-l border-gray-200'}`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className={`font-black text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.shoppingCart}</h2>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {cart.reduce((s, i) => s + i.quantity, 0)} {language === 'en' ? 'items' : 'منتج'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              isDarkMode ? 'hover:bg-gray-800 text-gray-400 hover:text-white' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                <Package className={`w-12 h-12 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              </div>
              <h3 className={`font-bold text-lg mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.cartEmpty}</h3>
              <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{t.cartEmptyDesc}</p>
              <button
                onClick={() => { setCartOpen(false); setCurrentPage('shop'); }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
              >
                {t.continueShopping}
                {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className={`flex gap-4 p-4 rounded-2xl transition-all ${isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-gray-50 hover:bg-gray-100'}`}
              >
                <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
                  <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`font-bold text-sm leading-snug mb-1 truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {language === 'ar' ? item.product.nameAr : item.product.name}
                  </h4>
                  {item.selectedColor && (
                    <div className="flex items-center gap-1.5 mb-1">
                      <div className="w-3 h-3 rounded-full border border-white/50 shadow" style={{ backgroundColor: item.selectedColor }} />
                      <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.selectedColor}</span>
                    </div>
                  )}
                  {item.selectedSize && (
                    <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {language === 'en' ? 'Size: ' : 'المقاس: '}{item.selectedSize}
                    </span>
                  )}
                  <div className={`font-black text-base mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500`}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className={`flex items-center rounded-xl overflow-hidden border ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className={`w-8 h-8 flex items-center justify-center text-sm transition-all ${isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className={`w-8 text-center text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className={`w-8 h-8 flex items-center justify-center text-sm transition-all ${isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className={`px-6 py-5 border-t space-y-4 ${isDarkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-100 bg-white'}`}>
            {/* Shipping note */}
            {subtotal < 100 && (
              <div className={`p-3 rounded-xl text-xs text-center font-medium ${isDarkMode ? 'bg-blue-900/30 text-blue-300 border border-blue-800' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
                🚚 {language === 'en' ? `Add $${(100 - subtotal).toFixed(2)} more for free shipping!` : `أضف $${(100 - subtotal).toFixed(2)} أكثر للشحن المجاني!`}
              </div>
            )}

            <div className="space-y-2">
              {[
                { label: t.subtotal, value: `$${subtotal.toFixed(2)}` },
                { label: t.shipping, value: shipping === 0 ? t.free : `$${shipping.toFixed(2)}`, green: shipping === 0 },
                { label: t.tax, value: `$${tax.toFixed(2)}` },
              ].map((row) => (
                <div key={row.label} className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  <span>{row.label}</span>
                  <span className={row.green ? 'text-green-500 font-semibold' : 'font-semibold'}>{row.value}</span>
                </div>
              ))}
              <div className={`flex justify-between text-base font-black pt-2 border-t ${isDarkMode ? 'border-gray-700 text-white' : 'border-gray-200 text-gray-900'}`}>
                <span>{t.total}</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => { setCartOpen(false); setCurrentPage('checkout'); }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-base hover:from-purple-700 hover:to-blue-700 transition-all shadow-xl shadow-purple-500/40 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
            >
              {t.checkout}
              {isRTL ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </button>
            <button
              onClick={() => { setCartOpen(false); setCurrentPage('shop'); }}
              className={`w-full py-3 rounded-2xl font-semibold text-sm transition-all ${isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'}`}
            >
              {t.continueShopping}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
