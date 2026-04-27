import { Truck, Shield, Headphones, RotateCcw, ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';

interface HeroProps {
  setCurrentPage: (page: string) => void;
}

export default function Hero({ setCurrentPage }: HeroProps) {
  const { isDarkMode, language } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';

  const features = [
    { icon: Truck, title: t.freeShipping, desc: t.freeShippingDesc, color: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: t.securePayment, desc: t.securePaymentDesc, color: 'from-green-500 to-emerald-500' },
    { icon: Headphones, title: t.support, desc: t.supportDesc, color: 'from-purple-500 to-violet-500' },
    { icon: RotateCcw, title: t.easyReturns, desc: t.easyReturnsDesc, color: 'from-orange-500 to-amber-500' },
  ];

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}>
      {/* Main Hero */}
      <section className={`relative min-h-screen flex items-center overflow-hidden ${isDarkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50'}`}>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-30 ${isDarkMode ? 'bg-purple-900' : 'bg-purple-300'}`} />
          <div className={`absolute top-1/2 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-blue-900' : 'bg-blue-300'}`} />
          <div className={`absolute bottom-0 right-1/3 w-72 h-72 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-violet-900' : 'bg-violet-300'}`} />

          {/* Grid overlay */}
          <div className={`absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px] ${isDarkMode ? 'opacity-100' : 'opacity-30'}`} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 pt-36 grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`space-y-8 ${isRTL ? 'lg:order-2' : 'lg:order-1'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
              <span className={`text-sm font-semibold ${isDarkMode ? 'text-purple-300' : 'text-purple-700'}`}>
                {language === 'en' ? '✨ New Collection 2025' : '✨ مجموعة جديدة 2025'}
              </span>
            </div>

            <div>
              <h1 className={`text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {t.heroTitle}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500">
                  {t.heroTitleSpan}
                </span>
              </h1>
              <p className={`text-lg sm:text-xl leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {t.heroSubtitle}
              </p>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              {[
                { num: '10K+', label: language === 'en' ? 'Products' : 'منتج' },
                { num: '50K+', label: language === 'en' ? 'Happy Customers' : 'عميل سعيد' },
                { num: '4.9', label: language === 'en' ? 'Rating' : 'تقييم', icon: '⭐' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className={`text-2xl font-black ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {stat.icon}{stat.num}
                  </div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-2xl shadow-purple-500/40 hover:scale-105 hover:-translate-y-1 flex items-center gap-2"
              >
                {t.shopNow}
                {isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setCurrentPage('about')}
                className={`px-8 py-4 rounded-2xl font-bold text-lg border-2 transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                  isDarkMode
                    ? 'border-gray-600 text-gray-300 hover:border-purple-500 hover:text-white'
                    : 'border-gray-300 text-gray-700 hover:border-purple-400 hover:text-purple-700'
                }`}
              >
                {t.learnMore}
              </button>
            </div>

            {/* Trust indicators */}
            <div className={`flex items-center gap-4 pt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              <div className="flex -space-x-2">
                {['https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=40&h=40&fit=crop&crop=face',
                ].map((src, i) => (
                  <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-gray-800 object-cover" />
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">{Array(5).fill(0).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}</div>
                <p className="text-xs">{language === 'en' ? 'Trusted by 50,000+ customers' : 'موثوق من قبل أكثر من 50,000 عميل'}</p>
              </div>
            </div>
          </div>

          {/* Hero Image Grid */}
          <div className={`relative ${isRTL ? 'lg:order-1' : 'lg:order-2'}`}>
            <div className="relative grid grid-cols-2 gap-4 max-w-lg mx-auto">
              {/* Main large image */}
              <div className="col-span-2 sm:col-span-1 relative group">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500&auto=format&fit=crop"
                    alt="Shopping"
                    className="w-full h-64 sm:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/20 backdrop-blur-md rounded-xl px-3 py-2 text-white text-sm font-semibold">
                      {language === 'en' ? '🔥 Hot Deals up to 50% OFF' : '🔥 عروض ساخنة حتى 50% خصم'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Side images */}
              <div className="sm:flex flex-col gap-4 hidden">
                <div className="relative overflow-hidden rounded-3xl shadow-xl group">
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop"
                    alt="Watch"
                    className="w-full h-36 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
                </div>
                <div className="relative overflow-hidden rounded-3xl shadow-xl group">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop"
                    alt="Shoes"
                    className="w-full h-36 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-2xl px-4 py-3 shadow-2xl shadow-orange-500/40 font-black text-sm rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="text-xl">50%</div>
                <div className="text-xs">{language === 'en' ? 'OFF' : 'خصم'}</div>
              </div>

              {/* New product badge */}
              <div className={`absolute -bottom-4 -left-4 px-4 py-3 rounded-2xl shadow-2xl font-bold text-sm -rotate-3 hover:rotate-0 transition-transform duration-300 ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-900 border border-gray-200'}`}>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span>{language === 'en' ? 'In Stock' : 'متوفر الآن'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-12 ${isDarkMode ? 'bg-gray-900 border-y border-gray-800' : 'bg-white border-y border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className={`group flex flex-col sm:flex-row items-center sm:items-start gap-4 p-5 rounded-2xl transition-all duration-300 cursor-default ${
                isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
              }`}>
                <div className={`w-12 h-12 flex-shrink-0 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{feature.title}</h3>
                  <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
