import { Search, Heart, ShoppingCart, User, Menu, X, Store } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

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

  return (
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

          {/* Visual-only User Icon (no profile page) */}
          <div
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-600"
            title="Guest Shopper"
            aria-label="User account icon"
          >
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
