import { ArrowRight } from 'lucide-react';
import { ALLOY_CATEGORIES, PRODUCTS } from '../data/catalog';
import type { RouteName } from '../types';
import { AlloyImage } from '../components/AlloyImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { SeoHead } from '../components/SeoHead';

interface CategoriesPageProps {
  onNavigate: (route: RouteName, param?: string) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  return (
    <>
      <SeoHead
        title="Alloy Categories – Welding & Brazing Metal Families"
        description="Explore all 9 specialty welding alloy categories including nickel, stainless steel, aluminum, titanium, cobalt, copper, brazing, and aerospace grades."
        canonicalPath="/categories"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Alloy Categories' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Alloy Categories
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Navigate specialty welding and brazing materials across nine primary
            metallurgical families. Select any family to view representative
            demonstration products.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F8] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {ALLOY_CATEGORIES.map((cat) => {
              const items = PRODUCTS.filter((p) => p.category === cat.id);
              return (
                <article
                  key={cat.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md"
                >
                  <AlloyImage
                    src={cat.image}
                    alt={cat.imageAlt}
                    aspect="4/3"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">
                        <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                      </div>
                      <span className="text-[12px] font-medium text-[#526477] tabular-nums">
                        {items.length} sample {items.length === 1 ? 'entry' : 'entries'}
                      </span>
                    </div>

                    <h2 className="text-[20px] font-bold text-[#10243A] mb-2">
                      {cat.name}
                    </h2>
                    <p className="text-[14px] leading-relaxed text-[#526477] mb-4">
                      {cat.description}
                    </p>

                    <div className="mb-4 space-y-2 text-[13px] border-t border-[#DCE4EB] pt-4">
                      <div>
                        <span className="font-semibold text-[#10243A]">
                          Typical Specs:{' '}
                        </span>
                        <span className="font-mono text-[12px] text-[#244B68]">
                          {cat.commonSpecs.join(', ')}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#10243A]">
                          Applications:{' '}
                        </span>
                        <span className="text-[#526477]">
                          {cat.primaryApplications}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate('products', `category:${cat.id}`)}
                      className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#10243A]"
                    >
                      Browse {cat.shortName} Alloys
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
