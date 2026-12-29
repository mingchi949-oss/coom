import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';

const MarketplaceContext = createContext(null);

const CART_STORAGE_KEY = 'verve_marketplace_cart_v1';
const WISHLIST_STORAGE_KEY = 'verve_marketplace_wishlist_v1';

export const MAX_PRICE_LIMIT = 1500;

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function MarketplaceProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [sortBy, setSortBy] = useState('popularity');
  const [priceRange, setPriceRange] = useState([0, MAX_PRICE_LIMIT]);
  const [viewMode, setViewMode] = useState('grid');
  const [wishlistOnly, setWishlistOnly] = useState(false);

  const [cart, setCart] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_STORAGE_KEY, []));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const selectCategory = useCallback((categoryId, subcategoryId = null) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory(subcategoryId);
    setWishlistOnly(false);
  }, []);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSubcategory(null);
    setSortBy('popularity');
    setPriceRange([0, MAX_PRICE_LIMIT]);
    setWishlistOnly(false);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      const id = typeof product === 'string' ? product : product.id;
      const name = typeof product === 'string' ? 'Item' : product.name;
      setWishlist((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          showToast(`Removed "${name}" from wishlist`, 'info');
          return prev.filter((itemId) => itemId !== id);
        }
        showToast(`Saved "${name}" to wishlist`, 'success');
        return [...prev, id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const addToCart = useCallback(
    (product, quantity = 1) => {
      if (!product || product.stock <= 0) {
        showToast('This item is currently out of stock', 'error');
        return;
      }

      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          const nextQty = Math.min(product.stock, existing.quantity + quantity);
          if (nextQty === existing.quantity) {
            showToast(`Maximum available stock (${product.stock}) reached`, 'info');
            return prev;
          }
          showToast(`Updated "${product.name}" quantity (${nextQty})`, 'success');
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        const safeQty = Math.min(product.stock, Math.max(1, quantity));
        showToast(`Added "${product.name}" to cart`, 'success');
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image,
            stock: product.stock,
            quantity: safeQty,
          },
        ];
      });
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, nextQuantity) => {
    setCart((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((item) => item.id !== productId);
      }
      return prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.min(item.stock, nextQuantity) }
          : item
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => {
        const target = prev.find((item) => item.id === productId);
        if (target) {
          showToast(`Removed "${target.name}" from cart`, 'info');
        }
        return prev.filter((item) => item.id !== productId);
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSummary = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // 10% automatic order discount on orders $150+
    const discount = subtotal >= 150 ? Number((subtotal * 0.1).toFixed(2)) : 0;
    const afterDiscount = subtotal - discount;
    const shippingFee = subtotal === 0 ? 0 : afterDiscount >= 100 ? 0 : 9.99;
    const finalTotal = Number((afterDiscount + shippingFee).toFixed(2));
    return {
      subtotal: Number(subtotal.toFixed(2)),
      discount,
      shippingFee,
      finalTotal,
    };
  }, [cart]);

  const categoryCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    for (const cat of CATEGORIES) {
      if (cat.id !== 'all') {
        counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
      }
      for (const sub of cat.subcategories) {
        counts[`${cat.id}:${sub.id}`] = PRODUCTS.filter(
          (p) => p.category === cat.id && p.subcategory === sub.id
        ).length;
      }
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedSubcategory && product.subcategory !== selectedSubcategory) {
        return false;
      }
      if (wishlistOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }
      if (query) {
        const haystack = `${product.name} ${product.brand} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'popularity':
      default:
        sorted.sort((a, b) => b.popularity - a.popularity);
        break;
    }
    return sorted;
  }, [searchQuery, selectedCategory, selectedSubcategory, wishlistOnly, wishlist, priceRange, sortBy]);

  const placeDemoOrder = useCallback(
    (customerDetails) => {
      const orderId = `ORD-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now()
        .toString()
        .slice(-4)}`;
      const summarySnapshot = { ...cartSummary };
      const itemsCount = cartItemCount;

      setOrderSuccess({
        orderId,
        customerName: customerDetails.name,
        email: customerDetails.email,
        address: `${customerDetails.address}, ${customerDetails.city}, ${customerDetails.province}`,
        paymentMethod: customerDetails.paymentMethod,
        itemsCount,
        summary: summarySnapshot,
        placedAt: new Date().toLocaleString(),
      });

      setCart([]);
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
    },
    [cartSummary, cartItemCount]
  );

  const value = {
    categories: CATEGORIES,
    categoryCounts,
    products: PRODUCTS,
    filteredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    selectedSubcategory,
    selectCategory,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    viewMode,
    setViewMode,
    wishlistOnly,
    setWishlistOnly,
    resetFilters,
    wishlist,
    toggleWishlist,
    isWishlisted,
    cart,
    cartItemCount,
    cartSummary,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    quickViewProduct,
    setQuickViewProduct,
    orderSuccess,
    setOrderSuccess,
    placeDemoOrder,
    toasts,
    showToast,
    dismissToast,
  };

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return ctx;
}
