import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, PRODUCTS } from '../data/catalog';
import type { Product, RouteName } from '../types';
import { AlloyImage } from '../components/AlloyImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface IndustriesPageProps {
  initialIndustryId?: string;
  onNavigate: (route: RouteName, param?: string) => void;
  onViewProduct: (product: Product) => void;
}

export function IndustriesPage({
  initialIndustryId,
  onNavigate,
  onViewProduct,
}: IndustriesPageProps) {
  const [selectedId, setSelectedId] = useState(
    initialIndustryId && INDUSTRIES.some((i) => i.id === initialIndustryId)
      ? initialIndustryId
      : INDUSTRIES[0].id,
  );

  const active =
    INDUSTRIES.find((i) => i.id === selectedId) ?? INDUSTRIES[0];
  const recommended = PRODUCTS.filter((p) =>
    active.recommendedProductIds.includes(p.id),
  );

  return (
    <>
      <SeoHead
        title="Industries Served – Aerospace, Defense, Energy & Medical"
        description="Explore specialty welding filler metal applications across aerospace, defense, petrochemical, medical devices, power generation, and motorsport."
        canonicalPath="/industries"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Industries Served' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Industries Served
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Select a sector below to inspect typical specification references,
            joining challenges, and matching sample alloys from the demo catalog.
          </p>
        </div>
      </section>

      {/* Interactive Sector Selector */}
      <section className="border-b border-[#DCE4EB] bg-[#F3F6F8] py-4">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Industries"
          >
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                type="button"
                role="tab"
                aria-selected={selectedId === ind.id}
                onClick={() => setSelectedId(ind.id)}
                className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                  selectedId === ind.id
                    ? 'bg-[#10243A] text-white'
                    : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Sector Detail */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6">
              <AlloyImage
                src={active.image}
                alt={active.imageAlt}
                aspect="16/9"
                className="rounded-lg border border-[#DCE4EB] lg:h-full lg:aspect-auto"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#10243A] mb-3">
                {active.name}
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#526477] mb-6">
                {active.overview}
              </p>

              <h3 className="text-[14px] font-semibold text-[#10243A] mb-2.5">
                Common Procurement &amp; Joining Focus Areas
              </h3>
              <ul className="space-y-2 text-[14px] text-[#526477] mb-6">
                {active.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-7">
                <h3 className="text-[13px] font-semibold text-[#10243A] mb-1.5">
                  Representative Standards (Reference Only)
                </h3>
                <p className="font-mono text-[13px] text-[#244B68] tabular-nums">
                  {active.typicalSpecs.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
                >
                  Request Sector Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      'products',
                      `category:${active.recommendedCategoryIds[0]}`,
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] px-5 py-2.5 text-[14px] font-semibold text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]"
                >
                  Filter Matching Alloys
                </button>
              </div>
            </div>
          </div>

          {/* Recommended Products for Selected Industry */}
          <div className="border-t border-[#DCE4EB] pt-10">
            <h3 className="font-display text-[22px] font-bold text-[#10243A] mb-6">
              Illustrative Alloys for {active.name}
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recommended.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onViewProduct(p)}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white text-left transition-all hover:border-[#244B68]/50 hover:shadow-md"
                >
                  <AlloyImage
                    src={p.image}
                    alt={p.imageAlt}
                    aspect="4/3"
                    tone={p.imageTone}
                  />
                  <div className="p-4 flex flex-col flex-1">
                    <span className="font-mono text-[11.5px] text-[#244B68] tabular-nums">
                      {p.code}
                    </span>
                    <span className="mt-1 text-[15px] font-semibold text-[#10243A] group-hover:text-[#244B68]">
                      {p.name}
                    </span>
                    <span className="mt-1 font-mono text-[11.5px] text-[#526477] tabular-nums">
                      {p.specification}
                    </span>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#244B68] group-hover:text-[#F28C28]">
                      View Specification
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
