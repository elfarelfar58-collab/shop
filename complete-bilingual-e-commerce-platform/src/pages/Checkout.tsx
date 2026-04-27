import { useState } from 'react';
import { CheckCircle, CreditCard, Banknote, ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import toast from 'react-hot-toast';

interface CheckoutProps {
  setCurrentPage: (page: string) => void;
}

export default function Checkout({ setCurrentPage }: CheckoutProps) {
  const { isDarkMode, language, cart, getCartTotal, clearCart, addOrder } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const subtotal = getCartTotal();
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const [form, setForm] = useState({
    name: '', email: '', phone: '', address: '', city: '', country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [cardInfo, setCardInfo] = useState({ number: '', expiry: '', cvv: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = language === 'en' ? 'Required' : 'مطلوب';
    if (!form.email.trim() || !form.email.includes('@')) e.email = language === 'en' ? 'Valid email required' : 'بريد إلكتروني صحيح مطلوب';
    if (!form.phone.trim()) e.phone = language === 'en' ? 'Required' : 'مطلوب';
    if (!form.address.trim()) e.address = language === 'en' ? 'Required' : 'مطلوب';
    if (!form.city.trim()) e.city = language === 'en' ? 'Required' : 'مطلوب';
    if (!form.country.trim()) e.country = language === 'en' ? 'Required' : 'مطلوب';
    if (paymentMethod === 'card') {
      if (cardInfo.number.replace(/\s/g, '').length < 16) e.cardNumber = language === 'en' ? 'Invalid card number' : 'رقم البطاقة غير صحيح';
      if (!cardInfo.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = language === 'en' ? 'Format: MM/YY' : 'الصيغة: MM/YY';
      if (cardInfo.cvv.length < 3) e.cvv = language === 'en' ? 'Invalid CVV' : 'CVV غير صحيح';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) {
      toast.error(language === 'en' ? 'Please fix the errors' : 'يرجى تصحيح الأخطاء', {
        style: { borderRadius: '12px', background: isDarkMode ? '#1f2937' : '#fff', color: isDarkMode ? '#fff' : '#111' },
      });
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const newOrderId = 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    setOrderId(newOrderId);
    addOrder({
      id: newOrderId,
      items: cart,
      total,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      customer: form,
    });
    clearCart();
    setOrderPlaced(true);
    setLoading(false);
  };

  const InputField = ({ label, type = 'text', value, onChange, placeholder, error }: any) => (
    <div>
      <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all ${
          error
            ? 'border-red-500 focus:border-red-500'
            : isDarkMode
              ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
              : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-purple-500'
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );

  if (orderPlaced) {
    return (
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
        className={`min-h-screen pt-24 flex items-center justify-center px-4 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
      >
        <div className={`max-w-md w-full text-center p-10 rounded-3xl shadow-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/40">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className={`text-2xl font-black mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.orderSuccess}</h2>
          <p className={`text-sm mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{t.orderSuccessDesc}</p>
          <div className={`text-xs px-4 py-2 rounded-xl mb-6 font-mono font-bold ${isDarkMode ? 'bg-gray-700 text-purple-400' : 'bg-purple-50 text-purple-700'}`}>
            {language === 'en' ? 'Order ID: ' : 'رقم الطلب: '}{orderId}
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
            >
              {language === 'en' ? 'Continue Shopping' : 'متابعة التسوق'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex items-center gap-4">
          <button onClick={() => setCurrentPage('shop')} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${isDarkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
          </button>
          <h1 className={`text-2xl sm:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.checkoutTitle}</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info */}
            <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <h2 className={`text-lg font-black mb-5 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                <span className="w-7 h-7 rounded-lg bg-purple-600 text-white text-xs font-black flex items-center justify-center">1</span>
                {t.personalInfo}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <InputField label={t.fullName} value={form.name} onChange={(v: string) => setForm({ ...form, name: v })} placeholder="John Doe" error={errors.name} />
                <InputField label={t.email} type="email" value={form.email} onChange={(v: string) => setForm({ ...form, email: v })} placeholder="john@example.com" error={errors.email} />
                <InputField label={t.phone} value={form.phone} onChange={(v: string) => setForm({ ...form, phone: v })} placeholder="+1 234 567 8900" error={errors.phone} />
              </div>
            </div>

            {/* Shipping */}
            <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <h2 className={`text-lg font-black mb-5 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                <span className="w-7 h-7 rounded-lg bg-purple-600 text-white text-xs font-black flex items-center justify-center">2</span>
                {t.shippingAddress}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <InputField label={t.address} value={form.address} onChange={(v: string) => setForm({ ...form, address: v })} placeholder="123 Main Street" error={errors.address} />
                </div>
                <InputField label={t.city} value={form.city} onChange={(v: string) => setForm({ ...form, city: v })} placeholder="New York" error={errors.city} />
                <InputField label={t.country} value={form.country} onChange={(v: string) => setForm({ ...form, country: v })} placeholder="United States" error={errors.country} />
              </div>
            </div>

            {/* Payment */}
            <div className={`p-6 rounded-3xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <h2 className={`text-lg font-black mb-5 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                <span className="w-7 h-7 rounded-lg bg-purple-600 text-white text-xs font-black flex items-center justify-center">3</span>
                {t.paymentMethod}
              </h2>

              <div className="grid sm:grid-cols-2 gap-3 mb-5">
                {[
                  { key: 'card', label: t.creditCard, icon: CreditCard },
                  { key: 'cod', label: t.cod, icon: Banknote },
                ].map((pm) => (
                  <button
                    key={pm.key}
                    onClick={() => setPaymentMethod(pm.key as 'card' | 'cod')}
                    className={`flex items-center gap-3 px-4 py-4 rounded-2xl border-2 font-semibold text-sm transition-all ${
                      paymentMethod === pm.key
                        ? 'border-purple-500 bg-purple-600/10 text-purple-500'
                        : isDarkMode
                          ? 'border-gray-600 text-gray-300 hover:border-gray-500'
                          : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <pm.icon className="w-5 h-5" />
                    {pm.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {language === 'en' ? 'Card Number' : 'رقم البطاقة'}
                    </label>
                    <input
                      type="text"
                      value={cardInfo.number}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                        setCardInfo({ ...cardInfo, number: v.replace(/(\d{4})/g, '$1 ').trim() });
                      }}
                      placeholder="1234 5678 9012 3456"
                      className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all font-mono ${
                        errors.cardNumber ? 'border-red-500' :
                        isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-white border-gray-200 focus:border-purple-500'
                      }`}
                    />
                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {language === 'en' ? 'Expiry' : 'انتهاء الصلاحية'}
                      </label>
                      <input
                        type="text"
                        value={cardInfo.expiry}
                        onChange={(e) => {
                          let v = e.target.value.replace(/\D/g, '');
                          if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2, 4);
                          setCardInfo({ ...cardInfo, expiry: v });
                        }}
                        placeholder="MM/YY"
                        className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all ${
                          errors.expiry ? 'border-red-500' :
                          isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-white border-gray-200 focus:border-purple-500'
                        }`}
                      />
                      {errors.expiry && <p className="text-red-500 text-xs mt-1">{errors.expiry}</p>}
                    </div>
                    <div>
                      <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>CVV</label>
                      <input
                        type="password"
                        value={cardInfo.cvv}
                        onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value.slice(0, 4) })}
                        placeholder="•••"
                        className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all ${
                          errors.cvv ? 'border-red-500' :
                          isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-white border-gray-200 focus:border-purple-500'
                        }`}
                      />
                      {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                  <div className={`flex items-center gap-2 text-xs p-3 rounded-xl ${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
                    <Lock className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {language === 'en' ? 'Your payment information is encrypted and secure.' : 'معلومات الدفع الخاصة بك مشفرة وآمنة.'}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className={`p-6 rounded-3xl sticky top-28 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <h2 className={`text-lg font-black mb-5 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {language === 'en' ? 'Order Summary' : 'ملخص الطلب'}
              </h2>

              <div className="space-y-3 mb-5 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-xs leading-snug mb-1 truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {language === 'ar' ? item.product.nameAr : item.product.name}
                      </p>
                      <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>x{item.quantity}</p>
                      <p className={`font-bold text-sm ${isDarkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`space-y-2 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                {[
                  { label: t.subtotal, value: `$${subtotal.toFixed(2)}` },
                  { label: t.shipping, value: shipping === 0 ? t.free : `$${shipping.toFixed(2)}`, green: shipping === 0 },
                  { label: t.tax, value: `$${tax.toFixed(2)}` },
                ].map((row) => (
                  <div key={row.label} className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>{row.label}</span>
                    <span className={`font-semibold ${row.green ? 'text-green-500' : ''}`}>{row.value}</span>
                  </div>
                ))}
                <div className={`flex justify-between font-black text-base pt-3 border-t ${isDarkMode ? 'border-gray-700 text-white' : 'border-gray-200 text-gray-900'}`}>
                  <span>{t.total}</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading || cart.length === 0}
                className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-base hover:from-purple-700 hover:to-blue-700 transition-all shadow-2xl shadow-purple-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {language === 'en' ? 'Processing...' : 'جاري المعالجة...'}
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    {t.placeOrder}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
