import { useState } from 'react';
import { ArrowRight, Globe, Info, Mail } from 'lucide-react';
import { ALLOY_CATEGORIES } from '../data/catalog';
import type { RouteName } from '../types';
import { BrandMark } from './BrandMark';
import { POLICIES, PolicyModal, type PolicyItem } from './PolicyModal';

interface FooterProps {
  onNavigate: (route: RouteName, param?: string) => void;
  onOpenAssistant: () => void;
}

export function Footer({ onNavigate, onOpenAssistant }: FooterProps) {
  const [activePolicy, setActivePolicy] = useState<PolicyItem | null>(null);
  return (
    <footer className="bg-[#10243A] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand summary */}
          <div>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mb-4 inline-flex items-center"
              aria-label="WeldTool 2.0 Home"
            >
              <BrandMark light />
            </button>
            <p className="text-[14px] leading-relaxed text-slate-300 max-w-xs">
              Modern B2B industrial demonstration showcasing specialty welding filler
              metals, alloy discovery, technical documentation, and structured RFQ
              workflows.
            </p>
            <div className="mt-5 flex flex-col gap-1.5 text-[12px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                Reference inspiration: weldtool.com
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-[#F28C28]" aria-hidden="true" />
                Illustrative demo catalog &amp; specs only
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {[
                { label: 'Home', route: 'home' as RouteName },
                { label: 'Products', route: 'categories' as RouteName },
                { label: 'Shop', route: 'products' as RouteName },
                { label: 'Line Card', route: 'line-card' as RouteName },
                { label: 'About Us', route: 'about' as RouteName },
                {
                  label: 'Product Data Sheets',
                  route: 'resources' as RouteName,
                  param: 'tab:docs',
                },
                { label: 'Contact Us', route: 'contact' as RouteName },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route, item.param)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="text-[#F28C28] hover:underline transition-colors"
                >
                  AI Material Assistant (Demo)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Alloy Categories */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-4">
              Alloy Categories
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {ALLOY_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', `category:${cat.id}`)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Demo Contact & Primary CTA */}
          <div>
            <h3 className="text-[15px] font-semibold text-white mb-4">
              Enquiry Desk (Demo)
            </h3>
            <p className="text-[13px] leading-relaxed text-slate-300 mb-4">
              Official company phone, street address, and email are intentionally
              omitted from this concept redesign. Use the interactive enquiry or RFQ
              forms to preview submissions locally.
            </p>
            <div className="mb-5 flex items-center gap-2 text-[13px] text-slate-300">
              <Mail className="h-4 w-4 text-[#F28C28] shrink-0" aria-hidden="true" />
              <span>Local demo submission only</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[14px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-slate-400">
            <p className="text-slate-200 font-medium">
              Concept Redesign Demonstration – Prepared by Orion Fx
            </p>
            <p>
              Not an official WeldTool Technologies website. Sample data for presentation only.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[12.5px] font-semibold text-white">
              Policies
            </span>
            <nav
              aria-label="Policies"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-slate-300"
            >
              {POLICIES.map((policy, idx) => (
                <span key={policy.id} className="inline-flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActivePolicy(policy)}
                    className="hover:text-[#F28C28] transition-colors whitespace-nowrap"
                  >
                    {policy.label}
                  </button>
                  {idx < POLICIES.length - 1 && (
                    <span aria-hidden="true" className="text-white/20 hidden sm:inline">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </nav>
          </div>
        </div>
      </div>
      <PolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </footer>
  );
}
