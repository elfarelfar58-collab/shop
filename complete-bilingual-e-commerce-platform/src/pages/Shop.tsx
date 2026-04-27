import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, Search, X, Grid3X3, List } from 'lucide-react';
import { useStore, Product } from '../store/useStore';
import { translations } from '../i18n/translations';
import ProductCard from '../components/ProductCard';

interface ShopProps {
  setCurrentPage: (page: string) => void;
  setSelectedProduct: (p: Product) => void;
}

export default function Shop({ setCurrentPage, setSelectedProduct }: ShopProps) {
  const { isDarkMode, language, products, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useStore();
  const t = translations[language];
  const isRTL = language === 'ar';
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { en: 'All', ar: 'الكل' },
    { en: 'Electronics', ar: 'إلكترونيات' },
    { en: 'Fashion', ar: 'أزياء' },
    { en: 'Sports', ar: 'رياضة' },
    { en: 'Home', ar: 'منزل' },
    { en: 'Beauty', ar: 'جمال' },
  ];

  let filtered = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.nameAr.includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  if (sortBy === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'newest') filtered = [...filtered].sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0));

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      style={{ fontFamily: isRTL ? 'Cairo, sans-serif' : 'Inter, sans-serif' }}
      className={`min-h-screen pt-24 pb-16 ${isDarkMode ? 'bg-gray-950' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl sm:text-4xl font-black mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {t.allProducts}
          </h1>
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {language === 'en' ? `Showing ${filtered.length} products` : `عرض ${filtered.length} منتج`}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 flex-shrink-0`}>
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`lg:hidden w-full flex items-center justify-between px-4 py-3 rounded-xl mb-4 font-semibold text-sm transition-all ${
                isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                {language === 'en' ? 'Filters' : 'التصفية'}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              {/* Search */}
              <div className={`p-5 rounded-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
                <h3 className={`font-bold mb-3 text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'en' ? 'Search' : 'بحث'}
                </h3>
                <div className="relative">
                  <Search className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 ${isRTL ? 'right-3' : 'left-3'} ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.search}
                    className={`w-full ${isRTL ? 'pr-9 pl-9' : 'pl-9 pr-9'} py-2.5 rounded-xl text-sm border outline-none transition-all ${
                      isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
                        : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-400'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-3' : 'right-3'}`}
                    >
                      <X className="w-4 h-4 text-gray-400 hover:text-red-400" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div className={`p-5 rounded-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
                <h3 className={`font-bold mb-3 text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {t.allCategories}
                </h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.en}
                      onClick={() => setSelectedCategory(cat.en)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        selectedCategory === cat.en
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30'
                          : isDarkMode
                            ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span>{language === 'ar' ? cat.ar : cat.en}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        selectedCategory === cat.en
                          ? 'bg-white/20 text-white'
                          : isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {cat.en === 'All' ? products.length : products.filter(p => p.category === cat.en).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className={`p-5 rounded-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
                <h3 className={`font-bold mb-3 text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'en' ? 'Price Range' : 'نطاق السعر'}
                </h3>
                <div className="space-y-3">
                  <div className={`flex justify-between text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-purple-600"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Sort & View Controls */}
            <div className={`flex flex-wrap items-center justify-between gap-4 mb-6 p-4 rounded-2xl ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100 shadow-sm'}`}>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {language === 'en' ? 'Sort by:' : 'ترتيب حسب:'}
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium border outline-none transition-all ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-purple-500'
                      : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-purple-400'
                  }`}
                >
                  <option value="default">{language === 'en' ? 'Default' : 'الافتراضي'}</option>
                  <option value="price-low">{language === 'en' ? 'Price: Low to High' : 'السعر: من الأقل'}</option>
                  <option value="price-high">{language === 'en' ? 'Price: High to Low' : 'السعر: من الأعلى'}</option>
                  <option value="rating">{language === 'en' ? 'Best Rating' : 'أعلى تقييم'}</option>
                  <option value="newest">{language === 'en' ? 'Newest First' : 'الأحدث أولاً'}</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                    viewMode === 'grid'
                      ? 'bg-purple-600 text-white'
                      : isDarkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                    viewMode === 'list'
                      ? 'bg-purple-600 text-white'
                      : isDarkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Products Grid */}
            {filtered.length === 0 ? (
              <div className={`text-center py-20 rounded-2xl ${isDarkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
                <div className="text-6xl mb-4">🔍</div>
                <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {language === 'en' ? 'No products found' : 'لا توجد منتجات'}
                </h3>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {language === 'en' ? 'Try adjusting your filters or search query' : 'جرب تعديل الفلاتر أو كلمة البحث'}
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-sm hover:bg-purple-700 transition-colors"
                >
                  {language === 'en' ? 'Clear Filters' : 'مسح الفلاتر'}
                </button>
              </div>
            ) : (
              <div className={`grid gap-5 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {filtered.map((product) => (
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
      </div>
    </div>
  );
}
