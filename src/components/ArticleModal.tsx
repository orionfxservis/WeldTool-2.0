import { ArrowRight, BookOpen, X } from 'lucide-react';
import type { RouteName, TechnicalArticle } from '../types';

interface ArticleModalProps {
  article: TechnicalArticle | null;
  onClose: () => void;
  onNavigate: (route: RouteName, param?: string) => void;
}

export function ArticleModal({
  article,
  onClose,
  onNavigate,
}: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-5 text-white">
          <div className="flex items-start gap-3">
            <BookOpen className="h-5 w-5 text-[#F28C28] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-[12px] text-slate-300">
                {article.category} · {article.published} · {article.readTime}
              </p>
              <h2
                id="article-modal-title"
                className="mt-1 font-display text-[20px] sm:text-[22px] font-bold leading-snug"
              >
                {article.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close article"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <article className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <p className="text-[15.5px] leading-relaxed text-[#526477]">
            {article.excerpt}
          </p>

          <div className="rounded-md border border-[#DCE4EB] bg-[#F3F6F8] p-5">
            <h3 className="text-[14px] font-semibold text-[#10243A] mb-2.5">
              Key Engineering Takeaways
            </h3>
            <ul className="space-y-2 text-[14px] text-[#526477]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {article.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-[18px] font-bold text-[#10243A] mb-2">
                {section.heading}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[#526477]">
                {section.body}
              </p>
            </section>
          ))}

          <p className="pt-4 border-t border-[#DCE4EB] text-[12px] text-[#526477]">
            Illustrative educational content prepared by Orion Fx for the WeldTool
            2.0 redesign concept. Verify all engineering parameters against official
            governing codes and qualified Welding Procedure Specifications.
          </p>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#10243A] hover:bg-slate-50"
          >
            Close Guide
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('products', `category:${article.relatedCategoryId}`);
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#10243A]"
          >
            Browse Related Alloys
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
