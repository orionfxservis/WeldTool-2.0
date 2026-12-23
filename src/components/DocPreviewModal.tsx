import { AlertTriangle, Download, FileText, X } from 'lucide-react';
import type { TechnicalDocument } from '../types';

interface DocPreviewModalProps {
  doc: TechnicalDocument | null;
  onClose: () => void;
}

export function DocPreviewModal({ doc, onClose }: DocPreviewModalProps) {
  if (!doc) return null;

  const handleDownloadDemo = () => {
    const content = [
      '====================================================================',
      'WELDTOOL 2.0 — CONCEPT REDESIGN DEMONSTRATION DOCUMENT',
      'Prepared by Orion Fx (Not an official WeldTool Technologies release)',
      '====================================================================',
      '',
      `Title:       ${doc.title}`,
      `Demo Code:   ${doc.code}`,
      `Type:        ${doc.type}`,
      `Category:    ${doc.categoryLabel}`,
      `Updated:     ${doc.updatedDate}`,
      '',
      'NOTICE:',
      doc.demoNotice,
      '',
      'SUMMARY:',
      doc.summary,
      '',
      'DOCUMENT HIGHLIGHTS:',
      ...doc.highlights.map((h) => `- ${h}`),
      '',
      '====================================================================',
      'Replace this demonstration text file with verified OEM PDF documents',
      'prior to production launch.',
      '====================================================================',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.code}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-preview-title"
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-4 text-white">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-mono text-[12px] text-slate-300 tabular-nums">
                {doc.code} · {doc.type}
              </p>
              <h2 id="doc-preview-title" className="text-[18px] font-semibold leading-snug">
                {doc.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close document preview"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="flex items-start gap-3 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] p-4 text-[13px] text-[#7A3F06]">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
            <p className="leading-relaxed">{doc.demoNotice}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-[#DCE4EB] py-4 text-[13px]">
            <div>
              <p className="text-[#526477] text-[12px]">Category</p>
              <p className="font-semibold text-[#10243A]">{doc.categoryLabel}</p>
            </div>
            <div>
              <p className="text-[#526477] text-[12px]">Last Reviewed</p>
              <p className="font-semibold text-[#10243A]">{doc.updatedDate}</p>
            </div>
            <div>
              <p className="text-[#526477] text-[12px]">Format</p>
              <p className="font-semibold text-[#10243A]">{doc.format}</p>
            </div>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-[#10243A] mb-2">
              Document Summary
            </h3>
            <p className="text-[14px] leading-relaxed text-[#526477]">
              {doc.summary}
            </p>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-[#10243A] mb-2">
              Contents &amp; Notes
            </h3>
            <ul className="space-y-2 text-[14px] text-[#526477]">
              {doc.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#10243A] hover:bg-slate-50"
          >
            Close Preview
          </button>
          <button
            type="button"
            onClick={handleDownloadDemo}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1B3B52]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Demo File (.txt)
          </button>
        </div>
      </div>
    </div>
  );
}
