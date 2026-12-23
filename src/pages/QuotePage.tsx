import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { INDUSTRIES, PRODUCTS } from '../data/catalog';
import type {
  Product,
  ProductForm,
  QuoteItem,
  QuoteSubmission,
  RouteName,
} from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface QuotePageProps {
  items: QuoteItem[];
  onNavigate: (route: RouteName, param?: string) => void;
  onAddProduct: (
    product: Product,
    diameter: string,
    form: ProductForm,
    quantity: number,
    unit: 'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs',
  ) => void;
  onUpdateItem: (
    index: number,
    patch: Partial<Pick<QuoteItem, 'diameter' | 'form' | 'quantity' | 'unit'>>,
  ) => void;
  onRemoveItem: (index: number) => void;
  onCompleteSubmission: (submission: QuoteSubmission) => void;
}

export function QuotePage({
  items,
  onNavigate,
  onAddProduct,
  onUpdateItem,
  onRemoveItem,
  onCompleteSubmission,
}: QuotePageProps) {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('United States');
  const [industry, setIndustry] = useState(INDUSTRIES[0].name);
  const [urgency, setUrgency] = useState('Standard RFQ (2–5 business days)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<QuoteSubmission | null>(null);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const handleQuickAdd = () => {
    onAddProduct(
      selectedProduct,
      selectedProduct.diameters[0] ?? 'Custom',
      selectedProduct.forms[0] ?? 'Spool Wire',
      25,
      'lbs',
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!company.trim()) nextErrors.company = 'Please enter your company name.';
    if (!contactName.trim()) nextErrors.contactName = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (items.length === 0 && !notes.trim()) {
      nextErrors.items =
        'Add at least one product line item or describe your material requirements in the technical notes.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refNum = `WT-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const submission: QuoteSubmission = {
      reference: refNum,
      submittedAt: new Date().toLocaleString(),
      company: company.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      country: country.trim(),
      industry,
      urgency,
      notes: notes.trim(),
      items: [...items],
    };
    setReceipt(submission);
    onCompleteSubmission(submission);
  };

  if (receipt) {
    return (
      <>
        <SeoHead
          title="Demo Quote Reference Generated"
          description="Simulated Request a Quote confirmation inside the WeldTool 2.0 concept redesign."
          canonicalPath="/quote"
        />
        <section className="bg-[#F3F6F8] py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-[#DCE4EB] bg-white p-8 shadow-sm">
              <div className="flex items-start gap-3 mb-5">
                <CheckCircle2
                  className="h-8 w-8 text-[#244B68] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[12.5px] font-semibold text-[#C8660C]">
                    Simulated Local Submission — Not Sent Externally
                  </p>
                  <h1 className="font-display text-[28px] font-bold text-[#10243A]">
                    Demo Quote Request Logged
                  </h1>
                </div>
              </div>

              <div className="rounded-md bg-[#F3F6F8] border border-[#DCE4EB] p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] text-[#526477]">Reference Number</p>
                  <p className="font-mono text-[20px] font-semibold text-[#10243A] tabular-nums">
                    {receipt.reference}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[12px] text-[#526477]">Timestamp</p>
                  <p className="text-[13.5px] font-medium text-[#10243A]">
                    {receipt.submittedAt}
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] mb-6 border-b border-[#DCE4EB] pb-6">
                <div>
                  <dt className="text-[#526477] text-[12px]">Company</dt>
                  <dd className="font-semibold text-[#10243A]">{receipt.company}</dd>
                </div>
                <div>
                  <dt className="text-[#526477] text-[12px]">Contact</dt>
                  <dd className="font-semibold text-[#10243A]">
                    {receipt.contactName}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#526477] text-[12px]">Email / Phone</dt>
                  <dd className="text-[#10243A]">
                    {receipt.email} · {receipt.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#526477] text-[12px]">Sector &amp; Priority</dt>
                  <dd className="text-[#10243A]">
                    {receipt.industry} · {receipt.urgency}
                  </dd>
                </div>
              </dl>

              {receipt.items.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-[15px] font-semibold text-[#10243A] mb-3">
                    Requested Alloy Line Items ({receipt.items.length})
                  </h2>
                  <div className="divide-y divide-[#DCE4EB] rounded-md border border-[#DCE4EB]">
                    {receipt.items.map((item, idx) => (
                      <div
                        key={`${item.productId}-${idx}`}
                        className="flex items-center justify-between px-4 py-3 text-[13.5px]"
                      >
                        <div>
                          <span className="font-mono text-[#244B68] mr-2">
                            {item.code}
                          </span>
                          <span className="font-semibold text-[#10243A]">
                            {item.name}
                          </span>
                          <span className="block text-[12px] text-[#526477]">
                            {item.form} · Dia. {item.diameter}
                          </span>
                        </div>
                        <span className="font-semibold text-[#10243A] tabular-nums">
                          {item.quantity} {item.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {receipt.notes && (
                <div className="mb-6">
                  <h2 className="text-[14px] font-semibold text-[#10243A] mb-1">
                    Technical Requirements
                  </h2>
                  <p className="text-[13.5px] text-[#526477] whitespace-pre-line">
                    {receipt.notes}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print Demo Summary
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A]"
                >
                  Continue Browsing Alloys
                </button>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="text-[13.5px] font-medium text-[#526477] hover:text-[#10243A]"
                >
                  Start Another Demo RFQ
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Request a Quote – Multi-Alloy RFQ Builder"
        description="Build a specialty welding alloy quotation request with custom diameters, forms, quantities, and technical specifications."
        canonicalPath="/quote"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Request a Quote' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Request a Quote
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Select one or multiple specialty filler metals, choose diameters and
            quantities, and submit your simulated RFQ locally to receive a demo
            reference number.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F8] py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[13px] text-[#7A3F06]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
            <p>
              Demonstration RFQ workflow only: submissions are simulated in your
              browser and are <strong>not</strong> sent to WeldTool Technologies.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Line Items Selector & Editor */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-lg border border-[#DCE4EB] bg-white p-6">
                <h2 className="text-[18px] font-bold text-[#10243A] mb-4">
                  1. Add Products to Quotation List
                </h2>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="quote-product-select" className="sr-only">
                    Select a specialty welding alloy
                  </label>
                  <select
                    id="quote-product-select"
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="flex-1 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code} — {p.name} ({p.specification})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add Line Item
                  </button>
                </div>

                {errors.items && (
                  <p className="mt-3 text-[13px] font-medium text-red-700">
                    {errors.items}
                  </p>
                )}

                <div className="mt-6">
                  {items.length === 0 ? (
                    <div className="rounded-md border border-dashed border-[#DCE4EB] bg-[#F3F6F8] py-8 px-4 text-center text-[14px] text-[#526477]">
                      No products added yet. Select an alloy above or browse the{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('products')}
                        className="font-semibold text-[#244B68] underline"
                      >
                        Products Catalogue
                      </button>
                      .
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item, idx) => {
                        const prod = PRODUCTS.find((p) => p.id === item.productId);
                        const diaOptions = prod?.diameters ?? [item.diameter];
                        const formOptions = prod?.forms ?? [item.form];
                        return (
                          <div
                            key={`${item.productId}-${idx}`}
                            className="rounded-md border border-[#DCE4EB] bg-[#F3F6F8] p-4"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <div>
                                <p className="font-mono text-[12px] text-[#244B68] tabular-nums">
                                  {item.code} · {item.specification}
                                </p>
                                <h3 className="text-[15px] font-semibold text-[#10243A]">
                                  {item.name}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(idx)}
                                className="rounded p-1.5 text-[#526477] hover:bg-white hover:text-red-700"
                                aria-label={`Remove ${item.name}`}
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              <div>
                                <label className="block text-[11.5px] font-medium text-[#526477] mb-1">
                                  Form
                                </label>
                                <select
                                  value={item.form}
                                  onChange={(e) =>
                                    onUpdateItem(idx, {
                                      form: e.target.value as ProductForm,
                                    })
                                  }
                                  className="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A]"
                                >
                                  {formOptions.map((f) => (
                                    <option key={f} value={f}>
                                      {f}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-medium text-[#526477] mb-1">
                                  Diameter
                                </label>
                                <select
                                  value={item.diameter}
                                  onChange={(e) =>
                                    onUpdateItem(idx, {
                                      diameter: e.target.value,
                                    })
                                  }
                                  className="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 font-mono text-[12.5px] text-[#10243A]"
                                >
                                  {diaOptions.map((d) => (
                                    <option key={d} value={d}>
                                      {d}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-medium text-[#526477] mb-1">
                                  Quantity
                                </label>
                                <input
                                  type="number"
                                  min={1}
                                  value={item.quantity}
                                  onChange={(e) =>
                                    onUpdateItem(idx, {
                                      quantity: Math.max(
                                        1,
                                        Number(e.target.value) || 1,
                                      ),
                                    })
                                  }
                                  className="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A] tabular-nums"
                                />
                              </div>
                              <div>
                                <label className="block text-[11.5px] font-medium text-[#526477] mb-1">
                                  Unit
                                </label>
                                <select
                                  value={item.unit}
                                  onChange={(e) =>
                                    onUpdateItem(idx, {
                                      unit: e.target.value as
                                        | 'lbs'
                                        | 'kg'
                                        | 'spools'
                                        | 'boxes'
                                        | 'pcs',
                                    })
                                  }
                                  className="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A]"
                                >
                                  <option value="lbs">lbs</option>
                                  <option value="kg">kg</option>
                                  <option value="spools">spools</option>
                                  <option value="boxes">boxes</option>
                                  <option value="pcs">pcs</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-[#DCE4EB] bg-white p-6">
                <h2 className="text-[18px] font-bold text-[#10243A] mb-3">
                  2. Additional Technical Requirements
                </h2>
                <label htmlFor="quote-notes" className="block text-[13px] text-[#526477] mb-2">
                  Specify required specification revisions, certifications (e.g.,
                  CMTR / C of C / DFARS), custom cut lengths, or non-standard alloys.
                </label>
                <textarea
                  id="quote-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Example: Require 36 in straight lengths, lot-specific CMTR, and AMS revision confirmation..."
                  className="w-full rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none"
                />
              </div>
            </div>

            {/* Right: Company & Contact Details */}
            <div className="lg:col-span-5">
              <div className="rounded-lg border border-[#DCE4EB] bg-white p-6 space-y-4 lg:sticky lg:top-[88px]">
                <h2 className="text-[18px] font-bold text-[#10243A]">
                  3. Company &amp; Contact Details
                </h2>

                <div>
                  <label htmlFor="rfq-company" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                    Company Name *
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="AeroFab Manufacturing"
                    className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                  />
                  {errors.company && (
                    <p className="mt-1 text-[12px] text-red-700">{errors.company}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="rfq-name" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                  />
                  {errors.contactName && (
                    <p className="mt-1 text-[12px] text-red-700">{errors.contactName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-email" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="rfq-phone" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                      Phone *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 010-0199"
                      className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-red-700">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-country" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                      Country / Region
                    </label>
                    <input
                      id="rfq-country"
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-industry" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                      Industry
                    </label>
                    <select
                      id="rfq-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      className="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                    >
                      {INDUSTRIES.map((i) => (
                        <option key={i.id} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-urgency" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                    Response Priority
                  </label>
                  <select
                    id="rfq-urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                  >
                    <option>Standard RFQ (2–5 business days)</option>
                    <option>Urgent Production Requirement</option>
                    <option>R&amp;D / Prototype Planning</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full min-h-[48px] items-center justify-center rounded-md bg-[#F28C28] px-5 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
                >
                  Submit Demo Quote Request
                </button>
                <p className="text-[12px] text-[#526477] text-center">
                  Generates a local confirmation &amp; reference number only.
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
