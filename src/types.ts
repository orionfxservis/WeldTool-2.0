export type RouteName =
  | 'home'
  | 'products'
  | 'categories'
  | 'product'
  | 'line-card'
  | 'industries'
  | 'resources'
  | 'quote'
  | 'about'
  | 'contact';

export type AlloyCategoryId =
  | 'nickel'
  | 'stainless'
  | 'aluminum'
  | 'titanium'
  | 'cobalt'
  | 'copper'
  | 'brazing'
  | 'aerospace'
  | 'specialty';

export type ProductForm =
  | 'Spool Wire'
  | 'TIG Cut Lengths'
  | 'Brazing Foil'
  | 'Brazing Rings'
  | 'Braze Paste / Powder'
  | 'Micro-Wire';

export interface AlloyCategory {
  id: AlloyCategoryId;
  name: string;
  shortName: string;
  description: string;
  commonSpecs: string[];
  primaryApplications: string;
  image: string;
  imageAlt: string;
  accentTint: string;
  iconKey:
    | 'atom'
    | 'shield'
    | 'feather'
    | 'plane'
    | 'flame'
    | 'zap'
    | 'layers'
    | 'compass'
    | 'wrench';
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  code: string;
  category: AlloyCategoryId;
  categoryLabel: string;
  specification: string; // Sample AWS/AMS/MIL reference
  specTags: string[]; // Filter keys e.g. AWS, AMS, MIL, ASME
  summary: string;
  description: string;
  applications: string[];
  diameters: string[];
  forms: ProductForm[];
  nominalComposition: { element: string; range: string }[];
  keyProperties: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  imageTone?: 'default' | 'cool' | 'warm' | 'slate';
  featured?: boolean;
  demoStockNote: string;
  docIds: string[];
  industries: string[];
}

export type DocType =
  | 'Product Data Sheet'
  | 'Safety Data Sheet'
  | 'Material Certification'
  | 'Welding Guide'
  | 'Technical Article';

export interface TechnicalDocument {
  id: string;
  title: string;
  code: string;
  type: DocType;
  category: AlloyCategoryId | 'general';
  categoryLabel: string;
  updatedDate: string;
  format: string;
  summary: string;
  highlights: string[];
  relatedProductIds: string[];
  demoNotice: string;
}

export interface TechnicalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  published: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
  relatedCategoryId: AlloyCategoryId;
}

export interface IndustryProfile {
  id: string;
  name: string;
  shortDescription: string;
  overview: string;
  challenges: string[];
  typicalSpecs: string[];
  recommendedCategoryIds: AlloyCategoryId[];
  recommendedProductIds: string[];
  image: string;
  imageAlt: string;
}

export interface QuoteItem {
  productId: string;
  code: string;
  name: string;
  categoryLabel: string;
  specification: string;
  diameter: string;
  form: ProductForm;
  quantity: number;
  unit: 'lbs' | 'kg' | 'spools' | 'boxes' | 'pcs';
}

export interface QuoteSubmission {
  reference: string;
  submittedAt: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  industry: string;
  urgency: string;
  notes: string;
  items: QuoteItem[];
}
