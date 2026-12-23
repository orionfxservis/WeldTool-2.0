import { ArrowRight, CheckCircle2, Globe, Layers, Shield } from 'lucide-react';
import { MEDIA } from '../data/catalog';
import type { RouteName } from '../types';
import { AlloyImage } from '../components/AlloyImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface AboutPageProps {
  onNavigate: (route: RouteName, param?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <SeoHead
        title="About Us – WeldTool 2.0 Concept Overview"
        description="Learn about the WeldTool 2.0 modern B2B redesign concept prepared by Orion Fx for specialty welding alloy discovery and industrial procurement."
        canonicalPath="/about"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'About Us' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            About WeldTool 2.0
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            A modern industrial e-commerce concept demonstrating how specialty
            welding filler metal sourcing can be faster, clearer, and mobile-ready
            for global engineering teams.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-[28px] sm:text-[32px] font-bold text-[#10243A]">
              Designed for Precision Alloy Procurement
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[#526477]">
              Specialty welding suppliers serve some of the most demanding industries
              in manufacturing—aerospace propulsion, defense, energy, medical
              devices, power generation, and precision tooling. Buyers in these
              sectors do not shop like consumers; they search by alloy code, AWS/AMS
              specification, diameter, form factor, and documentation readiness.
            </p>
            <p className="text-[15.5px] leading-relaxed text-[#526477]">
              WeldTool 2.0 reimagines the digital catalog experience around that
              exact workflow—pairing an authoritative American industrial aesthetic
              with fast specification filtering, side-by-side alloy comparisons, a
              clean technical documentation centre, and a multi-item Request a Quote
              system.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] px-5 py-2.5 text-[14px] font-semibold text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AlloyImage
              src={MEDIA.facility}
              alt="Clean modern aerospace metal distribution facility and wire inspection table"
              aspect="16/9"
              className="rounded-lg border border-[#DCE4EB]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6F8] py-16 border-t border-[#DCE4EB]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[26px] sm:text-[30px] font-bold text-[#10243A] mb-8">
            Core Redesign Pillars
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Layers,
                title: 'Specification-First Architecture',
                text: 'Product pages, category hubs, and tables prioritize AWS/AMS references, diameters, forms, and chemical composition over clutter.',
              },
              {
                icon: Shield,
                title: 'Transparent Documentation UX',
                text: 'Clear separation between demonstration sample documents and future verified OEM PDFs, material test reports, and SDS archives.',
              },
              {
                icon: Globe,
                title: 'SEO, GEO, AEO & Mobile Readiness',
                text: 'Built with semantic headings, breadcrumbs, Schema.org structured data, sitemap, robots.txt, and responsive touch-friendly controls.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#DCE4EB] bg-white p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#10243A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#526477]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-lg border border-[#DCE4EB] bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#244B68] mb-1">
                <CheckCircle2 className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
                Concept Redesign Notice
              </div>
              <p className="text-[14px] leading-relaxed text-[#526477]">
                <strong>Concept Redesign Demonstration – Prepared by Orion Fx.</strong>{' '}
                This application is an independent demonstration inspired by the
                public product focus of weldtool.com. It does not claim official
                endorsement, live inventory, verified certifications, or pricing from
                WeldTool Technologies.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center justify-center rounded-md bg-[#10243A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#244B68] whitespace-nowrap shrink-0"
            >
              Preview RFQ Flow
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
