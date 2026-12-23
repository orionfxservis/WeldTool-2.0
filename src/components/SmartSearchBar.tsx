import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Bot, Search, X } from 'lucide-react';
import { ALLOY_CATEGORIES } from '../data/catalog';
import type { AlloyCategoryId, Product } from '../types';
import { getAutocompleteSuggestions } from '../utils/productSearch';
import { AlloyImage } from './AlloyImage';

interface SmartSearchBarProps {
  value: string;
  onChange: (val: string) => void;
  selectedCategory: AlloyCategoryId | 'all';
  onCategoryChange: (cat: AlloyCategoryId | 'all') => void;
  onSubmitSearch: (query: string, category: AlloyCategoryId | 'all') => void;
  onSelectProduct: (product: Product) => void;
  onOpenAssistant: (prefillQuery?: string) => void;
  placeholder?: string;
  variant?: 'hero' | 'compact';
  id?: string;
}

const POPULAR_TERMS = [
  'Alloy 625',
  'AMS 4954',
  'Ti-6Al-4V',
  'BNi-2',
  'Inconel',
  'Micro-Wire',
  '316L',
];

export function SmartSearchBar({
  value,
  onChange,
  selectedCategory,
  onCategoryChange,
  onSubmitSearch,
  onSelectProduct,
  onOpenAssistant,
  placeholder = 'Search by alloy name, code, AWS/AMS spec, or application (e.g., Alloy 625, AMS 4954, foil)',
  variant = 'hero',
  id = 'smart-product-search',
}: SmartSearchBarProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(
    () => getAutocompleteSuggestions(value, selectedCategory),
    [value, selectedCategory],
  );

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOpen(false);
    onSubmitSearch(value.trim(), selectedCategory);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const count = suggestions.products.length;
    if (e.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown' && count > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    } else if (e.key === 'ArrowUp' && count > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? count - 1 : prev - 1));
    } else if (e.key === 'Enter' && open && activeIndex >= 0 && suggestions.products[activeIndex]) {
      e.preventDefault();
      setOpen(false);
      onSelectProduct(suggestions.products[activeIndex].product);
    }
  };

  const isHero = variant === 'hero';
  const hasQuery = value.trim().length > 0;
  const noMatches = hasQuery && suggestions.products.length === 0;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className={`flex flex-col gap-2.5 ${isHero ? 'lg:flex-row lg:items-center' : 'sm:flex-row sm:items-center'}`}
        role="search"
        aria-label="Smart alloy product search"
      >
        {/* Integrated Category Select + Search Input */}
        <div
          className={`flex flex-1 flex-col sm:flex-row rounded-md border border-[#DCE4EB] focus-within:border-[#244B68] focus-within:ring-2 focus-within:ring-[#244B68]/15 overflow-hidden ${
            isHero ? 'bg-[#F3F6F8] focus-within:bg-white' : 'bg-white'
          }`}
        >
          <label htmlFor={`${id}-cat`} className="sr-only">
            Filter search by alloy category
          </label>
          <select
            id={`${id}-cat`}
            value={selectedCategory}
            onChange={(e) => {
              onCategoryChange(e.target.value as AlloyCategoryId | 'all');
              setActiveIndex(-1);
            }}
            className="border-b sm:border-b-0 sm:border-r border-[#DCE4EB] bg-transparent px-3.5 py-3 text-[13.5px] font-medium text-[#10243A] focus:outline-none sm:w-44 shrink-0"
          >
            <option value="all">All Categories</option>
            {ALLOY_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <div className="relative flex-1 flex items-center">
            <Search
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#526477]"
              aria-hidden="true"
            />
            <label htmlFor={id} className="sr-only">
              Search specialty welding alloys
            </label>
            <input
              id={id}
              type="text"
              autoComplete="off"
              value={value}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                onChange(e.target.value);
                setOpen(true);
                setActiveIndex(-1);
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              role="combobox"
              aria-expanded={open}
              aria-controls={`${id}-listbox`}
              aria-autocomplete="list"
              className={`w-full bg-transparent pl-10 pr-9 text-[14.5px] text-[#10243A] placeholder:text-[#66788A] focus:outline-none ${
                isHero ? 'py-3.5' : 'py-2.5'
              }`}
            />
            {hasQuery && (
              <button
                type="button"
                onClick={() => {
                  onChange('');
                  setActiveIndex(-1);
                }}
                aria-label="Clear search query"
                className="absolute right-2.5 rounded p-1 text-[#526477] hover:bg-[#DCE4EB]/50 hover:text-[#10243A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <button
            type="submit"
            className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#244B68] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B3B52] whitespace-nowrap ${
              isHero ? 'min-h-[48px] py-3' : 'min-h-[44px] py-2.5'
            }`}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </button>
          {isHero && (
            <button
              type="button"
              onClick={() => onOpenAssistant(value.trim() || undefined)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-5 py-3 text-[14px] font-semibold text-[#10243A] transition-colors hover:border-[#244B68] hover:bg-[#F3F6F8] whitespace-nowrap"
            >
              <Bot className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
              Material Assistant
            </button>
          )}
        </div>
      </form>

      {/* Autocomplete Suggestions Dropdown */}
      {open && (
        <div
          id={`${id}-listbox`}
          role="listbox"
          className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-[#DCE4EB] bg-white shadow-xl"
        >
          {noMatches ? (
            <div className="p-5 space-y-4">
              <div>
                <p className="text-[15px] font-semibold text-[#10243A]">
                  No direct matches for “{value.trim()}”
                </p>
                <p className="mt-1 text-[13px] text-[#526477]">
                  Try checking the spelling, switching category filters, or asking
                  the simulated AI Material Assistant for related alloys.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenAssistant(value.trim());
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F28C28] px-3.5 py-2 text-[13px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  Ask Material Assistant
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChange('');
                    onCategoryChange('all');
                  }}
                  className="rounded-md border border-[#DCE4EB] px-3.5 py-2 text-[13px] font-medium text-[#244B68] hover:bg-[#F3F6F8]"
                >
                  Reset Search
                </button>
              </div>
              <div className="border-t border-[#DCE4EB] pt-3">
                <p className="text-[12px] font-medium text-[#526477] mb-2">
                  Popular catalog searches:
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        onChange(term);
                        onCategoryChange('all');
                      }}
                      className="rounded border border-[#DCE4EB] bg-[#F3F6F8] px-2.5 py-1 font-mono text-[12px] text-[#244B68] hover:border-[#244B68]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Matching Product Cards */}
              <div className="lg:col-span-8 p-3">
                <div className="px-2 pb-2 flex items-center justify-between text-[12px] text-[#526477]">
                  <span className="font-semibold text-[#10243A]">
                    {hasQuery ? 'Matching Products' : 'Suggested Featured Alloys'}
                  </span>
                  <span className="tabular-nums">
                    {suggestions.products.length} shown · Local demo database
                  </span>
                </div>
                <div className="divide-y divide-[#DCE4EB]">
                  {suggestions.products.map(({ product, matchReasons }, idx) => (
                    <button
                      key={product.id}
                      type="button"
                      role="option"
                      aria-selected={activeIndex === idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        setOpen(false);
                        onSelectProduct(product);
                      }}
                      className={`flex w-full items-center gap-3.5 rounded-md p-2.5 text-left transition-colors ${
                        activeIndex === idx ? 'bg-[#F3F6F8]' : 'hover:bg-[#F3F6F8]/70'
                      }`}
                    >
                      <AlloyImage
                        src={product.image}
                        alt={product.imageAlt}
                        tone={product.imageTone}
                        className="h-14 w-18 shrink-0 rounded border border-[#DCE4EB]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#526477]">
                          <span className="font-mono font-semibold text-[#244B68] tabular-nums">
                            {product.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{product.categoryLabel}</span>
                        </div>
                        <p className="text-[14px] font-semibold text-[#10243A] truncate">
                          {product.name}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#526477] truncate tabular-nums">
                          {product.specification}
                          {matchReasons.length > 0 && ` — ${matchReasons[0]}`}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#244B68] shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Quick Categories & Spec Suggestions */}
              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#DCE4EB] bg-[#F8FAFC] p-4 space-y-4">
                <div>
                  <p className="text-[12px] font-semibold text-[#10243A] mb-2">
                    Alloy Categories
                  </p>
                  <div className="flex flex-col gap-1">
                    {suggestions.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onCategoryChange(cat.id);
                          setOpen(false);
                          onSubmitSearch(value.trim(), cat.id);
                        }}
                        className="flex items-center justify-between rounded px-2 py-1.5 text-[13px] text-[#244B68] hover:bg-white hover:text-[#10243A] text-left"
                      >
                        <span>{cat.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                {suggestions.specs.length > 0 && (
                  <div>
                    <p className="text-[12px] font-semibold text-[#10243A] mb-2">
                      Specification Lookups
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestions.specs.map((spec) => (
                        <button
                          key={spec}
                          type="button"
                          onClick={() => {
                            onChange(spec);
                            setOpen(false);
                            onSubmitSearch(spec, 'all');
                          }}
                          className="rounded border border-[#DCE4EB] bg-white px-2.5 py-1 font-mono text-[11.5px] text-[#244B68] hover:border-[#244B68] tabular-nums"
                        >
                          {spec}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-[#DCE4EB]">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onOpenAssistant(value.trim() || undefined);
                    }}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#DCE4EB] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#10243A] hover:border-[#244B68]"
                  >
                    <Bot className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                    Need help choosing? Ask Assistant
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
