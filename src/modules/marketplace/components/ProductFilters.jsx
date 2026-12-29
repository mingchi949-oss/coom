import { LayoutGrid, List, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useMarketplace, MAX_PRICE_LIMIT } from '../context/MarketplaceContext';

const SORT_OPTIONS = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'rating', label: 'Highest Rated' },
];

export function ProductFilters() {
  const {
    categories,
    selectedCategory,
    selectedSubcategory,
    selectCategory,
    searchQuery,
    setSearchQuery,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    wishlistOnly,
    setWishlistOnly,
    filteredProducts,
    resetFilters,
    setIsMobileSidebarOpen,
  } = useMarketplace();

  const currentCat = categories.find((c) => c.id === selectedCategory);
  const currentSub = currentCat?.subcategories?.find((s) => s.id === selectedSubcategory);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    !!selectedSubcategory ||
    !!searchQuery.trim() ||
    wishlistOnly ||
    priceRange[0] > 0 ||
    priceRange[1] < MAX_PRICE_LIMIT;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 mb-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Heading + Count + Mobile Filter Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileSidebarOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-600" />
            Filters
          </button>

          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
              {wishlistOnly
                ? 'Saved Wishlist'
                : currentSub
                  ? currentSub.name
                  : currentCat?.name || 'All Products'}
            </h1>
            <p className="text-xs text-slate-500">
              Showing <span className="font-semibold text-slate-700">{filteredProducts.length}</span>{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>
        </div>

        {/* Right: Sort & Grid/List Toggle */}
        <div className="flex items-center gap-2.5 ml-auto">
          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 absolute left-3 pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="pl-8 pr-7 py-2 text-xs sm:text-sm font-medium bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div
            className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="Grid view"
              aria-label="Grid view"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-emerald-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              title="List view"
              aria-label="List view"
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-emerald-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
            Active:
          </span>

          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => selectCategory('all', null)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 cursor-pointer"
            >
              {currentCat?.name}
              <X className="w-3 h-3" />
            </button>
          )}

          {selectedSubcategory && currentSub && (
            <button
              type="button"
              onClick={() => selectCategory(selectedCategory, null)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 cursor-pointer"
            >
              {currentSub.name}
              <X className="w-3 h-3" />
            </button>
          )}

          {(priceRange[0] > 0 || priceRange[1] < MAX_PRICE_LIMIT) && (
            <button
              type="button"
              onClick={() => setPriceRange([0, MAX_PRICE_LIMIT])}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200 cursor-pointer"
            >
              ${priceRange[0]} – ${priceRange[1]}
              <X className="w-3 h-3" />
            </button>
          )}

          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium hover:bg-slate-200 cursor-pointer"
            >
              &ldquo;{searchQuery.trim()}&rdquo;
              <X className="w-3 h-3" />
            </button>
          )}

          {wishlistOnly && (
            <button
              type="button"
              onClick={() => setWishlistOnly(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 cursor-pointer"
            >
              Wishlist Only
              <X className="w-3 h-3" />
            </button>
          )}

          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-slate-500 hover:text-emerald-600 ml-auto cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
