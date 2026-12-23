import { useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS, TECHNICAL_DOCS } from '../data/catalog';
import type { Product, TechnicalDocument } from '../types';
import { AlloyImage } from './AlloyImage';

interface CompareDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onAddProduct: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  onAddToQuote: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onOpenDoc: (doc: TechnicalDocument) => void;
}

export function CompareDrawer({
  open,
  products,
  onClose,
  onAddProduct,
  onRemove,
  onClear,
  onAddToQuote,
  onViewProduct,
  onOpenDoc,
}: CompareDrawerProps) {
  const [highlightDiffs, setHighlightDiffs] = useState(false);
  const [addSelectId, setAddSelectId] = useState('');

  const availableToAdd = useMemo(
    () => PRODUCTS.filter((p) => !products.some((sel) => sel.id === p.id)),
    [products],
  );

  if (!open) return null;

  const isDifferent = (values: string[]) => new Set(values).size > 1;

  const handleAddSelect = () => {
    const targetId = addSelectId || availableToAdd[0]?.id;
    if (targetId && products.length < 4) {
      onAddProduct(targetId);
      setAddSelectId('');
    }
  };

  const rows: {
    key: string;
    label: string;
    note?: string;
    diff: boolean;
    render: (p: Product) => ReactNode;
  }[] = [
    {
      key: 'code',
      label: 'Product Code',
      diff: isDifferent(products.map((p) => p.code)),
      render: (p) => (
        <span className="font-mono font-medium text-[#244B68] tabular-nums">
          {p.code}
        </span>
      ),
    },
    {
      key: 'category',
      label: 'Alloy Category',
      diff: isDifferent(products.map((p) => p.categoryLabel)),
      render: (p) => <span className="text-[#10243A]">{p.categoryLabel}</span>,
    },
    {
      key: 'spec',
      label: 'Reference Spec',
      note: 'Sample info',
      diff: isDifferent(products.map((p) => p.specification)),
      render: (p) => (
        <span className="font-mono text-[#10243A] tabular-nums">
          {p.specification}
        </span>
      ),
    },
    {
      key: 'forms',
      label: 'Product Forms',
      diff: isDifferent(products.map((p) => p.forms.join(', '))),
      render: (p) => <span className="text-[#526477]">{p.forms.join(', ')}</span>,
    },
    {
      key: 'diameters',
      label: 'Available Diameters',
      note: 'Sample sizes',
      diff: isDifferent(products.map((p) => p.diameters.join(', '))),
      render: (p) => (
        <span className="text-[#526477] tabular-nums">
          {p.diameters.join(', ')}
        </span>
      ),
    },
    {
      key: 'composition',
      label: 'Nominal Composition',
      note: 'Demo ref.',
      diff: isDifferent(
        products.map((p) =>
          p.nominalComposition.map((c) => `${c.element}:${c.range}`).join('|'),
        ),
      ),
      render: (p) => (
        <ul className="space-y-1 text-[#526477] tabular-nums">
          {p.nominalComposition.slice(0, 4).map((c) => (
            <li key={c.element}>
              <span className="font-mono font-medium text-[#10243A]">
                {c.element}:
              </span>{' '}
              {c.range}
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: 'applications',
      label: 'Applications',
      diff: isDifferent(products.map((p) => p.applications.join('|'))),
      render: (p) => (
        <ul className="space-y-1 text-[#526477]">
          {p.applications.slice(0, 3).map((app) => (
            <li key={app} className="leading-snug">
              · {app}
            </li>
          ))}
        </ul>
      ),
    },
    {
      key: 'industries',
      label: 'Primary Industries',
      diff: isDifferent(products.map((p) => p.industries.join('|'))),
      render: (p) => (
        <span className="text-[#526477]">{p.industries.join(' · ')}</span>
      ),
    },
    {
      key: 'docs',
      label: 'Documentation',
      note: 'Demo files',
      diff: isDifferent(products.map((p) => p.docIds.join('|'))),
      render: (p) => {
        const docs = TECHNICAL_DOCS.filter((d) => p.docIds.includes(d.id));
        if (docs.length === 0) {
          return <span className="text-[#526477]">No sample files attached</span>;
        }
        return (
          <div className="flex flex-col gap-1.5 items-start">
            {docs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onOpenDoc(doc)}
                className="inline-flex items-center gap-1.5 text-left text-[12px] font-medium text-[#244B68] hover:text-[#F28C28] hover:underline"
              >
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{doc.type}</span>
              </button>
            ))}
          </div>
        );
      },
    },
  ];

  const visibleRows =
    highlightDiffs && products.length > 1 ? rows.filter((r) => r.diff) : rows;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-3 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#10243A] px-5 sm:px-6 py-4 text-white">
          <div>
            <h2 id="compare-modal-title" className="text-[18px] font-semibold tabular-nums">
              Product Comparison ({products.length}/4)
            </h2>
            <p className="text-[12px] text-slate-300">
              Compare specifications, forms, applications, and documentation side by side
            </p>
          </div>
          <div className="flex items-center gap-3">
            {products.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="text-[13px] font-medium text-slate-300 hover:text-white"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white"
              aria-label="Close comparison dialog"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Controls & Sample Data Notice */}
        <div className="flex flex-col gap-3 border-b border-[#DCE4EB] bg-[#F3F6F8] px-5 sm:px-6 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-2 text-[12px] text-[#7A3F06]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
            <span>
              Sample information only — specifications and certifications must be verified
              against official mill test reports prior to ordering.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {products.length > 1 && (
              <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#10243A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={highlightDiffs}
                  onChange={(e) => setHighlightDiffs(e.target.checked)}
                  className="h-4 w-4 accent-[#F28C28]"
                />
                Differences only
              </label>
            )}

            {products.length < 4 && availableToAdd.length > 0 && (
              <div className="flex items-center gap-1.5">
                <label htmlFor="compare-add-select" className="sr-only">
                  Add another alloy to compare
                </label>
                <select
                  id="compare-add-select"
                  value={addSelectId || availableToAdd[0]?.id || ''}
                  onChange={(e) => setAddSelectId(e.target.value)}
                  className="max-w-[190px] rounded-md border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[12.5px] text-[#10243A]"
                >
                  {availableToAdd.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.code} — {p.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddSelect}
                  className="inline-flex items-center gap-1 rounded-md bg-[#244B68] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto p-5 sm:p-6">
          {products.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="text-[17px] font-semibold text-[#10243A]">
                Select up to 4 alloys to compare
              </p>
              <p className="text-[14px] text-[#526477] max-w-md mx-auto">
                Use the dropdown above or click the compare icon on any product card
                in the Shop catalogue to inspect specifications side by side.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop / Tablet Side-by-Side Comparison Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#DCE4EB]">
                      <th className="w-44 py-3 pr-4 font-semibold text-[#526477] align-bottom">
                        Attribute
                      </th>
                      {products.map((p) => (
                        <th key={p.id} className="w-56 px-3 pb-4 align-top">
                          <div className="flex flex-col gap-2">
                            <AlloyImage
                              src={p.image}
                              alt={p.imageAlt}
                              aspect="4/3"
                              tone={p.imageTone}
                              className="rounded-md border border-[#DCE4EB]"
                            />
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onViewProduct(p);
                                }}
                                className="text-left text-[14px] font-semibold text-[#10243A] hover:text-[#244B68]"
                              >
                                {p.name}
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemove(p.id)}
                                className="rounded p-1 text-[#526477] hover:bg-[#F3F6F8] hover:text-red-700 shrink-0"
                                aria-label={`Remove ${p.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE4EB]">
                    {visibleRows.map((row) => (
                      <tr
                        key={row.key}
                        className={
                          row.diff && products.length > 1
                            ? 'bg-[#FFF9F2]'
                            : 'bg-white'
                        }
                      >
                        <td className="py-3.5 pr-4 align-top">
                          <span className="block font-semibold text-[#10243A]">
                            {row.label}
                          </span>
                          {row.note && (
                            <span className="text-[11px] text-[#526477]">
                              {row.note}
                            </span>
                          )}
                        </td>
                        {products.map((p) => (
                          <td key={p.id} className="px-3 py-3.5 align-top">
                            {row.render(p)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <td className="py-4 pr-4 font-semibold text-[#10243A]">
                        Action
                      </td>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-4">
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => onAddToQuote(p)}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F28C28] px-3 py-2 text-[13px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Add to Quote
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onViewProduct(p);
                              }}
                              className="w-full rounded-md border border-[#DCE4EB] py-1.5 text-[12px] font-medium text-[#244B68] hover:bg-[#F3F6F8]"
                            >
                              View Full Specs
                            </button>
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile Responsive Stacked Comparison Cards */}
              <div className="md:hidden space-y-5">
                {products.map((p) => {
                  const docs = TECHNICAL_DOCS.filter((d) => p.docIds.includes(d.id));
                  return (
                    <article
                      key={p.id}
                      className="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white"
                    >
                      <div className="flex items-start justify-between gap-3 border-b border-[#DCE4EB] bg-[#F8FAFC] p-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <AlloyImage
                            src={p.image}
                            alt={p.imageAlt}
                            tone={p.imageTone}
                            className="h-14 w-16 shrink-0 rounded border border-[#DCE4EB]"
                          />
                          <div className="min-w-0">
                            <p className="font-mono text-[11.5px] text-[#244B68] tabular-nums">
                              {p.code} · {p.categoryLabel}
                            </p>
                            <h3 className="text-[15px] font-semibold text-[#10243A] truncate">
                              {p.name}
                            </h3>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          className="rounded p-1.5 text-[#526477] hover:bg-white hover:text-red-700"
                          aria-label={`Remove ${p.name}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <dl className="divide-y divide-[#DCE4EB] px-4 text-[13px]">
                        <div className="py-2.5 flex justify-between gap-3">
                          <dt className="text-[#526477]">Sample Spec</dt>
                          <dd className="font-mono text-[#10243A] text-right tabular-nums">
                            {p.specification}
                          </dd>
                        </div>
                        <div className="py-2.5 flex justify-between gap-3">
                          <dt className="text-[#526477]">Forms</dt>
                          <dd className="text-[#10243A] text-right">
                            {p.forms.join(', ')}
                          </dd>
                        </div>
                        <div className="py-2.5">
                          <dt className="text-[#526477] mb-1">Sample Diameters</dt>
                          <dd className="text-[#10243A] tabular-nums">
                            {p.diameters.join(', ')}
                          </dd>
                        </div>
                        <div className="py-2.5">
                          <dt className="text-[#526477] mb-1">Applications</dt>
                          <dd className="text-[#10243A]">
                            {p.applications.slice(0, 2).join(' · ')}
                          </dd>
                        </div>
                        {docs.length > 0 && (
                          <div className="py-2.5">
                            <dt className="text-[#526477] mb-1.5">Demo Docs</dt>
                            <dd className="flex flex-wrap gap-2">
                              {docs.map((doc) => (
                                <button
                                  key={doc.id}
                                  type="button"
                                  onClick={() => onOpenDoc(doc)}
                                  className="inline-flex items-center gap-1 rounded border border-[#DCE4EB] px-2 py-1 text-[11.5px] font-medium text-[#244B68]"
                                >
                                  <FileText className="h-3 w-3" aria-hidden="true" />
                                  {doc.type}
                                </button>
                              ))}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <div className="border-t border-[#DCE4EB] p-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToQuote(p)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#F28C28] py-2 text-[13px] font-semibold text-[#0B1929]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          Add to Quote
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onViewProduct(p);
                          }}
                          className="rounded-md border border-[#DCE4EB] px-3.5 py-2 text-[13px] font-medium text-[#244B68]"
                        >
                          Details
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
