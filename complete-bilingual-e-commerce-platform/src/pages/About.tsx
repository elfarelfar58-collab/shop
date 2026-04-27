import { Shield, Truck, Star, Users, Award, Globe } from 'lucide-react';
import { useStore } from '../store/useStore';

interface AboutProps {
  setCurrentPage: (page: string) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const { isDarkMode, language } = useStore();
  const isRTL = language === 'ar';

  const stats = [
    { num: '50K+', label: language === 'en' ? 'Happy Customers' : 'عميل سعيد' },
    { num: '10K+', label: language === 'en' ? 'Products' : 'منتج' },
    { num: '99%', label: language === 'en' ? 'Satisfaction Rate' : 'معدل الرضا' },
    { num: '24/7', label: language === 'en' ? 'Support' : 'دعم' },
  ];

  const values = [
    { icon: Shield, title: language === 'en' ? 'Quality Guaranteed' : 'جودة مضمونة', desc: language === 'en' ? 'Every product is carefully selected and quality-tested before reaching you.' : 'كل منتج يتم اختياره بعناية واختبار جودته قبل وصوله إليك.', color: 'from-blue-500 to-cyan-500' },
    { icon: Truck, title: language === 'en' ? 'Fast Delivery' : 'توصيل سريع', desc: language === 'en' ? 'We deliver to your doorstep within 2-5 business days worldwide.' : 'نوصل إلى بابك خلال 2-5 أيام عمل حول العالم.', color: 'from-green-500 to-emerald-500' },
    { icon: Star, title: language === 'en' ? 'Premium Products' : 'منتجات فاخرة', desc: language === 'en' ? 'Curated selection of the finest products from trusted brands globally.' : 'تشكيلة مختارة من أفضل المنتجات من ماركات موثوقة عالمياً.', color: 'from-yellow-500 to-orange-500' },
    { icon: Users, title: language === 'en' ? 'Customer First' : 'العميل أولاً', desc: language === 'en' ? 'Our dedicated team is always here to provide the best shopping experience.' : 'فريقنا المتفاني دائماً هنا لتقديم أفضل تجربة تسوق.', color: 'from-purple-500 to-violet-500' },
    { icon: Award, title: language === 'en' ? 'Award Winning' : 'حائز على جوائز', desc: language === 'en' ? 'Recognized as one of the top e-commerce platforms in the region.' : 'معترف به كأحد أفضل منصات التجارة الإلكترونية في المنطقة.', color: 'from-pink-500 to-rose-500' },
    { icon: Globe, title: language === 'en' ? 'Global Reach' : 'انتشار عالمي', desc: language === 'en' ? 'Serving customers in 50+ countries with localized experience.' : 'نخدم عملاء في أكثر من 50 دولة مع تجربة محلية.', color: 'from-teal-500 to-cyan-500' },
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      {/* Hero */}
      <section className={`relative py-20 mb-12 overflow-hidden ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="absolute inset-0">
          <div className={`absolute top-0 ${isRTL ? 'left-0' : 'right-0'} w-96 h-96 rounded-full blur-3xl opacity-10 ${isDarkMode ? 'bg-purple-600' : 'bg-purple-300'}`} />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-4 ${isDarkMode ? 'bg-purple-900/50 text-purple-300 border border-purple-800' : 'bg-purple-100 text-purple-700'}`}>
            {language === 'en' ? '✨ About ShopLux' : '✨ عن ShopLux'}
          </span>
          <h1 className={`text-4xl sm:text-5xl font-black mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {language === 'en' ? 'Shopping, Reimagined' : 'التسوق، بتصور جديد'}
          </h1>
          <p className={`text-lg leading-relaxed max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {language === 'en'
              ? 'ShopLux was founded in 2020 with a simple mission: to make premium shopping accessible to everyone. We believe that quality products should be available at fair prices, with exceptional service every step of the way.'
              : 'تأسست ShopLux عام 2020 بمهمة بسيطة: جعل التسوق الفاخر في متناول الجميع. نؤمن بأن المنتجات عالية الجودة يجب أن تكون متاحة بأسعار عادلة، مع خدمة استثنائية في كل خطوة.'}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`text-center p-6 rounded-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <div className={`text-3xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500`}>{stat.num}</div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <h2 className={`text-2xl sm:text-3xl font-black text-center mb-10 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          {language === 'en' ? 'Our Values' : 'قيمنا'}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v) => (
            <div key={v.title} className={`p-6 rounded-2xl transition-all hover:-translate-y-1 ${isDarkMode ? 'bg-gray-800 border border-gray-700 hover:border-gray-600' : 'bg-white border border-gray-100 shadow-sm hover:shadow-md'}`}>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mb-4 shadow-lg`}>
                <v.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className={`font-bold text-base mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{v.title}</h3>
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-purple-700 to-blue-700 text-white">
          <h2 className="text-2xl font-black mb-3">{language === 'en' ? 'Start Shopping Today' : 'ابدأ التسوق اليوم'}</h2>
          <p className="text-white/80 mb-6">{language === 'en' ? 'Discover thousands of premium products at amazing prices.' : 'اكتشف آلاف المنتجات الفاخرة بأسعار مذهلة.'}</p>
          <button
            onClick={() => setCurrentPage('shop')}
            className="px-8 py-4 rounded-2xl bg-white text-purple-700 font-black hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
          >
            {language === 'en' ? 'Shop Now' : 'تسوق الآن'}
          </button>
        </div>
      </section>
    </div>
  );
}
