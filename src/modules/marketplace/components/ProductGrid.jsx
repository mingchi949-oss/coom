import { PackageSearch } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ProductCard } from './ProductCard';

export function ProductGrid() {
  const { filteredProducts, viewMode, resetFilters } = useMarketplace();

  if (filteredProducts.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-10 sm:p-14 text-center shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
          <PackageSearch className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">No matching products found</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-5">
          Try adjusting your search keywords, switching categories, or expanding your price range.
        </p>
        <button
          type="button"
          onClick={resetFilters}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div
      className={
        viewMode === 'grid'
          ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5'
          : 'flex flex-col gap-4'
      }
    >
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </div>
  );
}
