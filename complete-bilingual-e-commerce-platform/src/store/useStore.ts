import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  originalPrice?: number;
  category: string;
  categoryAr: string;
  images: string[];
  stock: number;
  rating: number;
  reviews: number;
  badge?: string;
  badgeAr?: string;
  featured: boolean;
  colors?: string[];
  sizes?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  joinDate: string;
  orders: number;
}

interface StoreState {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Language
  language: 'en' | 'ar';
  toggleLanguage: () => void;

  // Products
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Users
  users: User[];

  // UI
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isAdminLoggedIn: boolean;
  setAdminLoggedIn: (v: boolean) => void;

  // Notifications count
  getCartCount: () => number;
  getCartTotal: () => number;
}

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    nameAr: 'سماعات لاسلكية فاخرة',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    descriptionAr: 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء وعمر بطارية 30 ساعة.',
    price: 299,
    originalPrice: 399,
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop'],
    stock: 50,
    rating: 4.8,
    reviews: 234,
    badge: 'Best Seller',
    badgeAr: 'الأكثر مبيعاً',
    featured: true,
    colors: ['#000000', '#ffffff', '#1e40af'],
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    nameAr: 'ساعة ذكية برو',
    description: 'Advanced smartwatch with health monitoring, GPS, and 7-day battery life.',
    descriptionAr: 'ساعة ذكية متطورة مع مراقبة الصحة، GPS وعمر بطارية 7 أيام.',
    price: 449,
    originalPrice: 599,
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop'],
    stock: 30,
    rating: 4.9,
    reviews: 189,
    badge: 'New',
    badgeAr: 'جديد',
    featured: true,
    colors: ['#000000', '#6b7280', '#dc2626'],
  },
  {
    id: '3',
    name: 'Leather Handbag',
    nameAr: 'حقيبة يد جلدية',
    description: 'Genuine leather handbag with multiple compartments, perfect for everyday use.',
    descriptionAr: 'حقيبة يد من الجلد الأصلي مع حجيرات متعددة، مثالية للاستخدام اليومي.',
    price: 189,
    originalPrice: 250,
    category: 'Fashion',
    categoryAr: 'أزياء',
    images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop'],
    stock: 25,
    rating: 4.7,
    reviews: 145,
    featured: true,
    colors: ['#92400e', '#000000', '#be185d'],
  },
  {
    id: '4',
    name: 'Running Sneakers',
    nameAr: 'حذاء رياضي للجري',
    description: 'Lightweight and breathable running shoes with advanced cushioning technology.',
    descriptionAr: 'أحذية جري خفيفة وقابلة للتنفس مع تقنية تخميد متطورة.',
    price: 129,
    originalPrice: 180,
    category: 'Sports',
    categoryAr: 'رياضة',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop'],
    stock: 60,
    rating: 4.6,
    reviews: 312,
    badge: 'Sale',
    badgeAr: 'تخفيض',
    featured: false,
    colors: ['#000000', '#ffffff', '#dc2626'],
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
  },
  {
    id: '5',
    name: 'Scented Candle Set',
    nameAr: 'مجموعة شموع معطرة',
    description: 'Set of 3 luxury scented candles made from natural soy wax.',
    descriptionAr: 'مجموعة من 3 شموع فاخرة معطرة مصنوعة من شمع الصويا الطبيعي.',
    price: 59,
    originalPrice: 79,
    category: 'Home',
    categoryAr: 'منزل',
    images: ['https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600&auto=format&fit=crop'],
    stock: 100,
    rating: 4.5,
    reviews: 98,
    featured: false,
  },
  {
    id: '6',
    name: '4K OLED Smart TV 55"',
    nameAr: 'تلفزيون ذكي OLED 4K 55 بوصة',
    description: 'Ultra HD 4K OLED Smart TV with Dolby Vision and built-in streaming apps.',
    descriptionAr: 'تلفزيون ذكي OLED فائق الدقة 4K مع Dolby Vision وتطبيقات بث مدمجة.',
    price: 1299,
    originalPrice: 1799,
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    images: ['https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&auto=format&fit=crop'],
    stock: 15,
    rating: 4.9,
    reviews: 567,
    badge: 'Hot Deal',
    badgeAr: 'عرض ساخن',
    featured: true,
  },
  {
    id: '7',
    name: 'Professional Camera',
    nameAr: 'كاميرا احترافية',
    description: '24.2MP mirrorless camera with 4K video recording and advanced autofocus.',
    descriptionAr: 'كاميرا بدون مرآة 24.2 ميجابكسل مع تسجيل فيديو 4K وتركيز تلقائي متطور.',
    price: 1899,
    originalPrice: 2299,
    category: 'Electronics',
    categoryAr: 'إلكترونيات',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop'],
    stock: 10,
    rating: 4.8,
    reviews: 201,
    featured: true,
  },
  {
    id: '8',
    name: 'Yoga Mat Premium',
    nameAr: 'حصيرة يوغا فاخرة',
    description: 'Non-slip professional yoga mat with alignment lines and carrying strap.',
    descriptionAr: 'حصيرة يوغا احترافية مضادة للانزلاق مع خطوط محاذاة وحزام حمل.',
    price: 45,
    originalPrice: 65,
    category: 'Sports',
    categoryAr: 'رياضة',
    images: ['https://images.unsplash.com/photo-1601925228130-9cdf9cfe0dca?w=600&auto=format&fit=crop'],
    stock: 80,
    rating: 4.4,
    reviews: 156,
    featured: false,
    colors: ['#7c3aed', '#059669', '#0284c7'],
  },
  {
    id: '9',
    name: 'Luxury Perfume',
    nameAr: 'عطر فاخر',
    description: 'Oriental luxury perfume with notes of oud, rose, and amber. 100ml.',
    descriptionAr: 'عطر فاخر شرقي بنفحات العود والورد والعنبر. 100 مل.',
    price: 220,
    originalPrice: 280,
    category: 'Beauty',
    categoryAr: 'جمال',
    images: ['https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&auto=format&fit=crop'],
    stock: 40,
    rating: 4.9,
    reviews: 445,
    badge: 'Premium',
    badgeAr: 'مميز',
    featured: true,
  },
  {
    id: '10',
    name: 'Coffee Maker Machine',
    nameAr: 'ماكينة قهوة',
    description: 'Automatic espresso machine with milk frother and 15-bar pressure system.',
    descriptionAr: 'ماكينة إسبريسو تلقائية مع رغوة الحليب ونظام ضغط 15 بار.',
    price: 399,
    originalPrice: 499,
    category: 'Home',
    categoryAr: 'منزل',
    images: ['https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&auto=format&fit=crop'],
    stock: 20,
    rating: 4.7,
    reviews: 289,
    featured: false,
  },
  {
    id: '11',
    name: "Men's Formal Suit",
    nameAr: 'بدلة رجالية رسمية',
    description: 'Premium wool blend formal suit, tailored fit with modern cut.',
    descriptionAr: 'بدلة رسمية فاخرة من خليط الصوف، ملاءمة مخصصة بقطعة حديثة.',
    price: 349,
    originalPrice: 450,
    category: 'Fashion',
    categoryAr: 'أزياء',
    images: ['https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&auto=format&fit=crop'],
    stock: 15,
    rating: 4.6,
    reviews: 78,
    featured: false,
    colors: ['#1e293b', '#374151', '#7c2d12'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: '12',
    name: 'Skincare Gift Set',
    nameAr: 'مجموعة العناية بالبشرة',
    description: 'Complete skincare routine with cleanser, toner, serum and moisturizer.',
    descriptionAr: 'روتين كامل للعناية بالبشرة مع غسول ومحلول وسيروم ومرطب.',
    price: 149,
    originalPrice: 199,
    category: 'Beauty',
    categoryAr: 'جمال',
    images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&auto=format&fit=crop'],
    stock: 35,
    rating: 4.8,
    reviews: 334,
    badge: 'Popular',
    badgeAr: 'شائع',
    featured: true,
  },
];

const initialUsers: User[] = [
  { id: 'u1', name: 'Ahmed Al-Rashid', email: 'ahmed@example.com', role: 'customer', joinDate: '2024-01-15', orders: 5 },
  { id: 'u2', name: 'Sara Al-Mansour', email: 'sara@example.com', role: 'customer', joinDate: '2024-02-20', orders: 3 },
  { id: 'u3', name: 'Mohammed Hassan', email: 'mo@example.com', role: 'customer', joinDate: '2024-03-10', orders: 8 },
  { id: 'u4', name: 'Fatima Al-Zahra', email: 'fatima@example.com', role: 'customer', joinDate: '2024-01-05', orders: 2 },
  { id: 'u5', name: 'Khalid Ibrahim', email: 'khalid@example.com', role: 'customer', joinDate: '2024-04-22', orders: 11 },
];

const initialOrders: Order[] = [
  {
    id: 'ORD-001',
    items: [{ product: initialProducts[0], quantity: 1 }],
    total: 299,
    status: 'delivered',
    date: '2024-12-01',
    customer: { name: 'Ahmed Al-Rashid', email: 'ahmed@example.com', phone: '+966501234567', address: '123 King Fahd Road', city: 'Riyadh', country: 'Saudi Arabia' },
  },
  {
    id: 'ORD-002',
    items: [{ product: initialProducts[1], quantity: 1 }, { product: initialProducts[3], quantity: 2 }],
    total: 707,
    status: 'shipped',
    date: '2024-12-10',
    customer: { name: 'Sara Al-Mansour', email: 'sara@example.com', phone: '+966507654321', address: '456 Olaya Street', city: 'Jeddah', country: 'Saudi Arabia' },
  },
  {
    id: 'ORD-003',
    items: [{ product: initialProducts[5], quantity: 1 }],
    total: 1299,
    status: 'processing',
    date: '2024-12-15',
    customer: { name: 'Mohammed Hassan', email: 'mo@example.com', phone: '+966509876543', address: '789 Tahlia Street', city: 'Dammam', country: 'Saudi Arabia' },
  },
  {
    id: 'ORD-004',
    items: [{ product: initialProducts[8], quantity: 2 }],
    total: 440,
    status: 'pending',
    date: '2024-12-18',
    customer: { name: 'Fatima Al-Zahra', email: 'fatima@example.com', phone: '+966501112233', address: '321 Prince Sultan Road', city: 'Riyadh', country: 'Saudi Arabia' },
  },
  {
    id: 'ORD-005',
    items: [{ product: initialProducts[6], quantity: 1 }],
    total: 1899,
    status: 'delivered',
    date: '2024-11-28',
    customer: { name: 'Khalid Ibrahim', email: 'khalid@example.com', phone: '+966503344556', address: '654 Madinah Road', city: 'Mecca', country: 'Saudi Arabia' },
  },
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      isDarkMode: true,
      toggleDarkMode: () => set((s) => ({ isDarkMode: !s.isDarkMode })),

      language: 'en',
      toggleLanguage: () => set((s) => ({ language: s.language === 'en' ? 'ar' : 'en' })),

      products: initialProducts,
      setProducts: (products) => set({ products }),
      addProduct: (product) => set((s) => ({ products: [...s.products, product] })),
      updateProduct: (id, updated) =>
        set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, ...updated } : p)) })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),

      cart: [],
      addToCart: (product, color, size) =>
        set((s) => {
          const existing = s.cart.find(
            (item) => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
          );
          if (existing) {
            return {
              cart: s.cart.map((item) =>
                item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [...s.cart, { product, quantity: 1, selectedColor: color, selectedSize: size }] };
        }),
      removeFromCart: (productId) =>
        set((s) => ({ cart: s.cart.filter((item) => item.product.id !== productId) })),
      updateCartQuantity: (productId, quantity) =>
        set((s) => ({
          cart: quantity <= 0
            ? s.cart.filter((item) => item.product.id !== productId)
            : s.cart.map((item) => (item.product.id === productId ? { ...item, quantity } : item)),
        })),
      clearCart: () => set({ cart: [] }),

      wishlist: [],
      toggleWishlist: (productId) =>
        set((s) => ({
          wishlist: s.wishlist.includes(productId)
            ? s.wishlist.filter((id) => id !== productId)
            : [...s.wishlist, productId],
        })),

      orders: initialOrders,
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      updateOrderStatus: (orderId, status) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)) })),

      users: initialUsers,

      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),
      selectedCategory: 'All',
      setSelectedCategory: (cat) => set({ selectedCategory: cat }),
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isAdminLoggedIn: false,
      setAdminLoggedIn: (v) => set({ isAdminLoggedIn: v }),

      getCartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),
      getCartTotal: () => get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    { name: 'shoplux-store' }
  )
);
