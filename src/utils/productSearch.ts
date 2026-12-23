import { ALLOY_CATEGORIES, PRODUCTS, TECHNICAL_DOCS } from '../data/catalog';
import type { AlloyCategoryId, Product, TechnicalDocument } from '../types';

export interface SearchResult {
  product: Product;
  score: number;
  matchReasons: string[];
}

const SYNONYM_MAP: Record<string, string[]> = {
  inconel: ['625', '718', 'nickel', 'ernicrmo'],
  hastelloy: ['nickel', 'corrosion', '625'],
  stellite: ['cobalt', 'ercocr', 'hardfacing'],
  chromoly: ['4130', 'ams 6457'],
  monel: ['nickel', 'seawater'],
  al: ['aluminum', 'aluminium'],
  ti: ['titanium', 'erti'],
  ss: ['stainless', '316l', '2209'],
  tig: ['gtaw', 'cut lengths'],
  mig: ['gmaw', 'spool wire'],
  laser: ['micro-wire', 'mold', 'h13'],
  mold: ['h13', 'tool steel', 'micro-wire'],
  die: ['h13', 'tool steel'],
  turbine: ['625', '718', 'a-286', 'cobalt'],
  seawater: ['625', 'duplex', '2209', 'silicon bronze'],
  marine: ['316l', '2209', 'bronze', 'titanium'],
  cryogenic: ['2319', '625', '718', 'a-286'],
  gold: ['bau-4', 'brazing', '4787'],
  silver: ['brazing', 'copper'],
  braze: ['brazing', 'bni-2', 'bau-4', 'foil', 'rings'],
  foil: ['bni-2', 'bau-4', 'brazing'],
  vacuum: ['bni-2', 'bau-4', 'brazing', '4777', '4787'],
  exhaust: ['625', 'ti-6al-4v', 'a-286', 'titanium'],
  implant: ['titanium', 'micro-wire', 'medical'],
  medical: ['micro-wire', 'ti-2', '316l', 'bau-4'],
  valve: ['cobalt', 'hardfacing'],
};

const STOP_WORDS = new Set([
  'for',
  'and',
  'the',
  'with',
  'need',
  'best',
  'want',
  'find',
  'show',
  'what',
  'use',
  'used',
  'welding',
  'alloy',
  'alloys',
  'wire',
  'material',
  'materials',
  'grade',
  'from',
  'that',
  'this',
]);

export function tokenizeQuery(raw: string): string[] {
  const clean = raw
    .toLowerCase()
    .replace(/[^a-z0-9.\-/ ]+/g, ' ')
    .trim();
  if (!clean) return [];

  const words = clean.split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  return meaningful.length > 0 ? meaningful : words;
}

export function smartSearchProducts(
  rawQuery: string,
  categoryFilter: AlloyCategoryId | 'all' = 'all',
  specFilter = 'ALL',
): SearchResult[] {
  const trimmed = rawQuery.trim().toLowerCase();
  const basePool = PRODUCTS.filter((p) => {
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (specFilter !== 'ALL' && !p.specTags.includes(specFilter)) return false;
    return true;
  });

  if (!trimmed) {
    return basePool.map((product) => ({
      product,
      score: product.featured ? 10 : 1,
      matchReasons: [],
    }));
  }

  const tokens = tokenizeQuery(trimmed);
  const expandedTokens = new Set<string>(tokens);
  tokens.forEach((t) => {
    const syns = SYNONYM_MAP[t];
    if (syns) syns.forEach((s) => expandedTokens.add(s));
  });

  const results: SearchResult[] = [];

  for (const product of basePool) {
    let score = 0;
    const reasons = new Set<string>();

    const name = product.name.toLowerCase();
    const code = product.code.toLowerCase();
    const spec = product.specification.toLowerCase();
    const category = product.categoryLabel.toLowerCase();
    const summary = product.summary.toLowerCase();
    const desc = product.description.toLowerCase();
    const forms = product.forms.join(' ').toLowerCase();
    const apps = product.applications.join(' ').toLowerCase();
    const industries = product.industries.join(' ').toLowerCase();
    const composition = product.nominalComposition
      .map((c) => `${c.element} ${c.range}`)
      .join(' ')
      .toLowerCase();

    // Direct phrase boosts
    if (code === trimmed) {
      score += 100;
      reasons.add(`Exact product code match (${product.code})`);
    } else if (code.includes(trimmed)) {
      score += 65;
      reasons.add(`Code match (${product.code})`);
    }
    if (name.includes(trimmed)) {
      score += 60;
      reasons.add('Product name match');
    }
    if (spec.includes(trimmed)) {
      score += 55;
      reasons.add(`Specification match (${product.specification})`);
    }

    for (const token of expandedTokens) {
      const isDirect = tokens.includes(token);
      const weight = isDirect ? 1 : 0.65;

      if (code.includes(token)) {
        score += 35 * weight;
        reasons.add(`Code: ${product.code}`);
      }
      if (name.includes(token)) {
        score += 30 * weight;
        reasons.add(`Name matches "${token}"`);
      }
      if (spec.includes(token)) {
        score += 28 * weight;
        reasons.add(`Spec: ${product.specification}`);
      }
      if (category.includes(token)) {
        score += 20 * weight;
        reasons.add(`Category: ${product.categoryLabel}`);
      }
      if (forms.includes(token)) {
        score += 16 * weight;
        reasons.add(`Form: ${product.forms.join(', ')}`);
      }
      if (apps.includes(token)) {
        score += 14 * weight;
        reasons.add('Application match');
      }
      if (industries.includes(token)) {
        score += 10 * weight;
        reasons.add('Industry match');
      }
      if (composition.includes(token)) {
        score += 12 * weight;
        reasons.add('Composition match');
      }
      if (summary.includes(token) || desc.includes(token)) {
        score += 8 * weight;
      }
    }

    if (score > 0) {
      results.push({
        product,
        score: score + (product.featured ? 1.5 : 0),
        matchReasons: Array.from(reasons).slice(0, 3),
      });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

export function getAutocompleteSuggestions(
  rawQuery: string,
  categoryFilter: AlloyCategoryId | 'all' = 'all',
) {
  const trimmed = rawQuery.trim().toLowerCase();
  const productMatches = smartSearchProducts(rawQuery, categoryFilter).slice(0, 5);

  const matchingCategories = trimmed
    ? ALLOY_CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(trimmed) ||
          c.shortName.toLowerCase().includes(trimmed) ||
          c.commonSpecs.some((s) => s.toLowerCase().includes(trimmed)) ||
          c.primaryApplications.toLowerCase().includes(trimmed),
      ).slice(0, 3)
    : ALLOY_CATEGORIES.slice(0, 4);

  const matchingSpecs = trimmed
    ? Array.from(
        new Set(
          PRODUCTS.flatMap((p) =>
            p.specification
              .split('/')
              .map((s) => s.trim())
              .filter((s) => s.toLowerCase().includes(trimmed)),
          ),
        ),
      ).slice(0, 4)
    : ['AMS 5837', 'AMS 4954', 'AWS A5.14', 'AMS 4777'];

  return {
    products: productMatches,
    categories: matchingCategories,
    specs: matchingSpecs,
  };
}

export function getRelatedDocs(product: Product): TechnicalDocument[] {
  return TECHNICAL_DOCS.filter((d) => product.docIds.includes(d.id));
}
