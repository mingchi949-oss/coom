import { CheckCircle2, Package, ArrowLeft } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export function OrderSuccess() {
  const { orderSuccess, setOrderSuccess } = useMarketplace();

  if (!orderSuccess) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Order Confirmation"
        className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center mp-modal-in"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-wide uppercase mb-2">
          Order Confirmed (Demo)
        </span>

        <h2 className="text-2xl font-bold text-slate-900 mb-1.5">
          Thank you, {orderSuccess.customerName}!
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Your demo order has been placed successfully. Confirmation details have been
          prepared for <span className="font-medium text-slate-700">{orderSuccess.email}</span>.
        </p>

        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 text-left space-y-2.5 text-sm mb-6">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
            <span className="text-slate-500 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-emerald-600" />
              Order ID
            </span>
            <span className="font-mono font-bold text-slate-900">{orderSuccess.orderId}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Items</span>
            <span className="font-medium text-slate-900">{orderSuccess.itemsCount}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Payment Method</span>
            <span className="font-medium text-slate-900">{orderSuccess.paymentMethod}</span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-slate-500 shrink-0">Ship To</span>
            <span className="font-medium text-slate-900 text-right">{orderSuccess.address}</span>
          </div>

          <div className="flex justify-between pt-2.5 border-t border-slate-200">
            <span className="font-bold text-slate-900">Total Paid (Demo)</span>
            <span className="font-bold text-emerald-700 text-base">
              ${orderSuccess.summary.finalTotal.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOrderSuccess(null)}
          className="w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Product Browsing
        </button>
      </div>
    </div>
  );
}
