import { ChevronRight } from 'lucide-react';
import type { RouteName } from '../types';

export interface BreadcrumbItem {
  label: string;
  route?: RouteName;
  param?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (route: RouteName, param?: string) => void;
  light?: boolean;
}

export function Breadcrumbs({
  items,
  onNavigate,
  light = false,
}: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-[13px] ${light ? 'text-slate-300' : 'text-[#526477]'}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    light ? 'text-slate-400' : 'text-[#94A3B8]'
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.route ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={`font-medium ${
                    light ? 'text-white' : 'text-[#10243A]'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.route!, item.param)}
                  className={`transition-colors hover:underline whitespace-nowrap ${
                    light
                      ? 'text-slate-300 hover:text-white'
                      : 'text-[#526477] hover:text-[#10243A]'
                  }`}
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
