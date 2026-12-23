import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  FileText,
  GitCompareArrows,
  Minus,
  Plus,
} from 'lucide-react';
import { PRODUCTS, TECHNICAL_DOCS } from '../data/catalog';
import type {
  Product,
  ProductForm,
  RouteName,
  TechnicalDocument,
} from '../types';
import { AlloyImage } from '../components/AlloyImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';

interface ProductDetailPageProps {
  product: Product;
  compareIds: string[];
  quoteProductIds: string[];
  onNavigate: (route: RouteName, param?: string) => void;
  onViewProduct: (product: Product) => void;
  onToggleCompare: (productId: string) => void;
  onAddConfiguredQuote: (
    product: Product,
    diameter: string,
    form: ProductForm,
    quantity: number,
    unit: 'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs',
  ) => void;
  onOpenDoc: (doc: TechnicalDocument) => void;
}

export function ProductDetailPage({
  product,
  compareIds,
  quoteProductIds,
  onNavigate,
  onViewProduct,
  onToggleCompare,
  onAddConfiguredQuote,
  onOpenDoc,
}: ProductDetailPageProps) {
  const [selectedDiameter, setSelectedDiameter] = useState(
    product.diameters[0] ?? 'Custom',
  );
  const [selectedForm, setSelectedForm] = useState<ProductForm>(
    product.forms[0] ?? 'Spool Wire',
  );
  const [quantity, setQuantity] = useState(25);
  const [unit, setUnit] = useState<'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs'>('lbs');
  const [activeTab, setActiveTab] = useState<
    'overview' | 'composition' | 'documents'
  >('overview');
  const [justAdded, setJustAdded] = useState(false);

  const isCompared = compareIds.includes(product.id);
  const relatedDocs = TECHNICAL_DOCS.filter((d) =>
    product.docIds.includes(d.id),
  );
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category,
  )
    .concat(
      PRODUCTS.filter(
        (p) => p.id !== product.id && p.category !== product.category,
      ),
    )
    .slice(0, 3);

  const handleAdd = () => {
    onAddConfiguredQuote(product, selectedDiameter, selectedForm, quantity, unit);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <>
      <SeoHead
        title={`${product.name} – ${product.code}`}
        description={product.summary}
        canonicalPath={`/products/${product.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          sku: product.code,
          category: product.categoryLabel,
          description: product.summary,
          brand: {
            '@type': 'Brand',
            name: 'WeldTool 2.0 (Concept Demo)',
          },
        }}
      />

      {/* Breadcrumb bar */}
      <div className="border-b border-[#DCE4EB] bg-[#F3F6F8] py-4">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Products', route: 'products' },
              {
                label: product.categoryLabel,
                route: 'products',
                param: `category:${product.category}`,
              },
              { label: product.name },
            ]}
          />
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#244B68] hover:text-[#10243A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Catalogue
          </button>
        </div>
      </div>

      {/* Main Contiguous PDP Module */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Sticky Gallery */}
            <div className="lg:col-span-6 lg:sticky lg:top-[88px]">
              <AlloyImage
                src={product.image}
                alt={product.imageAlt}
                aspect="4/3"
                tone={product.imageTone}
                className="rounded-lg border border-[#DCE4EB]"
              />
              <div className="mt-4 flex items-start gap-2.5 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[12.5px] text-[#7A3F06]">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
                <p>{product.demoStockNote}</p>
              </div>
            </div>

            {/* Right: Purchase / RFQ Module */}
            <div className="lg:col-span-6">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-[13px] text-[#526477]">
                <span className="font-mono font-semibold text-[#244B68] tabular-nums">
                  {product.code}
                </span>
                <span aria-hidden="true">·</span>
                <span>{product.categoryLabel}</span>
              </div>

              <h1 className="font-display text-[30px] sm:text-[36px] font-bold leading-tight text-[#10243A]">
                {product.name}
              </h1>

              <p className="mt-2 font-mono text-[13.5px] text-[#244B68] tabular-nums">
                Sample Reference Spec: {product.specification}
              </p>

              <p className="mt-5 text-[15px] leading-relaxed text-[#526477]">
                {product.description}
              </p>

              {/* Configurator Box */}
              <div className="mt-7 rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] p-6 space-y-5">
                <div>
                  <label className="block text-[13px] font-semibold text-[#10243A] mb-2">
                    Select Form Factor
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.forms.map((form) => (
                      <button
                        key={form}
                        type="button"
                        onClick={() => setSelectedForm(form)}
                        className={`rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors ${
                          selectedForm === form
                            ? 'bg-[#10243A] text-white'
                            : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]'
                        }`}
                      >
                        {form}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#10243A] mb-2">
                    Available Diameter / Thickness (Sample)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.diameters.map((dia) => (
                      <button
                        key={dia}
                        type="button"
                        onClick={() => setSelectedDiameter(dia)}
                        className={`rounded-md px-3 py-1.5 font-mono text-[12.5px] font-medium transition-colors tabular-nums ${
                          selectedDiameter === dia
                            ? 'bg-[#10243A] text-white'
                            : 'border border-[#DCE4EB] bg-white text-[#10243A] hover:border-[#244B68]'
                        }`}
                      >
                        {dia}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pdp-qty"
                      className="block text-[13px] font-semibold text-[#10243A] mb-2"
                    >
                      Estimated Quantity
                    </label>
                    <div className="flex items-center rounded-md border border-[#DCE4EB] bg-white">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                        className="px-3 py-2.5 text-[#10243A] hover:bg-[#F3F6F8]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <input
                        id="pdp-qty"
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full py-2 text-center text-[14px] font-semibold text-[#10243A] focus:outline-none tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 5)}
                        className="px-3 py-2.5 text-[#10243A] hover:bg-[#F3F6F8]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="pdp-unit"
                      className="block text-[13px] font-semibold text-[#10243A] mb-2"
                    >
                      Unit
                    </label>
                    <select
                      id="pdp-unit"
                      value={unit}
                      onChange={(e) =>
                        setUnit(
                          e.target.value as 'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs',
                        )
                      }
                      className="w-full rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                    >
                      <option value="lbs">lbs</option>
                      <option value="kg">kg</option>
                      <option value="spools">spools</option>
                      <option value="boxes">boxes</option>
                      <option value="pcs">pcs / rings</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className={`inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors ${
                      justAdded
                        ? 'bg-[#244B68] text-white'
                        : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white'
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Added to Quotation List
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Add to Quote List
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleCompare(product.id)}
                    aria-pressed={isCompared}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border px-4 py-3 text-[14px] font-semibold transition-colors ${
                      isCompared
                        ? 'border-[#10243A] bg-[#10243A] text-white'
                        : 'border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]'
                    }`}
                  >
                    <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                    {isCompared ? 'In Compare' : 'Compare'}
                  </button>
                </div>

                <p className="text-[12px] text-[#526477]">
                  Pricing, mill certifications, and exact heat-lot availability are
                  provided upon formal Request a Quote submission.
                </p>
              </div>
            </div>
          </div>

          {/* Tabbed Technical Specification Area */}
          <div className="mt-14">
            <div
              className="flex flex-wrap gap-2 border-b border-[#DCE4EB]"
              role="tablist"
              aria-label="Product technical tabs"
            >
              {[
                { id: 'overview', label: 'Applications & Properties' },
                { id: 'composition', label: 'Sample Chemistry Ref.' },
                {
                  id: 'documents',
                  label: `Technical Documents (${relatedDocs.length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() =>
                    setActiveTab(tab.id as 'overview' | 'composition' | 'documents')
                  }
                  className={`px-5 py-3 text-[14px] font-semibold border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#F28C28] text-[#10243A]'
                      : 'border-transparent text-[#526477] hover:text-[#10243A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="py-8">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#10243A] mb-4">
                      Typical Industrial Applications
                    </h2>
                    <ul className="space-y-2.5 text-[14.5px] text-[#526477]">
                      {product.applications.map((app) => (
                        <li key={app} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <h3 className="text-[14px] font-semibold text-[#10243A] mb-1.5">
                        Primary Industries
                      </h3>
                      <p className="text-[14px] text-[#526477]">
                        {product.industries.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-[18px] font-semibold text-[#10243A] mb-4">
                      Reference Handling &amp; Supply Attributes
                    </h2>
                    <dl className="divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">
                      {product.keyProperties.map((prop) => (
                        <div
                          key={prop.label}
                          className="flex items-center justify-between gap-4 px-4 py-3 text-[14px]"
                        >
                          <dt className="text-[#526477]">{prop.label}</dt>
                          <dd className="font-semibold text-[#10243A] text-right tabular-nums">
                            {prop.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {activeTab === 'composition' && (
                <div className="max-w-2xl">
                  <p className="text-[13.5px] text-[#526477] mb-4">
                    Illustrative nominal reference ranges only. Always verify against
                    actual certified mill test reports (CMTR) for production work.
                  </p>
                  <div className="overflow-hidden rounded-lg border border-[#DCE4EB]">
                    <table className="w-full text-left text-[14px]">
                      <thead className="bg-[#F3F6F8] border-b border-[#DCE4EB]">
                        <tr>
                          <th className="px-4 py-3 font-semibold text-[#10243A]">
                            Element / Group
                          </th>
                          <th className="px-4 py-3 font-semibold text-[#10243A]">
                            Illustrative Range
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE4EB]">
                        {product.nominalComposition.map((c) => (
                          <tr key={c.element}>
                            <td className="px-4 py-3 font-mono font-semibold text-[#244B68]">
                              {c.element}
                            </td>
                            <td className="px-4 py-3 text-[#10243A] tabular-nums">
                              {c.range}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="space-y-3 max-w-3xl">
                  {relatedDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-[#DCE4EB] bg-white p-4"
                    >
                      <div>
                        <p className="font-mono text-[12px] text-[#244B68] tabular-nums">
                          {doc.code} · {doc.type}
                        </p>
                        <h3 className="text-[15px] font-semibold text-[#10243A]">
                          {doc.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenDoc(doc)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE4EB] px-4 py-2 text-[13px] font-semibold text-[#244B68] hover:bg-[#244B68] hover:text-white whitespace-nowrap self-start sm:self-center"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        Preview Demo
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-[#DCE4EB] bg-[#F3F6F8] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[26px] font-bold text-[#10243A] mb-8">
            Related Specialty Alloys
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isCompared={compareIds.includes(p.id)}
                isInQuote={quoteProductIds.includes(p.id)}
                onView={onViewProduct}
                onToggleCompare={onToggleCompare}
                onAddToQuote={(item) =>
                  onAddConfiguredQuote(
                    item,
                    item.diameters[0] ?? 'Custom',
                    item.forms[0] ?? 'Spool Wire',
                    25,
                    'lbs',
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
