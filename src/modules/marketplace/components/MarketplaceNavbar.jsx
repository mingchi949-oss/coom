import { useState } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X, Store, LogOut } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CardDemo } from '@/components/CardDemo';

export function MarketplaceNavbar() {
  const {
    searchQuery,
    setSearchQuery,
    wishlist,
    wishlistOnly,
    setWishlistOnly,
    cartItemCount,
    setIsCartOpen,
    setIsMobileSidebarOpen,
    resetFilters,
  } = useMarketplace();

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('vervemart_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem('vervemart_user', JSON.stringify(userData));
    } catch {
      // ignore storage errors
    }
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('vervemart_user');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Mobile menu toggle + Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Open categories"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-700 transition-colors">
              <Store className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-slate-900">
                Verve<span className="text-emerald-600">Mart</span>
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                Marketplace
              </span>
            </div>
          </button>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, brands, or keywords..."
              aria-label="Search products"
              className="w-full pl-10 pr-9 py-2 text-sm bg-slate-100 border border-transparent rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Wishlist, Cart, Visual User Icon */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setWishlistOnly((prev) => !prev)}
            title={wishlistOnly ? 'Show all products' : 'Filter by wishlist'}
            aria-label="Toggle wishlist filter"
            className={`relative p-2.5 rounded-xl border transition-all cursor-pointer ${
              wishlistOnly
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-5 h-5 ${wishlistOnly ? 'fill-rose-500 text-rose-500' : ''}`} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-rose-500 text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative flex items-center gap-2 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm shadow-sm transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="hidden sm:inline">Cart</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-emerald-700 text-xs font-bold flex items-center justify-center">
              {cartItemCount}
            </span>
          </button>

          {/* User Account / Login Button */}
          {user ? (
            <div className="flex items-center gap-2">
              <div
                className="hidden md:flex items-center gap-2 px-3 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium"
                title={user.email}
              >
                <User className="w-4 h-4 text-emerald-600" />
                <span className="max-w-[140px] truncate">{user.email}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Log out"
                aria-label="Log out"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-600 hover:text-rose-600 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsLoginOpen(true)}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Login"
              aria-label="Open login"
            >
              <User className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </header>

    {isLoginOpen && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        onClick={() => setIsLoginOpen(false)}
      >
        <div
          className="relative w-full max-w-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setIsLoginOpen(false)}
            aria-label="Close login modal"
            className="absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 shadow-sm flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <CardDemo
            onLoginSuccess={handleLoginSuccess}
            onClose={() => setIsLoginOpen(false)}
          />
        </div>
      </div>
    )}
    </>
  );
}
