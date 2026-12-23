import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  FileText,
  GitCompareArrows,
  Plus,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product, TechnicalDocument } from '../types';
import { getRelatedDocs, smartSearchProducts } from '../utils/productSearch';

interface AssistantMatch {
  product: Product;
  matchReasons: string[];
  docs: TechnicalDocument[];
}

interface Message {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  matches?: AssistantMatch[];
}

interface MaterialAssistantProps {
  open: boolean;
  initialQuery?: string;
  compareIds: string[];
  onClose: () => void;
  onViewProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
  onToggleCompare: (productId: string) => void;
  onOpenDoc: (doc: TechnicalDocument) => void;
}

const PROMPT_GROUPS: { label: string; query: string }[] = [
  { label: 'Nickel / Seawater', query: 'Nickel alloy for seawater exhaust piping' },
  { label: 'Aerospace Titanium', query: 'Titanium wire AMS 4954 for brackets' },
  { label: 'Vacuum Brazing', query: 'Vacuum brazing foil for heat exchangers' },
  { label: 'Micro-TIG / Tooling', query: 'Fine micro-wire for laser mold repair' },
  { label: 'Aluminium 6061', query: 'Aluminum filler wire for 6061 fabrication' },
];

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  text: 'Enter a material name, application, alloy grade, AWS/AMS specification, or welding requirement below. I will match relevant entries from the local demonstration catalogue with direct links to specifications and sample documentation.',
};

function buildAssistantResponse(query: string): {
  reply: string;
  matches: AssistantMatch[];
} {
  const results = smartSearchProducts(query).slice(0, 3);

  if (results.length > 0) {
    return {
      reply: `I found ${results.length} illustrative catalogue ${results.length === 1 ? 'entry' : 'entries'} matching "${query}". Review the product details, sample technical documents, and comparison options below before consulting qualified engineering personnel.`,
      matches: results.map((r) => ({
        product: r.product,
        matchReasons: r.matchReasons,
        docs: getRelatedDocs(r.product),
      })),
    };
  }

  const fallback = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  return {
    reply: `No exact match was found for "${query}" in this demonstration catalogue. Try an alloy family (nickel, titanium, aluminum, cobalt, copper, stainless, brazing), a specification (AMS 5837, AMS 4954), or explore these featured sample alloys:`,
    matches: fallback.map((product) => ({
      product,
      matchReasons: ['Featured demo catalogue entry'],
      docs: getRelatedDocs(product),
    })),
  };
}

export function MaterialAssistant({
  open,
  initialQuery,
  compareIds,
  onClose,
  onViewProduct,
  onAddToQuote,
  onToggleCompare,
  onOpenDoc,
}: MaterialAssistantProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);

  const runQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const { reply, matches } = buildAssistantResponse(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply,
        matches,
      },
    ]);
    setInput('');
  };

  useEffect(() => {
    if (open && initialQuery && initialQuery.trim()) {
      runQuery(initialQuery.trim());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuery]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runQuery(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1929]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-drawer-title"
    >
      <button
        type="button"
        className="flex-1 cursor-default"
        onClick={onClose}
        aria-label="Close material assistant"
      />
      <aside className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#10243A] px-5 sm:px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F28C28]/20 text-[#F28C28]">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="assistant-drawer-title" className="text-[16px] font-semibold">
                AI Welding Material Assistant
              </h2>
              <p className="text-[11.5px] text-slate-300">
                Simulated assistant · Local demo catalogue
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                title="Restart conversation"
                aria-label="Restart conversation"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white"
              aria-label="Close assistant"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mandatory Engineering Verification Disclaimer */}
        <div className="flex items-start gap-2.5 border-b border-[#DCE4EB] bg-[#FFF2E5] px-5 py-3 text-[12px] text-[#7A3F06]">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
          <p className="leading-snug">
            <strong>Informational Only:</strong> Suggestions are simulated from
            sample catalogue data and must be verified by qualified welding or
            materials engineering personnel prior to use.
          </p>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[92%] rounded-lg px-4 py-3 text-[13.5px] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#244B68] text-white'
                    : 'border border-[#DCE4EB] bg-[#F3F6F8] text-[#10243A]'
                }`}
              >
                {msg.text}
              </div>

              {msg.matches && msg.matches.length > 0 && (
                <div className="mt-3 w-full space-y-3">
                  {msg.matches.map(({ product: p, matchReasons, docs }) => {
                    const isCompared = compareIds.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        className="rounded-lg border border-[#DCE4EB] bg-white p-4 space-y-3"
                      >
                        <div>
                          <p className="font-mono text-[11.5px] text-[#244B68] tabular-nums">
                            {p.code} · {p.specification}
                          </p>
                          <h3 className="text-[15px] font-semibold text-[#10243A]">
                            {p.name}
                          </h3>
                          {matchReasons.length > 0 && (
                            <p className="mt-1 text-[12px] text-[#526477]">
                              Matched via: {matchReasons.join(' · ')}
                            </p>
                          )}
                        </div>

                        {docs.length > 0 && (
                          <div className="border-t border-[#DCE4EB] pt-2.5 flex flex-wrap gap-2">
                            {docs.map((doc) => (
                              <button
                                key={doc.id}
                                type="button"
                                onClick={() => onOpenDoc(doc)}
                                className="inline-flex items-center gap-1 rounded border border-[#DCE4EB] bg-[#F8FAFC] px-2 py-1 text-[11.5px] font-medium text-[#244B68] hover:border-[#244B68] hover:bg-white"
                              >
                                <FileText className="h-3 w-3 shrink-0" aria-hidden="true" />
                                {doc.type}
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onViewProduct(p);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-[#DCE4EB] px-3 py-1.5 text-[12.5px] font-medium text-[#244B68] hover:bg-[#F3F6F8]"
                          >
                            Product Details
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onAddToQuote(p)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#F28C28] px-3 py-1.5 text-[12.5px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            Add to Quote
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(p.id)}
                            aria-pressed={isCompared}
                            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-[12.5px] font-medium ${
                              isCompared
                                ? 'border-[#10243A] bg-[#10243A] text-white'
                                : 'border-[#DCE4EB] text-[#526477] hover:border-[#244B68] hover:text-[#10243A]'
                            }`}
                          >
                            <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                            {isCompared ? 'Compared' : 'Compare'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}

          {messages.length === 1 && (
            <div className="pt-2">
              <p className="text-[12.5px] font-semibold text-[#10243A] mb-2.5">
                Example requirements to test:
              </p>
              <div className="grid grid-cols-1 gap-2">
                {PROMPT_GROUPS.map((item) => (
                  <button
                    key={item.query}
                    type="button"
                    onClick={() => runQuery(item.query)}
                    className="flex items-center justify-between gap-3 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#244B68] hover:bg-[#F3F6F8]"
                  >
                    <span className="min-w-0">
                      <span className="block text-[11.5px] font-semibold text-[#244B68]">
                        {item.label}
                      </span>
                      <span className="block text-[13px] text-[#526477] truncate">
                        {item.query}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#244B68] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-[#DCE4EB] bg-[#F3F6F8] p-4 flex items-center gap-2"
        >
          <label htmlFor="assistant-input" className="sr-only">
            Enter material name, alloy grade, application, or welding requirement
          </label>
          <input
            id="assistant-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., Alloy 625, titanium exhaust, vacuum brazing..."
            className="flex-1 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md bg-[#F28C28] text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white disabled:opacity-45"
            aria-label="Send query"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </aside>
    </div>
  );
}
