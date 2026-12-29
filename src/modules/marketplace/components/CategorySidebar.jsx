import { useState } from 'react';
import {
  LayoutGrid,
  Cpu,
  Shirt,
  Sofa,
  Sparkles,
  Dumbbell,
  Gamepad2,
  BookOpen,
  ChevronDown,
  ChevronRight,
  X,
  SlidersHorizontal,
  Mail,
} from 'lucide-react';
import { useMarketplace, MAX_PRICE_LIMIT } from '../context/MarketplaceContext';

const ICON_MAP = {
  LayoutGrid,
  Cpu,
  Shirt,
  Sofa,
  Sparkles,
  Dumbbell,
  Gamepad2,
  BookOpen,
};

const PRICE_PRESETS = [
  { label: 'All Prices', range: [0, MAX_PRICE_LIMIT] },
  { label: 'Under $75', range: [0, 75] },
  { label: '$75 – $200', range: [75, 200] },
  { label: '$200 – $500', range: [200, 500] },
  { label: '$500+', range: [500, MAX_PRICE_LIMIT] },
];

function SidebarContent({ onSelectDone, onOpenContact }) {
  const {
    categories,
    categoryCounts,
    selectedCategory,
    selectedSubcategory,
    selectCategory,
    priceRange,
    setPriceRange,
    resetFilters,
  } = useMarketplace();

  const [expandedCategories, setExpandedCategories] = useState(() => ({
    electronics: true,
    fashion: false,
    'home-living': false,
    'beauty-care': false,
    'sports-outdoors': false,
    gaming: false,
    'books-stationery': false,
  }));

  const toggleExpand = (catId, e) => {
    e.stopPropagation();
    setExpandedCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const handleCategoryClick = (catId) => {
    selectCategory(catId, null);
    if (catId !== 'all') {
      setExpandedCategories((prev) => ({ ...prev, [catId]: true }));
    }
    onSelectDone?.();
  };

  const handleSubcategoryClick = (catId, subId) => {
    selectCategory(catId, subId);
    onSelectDone?.();
  };

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Categories
          </h2>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => {
                selectCategory('all', null);
                onSelectDone?.();
              }}
              className="text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <nav className="space-y-1" aria-label="Product categories">
          {categories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || LayoutGrid;
            const isSelected = selectedCategory === cat.id && !selectedSubcategory;
            const isParentActive = selectedCategory === cat.id;
            const hasSub = cat.subcategories && cat.subcategories.length > 0;
            const isExpanded = !!expandedCategories[cat.id];
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <div key={cat.id}>
                <div
                  className={`flex items-center justify-between rounded-xl transition-colors ${
                    isSelected
                      ? 'bg-emerald-50 text-emerald-700'
                      : isParentActive
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    className="flex-1 flex items-center gap-2.5 px-3 py-2.5 text-left text-sm font-medium cursor-pointer"
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isParentActive ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                    <span className="truncate">{cat.name}</span>
                  </button>

                  <div className="flex items-center gap-1 pr-2">
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${
                        isSelected
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {count}
                    </span>

                    {hasSub && (
                      <button
                        type="button"
                        onClick={(e) => toggleExpand(cat.id, e)}
                        className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
                        aria-label={`Toggle ${cat.name} subcategories`}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Expandable Subcategories */}
                {hasSub && isExpanded && (
                  <div className="mt-1 ml-5 pl-3 border-l border-slate-200 space-y-0.5">
                    {cat.subcategories.map((sub) => {
                      const isSubSelected =
                        selectedCategory === cat.id && selectedSubcategory === sub.id;
                      const subCount = categoryCounts[`${cat.id}:${sub.id}`] ?? 0;

                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSubcategoryClick(cat.id, sub.id)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                            isSubSelected
                              ? 'bg-emerald-50 text-emerald-700 font-semibold'
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <span className="text-[11px] text-slate-400 ml-2">{subCount}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Price Range Filter */}
      <div className="pt-5 border-t border-slate-200">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Price Range
          </h2>
          <span className="text-xs font-semibold text-emerald-700">
            ${priceRange[0]} – ${priceRange[1]}
          </span>
        </div>

        <div className="px-1 space-y-3">
          <div>
            <label className="block text-[11px] text-slate-500 mb-1">
              Max Price: <strong className="text-slate-800">${priceRange[1]}</strong>
            </label>
            <input
              type="range"
              min={0}
              max={MAX_PRICE_LIMIT}
              step={25}
              value={priceRange[1]}
              onChange={(e) => {
                const nextMax = Number(e.target.value);
                setPriceRange(([min]) => [Math.min(min, nextMax), nextMax]);
              }}
              aria-label="Maximum price"
              className="w-full mp-range-input"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRICE_PRESETS.map((preset) => {
              const active =
                priceRange[0] === preset.range[0] && priceRange[1] === preset.range[1];
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPriceRange(preset.range)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reset All & Contact */}
      <div className="pt-4 border-t border-slate-200 space-y-2">
        <button
          type="button"
          onClick={() => {
            resetFilters();
            onSelectDone?.();
          }}
          className="w-full py-2 px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
        >
          Reset All Filters
        </button>

        {onOpenContact && (
          <button
            type="button"
            onClick={() => {
              onOpenContact();
              onSelectDone?.();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Us</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function CategorySidebar({ onOpenContact }) {
  const { isMobileSidebarOpen, setIsMobileSidebarOpen } = useMarketplace();

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-22 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 max-h-[calc(100vh-6.5rem)] overflow-y-auto marketplace-scroll">
          <SidebarContent onOpenContact={onOpenContact} />
        </div>
      </aside>

      {/* Mobile / Tablet Collapsible Drawer */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl p-5 overflow-y-auto marketplace-scroll mp-slide-left z-10">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
              <span className="text-base font-bold text-slate-900">Browse & Filter</span>
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent onOpenContact={onOpenContact} onSelectDone={() => setIsMobileSidebarOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
