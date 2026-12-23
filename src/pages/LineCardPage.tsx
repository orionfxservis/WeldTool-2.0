import { ArrowRight, Download, Printer } from 'lucide-react';
import { ALLOY_CATEGORIES, PRODUCTS } from '../data/catalog';
import type { Product, RouteName } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { SeoHead } from '../components/SeoHead';

interface LineCardPageProps {
  onNavigate: (route: RouteName, param?: string) => void;
  onViewProduct: (product: Product) => void;
}

export function LineCardPage({ onNavigate, onViewProduct }: LineCardPageProps) {
  const handleDownloadLineCard = () => {
    const lines: string[] = [
      '========================================================================',
      'WELDTOOL 2.0 — SPECIALTY WELDING ALLOY LINE CARD (DEMO)',
      'Concept Redesign Demonstration – Prepared by Orion Fx',
      'Illustrative reference summary only — not live inventory or official cert.',
      '========================================================================',
      '',
    ];

    ALLOY_CATEGORIES.forEach((cat) => {
      lines.push(`[${cat.name.toUpperCase()}]`);
      lines.push(`Specs: ${cat.commonSpecs.join(', ')}`);
      lines.push(`Applications: ${cat.primaryApplications}`);
      const items = PRODUCTS.filter((p) => p.category === cat.id);
      items.forEach((p) => {
        lines.push(
          `  - ${p.code} | ${p.name} | ${p.specification} | Forms: ${p.forms.join(', ')}`,
        );
      });
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'WeldTool-2.0-Demo-Line-Card.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <SeoHead
        title="Line Card – Specialty Welding Alloys Matrix"
        description="Reference line card summarizing specialty nickel, stainless steel, aluminum, titanium, cobalt, copper, and brazing alloys with AWS/AMS specs."
        canonicalPath="/line-card"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Breadcrumbs
              light
              onNavigate={onNavigate}
              items={[
                { label: 'Home', route: 'home' },
                { label: 'Line Card' },
              ]}
            />
            <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
              Alloy Line Card
            </h1>
            <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
              Scannable specification overview across nine specialty welding and
              brazing alloy families. Illustrative demonstration data prepared by
              Orion Fx.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/20 whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print Line Card
            </button>
            <button
              type="button"
              onClick={handleDownloadLineCard}
              className="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[13.5px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Demo (.txt)
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6F8] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
          {ALLOY_CATEGORIES.map((cat) => {
            const items = PRODUCTS.filter((p) => p.category === cat.id);
            return (
              <section
                key={cat.id}
                className="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#DCE4EB] bg-[#F8FAFC] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">
                      <CategoryIcon iconKey={cat.iconKey} className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h2 className="text-[18px] font-bold text-[#10243A]">
                        {cat.name}
                      </h2>
                      <p className="font-mono text-[12px] text-[#244B68] tabular-nums">
                        {cat.commonSpecs.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', `category:${cat.id}`)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap self-start sm:self-center print:hidden"
                  >
                    Filter in Shop
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
                    <thead className="border-b border-[#DCE4EB] text-[#526477] text-[12px]">
                      <tr>
                        <th className="px-6 py-2.5 font-semibold w-36">Code</th>
                        <th className="px-4 py-2.5 font-semibold">Alloy / Grade</th>
                        <th className="px-4 py-2.5 font-semibold">Reference Spec</th>
                        <th className="px-4 py-2.5 font-semibold">Forms</th>
                        <th className="px-6 py-2.5 font-semibold">Sample Diameters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCE4EB]">
                      {items.map((p) => (
                        <tr
                          key={p.id}
                          className="hover:bg-[#F3F6F8]/60 transition-colors"
                        >
                          <td className="px-6 py-3 font-mono text-[12.5px] text-[#244B68] tabular-nums whitespace-nowrap">
                            {p.code}
                          </td>
                          <td className="px-4 py-3 font-semibold text-[#10243A]">
                            <button
                              type="button"
                              onClick={() => onViewProduct(p)}
                              className="text-left hover:text-[#244B68] hover:underline"
                            >
                              {p.name}
                            </button>
                          </td>
                          <td className="px-4 py-3 font-mono text-[12.5px] text-[#526477] tabular-nums">
                            {p.specification}
                          </td>
                          <td className="px-4 py-3 text-[#526477]">
                            {p.forms.join(', ')}
                          </td>
                          <td className="px-6 py-3 text-[#526477] tabular-nums">
                            {p.diameters.join(', ')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-[#DCE4EB] bg-white px-6 py-2.5 text-[12.5px] text-[#526477]">
                  <span className="font-semibold text-[#10243A]">
                    Typical Applications:{' '}
                  </span>
                  {cat.primaryApplications}
                </div>
              </section>
            );
          })}

          <div className="rounded-lg bg-[#10243A] p-7 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
            <div>
              <h2 className="font-display text-[22px] font-bold">
                Looking for an alloy not listed on this demo line card?
              </h2>
              <p className="mt-1 text-[14px] text-slate-200">
                Submit a custom alloy, diameter, or specification request inside the
                RFQ builder.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white whitespace-nowrap shrink-0"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
