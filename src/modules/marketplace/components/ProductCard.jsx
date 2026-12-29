import { useState } from 'react';
import { Heart, ShoppingCart, Star, Eye, PackageCheck, AlertCircle } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export function ProductCard({ product, viewMode = 'grid' }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useMarketplace();
  const [imgError, setImgError] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const isList = viewMode === 'list';

  return (
    <article
      className={`group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-200 transition-all duration-200 overflow-hidden flex ${
        isList ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      {/* Image Container */}
      <div
        className={`relative bg-slate-100 overflow-hidden shrink-0 cursor-pointer ${
          isList ? 'w-full sm:w-52 md:w-60 aspect-[4/3] sm:aspect-auto sm:h-auto' : 'aspect-[4/3]'
        }`}
        onClick={() => setQuickViewProduct(product)}
      >
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center">
            <PackageCheck className="w-8 h-8 mb-1.5 opacity-60" />
            <span className="text-xs font-medium">{product.brand}</span>
          </div>
        )}

        {/* Top-left Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded-lg bg-rose-500 text-white text-[11px] font-bold shadow-xs">
              -{discountPercent}%
            </span>
          )}
          {product.badge && (
            <span
              className={`px-2 py-0.5 rounded-lg text-[11px] font-semibold shadow-xs ${
                isOutOfStock
                  ? 'bg-slate-800 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Top-right Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all cursor-pointer ${
            wishlisted
              ? 'bg-rose-50 text-rose-500'
              : 'bg-white/90 text-slate-500 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Quick View Hover Pill */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hidden sm:flex justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 hover:bg-slate-900 text-white text-xs font-medium backdrop-blur-xs shadow-sm cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          {/* Brand + Stock */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 truncate">
              {product.brand}
            </span>
            {isOutOfStock ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 shrink-0">
                <AlertCircle className="w-3 h-3" />
                Out of stock
              </span>
            ) : isLowStock ? (
              <span className="text-[11px] font-semibold text-amber-600 shrink-0">
                Only {product.stock} left
              </span>
            ) : (
              <span className="text-[11px] font-medium text-slate-400 shrink-0">In stock</span>
            )}
          </div>

          {/* Product Name */}
          <h3
            onClick={() => setQuickViewProduct(product)}
            className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 hover:text-emerald-700 cursor-pointer transition-colors"
          >
            {product.name}
          </h3>

          {/* List View Description */}
          {isList && (
            <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 pt-0.5">
              {product.description}
            </p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1.5 pt-0.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span className="text-xs font-bold text-slate-800 ml-0.5">{product.rating}</span>
            </div>
            <span className="text-xs text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Price + Add to Cart */}
        <div
          className={`pt-2 border-t border-slate-100 flex items-center justify-between gap-2 ${
            isList ? 'sm:pt-3' : ''
          }`}
        >
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-base sm:text-lg font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(product, 1)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white shadow-xs cursor-pointer'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>{isOutOfStock ? 'Sold Out' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
