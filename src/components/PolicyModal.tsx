import { ShieldCheck, X } from 'lucide-react';

export interface PolicyItem {
  id: string;
  label: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const POLICIES: PolicyItem[] = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    summary:
      'Demonstration privacy notice explaining how local browser interactions are handled in WeldTool 2.0.',
    sections: [
      {
        heading: 'No External Data Collection',
        body: 'This concept redesign runs completely in your browser. Form entries inside Request a Quote and Contact Us are simulated locally and are not transmitted to external servers or third parties.',
      },
      {
        heading: 'Local Browser Storage',
        body: 'Only your demo quotation list and alloy comparison selections are stored in browser localStorage so your session persists across refreshes.',
      },
    ],
  },
  {
    id: 'terms',
    label: 'Terms of Use',
    summary:
      'Usage boundaries for this Orion Fx concept redesign demonstration.',
    sections: [
      {
        heading: 'Concept Proposal Only',
        body: 'WeldTool 2.0 is an independent redesign concept prepared by Orion Fx for presentation purposes. It does not constitute an official website, commercial offer, or endorsement by WeldTool Technologies.',
      },
      {
        heading: 'Illustrative Content',
        body: 'No pricing, delivery guarantees, warranty terms, or contractual obligations are created by interacting with this demonstration.',
      },
    ],
  },
  {
    id: 'disclaimer',
    label: 'Demo Data Disclaimer',
    summary:
      'Clarification distinguishing sample catalog data from verified company inventory.',
    sections: [
      {
        heading: 'Sample Alloy Entries',
        body: 'Product codes, chemical composition ranges, available diameters, and downloadable text sheets are illustrative examples created to demonstrate layout and UX.',
      },
      {
        heading: 'Engineering Verification',
        body: 'Never use demonstration specifications or simulated AI assistant matches for weld procedure qualification, structural design, or regulatory compliance.',
      },
    ],
  },
  {
    id: 'quality',
    label: 'Quality & Traceability Policy',
    summary:
      'Illustrative structure for future quality, lot-traceability, and documentation policies.',
    sections: [
      {
        heading: 'No Fabricated Certifications',
        body: 'This demonstration intentionally avoids inventing official ISO, AS9100, Nadcap, DFARS, or mill test certificate claims for WeldTool Technologies.',
      },
      {
        heading: 'Production Integration Ready',
        body: 'Prior to live deployment, verified OEM quality certificates, SDS archives, and lot-traceable documentation links should replace all demo placeholders.',
      },
    ],
  },
  {
    id: 'cookies',
    label: 'Cookie Notice',
    summary: 'Overview of client-side storage used by the demo application.',
    sections: [
      {
        heading: 'Zero Tracking Cookies',
        body: 'This redesign demonstration sets no advertising, analytics, or cross-site tracking cookies.',
      },
    ],
  },
  {
    id: 'accessibility',
    label: 'Accessibility Statement',
    summary: 'Design commitment toward readable, keyboard-friendly navigation.',
    sections: [
      {
        heading: 'Accessible Standards Target',
        body: 'Built with semantic HTML landmarks, high-contrast Navy/White/Orange pairings, visible focus rings, descriptive alt text, and touch-friendly controls for mobile and tablet devices.',
      },
    ],
  },
];

interface PolicyModalProps {
  policy: PolicyItem | null;
  onClose: () => void;
}

export function PolicyModal({ policy, onClose }: PolicyModalProps) {
  if (!policy) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
    >
      <div className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-4 text-white">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[11.5px] text-slate-300">
                Demo Policy · Concept Redesign
              </p>
              <h2 id="policy-modal-title" className="text-[18px] font-semibold leading-snug">
                {policy.label}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close policy dialog"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <p className="text-[14.5px] leading-relaxed text-[#526477]">
            {policy.summary}
          </p>
          {policy.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="text-[15px] font-semibold text-[#10243A]">
                {section.heading}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#526477]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#10243A]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
