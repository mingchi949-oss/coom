import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { MarketplaceNavbar } from './components/MarketplaceNavbar';
import { CategorySidebar } from './components/CategorySidebar';
import { ProductFilters } from './components/ProductFilters';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccess } from './components/OrderSuccess';
import './marketplace.css';

function ToastContainer() {
  const { toasts, dismissToast } = useMarketplace();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] sm:w-auto pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertTriangle
            : toast.type === 'info'
              ? Info
              : CheckCircle2;
        const colorClasses =
          toast.type === 'error'
            ? 'bg-rose-950 text-white border-rose-800'
            : toast.type === 'info'
              ? 'bg-slate-900 text-white border-slate-700'
              : 'bg-emerald-950 text-white border-emerald-800';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium mp-toast-in ${colorClasses}`}
          >
            <Icon className="w-4 h-4 shrink-0 text-emerald-400" />
            <span className="flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-0.5 text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function MarketplaceShell({ onOpenContact }) {
  return (
    <div className="marketplace-scope">
      <MarketplaceNavbar />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <CategorySidebar onOpenContact={onOpenContact} />

          <section className="flex-1 min-w-0 w-full">
            <ProductFilters />
            <ProductGrid />
          </section>
        </div>
      </main>

      <ProductDetailModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderSuccess />
      <ToastContainer />
    </div>
  );
}

export function MarketplacePage({ onOpenContact }) {
  return (
    <MarketplaceProvider>
      <MarketplaceShell onOpenContact={onOpenContact} />
    </MarketplaceProvider>
  );
}

export default MarketplacePage;
