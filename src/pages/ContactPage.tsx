import { useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, Info, Mail, MessageSquare } from 'lucide-react';
import type { RouteName } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface ContactPageProps {
  onNavigate: (route: RouteName, param?: string) => void;
  onOpenAssistant: () => void;
}

export function ContactPage({ onNavigate, onOpenAssistant }: ContactPageProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Technical Material Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [refNumber, setRefNumber] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters describing your enquiry.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setRefNumber(`WT-INQ-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  return (
    <>
      <SeoHead
        title="Contact Us – Customer Enquiry (Demo)"
        description="Submit a simulated technical or procurement enquiry inside the WeldTool 2.0 concept redesign demonstration."
        canonicalPath="/contact"
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Contact Us' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Test the customer enquiry workflow below. Official WeldTool contact
            channels are intentionally omitted from this concept redesign.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F6F8] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-lg border border-[#DCE4EB] bg-white p-6 space-y-4">
              <h2 className="text-[19px] font-bold text-[#10243A]">
                Demo Concept Channels
              </h2>
              <div className="flex items-start gap-3 text-[14px] text-[#526477]">
                <Info className="h-5 w-5 text-[#F28C28] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  To avoid inventing official company details, street addresses,
                  direct phone numbers, and corporate emails are excluded from this
                  presentation build prepared by Orion Fx.
                </p>
              </div>
              <div className="flex items-start gap-3 text-[14px] text-[#526477]">
                <Mail className="h-5 w-5 text-[#244B68] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  All enquiries submitted on this page are simulated locally in your
                  browser and return a demonstration reference number.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#244B68] p-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="h-5 w-5 text-[#F28C28]" aria-hidden="true" />
                <h2 className="text-[18px] font-bold">
                  Looking for a Quick Alloy Match?
                </h2>
              </div>
              <p className="text-[14px] text-slate-200 mb-5">
                Launch the simulated Material Assistant to search sample catalog
                alloys by application, base metal, or specification keyword.
              </p>
              <button
                type="button"
                onClick={onOpenAssistant}
                className="w-full rounded-md bg-white px-4 py-2.5 text-[14px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]"
              >
                Open Material Assistant (Demo)
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#DCE4EB] bg-white p-6 sm:p-8">
              {refNumber ? (
                <div className="py-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-7 w-7 text-[#244B68] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#C8660C]">
                        Simulated Enquiry Confirmation — Not Sent Externally
                      </p>
                      <h2 className="font-display text-[24px] font-bold text-[#10243A]">
                        Thank you, {name}
                      </h2>
                    </div>
                  </div>
                  <p className="text-[14.5px] text-[#526477]">
                    Your demonstration enquiry under <strong>{topic}</strong> has
                    been recorded locally with reference:
                  </p>
                  <p className="font-mono text-[20px] font-semibold text-[#10243A] tabular-nums bg-[#F3F6F8] border border-[#DCE4EB] rounded-md px-4 py-3 inline-block">
                    {refNumber}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setRefNumber(null);
                        setMessage('');
                      }}
                      className="rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A]"
                    >
                      Send Another Demo Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-start gap-2.5 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[12.5px] text-[#7A3F06]">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
                    <p>
                      Simulated contact form for concept presentation only. No data
                      leaves your browser.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="c-company" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                        Company / Organization
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-email" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                        Email Address *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="c-topic" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                        Enquiry Topic
                      </label>
                      <select
                        id="c-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none"
                      >
                        <option>Technical Material Enquiry</option>
                        <option>Custom Diameter / Cut Length</option>
                        <option>Documentation / Certification Request</option>
                        <option>International Distribution</option>
                        <option>Redesign Concept Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-[13px] font-semibold text-[#10243A] mb-1">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your alloy specification, welding process, or enquiry..."
                      className="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] text-red-700">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#F28C28] px-6 py-2.5 text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white"
                  >
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
