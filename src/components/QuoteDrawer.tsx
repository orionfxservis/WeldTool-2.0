import { ArrowRight, Minus, Plus, Trash2, X } from 'lucide-react';
import type { QuoteItem } from '../types';

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, diameter: string, form: string, delta: number) => void;
  onRemove: (productId: string, diameter: string, form: string) => void;
  onClear: () => void;
  onProceedToQuote: () => void;
  onBrowseProducts: () => void;
}

export function QuoteDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
  onProceedToQuote,
  onBrowseProducts,
}: QuoteDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1929]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      <button
        type="button"
        className="flex-1 cursor-default"
        onClick={onClose}
        aria-label="Close quotation list"
      />
      <aside className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DCE4EB] bg-[#10243A] px-6 py-4 text-white">
          <div>
            <h2 id="quote-drawer-title" className="text-[17px] font-semibold">
              Quotation List
            </h2>
            <p className="text-[12px] text-slate-300 tabular-nums">
              {items.length} {items.length === 1 ? 'line item' : 'line items'} · Demo RFQ cart
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white"
            aria-label="Close quotation drawer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[16px] font-semibold text-[#10243A] mb-2">
                Your quotation list is empty
              </p>
              <p className="text-[14px] text-[#526477] mb-6 max-w-xs mx-auto">
                Add specialty welding alloys from the catalogue to request pricing,
                diameters, and documentation packages.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseProducts();
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1B3B52]"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#DCE4EB]">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.diameter}-${item.form}`}
                  className="py-4 first:pt-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[12px] text-[#244B68] tabular-nums">
                        {item.code}
                      </p>
                      <h3 className="text-[15px] font-semibold text-[#10243A] truncate">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[12px] text-[#526477]">
                        {item.form} · Dia. {item.diameter}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.productId, item.diameter, item.form)}
                      className="rounded p-1.5 text-[#526477] hover:bg-[#F3F6F8] hover:text-red-700"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-md border border-[#DCE4EB]">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.productId, item.diameter, item.form, -5)
                        }
                        className="px-2.5 py-1.5 text-[#10243A] hover:bg-[#F3F6F8]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[68px] text-center text-[13px] font-semibold text-[#10243A] tabular-nums">
                        {item.quantity} {item.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQty(item.productId, item.diameter, item.form, 5)
                        }
                        className="px-2.5 py-1.5 text-[#10243A] hover:bg-[#F3F6F8]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-[12px] text-[#526477]">
                      Quoted on RFQ
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-5 space-y-3">
            <p className="text-[12px] text-[#526477]">
              Demo quotation list only. Live pricing and lead times are confirmed via
              formal RFQ review.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToQuote();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-3 text-[14px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
            >
              Complete Quote Request
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1.5 text-[13px] font-medium text-[#526477] hover:text-[#10243A]"
            >
              Clear Quotation List
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
