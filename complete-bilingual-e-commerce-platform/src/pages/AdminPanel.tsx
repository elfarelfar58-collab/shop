import { useState } from 'react';
import {
  LayoutDashboard, Package, ShoppingBag, Users, Settings,
  Plus, Edit3, Trash2, Eye, X, Check, BarChart3,
  DollarSign, ShoppingCart, Star, LogOut, Upload, AlertCircle
} from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import toast from 'react-hot-toast';

interface AdminPanelProps {
  setCurrentPage: (page: string) => void;
}

type AdminTab = 'dashboard' | 'products' | 'orders' | 'customers' | 'settings';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function AdminPanel({ setCurrentPage }: AdminPanelProps) {
  const { isDarkMode, language, products, orders, users, addProduct, updateProduct, deleteProduct, updateOrderStatus, setAdminLoggedIn } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '', nameAr: '', description: '', descriptionAr: '',
    price: 0, originalPrice: 0, category: 'Electronics', categoryAr: 'إلكترونيات',
    stock: 0, rating: 4.5, reviews: 0, featured: false,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop'],
    badge: '', badgeAr: '',
  });

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const deliveredOrders = orders.filter((o) => o.status === 'delivered').length;

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '', nameAr: '', description: '', descriptionAr: '',
      price: 0, originalPrice: 0, category: 'Electronics', categoryAr: 'إلكترونيات',
      stock: 0, rating: 4.5, reviews: 0, featured: false,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop'],
      badge: '', badgeAr: '',
    });
    setShowProductModal(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductForm({ ...p });
    setShowProductModal(true);
  };

  const handleSaveProduct = () => {
    if (!productForm.name || !productForm.price) {
      toast.error(language === 'en' ? 'Please fill required fields' : 'يرجى ملء الحقول المطلوبة');
      return;
    }
    if (editingProduct) {
      updateProduct(editingProduct.id, productForm);
      toast.success(language === 'en' ? 'Product updated!' : 'تم تحديث المنتج!', { icon: '✅' });
    } else {
      addProduct({ ...productForm as Product, id: Date.now().toString() });
      toast.success(language === 'en' ? 'Product added!' : 'تم إضافة المنتج!', { icon: '✅' });
    }
    setShowProductModal(false);
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
    toast.success(language === 'en' ? 'Product deleted!' : 'تم حذف المنتج!', { icon: '🗑️' });
  };

  const handleLogout = () => {
    setAdminLoggedIn(false);
    setCurrentPage('home');
    toast.success(language === 'en' ? 'Logged out successfully' : 'تم تسجيل الخروج بنجاح');
  };

  const navItems: { key: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { key: 'products', label: t.products, icon: Package },
    { key: 'orders', label: t.orders, icon: ShoppingBag },
    { key: 'customers', label: t.customers, icon: Users },
    { key: 'settings', label: t.settings, icon: Settings },
  ];

  const stats = [
    { label: t.totalRevenue, value: `$${totalRevenue.toLocaleString('en', { minimumFractionDigits: 2 })}`, icon: DollarSign, color: 'from-green-500 to-emerald-600', bg: 'bg-green-500/10' },
    { label: t.totalOrders, value: orders.length, icon: ShoppingCart, color: 'from-blue-500 to-cyan-600', bg: 'bg-blue-500/10' },
    { label: t.totalProducts, value: products.length, icon: Package, color: 'from-purple-500 to-violet-600', bg: 'bg-purple-500/10' },
    { label: t.totalCustomers, value: users.length, icon: Users, color: 'from-orange-500 to-amber-600', bg: 'bg-orange-500/10' },
  ];

  const Sidebar = () => (
    <div className={`flex flex-col h-full ${isDarkMode ? 'bg-gray-900' : 'bg-gray-900'}`}>
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
            <Star className="w-4.5 h-4.5 text-white fill-white" />
          </div>
          <div>
            <p className="text-white font-black text-base">ShopLux</p>
            <p className="text-gray-400 text-xs">{t.adminPanel}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => { setActiveTab(item.key); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === item.key
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-gray-700/50">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-5 h-5" />
          {t.logout}
        </button>
        <button
          onClick={() => setCurrentPage('home')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-400 hover:bg-gray-800 transition-all mt-1"
        >
          <Eye className="w-5 h-5" />
          {language === 'en' ? 'View Store' : 'عرض المتجر'}
        </button>
      </div>
    </div>
  );

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className="flex h-screen overflow-hidden bg-gray-950"
    >
      {/* Desktop Sidebar */}
      <div className={`hidden lg:flex flex-col w-64 flex-shrink-0`}>
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <>
          <div className="lg:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setSidebarOpen(false)} />
          <div className={`lg:hidden fixed inset-y-0 ${isRTL ? 'right-0' : 'left-0'} w-64 z-50 shadow-2xl`}>
            <Sidebar />
          </div>
        </>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className={`flex items-center justify-between px-6 py-4 border-b flex-shrink-0 ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-900 border-gray-700'}`}>
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-400 hover:text-white">
              <BarChart3 className="w-5 h-5" />
            </button>
            <h1 className="text-white font-black text-lg">
              {navItems.find((n) => n.key === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-black">A</div>
              <span className="text-gray-300 text-sm font-medium hidden sm:block">Admin</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-950">

          {/* DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                    <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                      <stat.icon className={`w-5 h-5 text-transparent bg-clip-text`} style={{ color: stat.bg.includes('green') ? '#22c55e' : stat.bg.includes('blue') ? '#3b82f6' : stat.bg.includes('purple') ? '#a855f7' : '#f97316' }} />
                    </div>
                    <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
                    <p className={`text-xl sm:text-2xl font-black text-white`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                  <h3 className="text-white font-bold mb-4">{language === 'en' ? 'Order Status' : 'حالة الطلبات'}</h3>
                  <div className="space-y-3">
                    {[
                      { status: 'pending', count: pendingOrders, label: t.pending },
                      { status: 'processing', count: orders.filter(o => o.status === 'processing').length, label: t.processing },
                      { status: 'shipped', count: orders.filter(o => o.status === 'shipped').length, label: t.shipped },
                      { status: 'delivered', count: deliveredOrders, label: t.delivered },
                    ].map((item) => (
                      <div key={item.status} className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">{item.label}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${item.status === 'pending' ? 'bg-yellow-500' : item.status === 'processing' ? 'bg-blue-500' : item.status === 'shipped' ? 'bg-purple-500' : 'bg-green-500'}`}
                              style={{ width: `${orders.length > 0 ? (item.count / orders.length) * 100 : 0}%` }}
                            />
                          </div>
                          <span className="text-white font-bold text-sm w-6 text-right">{item.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                  <h3 className="text-white font-bold mb-4">{language === 'en' ? 'Recent Orders' : 'أحدث الطلبات'}</h3>
                  <div className="space-y-3">
                    {orders.slice(0, 4).map((order) => (
                      <div key={order.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-white text-sm font-semibold">{order.id}</p>
                          <p className="text-gray-400 text-xs">{order.customer.name}</p>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${statusColors[order.status]}`}>
                            {t[order.status as keyof typeof t]}
                          </span>
                          <p className="text-purple-400 font-bold text-sm mt-1">${order.total}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Top Products */}
              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                <h3 className="text-white font-bold mb-4">{language === 'en' ? 'Top Products' : 'أبرز المنتجات'}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-gray-400 text-xs border-b border-gray-700">
                        <th className="text-left py-2 pr-4">{language === 'en' ? 'Product' : 'المنتج'}</th>
                        <th className="text-left py-2 pr-4">{t.price}</th>
                        <th className="text-left py-2 pr-4">{t.stock}</th>
                        <th className="text-left py-2">{language === 'en' ? 'Rating' : 'التقييم'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.filter(p => p.featured).slice(0, 5).map((p) => (
                        <tr key={p.id} className="border-b border-gray-700/50">
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="" className="w-9 h-9 rounded-lg object-cover" />
                              <span className="text-white text-sm font-medium truncate max-w-[160px]">
                                {language === 'ar' ? p.nameAr : p.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 pr-4 text-purple-400 font-bold text-sm">${p.price}</td>
                          <td className="py-3 pr-4">
                            <span className={`text-sm font-semibold ${p.stock > 20 ? 'text-green-400' : p.stock > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                              {p.stock}
                            </span>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                              <span className="text-white text-sm">{p.rating}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-gray-400 text-sm">{products.length} {language === 'en' ? 'products total' : 'منتج إجمالاً'}</p>
                <button
                  onClick={openAddProduct}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg shadow-purple-500/30"
                >
                  <Plus className="w-4 h-4" />
                  {t.addProduct}
                </button>
              </div>

              <div className={`rounded-2xl border overflow-hidden ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className={`text-xs text-gray-400 border-b border-gray-700`}>
                        <th className="text-left px-5 py-4">{language === 'en' ? 'Product' : 'المنتج'}</th>
                        <th className="text-left px-4 py-4 hidden sm:table-cell">{t.category}</th>
                        <th className="text-left px-4 py-4">{t.price}</th>
                        <th className="text-left px-4 py-4 hidden md:table-cell">{t.stock}</th>
                        <th className="text-left px-4 py-4 hidden lg:table-cell">{language === 'en' ? 'Featured' : 'مميز'}</th>
                        <th className="text-left px-4 py-4">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-700/30 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img src={p.images[0]} alt="" className="w-11 h-11 rounded-xl object-cover" />
                              <div className="min-w-0">
                                <p className="text-white font-semibold text-sm truncate max-w-[150px]">
                                  {language === 'ar' ? p.nameAr : p.name}
                                </p>
                                <p className="text-gray-400 text-xs mt-0.5">{p.reviews} {t.reviews}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 hidden sm:table-cell">
                            <span className="text-purple-400 text-sm">{language === 'ar' ? p.categoryAr : p.category}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-white font-bold text-sm">${p.price}</span>
                            {p.originalPrice && (
                              <span className="text-gray-500 line-through text-xs block">${p.originalPrice}</span>
                            )}
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <span className={`font-semibold text-sm ${p.stock > 20 ? 'text-green-400' : p.stock > 0 ? 'text-yellow-400' : 'text-red-400'}`}>
                              {p.stock}
                            </span>
                          </td>
                          <td className="px-4 py-4 hidden lg:table-cell">
                            {p.featured ? (
                              <span className="flex items-center gap-1 text-yellow-400 text-xs font-semibold">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                {language === 'en' ? 'Yes' : 'نعم'}
                              </span>
                            ) : (
                              <span className="text-gray-500 text-xs">{language === 'en' ? 'No' : 'لا'}</span>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => openEditProduct(p)}
                                className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 flex items-center justify-center transition-all"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(p.id)}
                                className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">{orders.length} {language === 'en' ? 'orders total' : 'طلب إجمالاً'}</p>
              <div className={`rounded-2xl border overflow-hidden ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-gray-400 border-b border-gray-700">
                        <th className="text-left px-5 py-4">{language === 'en' ? 'Order ID' : 'رقم الطلب'}</th>
                        <th className="text-left px-4 py-4 hidden sm:table-cell">{language === 'en' ? 'Customer' : 'العميل'}</th>
                        <th className="text-left px-4 py-4">{t.total}</th>
                        <th className="text-left px-4 py-4">{t.orderStatus}</th>
                        <th className="text-left px-4 py-4 hidden md:table-cell">{language === 'en' ? 'Date' : 'التاريخ'}</th>
                        <th className="text-left px-4 py-4">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-700/30 transition-colors">
                          <td className="px-5 py-4">
                            <span className="text-purple-400 font-mono font-bold text-sm">{order.id}</span>
                          </td>
                          <td className="px-4 py-4 hidden sm:table-cell">
                            <p className="text-white text-sm font-medium">{order.customer.name}</p>
                            <p className="text-gray-400 text-xs">{order.customer.email}</p>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-white font-bold">${order.total.toFixed(2)}</span>
                          </td>
                          <td className="px-4 py-4">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                              className={`px-2 py-1 rounded-lg text-xs font-semibold border outline-none cursor-pointer ${statusColors[order.status]} bg-transparent`}
                            >
                              {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                                <option key={s} value={s} className="bg-gray-800 text-white">{t[s as keyof typeof t]}</option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <span className="text-gray-400 text-xs">{order.date}</span>
                          </td>
                          <td className="px-4 py-4">
                            <button className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 flex items-center justify-center transition-all">
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* CUSTOMERS */}
          {activeTab === 'customers' && (
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">{users.length} {language === 'en' ? 'customers total' : 'عميل إجمالاً'}</p>
              <div className={`rounded-2xl border overflow-hidden ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-xs text-gray-400 border-b border-gray-700">
                        <th className="text-left px-5 py-4">{language === 'en' ? 'Customer' : 'العميل'}</th>
                        <th className="text-left px-4 py-4 hidden sm:table-cell">{language === 'en' ? 'Email' : 'البريد'}</th>
                        <th className="text-left px-4 py-4">{language === 'en' ? 'Orders' : 'الطلبات'}</th>
                        <th className="text-left px-4 py-4 hidden md:table-cell">{language === 'en' ? 'Joined' : 'تاريخ الانضمام'}</th>
                        <th className="text-left px-4 py-4">{language === 'en' ? 'Role' : 'الدور'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-700/30 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-black">
                                {user.name.charAt(0)}
                              </div>
                              <span className="text-white font-medium text-sm">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 hidden sm:table-cell">
                            <span className="text-gray-400 text-sm">{user.email}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className="text-purple-400 font-bold">{user.orders}</span>
                          </td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <span className="text-gray-400 text-xs">{user.joinDate}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-700 text-gray-400'}`}>
                              {user.role}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl space-y-5">
              {[
                {
                  title: language === 'en' ? 'Store Information' : 'معلومات المتجر',
                  fields: [
                    { label: language === 'en' ? 'Store Name' : 'اسم المتجر', value: 'ShopLux' },
                    { label: language === 'en' ? 'Store Email' : 'البريد الإلكتروني', value: 'contact@shoplux.com' },
                    { label: language === 'en' ? 'Store Phone' : 'رقم الهاتف', value: '+1 (555) 123-4567' },
                    { label: language === 'en' ? 'Currency' : 'العملة', value: 'USD ($)' },
                  ]
                }
              ].map((section) => (
                <div key={section.title} className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                  <h3 className="text-white font-bold mb-5">{section.title}</h3>
                  <div className="space-y-4">
                    {section.fields.map((field) => (
                      <div key={field.label}>
                        <label className="block text-gray-400 text-xs mb-1.5">{field.label}</label>
                        <input
                          defaultValue={field.value}
                          className="w-full px-4 py-3 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500 transition-colors"
                        />
                      </div>
                    ))}
                    <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm hover:from-purple-700 hover:to-blue-700 transition-all">
                      {t.save}
                    </button>
                  </div>
                </div>
              ))}

              <div className={`p-6 rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-800 border-gray-700'}`}>
                <h3 className="text-white font-bold mb-5">{language === 'en' ? 'Shipping Settings' : 'إعدادات الشحن'}</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/50">
                    <div>
                      <p className="text-white text-sm font-semibold">{language === 'en' ? 'Free Shipping Threshold' : 'حد الشحن المجاني'}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{language === 'en' ? 'Orders above this amount get free shipping' : 'الطلبات فوق هذا المبلغ تحصل على شحن مجاني'}</p>
                    </div>
                    <input
                      defaultValue="100"
                      className="w-24 px-3 py-2 rounded-lg bg-gray-600 border border-gray-500 text-white text-sm text-center outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-700/50">
                    <div>
                      <p className="text-white text-sm font-semibold">{language === 'en' ? 'Standard Shipping Rate' : 'سعر الشحن العادي'}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{language === 'en' ? 'Applied to orders below threshold' : 'مطبق على الطلبات تحت الحد'}</p>
                    </div>
                    <input
                      defaultValue="9.99"
                      className="w-24 px-3 py-2 rounded-lg bg-gray-600 border border-gray-500 text-white text-sm text-center outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Modal */}
      {showProductModal && (
        <>
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" onClick={() => setShowProductModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className={`w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-800 border border-gray-700'}`}>
              <div className="flex items-center justify-between px-6 py-5 border-b border-gray-700">
                <h2 className="text-white font-black text-lg">
                  {editingProduct ? t.editProduct : t.addProduct}
                </h2>
                <button onClick={() => setShowProductModal(false)} className="w-8 h-8 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 flex items-center justify-center">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {/* Image Preview */}
                <div className="relative w-full h-40 rounded-2xl overflow-hidden bg-gray-700">
                  <img src={productForm.images?.[0]} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-xs mb-1">{language === 'en' ? 'Image URL' : 'رابط الصورة'}</label>
                  <input
                    value={productForm.images?.[0] || ''}
                    onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                    className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: language === 'en' ? 'Name (EN)' : 'الاسم (EN)', key: 'name', value: productForm.name },
                    { label: language === 'en' ? 'Name (AR)' : 'الاسم (AR)', key: 'nameAr', value: productForm.nameAr },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-gray-300 text-xs mb-1">{field.label}</label>
                      <input
                        value={field.value || ''}
                        onChange={(e) => setProductForm({ ...productForm, [field.key]: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">{language === 'en' ? 'Description (EN)' : 'الوصف (EN)'}</label>
                    <textarea
                      value={productForm.description || ''}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">{language === 'en' ? 'Description (AR)' : 'الوصف (AR)'}</label>
                    <textarea
                      value={productForm.descriptionAr || ''}
                      onChange={(e) => setProductForm({ ...productForm, descriptionAr: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: t.price, key: 'price', value: productForm.price, type: 'number' },
                    { label: language === 'en' ? 'Original Price' : 'السعر الأصلي', key: 'originalPrice', value: productForm.originalPrice, type: 'number' },
                    { label: t.stock, key: 'stock', value: productForm.stock, type: 'number' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-gray-300 text-xs mb-1">{field.label}</label>
                      <input
                        type={field.type}
                        value={field.value || 0}
                        onChange={(e) => setProductForm({ ...productForm, [field.key]: parseFloat(e.target.value) || 0 })}
                        className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">{t.category}</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => {
                        const catMap: Record<string, string> = { Electronics: 'إلكترونيات', Fashion: 'أزياء', Sports: 'رياضة', Home: 'منزل', Beauty: 'جمال' };
                        setProductForm({ ...productForm, category: e.target.value, categoryAr: catMap[e.target.value] || e.target.value });
                      }}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500"
                    >
                      {['Electronics', 'Fashion', 'Sports', 'Home', 'Beauty'].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-xs mb-1">{language === 'en' ? 'Badge' : 'الشارة'}</label>
                    <input
                      value={productForm.badge || ''}
                      onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                      placeholder="New, Sale, Hot Deal..."
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-700 border border-gray-600 text-white text-sm outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={productForm.featured || false}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="w-4 h-4 accent-purple-600"
                  />
                  <label htmlFor="featured" className="text-gray-300 text-sm">
                    {language === 'en' ? 'Featured Product' : 'منتج مميز'}
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={handleSaveProduct}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-sm hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    {t.save}
                  </button>
                  <button
                    onClick={() => setShowProductModal(false)}
                    className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-300 hover:bg-gray-700 font-bold text-sm transition-all"
                  >
                    {t.cancel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <>
          <div className="fixed inset-0 bg-black/70 z-50" onClick={() => setDeleteConfirm(null)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl">
              <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-white font-black text-lg mb-2">{language === 'en' ? 'Delete Product?' : 'حذف المنتج؟'}</h3>
              <p className="text-gray-400 text-sm mb-5">{language === 'en' ? 'This action cannot be undone.' : 'لا يمكن التراجع عن هذا الإجراء.'}</p>
              <div className="flex gap-3">
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-sm hover:bg-red-700 transition-all">
                  {t.delete}
                </button>
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl border border-gray-600 text-gray-300 font-bold text-sm hover:bg-gray-700 transition-all">
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
