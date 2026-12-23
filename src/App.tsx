import { useEffect, useMemo, useState } from 'react';
import { ArrowUp, Bot, Check, GitCompareArrows } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import type {
  AlloyCategoryId,
  Product,
  ProductForm,
  QuoteItem,
  QuoteSubmission,
  RouteName,
  TechnicalArticle,
  TechnicalDocument,
} from './types';
import { ArticleModal } from './components/ArticleModal';
import { CompareDrawer } from './components/CompareDrawer';
import { DocPreviewModal } from './components/DocPreviewModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MaterialAssistant } from './components/MaterialAssistant';
import { QuoteDrawer } from './components/QuoteDrawer';
import { AboutPage } from './pages/AboutPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { LineCardPage } from './pages/LineCardPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { QuotePage } from './pages/QuotePage';
import { ResourcesPage } from './pages/ResourcesPage';

const QUOTE_STORAGE_KEY = 'weldtool2_quote_items';
const COMPARE_STORAGE_KEY = 'weldtool2_compare_ids';

export default function App() {
  const [route, setRoute] = useState<RouteName>('home');
  const [routeParam, setRouteParam] = useState<string | undefined>(undefined);
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [navVersion, setNavVersion] = useState(0);

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => {
    try {
      const raw = localStorage.getItem(QUOTE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as QuoteItem[]) : [];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantQuery, setAssistantQuery] = useState<string | undefined>(undefined);
  const [activeDoc, setActiveDoc] = useState<TechnicalDocument | null>(null);
  const [activeArticle, setActiveArticle] = useState<TechnicalArticle | null>(
    null,
  );
  const [toast, setToast] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [homeActiveSection, setHomeActiveSection] = useState<RouteName>('home');

  useEffect(() => {
    try {
      localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage quota issues
    }
  }, [quoteItems]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [compareIds]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    const sections: { id: string; nav: RouteName }[] = [
      { id: 'section-home', nav: 'home' },
      { id: 'section-categories', nav: 'categories' },
      { id: 'section-shop', nav: 'products' },
      { id: 'section-industries', nav: 'line-card' },
      { id: 'section-about', nav: 'about' },
      { id: 'section-datasheets', nav: 'resources' },
      { id: 'section-contact', nav: 'contact' },
    ];

    const handleScroll = () => {
      const y = window.scrollY;
      setShowScrollTop(y > 180);

      if (route !== 'home') {
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setHomeActiveSection('contact');
        return;
      }

      const marker = y + 160;
      let matched: RouteName = 'home';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= marker) {
          matched = sec.nav;
        }
      }
      setHomeActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route, navVersion]);

  const showToast = (msg: string) => setToast(msg);

  const handleNavigate = (nextRoute: RouteName, param?: string) => {
    setRoute(nextRoute);
    setRouteParam(param);
    setNavVersion((v) => v + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setRoute('product');
    setRouteParam(product.slug);
    setNavVersion((v) => v + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddConfiguredQuote = (
    product: Product,
    diameter: string,
    form: ProductForm,
    quantity: number,
    unit: 'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs',
  ) => {
    setQuoteItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.diameter === diameter &&
          item.form === form,
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          code: product.code,
          name: product.name,
          categoryLabel: product.categoryLabel,
          specification: product.specification,
          diameter,
          form,
          quantity,
          unit,
        },
      ];
    });
    showToast(`Added ${product.code} to Quotation List`);
  };

  const handleQuickAddToQuote = (product: Product) => {
    handleAddConfiguredQuote(
      product,
      product.diameters[0] ?? 'Custom',
      product.forms[0] ?? 'Spool Wire',
      25,
      'lbs',
    );
  };

  const handleToggleCompare = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast(`Removed ${product?.code ?? 'item'} from comparison`);
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('Maximum 4 alloys can be compared at once');
        return prev;
      }
      showToast(`Added ${product?.code ?? 'item'} to comparison`);
      return [...prev, productId];
    });
  };

  const handleUpdateDrawerQty = (
    productId: string,
    diameter: string,
    form: string,
    delta: number,
  ) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.diameter === diameter &&
        item.form === form
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const handleRemoveDrawerItem = (
    productId: string,
    diameter: string,
    form: string,
  ) => {
    setQuoteItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.diameter === diameter &&
            item.form === form
          ),
      ),
    );
  };

  const handleUpdateQuotePageItem = (
    index: number,
    patch: Partial<Pick<QuoteItem, 'diameter' | 'form' | 'quantity' | 'unit'>>,
  ) => {
    setQuoteItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  };

  const handleRemoveQuotePageItem = (index: number) => {
    setQuoteItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCompleteSubmission = (_submission: QuoteSubmission) => {
    setQuoteItems([]);
    showToast('Demo quote reference generated');
  };

  const quoteProductIds = useMemo(
    () => Array.from(new Set(quoteItems.map((i) => i.productId))),
    [quoteItems],
  );

  const comparedProducts = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds],
  );

  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const openAssistantWithQuery = (prefill?: string) => {
    setAssistantQuery(prefill);
    setAssistantOpen(true);
  };

  const productsInitialQuery =
    route === 'products' && routeParam?.startsWith('q:')
      ? routeParam.slice(2)
      : route === 'products' && routeParam?.startsWith('catq:')
        ? routeParam.slice(5).split('|').slice(1).join('|')
        : '';
  const productsInitialCategory =
    route === 'products' && routeParam?.startsWith('category:')
      ? (routeParam.slice(9) as AlloyCategoryId)
      : route === 'products' && routeParam?.startsWith('catq:')
        ? (routeParam.slice(5).split('|')[0] as AlloyCategoryId)
        : 'all';
  const resourcesInitialTab =
    route === 'resources' && routeParam === 'tab:articles'
      ? 'articles'
      : route === 'resources' && routeParam === 'tab:faq'
        ? 'faq'
        : 'docs';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#10243A]">
      <Header
        currentRoute={route}
        activeSection={route === 'home' ? homeActiveSection : undefined}
        quoteCount={quoteItems.length}
        compareCount={compareIds.length}
        onNavigate={handleNavigate}
        onOpenQuoteDrawer={() => setQuoteDrawerOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenAssistant={() => openAssistantWithQuery(undefined)}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            compareIds={compareIds}
            quoteProductIds={quoteProductIds}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onToggleCompare={handleToggleCompare}
            onAddToQuote={handleQuickAddToQuote}
            onOpenDoc={setActiveDoc}
            onOpenArticle={setActiveArticle}
            onOpenAssistant={openAssistantWithQuery}
          />
        )}

        {route === 'products' && (
          <ProductsPage
            key={`products-${navVersion}-${productsInitialCategory}-${productsInitialQuery}`}
            initialQuery={productsInitialQuery}
            initialCategory={productsInitialCategory}
            compareIds={compareIds}
            quoteProductIds={quoteProductIds}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onToggleCompare={handleToggleCompare}
            onAddToQuote={handleQuickAddToQuote}
            onOpenCompare={() => setCompareOpen(true)}
            onOpenAssistant={openAssistantWithQuery}
          />
        )}

        {route === 'categories' && <CategoriesPage onNavigate={handleNavigate} />}

        {route === 'line-card' && (
          <LineCardPage
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
          />
        )}

        {route === 'product' && (
          <ProductDetailPage
            key={`product-${activeProduct.id}`}
            product={activeProduct}
            compareIds={compareIds}
            quoteProductIds={quoteProductIds}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onToggleCompare={handleToggleCompare}
            onAddConfiguredQuote={handleAddConfiguredQuote}
            onOpenDoc={setActiveDoc}
          />
        )}

        {route === 'industries' && (
          <IndustriesPage
            key={`industries-${routeParam ?? 'default'}`}
            initialIndustryId={routeParam}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
          />
        )}

        {route === 'resources' && (
          <ResourcesPage
            key={`resources-${resourcesInitialTab}`}
            initialTab={resourcesInitialTab}
            onNavigate={handleNavigate}
            onOpenDoc={setActiveDoc}
            onOpenArticle={setActiveArticle}
          />
        )}

        {route === 'quote' && (
          <QuotePage
            items={quoteItems}
            onNavigate={handleNavigate}
            onAddProduct={handleAddConfiguredQuote}
            onUpdateItem={handleUpdateQuotePageItem}
            onRemoveItem={handleRemoveQuotePageItem}
            onCompleteSubmission={handleCompleteSubmission}
          />
        )}

        {route === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {route === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenAssistant={() => setAssistantOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      {/* Compact Floating Utilities (Desktop only for assistant launcher to keep mobile <=15% sticky budget) */}
      <div className="fixed bottom-5 right-5 z-30 hidden sm:flex flex-col items-end gap-2.5">
        {compareIds.length > 0 && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg transition-colors hover:bg-[#10243A] tabular-nums"
          >
            <GitCompareArrows className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
            Compare ({compareIds.length})
          </button>
        )}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-hidden={!showScrollTop}
            tabIndex={showScrollTop ? 0 : -1}
            className={`group inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg border border-white/15 transition-all duration-300 ease-out hover:bg-[#F28C28] hover:text-[#0B1929] whitespace-nowrap ${
              showScrollTop
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
            }`}
            aria-label="Go to top"
          >
            <ArrowUp className="h-4 w-4 text-[#F28C28] transition-colors group-hover:text-[#0B1929]" aria-hidden="true" />
            Go to Top
          </button>
          <button
            type="button"
            onClick={() => openAssistantWithQuery(undefined)}
            className="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg border border-white/15 transition-colors hover:bg-[#244B68] whitespace-nowrap"
            aria-label="Open AI Welding Material Assistant demo"
          >
            <Bot className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
            Material Assistant
          </button>
        </div>
      </div>

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-md bg-[#10243A] px-4 py-2.5 text-[13px] font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-[#F28C28]" aria-hidden="true" />
          {toast}
        </div>
      )}

      {/* Drawers & Modals */}
      <QuoteDrawer
        open={quoteDrawerOpen}
        items={quoteItems}
        onClose={() => setQuoteDrawerOpen(false)}
        onUpdateQty={handleUpdateDrawerQty}
        onRemove={handleRemoveDrawerItem}
        onClear={() => setQuoteItems([])}
        onProceedToQuote={() => handleNavigate('quote')}
        onBrowseProducts={() => handleNavigate('products')}
      />

      <CompareDrawer
        open={compareOpen}
        products={comparedProducts}
        onClose={() => setCompareOpen(false)}
        onAddProduct={(id) => {
          if (!compareIds.includes(id) && compareIds.length < 4) {
            setCompareIds((prev) => [...prev, id]);
          }
        }}
        onRemove={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onClear={() => setCompareIds([])}
        onAddToQuote={handleQuickAddToQuote}
        onViewProduct={handleViewProduct}
        onOpenDoc={setActiveDoc}
      />

      <MaterialAssistant
        open={assistantOpen}
        initialQuery={assistantQuery}
        compareIds={compareIds}
        onClose={() => {
          setAssistantOpen(false);
          setAssistantQuery(undefined);
        }}
        onViewProduct={handleViewProduct}
        onAddToQuote={handleQuickAddToQuote}
        onToggleCompare={handleToggleCompare}
        onOpenDoc={setActiveDoc}
      />

      <DocPreviewModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
