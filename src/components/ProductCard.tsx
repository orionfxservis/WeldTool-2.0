import { ArrowRight, Check, GitCompareArrows, Plus } from 'lucide-react';
import type { Product } from '../types';
import { AlloyImage } from './AlloyImage';

interface ProductCardProps {
  product: Product;
  isCompared: boolean;
  isInQuote: boolean;
  onView: (product: Product) => void;
  onToggleCompare: (productId: string) => void;
  onAddToQuote: (product: Product) => void;
}

export function ProductCard({
  product,
  isCompared,
  isInQuote,
  onView,
  onToggleCompare,
  onAddToQuote,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">
      <button
        type="button"
        onClick={() => onView(product)}
        className="block w-full text-left focus-visible:outline-offset-[-2px]"
        aria-label={`View details for ${product.name}`}
      >
        <AlloyImage
          src={product.image}
          alt={product.imageAlt}
          aspect="4/3"
          tone={product.imageTone}
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1.5 flex items-center gap-2 text-[12px] text-[#526477]">
          <span className="font-mono font-medium text-[#244B68] tabular-nums">
            {product.code}
          </span>
          <span aria-hidden="true">·</span>
          <span>{product.categoryLabel}</span>
        </div>

        <h3 className="text-[17px] font-semibold leading-snug text-[#10243A] mb-1.5">
          <button
            type="button"
            onClick={() => onView(product)}
            className="text-left hover:text-[#244B68] transition-colors"
          >
            {product.name}
          </button>
        </h3>

        <p className="text-[12px] font-mono text-[#526477] mb-3 tabular-nums">
          {product.specification}
        </p>

        <p className="text-[14px] leading-relaxed text-[#526477] line-clamp-2 mb-5">
          {product.summary}
        </p>

        <div className="mt-auto pt-4 border-t border-[#DCE4EB] flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[12px] text-[#526477]">
            <span className="truncate">
              Diameters: {product.diameters.slice(0, 3).join(', ')}
              {product.diameters.length > 3 ? '…' : ''}
            </span>
            <button
              type="button"
              onClick={() => onView(product)}
              className="inline-flex items-center gap-1 font-medium text-[#244B68] hover:text-[#10243A] whitespace-nowrap shrink-0 ml-2"
            >
              Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAddToQuote(product)}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                isInQuote
                  ? 'bg-[#244B68] text-white hover:bg-[#1B3B52]'
                  : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white'
              }`}
            >
              {isInQuote ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Added to Quote
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Add to Quote
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              aria-pressed={isCompared}
              aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
              title={isCompared ? 'In comparison' : 'Compare alloy'}
              className={`inline-flex items-center justify-center rounded-md border px-2.5 py-2 text-[13px] font-medium transition-colors shrink-0 ${
                isCompared
                  ? 'border-[#10243A] bg-[#10243A] text-white'
                  : 'border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]'
              }`}
            >
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
