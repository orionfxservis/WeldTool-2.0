import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileText,
  Globe,
  Headphones,
  Layers,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  ALLOY_CATEGORIES,
  INDUSTRIES,
  MEDIA,
  PRODUCTS,
  TECHNICAL_ARTICLES,
  TECHNICAL_DOCS,
  WHY_CHOOSE_ITEMS,
} from '../data/catalog';
import type {
  AlloyCategoryId,
  Product,
  RouteName,
  TechnicalArticle,
  TechnicalDocument,
} from '../types';
import { AlloyImage } from '../components/AlloyImage';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { SmartSearchBar } from '../components/SmartSearchBar';

interface HomePageProps {
  compareIds: string[];
  quoteProductIds: string[];
  onNavigate: (route: RouteName, param?: string) => void;
  onViewProduct: (product: Product) => void;
  onToggleCompare: (productId: string) => void;
  onAddToQuote: (product: Product) => void;
  onOpenDoc: (doc: TechnicalDocument) => void;
  onOpenArticle: (article: TechnicalArticle) => void;
  onOpenAssistant: (prefillQuery?: string) => void;
}

const QUICK_SEARCH_TERMS = [
  'Alloy 625',
  'AMS 4954',
  'Ti-6Al-4V',
  'BNi-2',
  '4043',
  '316L',
];

const WHY_ICONS = [Layers, FileSearch, CheckCircle2, FileText, Award, Globe];

export function HomePage({
  compareIds,
  quoteProductIds,
  onNavigate,
  onViewProduct,
  onToggleCompare,
  onAddToQuote,
  onOpenDoc,
  onOpenArticle,
  onOpenAssistant,
}: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroCategory, setHeroCategory] = useState<AlloyCategoryId | 'all'>('all');
  const [docSearch, setDocSearch] = useState('');

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const filteredDocs = TECHNICAL_DOCS.filter((d) => {
    const q = docSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      d.title.toLowerCase().includes(q) ||
      d.code.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q) ||
      d.categoryLabel.toLowerCase().includes(q)
    );
  }).slice(0, 4);

  const handleSmartSearchSubmit = (q: string, cat: AlloyCategoryId | 'all') => {
    if (cat !== 'all' && q) {
      onNavigate('products', `catq:${cat}|${q}`);
    } else if (cat !== 'all') {
      onNavigate('products', `category:${cat}`);
    } else if (q) {
      onNavigate('products', `q:${q}`);
    } else {
      onNavigate('products');
    }
  };

  return (
    <>
      <SeoHead
        title="WeldTool 2.0 – Specialty Welding Alloys & Precision Materials"
        description="Specialty welding filler metals including nickel, titanium, aluminum, stainless steel, cobalt, copper, and vacuum brazing alloys. Concept redesign by Orion Fx."
        canonicalPath="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'WeldTool 2.0 Homepage (Concept Redesign Demo)',
          description:
            'Specialty welding alloys, precision materials, technical documentation, and B2B quotation demo prepared by Orion Fx.',
        }}
      />

      {/* Section 2, 3, 4: Industrial Hero */}
      <section id="section-home" className="relative overflow-hidden bg-[#10243A] text-white">
        <div className="absolute inset-0">
          <img
            src={MEDIA.hero}
            alt="Precision aerospace TIG welding on nickel alloy turbine piping with warm arc illumination"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          {/* Deep Navy scrim preserving right-side welding focal glow & crisp text contrast on left */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1929]/95 via-[#10243A]/85 to-[#10243A]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1929]/75 via-transparent to-[#0B1929]/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white">
              Specialty Welding Alloys.{' '}
              <span className="text-[#F28C28]">Precision Materials.</span>{' '}
              Reliable Supply.
            </h1>

            <p className="mt-6 max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-slate-200">
              A modern B2B catalog and specification-first quotation platform for
              nickel, titanium, aluminum, stainless steel, cobalt, copper, and
              vacuum brazing filler metals serving aerospace, defense, energy, and
              precision manufacturing.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
              >
                Shop Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-[15px] font-semibold text-[#10243A] transition-colors hover:bg-[#F3F6F8]"
              >
                Request a Quote
              </button>
            </div>

            <p className="mt-6 text-[12.5px] text-slate-300">
              Concept redesign demonstration prepared by Orion Fx · Illustrative catalog data only
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Smart Product Search Bar with Autocomplete */}
      <section
        aria-label="Smart Product Search"
        className="relative z-20 border-b border-[#DCE4EB] bg-white"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6">
          <SmartSearchBar
            id="home-product-search"
            value={heroQuery}
            onChange={setHeroQuery}
            selectedCategory={heroCategory}
            onCategoryChange={setHeroCategory}
            onSubmitSearch={handleSmartSearchSubmit}
            onSelectProduct={onViewProduct}
            onOpenAssistant={(q) => onOpenAssistant(q)}
          />

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
            <span className="text-[#526477] font-medium">Quick lookups:</span>
            {QUICK_SEARCH_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onNavigate('products', `q:${term}`)}
                className="font-mono text-[12.5px] text-[#244B68] hover:text-[#F28C28] hover:underline transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Shop by Alloy Categories (Light Grey #F3F6F8) */}
      <section id="section-categories" className="bg-[#F3F6F8] py-16 sm:py-20 scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">
              Shop by Alloy Categories
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#526477]">
              Browse precision filler metals organized by metallurgical family and
              industry specification references.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ALLOY_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onNavigate('products', `category:${category.id}`)}
                className="group flex flex-col items-start rounded-lg border border-[#DCE4EB] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28] transition-colors group-hover:bg-[#F28C28] group-hover:text-white">
                  <CategoryIcon iconKey={category.iconKey} className="h-5 w-5" />
                </div>
                <h3 className="text-[18px] font-semibold text-[#10243A] mb-2">
                  {category.name}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#526477] mb-4">
                  {category.description}
                </p>
                <div className="mt-auto pt-3 w-full border-t border-[#DCE4EB] flex items-center justify-between gap-3 text-[12.5px]">
                  <span className="font-mono text-[#526477] truncate">
                    {category.commonSpecs.slice(0, 2).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#244B68] group-hover:text-[#F28C28] whitespace-nowrap shrink-0">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#244B68]"
            >
              View All Alloy Families
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 7: Featured Products (White Canvas) */}
      <section id="section-shop" className="bg-white py-16 sm:py-20 scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">
                Featured Products
              </h2>
              <p className="mt-2 text-[15px] text-[#526477]">
                Illustrative sample filler metals representing key aerospace, corrosion,
                and brazing families.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap self-start sm:self-auto"
            >
              View Full Catalogue ({PRODUCTS.length})
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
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
        </div>
      </section>

      {/* Section 8: Industries Served (Light Grey #F3F6F8) */}
      <section id="section-industries" className="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB] scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">
              Industries Served
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#526477]">
              Engineered filler metal sourcing workflows structured for regulated,
              high-temperature, and mission-critical manufacturing sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <article
                key={industry.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md"
              >
                <AlloyImage
                  src={industry.image}
                  alt={industry.imageAlt}
                  aspect="16/9"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[18px] font-semibold text-[#10243A] mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#526477] mb-4">
                    {industry.shortDescription}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[#DCE4EB] flex items-center justify-between text-[13px]">
                    <span className="font-mono text-[12px] text-[#526477] truncate">
                      {industry.typicalSpecs.slice(0, 2).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('industries', industry.id)}
                      className="inline-flex items-center gap-1 font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap shrink-0 ml-2"
                    >
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Why Choose WeldTool (Split layout matching reference screenshot) */}
      <section id="section-about" className="bg-white py-16 sm:py-20 scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A] mb-4">
                Why Choose WeldTool 2.0?
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#526477] mb-8 max-w-xl">
                Designed around the daily workflow of welding engineers, aerospace
                procurement teams, and international industrial distributors.
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {WHY_CHOOSE_ITEMS.map((item, idx) => {
                  const Icon = WHY_ICONS[idx % WHY_ICONS.length];
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-[15.5px] font-semibold text-[#10243A]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#526477]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right-column Steel Blue RFQ action card echoing the reference aesthetic */}
            <div className="lg:col-span-5">
              <div className="rounded-lg bg-[#244B68] p-8 text-white shadow-sm">
                <h3 className="font-display text-[24px] font-bold text-white mb-3">
                  Get Started Today
                </h3>
                <p className="text-[14.5px] leading-relaxed text-slate-200 mb-6">
                  Build a multi-line RFQ list with diameters, forms, quantities, and
                  technical specifications. Test the complete local quotation flow
                  with zero account setup required.
                </p>

                <ul className="space-y-2.5 text-[13.5px] text-slate-100 mb-7">
                  <li className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                    Multi-alloy RFQ builder &amp; reference confirmation
                  </li>
                  <li className="flex items-center gap-2.5">
                    <ClipboardCheck className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                    Side-by-side AWS / AMS specification comparison
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Truck className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
                    International &amp; specialty cut-length enquiry options
                  </li>
                </ul>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('quote')}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-5 py-3 text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
                  >
                    Request a Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[14.5px] font-semibold text-[#10243A] transition-colors hover:bg-[#F3F6F8]"
                  >
                    Browse All Products
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Technical Documentation Centre */}
      <section id="section-datasheets" className="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB] scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-8">
            <div className="max-w-xl">
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">
                Technical Documentation Centre
              </h2>
              <p className="mt-2 text-[15px] text-[#526477]">
                Search sample Product Data Sheets, Safety Data Sheets, Material
                Certification layouts, and welding guides. Demonstration files only.
              </p>
            </div>
            <div className="w-full lg:w-80 relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526477]"
                aria-hidden="true"
              />
              <label htmlFor="home-doc-search" className="sr-only">
                Filter technical documents
              </label>
              <input
                id="home-doc-search"
                type="text"
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Search docs (e.g., 625, SDS, brazing)"
                className="w-full rounded-md border border-[#DCE4EB] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#10243A] placeholder:text-[#66788A] focus:border-[#244B68] focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white">
            <div className="divide-y divide-[#DCE4EB]">
              {filteredDocs.length === 0 ? (
                <div className="px-6 py-10 text-center text-[14px] text-[#526477]">
                  No demonstration documents matched “{docSearch}”.
                </div>
              ) : (
                filteredDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F3F6F8]/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#526477]">
                        <span className="font-mono text-[#244B68] font-medium tabular-nums">
                          {doc.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{doc.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{doc.categoryLabel}</span>
                      </div>
                      <h3 className="mt-1 text-[15.5px] font-semibold text-[#10243A]">
                        {doc.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenDoc(doc)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#244B68] transition-colors hover:border-[#244B68] hover:bg-[#244B68] hover:text-white whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      Preview Demo
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28]"
            >
              Open Full Technical Library ({TECHNICAL_DOCS.length} Demo Files)
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 11: Engineering and Technical Support */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch">
            <AlloyImage
              src={MEDIA.facility}
              alt="Clean American aerospace specialty metal distribution facility and micrometer wire inspection workbench"
              aspect="16/9"
              className="rounded-lg border border-[#DCE4EB] lg:h-full lg:aspect-auto"
            />
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A] mb-4">
                Engineering &amp; Technical Support
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#526477] mb-6">
                Specialty alloy procurement often starts with an incomplete drawing
                callout, a hard-to-source diameter, or a legacy AMS specification.
                This redesign gives engineers faster routes to documentation,
                comparison tools, and technical enquiries.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Headphones className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#10243A]">
                      Direct Technical Enquiry Flow
                    </h3>
                    <p className="text-[13.5px] text-[#526477]">
                      Submit custom diameter, packaging, or specification questions
                      through the structured Contact &amp; RFQ forms.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bot className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#10243A]">
                      AI Material Assistant Interface (Demo)
                    </h3>
                    <p className="text-[13.5px] text-[#526477]">
                      Explore sample catalog items by describing your base metal or
                      application. Clearly labeled as simulated discovery only.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAssistant()}
                  className="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1B3B52]"
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  Launch Material Assistant
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#10243A] hover:border-[#244B68] hover:bg-[#F3F6F8]"
                >
                  Contact Support (Demo)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12: Featured Technical Articles */}
      <section className="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <h2 className="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">
                Featured Technical Articles
              </h2>
              <p className="mt-2 text-[15px] text-[#526477]">
                Search-friendly metallurgical guides written for buyers and welding
                engineers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('resources', 'tab:articles')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap"
            >
              Read All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TECHNICAL_ARTICLES.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="flex flex-col rounded-lg border border-[#DCE4EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-2 text-[12px] text-[#526477]">
                  <span className="font-medium text-[#244B68]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-[18px] font-semibold leading-snug text-[#10243A] mb-3">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="text-left hover:text-[#244B68] transition-colors"
                  >
                    {article.title}
                  </button>
                </h3>
                <p className="text-[14px] leading-relaxed text-[#526477] mb-5">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-3 border-t border-[#DCE4EB] flex items-center justify-between text-[13px]">
                  <span className="text-[#526477]">{article.published}</span>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#244B68] hover:text-[#F28C28]"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Read Guide
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 13: Strong Request a Quote Banner */}
      <section id="section-contact" className="bg-[#10243A] bg-industrial-grid py-16 text-white scroll-mt-[68px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-tight text-white">
              Need Specialty Welding Alloys or Hard-to-Find Specifications?
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-slate-200">
              Combine multiple alloys, custom wire diameters, brazing foils, and
              documentation requests inside a single streamlined RFQ workflow.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white whitespace-nowrap"
            >
              Start Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/25 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
