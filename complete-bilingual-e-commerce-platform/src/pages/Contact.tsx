import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';

export default function Contact() {
  const { isDarkMode, language } = useStore();
  const isRTL = language === 'ar';
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      toast.error(language === 'en' ? 'Please fill all required fields' : 'يرجى ملء جميع الحقول المطلوبة');
      return;
    }
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    toast.success(language === 'en' ? 'Message sent successfully!' : 'تم إرسال الرسالة بنجاح!', { icon: '✉️' });
  };

  const contactInfo = [
    { icon: Mail, label: language === 'en' ? 'Email Us' : 'راسلنا', value: 'contact@shoplux.com', color: 'from-purple-500 to-violet-600' },
    { icon: Phone, label: language === 'en' ? 'Call Us' : 'اتصل بنا', value: '+1 (555) 123-4567', color: 'from-blue-500 to-cyan-600' },
    { icon: MapPin, label: language === 'en' ? 'Visit Us' : 'زورنا', value: language === 'en' ? '123 Commerce St, New York' : '123 شارع التجارة، نيويورك', color: 'from-green-500 to-emerald-600' },
    { icon: Clock, label: language === 'en' ? 'Working Hours' : 'ساعات العمل', value: language === 'en' ? 'Mon-Fri: 9AM - 6PM' : 'الاثنين-الجمعة: 9ص - 6م', color: 'from-orange-500 to-amber-600' },
  ];

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className={`text-4xl font-black mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {language === 'en' ? 'Get In Touch' : 'تواصل معنا'}
          </h1>
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {language === 'en' ? "We're here to help and answer any questions you might have." : 'نحن هنا للمساعدة والإجابة على أي أسئلة قد تكون لديك.'}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactInfo.map((info) => (
            <div key={info.label} className={`p-5 rounded-2xl text-center ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-3`}>
                <info.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className={`font-bold text-sm mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{info.label}</h3>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{info.value}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className={`max-w-2xl mx-auto p-8 rounded-3xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-green-500/30">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className={`text-xl font-black mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {language === 'en' ? 'Message Sent!' : 'تم إرسال الرسالة!'}
              </h3>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {language === 'en' ? "We'll get back to you within 24 hours." : 'سنرد عليك خلال 24 ساعة.'}
              </p>
              <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-3 rounded-xl bg-purple-600 text-white font-bold text-sm hover:bg-purple-700 transition-colors">
                {language === 'en' ? 'Send Another' : 'إرسال رسالة أخرى'}
              </button>
            </div>
          ) : (
            <div>
              <h2 className={`text-xl font-black mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {language === 'en' ? 'Send us a message' : 'أرسل لنا رسالة'}
              </h2>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: language === 'en' ? 'Your Name *' : 'اسمك *', key: 'name', placeholder: 'John Doe' },
                    { label: language === 'en' ? 'Email Address *' : 'البريد الإلكتروني *', key: 'email', placeholder: 'john@example.com', type: 'email' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{field.label}</label>
                      <input
                        type={field.type || 'text'}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-500'}`}
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {language === 'en' ? 'Subject' : 'الموضوع'}
                  </label>
                  <input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder={language === 'en' ? 'How can we help?' : 'كيف يمكننا مساعدتك؟'}
                    className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-500'}`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold mb-1.5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {language === 'en' ? 'Message *' : 'الرسالة *'}
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder={language === 'en' ? 'Tell us what you need...' : 'أخبرنا بما تحتاج...'}
                    className={`w-full px-4 py-3 rounded-xl border-2 text-sm outline-none transition-all resize-none ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500' : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-500'}`}
                  />
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black text-base flex items-center justify-center gap-2 hover:from-purple-700 hover:to-blue-700 transition-all shadow-xl shadow-purple-500/30 hover:scale-[1.02] active:scale-95"
                >
                  <Send className="w-5 h-5" />
                  {language === 'en' ? 'Send Message' : 'إرسال الرسالة'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
