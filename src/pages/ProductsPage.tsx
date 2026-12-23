import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  GitCompareArrows,
  LayoutGrid,
  List,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { ALLOY_CATEGORIES, PRODUCTS } from '../data/catalog';
import type { AlloyCategoryId, Product, RouteName } from '../types';
import { smartSearchProducts } from '../utils/productSearch';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { SmartSearchBar } from '../components/SmartSearchBar';

interface ProductsPageProps {
  initialQuery?: string;
  initialCategory?: AlloyCategoryId | 'all';
  compareIds: string[];
  quoteProductIds: string[];
  onNavigate: (route: RouteName, param?: string) => void;
  onViewProduct: (product: Product) => void;
  onToggleCompare: (productId: string) => void;
  onAddToQuote: (product: Product) => void;
  onOpenCompare: () => void;
  onOpenAssistant: (prefillQuery?: string) => void;
}

const SPEC_FILTERS = ['ALL', 'AWS', 'AMS', 'ASME', 'MIL', 'DFARS'];

export function ProductsPage({
  initialQuery = '',
  initialCategory = 'all',
  compareIds,
  quoteProductIds,
  onNavigate,
  onViewProduct,
  onToggleCompare,
  onAddToQuote,
  onOpenCompare,
  onOpenAssistant,
}: ProductsPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<AlloyCategoryId | 'all'>(initialCategory);
  const [spec, setSpec] = useState('ALL');
  const [sortBy, setSortBy] = useState<'relevance' | 'featured' | 'name' | 'code' | 'category'>(
    initialQuery ? 'relevance' : 'featured',
  );
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const searchResults = useMemo(
    () => smartSearchProducts(query, category, spec),
    [query, category, spec],
  );

  const filtered = useMemo(() => {
    const list = searchResults.map((r) => r.product);
    if (sortBy === 'relevance') return list;
    return [...list].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'code') return a.code.localeCompare(b.code);
      if (sortBy === 'category') return a.categoryLabel.localeCompare(b.categoryLabel);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [searchResults, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setSpec('ALL');
    setSortBy('featured');
  };

  return (
    <>
      <SeoHead
        title="Products Catalogue – Specialty Welding Filler Metals"
        description="Search and filter specialty nickel, titanium, aluminum, stainless steel, cobalt, copper, and vacuum brazing alloys by AWS/AMS specification."
        canonicalPath="/products"
      />

      {/* Page Header Band */}
      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Products Catalogue' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Products Catalogue
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Filter illustrative specialty welding filler metals by alloy family,
            product code, or reference specification. Demonstration data only — verify
            live stock and certs upon official RFQ.
          </p>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="relative z-20 border-b border-[#DCE4EB] bg-[#F3F6F8] py-5">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-4">
          <SmartSearchBar
            id="catalogue-search"
            variant="compact"
            value={query}
            onChange={(val) => {
              setQuery(val);
              if (val.trim()) setSortBy('relevance');
            }}
            selectedCategory={category}
            onCategoryChange={setCategory}
            onSubmitSearch={(q, cat) => {
              setQuery(q);
              setCategory(cat);
              if (q) setSortBy('relevance');
            }}
            onSelectProduct={onViewProduct}
            onOpenAssistant={onOpenAssistant}
            placeholder="Smart search: Alloy 625, Inconel, AMS 4954, foil, cryogenic..."
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="spec-filter" className="sr-only">
                Filter by specification standard
              </label>
              <select
                id="spec-filter"
                value={spec}
                onChange={(e) => setSpec(e.target.value)}
                className="rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2 text-[13.5px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
              >
                {SPEC_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s === 'ALL' ? 'All Specifications' : `${s} Reference`}
                  </option>
                ))}
              </select>

              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as
                      | 'relevance'
                      | 'featured'
                      | 'name'
                      | 'code'
                      | 'category',
                  )
                }
                className="rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2 text-[13.5px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
              >
                <option value="relevance">Sort: Best Match</option>
                <option value="featured">Sort: Featured</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="code">Sort: Product Code</option>
                <option value="category">Sort: Category</option>
              </select>
            </div>

            <div className="inline-flex rounded-md border border-[#DCE4EB] bg-white p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Grid view"
                className={`rounded p-1.5 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#10243A] text-white'
                    : 'text-[#526477] hover:text-[#10243A]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                aria-label="Table view"
                className={`rounded p-1.5 transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#10243A] text-white'
                    : 'text-[#526477] hover:text-[#10243A]'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Alloy categories">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                category === 'all'
                  ? 'bg-[#10243A] text-white'
                  : 'bg-white border border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {ALLOY_CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap tabular-nums ${
                    category === cat.id
                      ? 'bg-[#10243A] text-white'
                      : 'bg-white border border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results & Compare Strip */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] text-[#526477] tabular-nums">
              Showing <strong className="text-[#10243A]">{filtered.length}</strong> of{' '}
              {PRODUCTS.length} demonstration products
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {(query || category !== 'all' || spec !== 'ALL') && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#526477] hover:text-[#10243A]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset filters
                </button>
              )}

              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1B3B52] tabular-nums"
                >
                  <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                  Compare Selected ({compareIds.length}/4)
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] py-14 px-6 text-center space-y-5">
              <div>
                <p className="text-[19px] font-semibold text-[#10243A] mb-2">
                  No matching alloys found{query ? ` for “${query}”` : ''}
                </p>
                <p className="text-[14px] text-[#526477] max-w-lg mx-auto">
                  Try clearing a category or specification filter, searching by an
                  alloy family name or alias (e.g., Inconel, Stellite, Chromoly,
                  Brazing Foil), or launching the simulated Material Assistant.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAssistant(query.trim() || undefined)}
                  className="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  Ask Material Assistant
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#244B68]"
                >
                  Show All Products ({PRODUCTS.length})
                </button>
              </div>

              <div className="pt-4 border-t border-[#DCE4EB] max-w-xl mx-auto">
                <p className="text-[12px] font-semibold text-[#526477] mb-2.5">
                  Try one of these sample lookups:
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Alloy 625', 'AMS 4954', 'BNi-2', '316L', 'Micro-Wire', 'H13'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          setQuery(term);
                          setCategory('all');
                          setSpec('ALL');
                          setSortBy('relevance');
                        }}
                        className="rounded border border-[#DCE4EB] bg-white px-3 py-1 font-mono text-[12px] text-[#244B68] hover:border-[#244B68]"
                      >
                        {term}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isCompared={compareIds.includes(product.id)}
                  isInQuote={quoteProductIds.includes(product.id)}
                  onView={onViewProduct}
                  onToggleCompare={onToggleCompare}
                  onAddToQuote={onAddToQuote}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-[#DCE4EB]">
              <table className="w-full min-w-[780px] border-collapse text-left text-[13.5px]">
                <thead className="bg-[#F3F6F8] text-[#10243A] border-b border-[#DCE4EB]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Code</th>
                    <th className="px-4 py-3 font-semibold">Product Name</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Sample Spec Ref.</th>
                    <th className="px-4 py-3 font-semibold">Forms</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4EB] bg-white">
                  {filtered.map((p) => {
                    const isCompared = compareIds.includes(p.id);
                    const inQuote = quoteProductIds.includes(p.id);
                    return (
                      <tr key={p.id} className="hover:bg-[#F3F6F8]/60 transition-colors">
                        <td className="px-4 py-3.5 font-mono text-[12.5px] text-[#244B68] whitespace-nowrap tabular-nums">
                          {p.code}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#10243A]">
                          <button
                            type="button"
                            onClick={() => onViewProduct(p)}
                            className="hover:text-[#244B68] hover:underline text-left"
                          >
                            {p.name}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 text-[#526477] whitespace-nowrap">
                          {p.categoryLabel}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-[12.5px] text-[#526477] tabular-nums">
                          {p.specification}
                        </td>
                        <td className="px-4 py-3.5 text-[#526477]">
                          {p.forms.join(', ')}
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => onToggleCompare(p.id)}
                              className={`rounded border px-2.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
                                isCompared
                                  ? 'border-[#10243A] bg-[#10243A] text-white'
                                  : 'border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]'
                              }`}
                            >
                              {isCompared ? 'Compared' : 'Compare'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onAddToQuote(p)}
                              className={`inline-flex items-center gap-1 rounded px-3 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap ${
                                inQuote
                                  ? 'bg-[#244B68] text-white'
                                  : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white'
                              }`}
                            >
                              {inQuote ? (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              ) : (
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              )}
                              {inQuote ? 'Added' : 'Quote'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onViewProduct(p)}
                              className="p-1.5 text-[#244B68] hover:text-[#F28C28]"
                              aria-label={`View ${p.name}`}
                            >
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
