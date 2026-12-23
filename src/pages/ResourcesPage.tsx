import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  FileText,
  Search,
} from 'lucide-react';
import { FAQS, TECHNICAL_ARTICLES, TECHNICAL_DOCS } from '../data/catalog';
import type {
  DocType,
  RouteName,
  TechnicalArticle,
  TechnicalDocument,
} from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface ResourcesPageProps {
  initialTab?: 'docs' | 'articles' | 'faq';
  onNavigate: (route: RouteName, param?: string) => void;
  onOpenDoc: (doc: TechnicalDocument) => void;
  onOpenArticle: (article: TechnicalArticle) => void;
}

const DOC_TYPES: (DocType | 'All')[] = [
  'All',
  'Product Data Sheet',
  'Safety Data Sheet',
  'Material Certification',
  'Welding Guide',
];

export function ResourcesPage({
  initialTab = 'docs',
  onNavigate,
  onOpenDoc,
  onOpenArticle,
}: ResourcesPageProps) {
  const [sectionTab, setSectionTab] = useState<'docs' | 'articles' | 'faq'>(
    initialTab,
  );
  const [docType, setDocType] = useState<DocType | 'All'>('All');
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TECHNICAL_DOCS.filter((d) => {
      if (docType !== 'All' && d.type !== docType) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.categoryLabel.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q)
      );
    });
  }, [docType, search]);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return TECHNICAL_ARTICLES;
    return TECHNICAL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <>
      <SeoHead
        title="Technical Resources – Data Sheets, SDS, Guides & FAQs"
        description="Search sample Product Data Sheets, Safety Data Sheets, certification layouts, welding guides, and metallurgical articles. Demonstration content only."
        canonicalPath="/resources"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }}
      />

      <section className="bg-[#10243A] text-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            light
            onNavigate={onNavigate}
            items={[
              { label: 'Home', route: 'home' },
              { label: 'Technical Resources' },
            ]}
          />
          <h1 className="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">
            Technical Resources
          </h1>
          <p className="mt-2 max-w-2xl text-[15.5px] text-slate-200">
            Browse demonstration Product Data Sheets, Safety Data Sheets, sample
            certification templates, welding guides, and search-friendly engineering
            articles.
          </p>
        </div>
      </section>

      {/* Demo Warning Bar */}
      <div className="border-b border-[#F28C28]/35 bg-[#FFF2E5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-3 flex items-start gap-2.5 text-[13px] text-[#7A3F06]">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]" aria-hidden="true" />
          <p>
            All documents in this library are clearly labeled demonstration files
            prepared by Orion Fx. No official WeldTool Technologies certifications
            or lab test results are reproduced here.
          </p>
        </div>
      </div>

      {/* Controls */}
      <section className="border-b border-[#DCE4EB] bg-[#F3F6F8] py-5">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Resource sections">
            {[
              { id: 'docs', label: `Documentation (${TECHNICAL_DOCS.length})` },
              {
                id: 'articles',
                label: `Technical Articles (${TECHNICAL_ARTICLES.length})`,
              },
              { id: 'faq', label: `FAQs (${FAQS.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={sectionTab === tab.id}
                onClick={() =>
                  setSectionTab(tab.id as 'docs' | 'articles' | 'faq')
                }
                className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap tabular-nums ${
                  sectionTab === tab.id
                    ? 'bg-[#10243A] text-white'
                    : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {sectionTab !== 'faq' && (
            <div className="relative w-full md:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526477]"
                aria-hidden="true"
              />
              <label htmlFor="resources-search" className="sr-only">
                Search technical documents or articles
              </label>
              <input
                id="resources-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, alloy, code, topic..."
                className="w-full rounded-md border border-[#DCE4EB] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#10243A] placeholder:text-[#66788A] focus:border-[#244B68] focus:outline-none"
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {sectionTab === 'docs' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {DOC_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDocType(type)}
                    className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                      docType === type
                        ? 'bg-[#244B68] text-white'
                        : 'border border-[#DCE4EB] bg-white text-[#526477] hover:border-[#244B68] hover:text-[#10243A]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {filteredDocs.length === 0 ? (
                <div className="rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] py-12 text-center text-[14px] text-[#526477]">
                  No demonstration documents matched your filter.
                </div>
              ) : (
                <div className="divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">
                  {filteredDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F3F6F8]/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#526477]">
                          <span className="font-mono font-medium text-[#244B68] tabular-nums">
                            {doc.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{doc.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{doc.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>Reviewed {doc.updatedDate}</span>
                        </div>
                        <h2 className="mt-1 text-[16.5px] font-semibold text-[#10243A]">
                          {doc.title}
                        </h2>
                        <p className="mt-1 text-[13.5px] text-[#526477] max-w-2xl">
                          {doc.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenDoc(doc)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap shrink-0 self-start sm:self-center"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        Preview / Download Demo
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {sectionTab === 'articles' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col rounded-lg border border-[#DCE4EB] bg-white p-6 hover:border-[#244B68]/45 hover:shadow-md transition-all"
                >
                  <div className="mb-2 flex items-center gap-2 text-[12px] text-[#526477]">
                    <span className="font-medium text-[#244B68]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.published}</span>
                  </div>
                  <h2 className="text-[20px] font-bold text-[#10243A] mb-3">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left hover:text-[#244B68]"
                    >
                      {article.title}
                    </button>
                  </h2>
                  <p className="text-[14.5px] leading-relaxed text-[#526477] mb-5">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] self-start"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    Read Full Guide
                  </button>
                </article>
              ))}
            </div>
          )}

          {sectionTab === 'faq' && (
            <div className="max-w-3xl divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[16px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#244B68] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-[14.5px] leading-relaxed text-[#526477]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
