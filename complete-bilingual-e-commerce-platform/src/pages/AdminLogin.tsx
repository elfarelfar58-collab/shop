import { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, User, ArrowLeft } from 'lucide-react';
import { useStore } from '../store/useStore';
import { translations } from '../i18n/translations';
import toast from 'react-hot-toast';

interface AdminLoginProps {
  setCurrentPage: (page: string) => void;
}

export default function AdminLogin({ setCurrentPage }: AdminLoginProps) {
  const { isDarkMode, language, setAdminLoggedIn } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      setError(language === 'en' ? 'Please enter username and password' : 'يرجى إدخال اسم المستخدم وكلمة المرور');
      return;
    }
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 1000));

    if (username === 'admin' && password === 'admin123') {
      setAdminLoggedIn(true);
      toast.success(language === 'en' ? 'Welcome back, Admin!' : 'مرحباً بعودتك، المدير!', {
        icon: '👋',
        style: { borderRadius: '12px', background: isDarkMode ? '#1f2937' : '#fff', color: isDarkMode ? '#fff' : '#111' },
      });
      setCurrentPage('admin');
    } else {
      setError(t.wrongCredentials);
    }
    setLoading(false);
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen flex items-center justify-center px-4 relative overflow-hidden ${isDarkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50'}`}
    >
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-purple-700' : 'bg-purple-300'}`} />
        <div className={`absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-blue-700' : 'bg-blue-300'}`} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Back button */}
        <button
          onClick={() => setCurrentPage('home')}
          className={`flex items-center gap-2 mb-6 text-sm font-medium transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
        >
          {isRTL ? null : <ArrowLeft className="w-4 h-4" />}
          {language === 'en' ? 'Back to Store' : 'العودة للمتجر'}
          {isRTL ? <ArrowLeft className="w-4 h-4 rotate-180" /> : null}
        </button>

        <div className={`rounded-3xl p-8 shadow-2xl backdrop-blur-sm ${isDarkMode ? 'bg-gray-800/90 border border-gray-700' : 'bg-white/90 border border-gray-100'}`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-purple-500/40">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className={`text-2xl font-black mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {t.adminLogin}
            </h1>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {language === 'en' ? 'Sign in to access the admin dashboard' : 'سجل الدخول للوصول للوحة الإدارة'}
            </p>
          </div>

          {/* Hint box */}
          <div className={`mb-6 p-3.5 rounded-xl text-xs font-medium ${isDarkMode ? 'bg-blue-900/30 text-blue-300 border border-blue-800/50' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
            💡 {language === 'en' ? 'Demo credentials: username: ' : 'بيانات تجريبية: اسم المستخدم: '}
            <strong>admin</strong> / {language === 'en' ? 'password: ' : 'كلمة المرور: '}
            <strong>admin123</strong>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {language === 'en' ? 'Username' : 'اسم المستخدم'}
              </label>
              <div className="relative">
                <User className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 ${isRTL ? 'right-4' : 'left-4'} ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="admin"
                  className={`w-full ${isRTL ? 'pr-11 pl-4' : 'pl-11 pr-4'} py-3.5 rounded-xl border-2 text-sm outline-none transition-all ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
                      : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-500'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {t.adminPassword}
              </label>
              <div className="relative">
                <Lock className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 ${isRTL ? 'right-4' : 'left-4'} ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                  className={`w-full ${isRTL ? 'pr-11 pl-11' : 'pl-11 pr-11'} py-3.5 rounded-xl border-2 text-sm outline-none transition-all ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
                      : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-500'
                  }`}
                />
                <button
                  onClick={() => setShowPass(!showPass)}
                  className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-4' : 'right-4'} ${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium">
                {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-base hover:from-purple-700 hover:to-blue-700 transition-all shadow-2xl shadow-purple-500/40 hover:scale-[1.02] active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {language === 'en' ? 'Signing in...' : 'جاري تسجيل الدخول...'}
                </>
              ) : (
                <>
                  <Shield className="w-5 h-5" />
                  {t.loginBtn}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
