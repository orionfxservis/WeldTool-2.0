import type {
  AlloyCategory,
  IndustryProfile,
  Product,
  TechnicalArticle,
  TechnicalDocument,
} from '../types';

import heroImg from '../assets/images/hero_aerospace_welding_1798042820049.jpg';
import nickelImg from '../assets/images/alloy_nickel_spool_1798042822232.jpg';
import titaniumImg from '../assets/images/alloy_titanium_rods_1798042821061.jpg';
import stainlessAluminumImg from '../assets/images/alloy_stainless_aluminum_1798042823135.jpg';
import brazingCopperImg from '../assets/images/alloy_brazing_copper_1798042822318.jpg';
import facilityImg from '../assets/images/facility_quality_lab_1798042822304.jpg';

export const MEDIA = {
  hero: heroImg,
  nickel: nickelImg,
  titanium: titaniumImg,
  stainlessAluminum: stainlessAluminumImg,
  brazingCopper: brazingCopperImg,
  facility: facilityImg,
} as const;

export const ALLOY_CATEGORIES: AlloyCategory[] = [
  {
    id: 'nickel',
    name: 'Nickel Alloys',
    shortName: 'Nickel',
    description:
      'High-temperature and corrosion-resistant filler metals engineered for turbines, chemical processing, and sour-service piping.',
    commonSpecs: ['AWS A5.14', 'AMS 5832', 'AMS 5837', 'ASME SFA-5.14'],
    primaryApplications: 'Gas turbines, exhaust systems, heat exchangers, offshore process equipment',
    image: MEDIA.nickel,
    imageAlt: 'Precision-wound nickel alloy welding wire spool beside straight TIG filler rods',
    accentTint: '#244B68',
    iconKey: 'atom',
  },
  {
    id: 'stainless',
    name: 'Stainless Steel',
    shortName: 'Stainless',
    description:
      'Austenitic, duplex, super-duplex, and precipitation-hardening stainless filler metals for sanitary, cryogenic, and structural joining.',
    commonSpecs: ['AWS A5.9', 'AMS 5680', 'ASME SFA-5.9', 'MIL-E-21562'],
    primaryApplications: 'Food & pharma tubing, pressure vessels, marine hardware, cryogenic tanks',
    image: MEDIA.stainlessAluminum,
    imageAlt: 'Stainless steel welding wire spools and straight filler rods arranged on brushed grey surface',
    accentTint: '#10243A',
    iconKey: 'shield',
  },
  {
    id: 'aluminum',
    name: 'Aluminium Alloys',
    shortName: 'Aluminium',
    description:
      'Aerospace and precision-grade aluminum filler wire covering 1xxx, 2xxx, 4xxx, and 5xxx series in spooled and cut-length formats.',
    commonSpecs: ['AWS A5.10', 'AMS 4189', 'AMS 4190', 'ASME SFA-5.10'],
    primaryApplications: 'Airframe assemblies, propellant tanks, motorsport frames, marine structures',
    image: MEDIA.stainlessAluminum,
    imageAlt: 'High-purity aluminum welding wire spools with gleaming metallic finish',
    accentTint: '#2F5E82',
    iconKey: 'feather',
  },
  {
    id: 'titanium',
    name: 'Titanium Alloys',
    shortName: 'Titanium',
    description:
      'Commercially pure and alloyed titanium welding wire offering high strength-to-weight ratios and exceptional corrosion resistance.',
    commonSpecs: ['AWS A5.16', 'AMS 4951', 'AMS 4954', 'AMS 4956'],
    primaryApplications: 'Aerospace airframes, surgical implants, heat exchangers, defense vessels',
    image: MEDIA.titanium,
    imageAlt: 'Aerospace titanium welding wire coils and bundled straight cut filler lengths',
    accentTint: '#3D5266',
    iconKey: 'plane',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Alloys',
    shortName: 'Cobalt',
    description:
      'Wear-, galling-, and thermal-fatigue-resistant cobalt filler metals for valve seating, hot-section repair, and hardfacing.',
    commonSpecs: ['AWS A5.21', 'AMS 5789', 'AMS 5894'],
    primaryApplications: 'Turbine vane restoration, industrial valves, extrusion screws, power generation',
    image: MEDIA.nickel,
    imageAlt: 'Cobalt-based alloy welding wire spool and precision rods on light grey table',
    accentTint: '#244B68',
    iconKey: 'flame',
  },
  {
    id: 'copper',
    name: 'Copper Alloys',
    shortName: 'Copper',
    description:
      'Silicon bronze, aluminum bronze, cupronickel, and deoxidized copper filler metals for electrical, marine, and dissimilar joining.',
    commonSpecs: ['AWS A5.7', 'MIL-E-21562', 'ASME SFA-5.7'],
    primaryApplications: 'Seawater piping, electrical busbars, ship propellers, heat transfer coils',
    image: MEDIA.brazingCopper,
    imageAlt: 'Copper and bronze alloy coils, foils, and precision rings on brushed steel',
    accentTint: '#B25C1A',
    iconKey: 'zap',
  },
  {
    id: 'brazing',
    name: 'Brazing Alloys',
    shortName: 'Brazing',
    description:
      'Vacuum-grade silver, gold, copper, aluminum, nickel, and palladium brazing alloys supplied as wire, rings, foil, paste, and flux.',
    commonSpecs: ['AWS A5.8', 'AMS 4777', 'AMS 4787', 'BVAg Series'],
    primaryApplications: 'Vacuum furnace assemblies, honeycomb seals, wave guides, medical sensors',
    image: MEDIA.brazingCopper,
    imageAlt: 'Silver, copper, and gold vacuum-grade brazing rings, coils, and metallic foils',
    accentTint: '#C8781F',
    iconKey: 'layers',
  },
  {
    id: 'aerospace',
    name: 'Aerospace Materials',
    shortName: 'Aerospace',
    description:
      'Lot-traceable specialty filler metals stocked to AMS, MIL, and critical propulsion reference specifications for regulated programs.',
    commonSpecs: ['AMS Series', 'MIL Spec', 'DFARS Reference', 'AWS A5.x'],
    primaryApplications: 'Propulsion casings, landing gear, spacecraft structures, turbine ducting',
    image: MEDIA.titanium,
    imageAlt: 'Precision coiled aerospace welding filler metals inspected for strict dimensional consistency',
    accentTint: '#10243A',
    iconKey: 'compass',
  },
  {
    id: 'specialty',
    name: 'Speciality Welding Materials',
    shortName: 'Speciality',
    description:
      'Hard-to-find micro-wire, tool steels, magnesium filler metals, spray powders, and custom cut-length alloys for niche repairs.',
    commonSpecs: ['Custom Drawn', 'AMS / AWS Ref.', 'Tool & Die Grades'],
    primaryApplications: 'Laser & micro-TIG repair, injection mold tooling, additive feedstock, R&D builds',
    image: MEDIA.nickel,
    imageAlt: 'Fine specialty micro-wire spool and straight filler rods for niche industrial applications',
    accentTint: '#2C4A63',
    iconKey: 'wrench',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'wt-ni-625',
    slug: 'alloy-625-ernicrmo-3',
    name: 'Alloy 625 (ERNiCrMo-3)',
    code: 'WT-NI-625',
    category: 'nickel',
    categoryLabel: 'Nickel Alloys',
    specification: 'AWS A5.14 / AMS 5837',
    specTags: ['AWS', 'AMS', 'ASME'],
    summary:
      'Nickel-chromium-molybdenum filler metal engineered for high strength and corrosion resistance from cryogenic to elevated temperatures.',
    description:
      'Illustrative catalog entry representing ERNiCrMo-3 nickel-base filler metal commonly specified for joining high-nickel alloys, dissimilar stainless-to-carbon joints, and seawater-exposed fabrication. Reference specifications shown for demonstration only.',
    applications: [
      'Aerospace exhaust ducts and thrust reverser components',
      'Offshore oil, gas, and seawater heat exchanger piping',
      'Chemical processing vessels and flare stack tips',
      'Dissimilar metal overlay and weld cladding',
    ],
    diameters: ['0.020"', '0.030"', '0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['Spool Wire', 'TIG Cut Lengths', 'Micro-Wire'],
    nominalComposition: [
      { element: 'Ni', range: '58.0% min (Demo Ref.)' },
      { element: 'Cr', range: '20.0 – 23.0%' },
      { element: 'Mo', range: '8.0 – 10.0%' },
      { element: 'Nb + Ta', range: '3.15 – 4.15%' },
    ],
    keyProperties: [
      { label: 'Melting Range', value: '1290 – 1350 °C (Ref.)' },
      { label: 'Shielding Gas', value: '100% Ar (GTAW)' },
      { label: 'Standard Cut Length', value: '36 in (914 mm)' },
      { label: 'Traceability', value: 'Lot-traceable sample format' },
    ],
    image: MEDIA.nickel,
    imageAlt: 'Alloy 625 nickel-based precision welding wire spool and TIG rods',
    imageTone: 'default',
    featured: true,
    demoStockNote: 'Demonstration item — confirm live stock & certifications upon formal RFQ.',
    docIds: ['doc-pds-625', 'doc-sds-nickel', 'doc-cert-template', 'doc-guide-nickel'],
    industries: ['Aerospace & Propulsion', 'Energy & Petrochemical', 'Power Generation & Nuclear'],
  },
  {
    id: 'wt-ni-718',
    slug: 'alloy-718-ernicrmo-5',
    name: 'Alloy 718 (Precipitation Hardening)',
    code: 'WT-NI-718',
    category: 'nickel',
    categoryLabel: 'Nickel Alloys',
    specification: 'AMS 5832 / AWS A5.14 Ref.',
    specTags: ['AMS', 'AWS', 'DFARS'],
    summary:
      'Age-hardenable nickel-chromium alloy filler wire used widely in gas turbine hot-section fabrication and weld build-up.',
    description:
      'Illustrative demonstration listing for Alloy 718 filler wire designed for applications requiring creep-rupture strength and stability up to elevated operating temperatures following post-weld heat treatment.',
    applications: [
      'Jet engine casing and diffuser repair',
      'Rocket propulsion manifold assemblies',
      'High-strength fasteners and cryogenic turbomachinery',
    ],
    diameters: ['0.025"', '0.030"', '0.035"', '0.045"', '1/16"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Ni + Co', range: '50.0 – 55.0% (Demo Ref.)' },
      { element: 'Cr', range: '17.0 – 21.0%' },
      { element: 'Nb + Ta', range: '4.75 – 5.50%' },
      { element: 'Mo', range: '2.8 – 3.3%' },
    ],
    keyProperties: [
      { label: 'Heat Treatable', value: 'Yes (Precipitation Hardening)' },
      { label: 'Typical Process', value: 'GTAW / Laser' },
      { label: 'Standard Packaging', value: '10 lb / 25 lb spool or tube' },
      { label: 'Compliance Ref.', value: 'AMS 5832 (Illustrative)' },
    ],
    image: MEDIA.nickel,
    imageAlt: 'Alloy 718 aerospace nickel welding wire spool',
    imageTone: 'cool',
    featured: false,
    demoStockNote: 'Demonstration item — verify current heat-lot availability prior to ordering.',
    docIds: ['doc-sds-nickel', 'doc-cert-template', 'doc-guide-nickel'],
    industries: ['Aerospace & Propulsion', 'Defense & Military'],
  },
  {
    id: 'wt-ti-5',
    slug: 'titanium-ti-6al-4v-erti-5',
    name: 'Titanium Ti-6Al-4V (ERTi-5)',
    code: 'WT-TI-005',
    category: 'titanium',
    categoryLabel: 'Titanium Alloys',
    specification: 'AWS A5.16 / AMS 4954',
    specTags: ['AWS', 'AMS', 'DFARS'],
    summary:
      'High-strength alpha-beta titanium filler metal for aerospace structural welding, defense hardware, and motorsport engineering.',
    description:
      'Demonstration record for ERTi-5 welding wire. Commonly specified where weld joints must closely match the strength, fatigue behavior, and lightweight characteristics of Grade 5 titanium base material.',
    applications: [
      'Airframe brackets, housings, and propulsion components',
      'Defense vehicle lightweight structural assemblies',
      'High-performance automotive exhaust and suspension parts',
    ],
    diameters: ['0.020"', '0.030"', '0.035"', '0.045"', '1/16"', '3/32"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Ti', range: 'Balance (Demo Ref.)' },
      { element: 'Al', range: '5.5 – 6.75%' },
      { element: 'V', range: '3.5 – 4.5%' },
      { element: 'O', range: '0.18% max' },
    ],
    keyProperties: [
      { label: 'Shielding Requirement', value: 'High-purity Ar + Trailing Purge' },
      { label: 'Surface Condition', value: 'Clean, bright-drawn finish' },
      { label: 'Standard Cut Length', value: '36 in (914 mm)' },
      { label: 'Specification Ref.', value: 'AMS 4954 (Sample)' },
    ],
    image: MEDIA.titanium,
    imageAlt: 'Titanium Ti-6Al-4V coiled wire and straight TIG lengths',
    imageTone: 'default',
    featured: true,
    demoStockNote: 'Demonstration item — confirm ELI vs standard grade and mill test certs at RFQ.',
    docIds: ['doc-pds-ti5', 'doc-sds-titanium', 'doc-guide-ti'],
    industries: ['Aerospace & Propulsion', 'Defense & Military', 'Automotive & Motorsport'],
  },
  {
    id: 'wt-ti-2',
    slug: 'titanium-cp-grade-2-erti-2',
    name: 'Titanium CP Grade 2 (ERTi-2)',
    code: 'WT-TI-002',
    category: 'titanium',
    categoryLabel: 'Titanium Alloys',
    specification: 'AWS A5.16 / AMS 4951',
    specTags: ['AWS', 'AMS'],
    summary:
      'Commercially pure titanium filler metal suited for corrosion-critical chemical vessels, medical housings, and marine heat exchangers.',
    description:
      'Illustrative catalog listing for unalloyed ERTi-2 welding filler wire prized for its weldability, ductility, and resistance to oxidizing and chloride-rich service environments.',
    applications: [
      'Chemical processing reactors and piping',
      'Desalination and marine condensers',
      'Non-implantable medical equipment enclosures',
    ],
    diameters: ['0.030"', '0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Ti', range: 'Balance (Demo Ref.)' },
      { element: 'Fe', range: '0.20% max' },
      { element: 'O', range: '0.16% max' },
      { element: 'C', range: '0.08% max' },
    ],
    keyProperties: [
      { label: 'Typical Process', value: 'GTAW / GMAW' },
      { label: 'Ductility', value: 'High (Unalloyed CP)' },
      { label: 'Standard Cut Length', value: '36 in (914 mm)' },
      { label: 'Specification Ref.', value: 'AMS 4951 (Sample)' },
    ],
    image: MEDIA.titanium,
    imageAlt: 'Commercially pure Grade 2 titanium welding coils',
    imageTone: 'slate',
    demoStockNote: 'Demonstration item — verify current lot certification prior to procurement.',
    docIds: ['doc-sds-titanium', 'doc-guide-ti', 'doc-cert-template'],
    industries: ['Energy & Petrochemical', 'Medical Devices', 'Aerospace & Propulsion'],
  },
  {
    id: 'wt-al-4043',
    slug: 'aluminum-4043-ams-4190',
    name: 'Aluminium 4043 (AMS 4190 Ref.)',
    code: 'WT-AL-4043',
    category: 'aluminum',
    categoryLabel: 'Aluminium Alloys',
    specification: 'AWS A5.10 / AMS 4190',
    specTags: ['AWS', 'AMS'],
    summary:
      'Silicon-bearing aluminum filler metal providing smooth fluidity, reduced crack sensitivity, and clean weld appearance on 6xxx alloys.',
    description:
      'Illustrative product listing for ER4043 precision aluminum filler wire, widely utilized in aerospace brackets, heat exchangers, and general aluminum manufacturing requiring reliable wetting and minimal hot cracking.',
    applications: [
      '6061 and 6063 structural fabrications',
      'Heat exchangers and automotive cooling modules',
      'Cast aluminum component repair',
    ],
    diameters: ['0.030"', '0.035"', '0.045"', '3/64"', '1/16"', '3/32"', '1/8"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Al', range: 'Balance (Demo Ref.)' },
      { element: 'Si', range: '4.5 – 6.0%' },
      { element: 'Fe', range: '0.80% max' },
      { element: 'Cu', range: '0.30% max' },
    ],
    keyProperties: [
      { label: 'Anodize Match', value: 'Grey tint (typical)' },
      { label: 'Shielding Gas', value: '100% Ar / Ar-He mix' },
      { label: 'Spool Options', value: '1 lb, 16 lb, 20 lb (Demo)' },
      { label: 'Specification Ref.', value: 'AMS 4190 (Sample)' },
    ],
    image: MEDIA.stainlessAluminum,
    imageAlt: 'Aluminum 4043 precision-wound welding spools and straight rods',
    imageTone: 'default',
    featured: true,
    demoStockNote: 'Demonstration item — request current certifications and packaging specs.',
    docIds: ['doc-pds-4043', 'doc-cert-template'],
    industries: ['Aerospace & Propulsion', 'Automotive & Motorsport'],
  },
  {
    id: 'wt-al-2319',
    slug: 'aluminum-2319-aerospace',
    name: 'Aluminium 2319 (ER2319)',
    code: 'WT-AL-2319',
    category: 'aluminum',
    categoryLabel: 'Aluminium Alloys',
    specification: 'AWS A5.10 / AMS 4191 Ref.',
    specTags: ['AWS', 'AMS', 'MIL'],
    summary:
      'Copper-bearing aluminum alloy wire formulated specifically for welding 2219 high-strength aerospace and cryogenic tank structures.',
    description:
      'Demonstration listing representing specialized ER2319 filler metal used in launch vehicle tanks, airframe rings, and defense applications where post-weld mechanical strength and cryogenic toughness are critical.',
    applications: [
      'Aerospace fuel and cryogenic propellant tanks',
      '2219 forged ring and bulkhead joining',
      'Defense structural assemblies',
    ],
    diameters: ['0.035"', '0.045"', '1/16"', '3/32"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Al', range: 'Balance (Demo Ref.)' },
      { element: 'Cu', range: '5.8 – 6.8%' },
      { element: 'Mn', range: '0.20 – 0.40%' },
      { element: 'Zr', range: '0.10 – 0.25%' },
    ],
    keyProperties: [
      { label: 'Primary Base Match', value: '2219 Aluminum' },
      { label: 'Typical Process', value: 'AC/DC GTAW, GMAW' },
      { label: 'Cleaning Grade', value: 'Shaved / Vacuum-packed' },
      { label: 'Specification Ref.', value: 'AWS A5.10 / AMS Ref.' },
    ],
    image: MEDIA.stainlessAluminum,
    imageAlt: 'Aerospace Aluminum 2319 welding filler wire spools',
    imageTone: 'cool',
    demoStockNote: 'Demonstration item — confirm shaved finish and lot traceability on RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Aerospace & Propulsion', 'Defense & Military'],
  },
  {
    id: 'wt-ss-316l',
    slug: 'stainless-316l-er316l',
    name: 'Stainless 316L / 316LSi (ER316L)',
    code: 'WT-SS-316L',
    category: 'stainless',
    categoryLabel: 'Stainless Steel',
    specification: 'AWS A5.9 / ASME SFA-5.9',
    specTags: ['AWS', 'ASME'],
    summary:
      'Low-carbon molybdenum-bearing austenitic stainless filler metal resisting pitting and intergranular carbide precipitation.',
    description:
      'Illustrative product record for ER316L stainless steel welding wire, commonly used in pharmaceutical piping, chemical processing vessels, marine equipment, and food-grade fabrication.',
    applications: [
      'Sanitary food, beverage, and pharmaceutical tubing',
      'Marine deck fittings and coastal structures',
      'Chemical storage tanks and piping spools',
    ],
    diameters: ['0.023"', '0.030"', '0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['Spool Wire', 'TIG Cut Lengths', 'Micro-Wire'],
    nominalComposition: [
      { element: 'Cr', range: '18.0 – 20.0% (Demo Ref.)' },
      { element: 'Ni', range: '11.0 – 14.0%' },
      { element: 'Mo', range: '2.0 – 3.0%' },
      { element: 'C', range: '0.03% max' },
    ],
    keyProperties: [
      { label: 'Carbon Grade', value: 'Low Carbon (L)' },
      { label: 'Ferrite Number', value: 'Controlled (typ. 5–10 FN Ref.)' },
      { label: 'Standard Cut Length', value: '36 in (914 mm)' },
      { label: 'Specification Ref.', value: 'AWS A5.9 (Sample)' },
    ],
    image: MEDIA.stainlessAluminum,
    imageAlt: 'Stainless steel 316L welding wire spool and TIG cut lengths',
    imageTone: 'slate',
    featured: true,
    demoStockNote: 'Demonstration item — verify ferrite number and chemistry certs at RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Medical Devices', 'Energy & Petrochemical', 'Power Generation & Nuclear'],
  },
  {
    id: 'wt-ss-2209',
    slug: 'duplex-stainless-2209',
    name: 'Duplex Stainless 2209 (ER2209)',
    code: 'WT-SS-2209',
    category: 'stainless',
    categoryLabel: 'Stainless Steel',
    specification: 'AWS A5.9 / ASME SFA-5.9',
    specTags: ['AWS', 'ASME'],
    summary:
      'High-strength duplex filler metal balanced with elevated nickel to maintain austenite-ferrite ratios in corrosive chloride service.',
    description:
      'Demonstration record for ER2209 duplex welding wire suited for offshore piping, desalination hardware, and pulp-and-paper pressure vessels requiring chloride stress-corrosion resistance.',
    applications: [
      'Subsea manifolds and offshore process piping',
      'Desalination evaporators and brine headers',
      'Chemical transport vessels and structural decks',
    ],
    diameters: ['0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Cr', range: '21.5 – 23.5% (Demo Ref.)' },
      { element: 'Ni', range: '7.5 – 9.5%' },
      { element: 'Mo', range: '2.5 – 3.5%' },
      { element: 'N', range: '0.08 – 0.20%' },
    ],
    keyProperties: [
      { label: 'Microstructure', value: 'Balanced Austenite / Ferrite' },
      { label: 'PREn Resistance', value: 'High chloride pitting resistance' },
      { label: 'Typical Process', value: 'GTAW / GMAW / SAW' },
      { label: 'Specification Ref.', value: 'AWS A5.9 (Sample)' },
    ],
    image: MEDIA.stainlessAluminum,
    imageAlt: 'Duplex stainless 2209 welding filler wire spool',
    imageTone: 'default',
    demoStockNote: 'Demonstration item — confirm impact testing requirements on RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Energy & Petrochemical', 'Power Generation & Nuclear'],
  },
  {
    id: 'wt-co-6',
    slug: 'cobalt-alloy-6-ercocr-a',
    name: 'Cobalt Alloy 6 (ERCoCr-A)',
    code: 'WT-CO-006',
    category: 'cobalt',
    categoryLabel: 'Cobalt Alloys',
    specification: 'AWS A5.21 / AMS 5894 Ref.',
    specTags: ['AWS', 'AMS'],
    summary:
      'Cobalt-chromium-tungsten hardfacing alloy engineered for metal-to-metal wear, erosion, cavitation, and elevated temperature service.',
    description:
      'Illustrative product listing representing ERCoCr-A cobalt-based hardfacing rods and wire used in valve seat overlays, turbine blade shroud repair, and high-wear industrial tooling.',
    applications: [
      'Steam and power-plant valve seating surfaces',
      'Gas turbine wear-ring build-up',
      'Chemical pump sleeves and extrusion dies',
    ],
    diameters: ['0.045"', '1/16"', '3/32"', '1/8"', '5/32"'],
    forms: ['TIG Cut Lengths', 'Spool Wire', 'Braze Paste / Powder'],
    nominalComposition: [
      { element: 'Co', range: 'Balance (Demo Ref.)' },
      { element: 'Cr', range: '27.0 – 32.0%' },
      { element: 'W', range: '4.0 – 6.0%' },
      { element: 'C', range: '0.90 – 1.40%' },
    ],
    keyProperties: [
      { label: 'Hardness Range', value: '36 – 42 HRC (Typical Ref.)' },
      { label: 'Service Focus', value: 'Abrasion, galling, hot hardness' },
      { label: 'Typical Process', value: 'GTAW / PTA / Oxy-fuel' },
      { label: 'Specification Ref.', value: 'AWS A5.21 (Sample)' },
    ],
    image: MEDIA.nickel,
    imageAlt: 'Cobalt Alloy 6 hardfacing welding rods and wire',
    imageTone: 'slate',
    featured: true,
    demoStockNote: 'Demonstration item — confirm cast rod vs drawn wire form at RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Power Generation & Nuclear', 'Energy & Petrochemical', 'Aerospace & Propulsion'],
  },
  {
    id: 'wt-cu-ercusi-a',
    slug: 'silicon-bronze-ercusi-a',
    name: 'Silicon Bronze (ERCusi-A)',
    code: 'WT-CU-SIA',
    category: 'copper',
    categoryLabel: 'Copper Alloys',
    specification: 'AWS A5.7 / ASME SFA-5.7',
    specTags: ['AWS', 'ASME'],
    summary:
      'Versatile copper-silicon filler wire used for joining silicon bronze, copper-zinc alloys, and MIG brazing galvanized or dissimilar steel.',
    description:
      'Demonstration record for ERCusi-A silicon bronze filler metal known for smooth arc flow, corrosion resistance in marine service, and low heat-input joining of thin-gauge sheet metal.',
    applications: [
      'Marine fittings, tanks, and architectural metalwork',
      'Automotive coated sheet-metal MIG brazing',
      'Copper-to-steel dissimilar joints',
    ],
    diameters: ['0.025"', '0.030"', '0.035"', '0.045"', '1/16"', '3/32"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Cu', range: 'Balance (Demo Ref.)' },
      { element: 'Si', range: '2.8 – 4.0%' },
      { element: 'Mn', range: '0.50 – 1.50%' },
      { element: 'Zn', range: '1.0% max' },
    ],
    keyProperties: [
      { label: 'Color Match', value: 'Warm bronze-copper finish' },
      { label: 'Shielding Gas', value: '100% Ar' },
      { label: 'Typical Process', value: 'GMAW / GTAW' },
      { label: 'Specification Ref.', value: 'AWS A5.7 (Sample)' },
    ],
    image: MEDIA.brazingCopper,
    imageAlt: 'Copper silicon bronze coils and metallic rings',
    imageTone: 'warm',
    demoStockNote: 'Demonstration item — confirm packaging weight and finish on quote.',
    docIds: ['doc-cert-template'],
    industries: ['Automotive & Motorsport', 'Energy & Petrochemical'],
  },
  {
    id: 'wt-bz-bni2',
    slug: 'vacuum-brazing-bni-2-ams-4777',
    name: 'Nickel Braze Alloy BNi-2',
    code: 'WT-BZ-BNI2',
    category: 'brazing',
    categoryLabel: 'Brazing Alloys',
    specification: 'AWS A5.8 / AMS 4777',
    specTags: ['AWS', 'AMS'],
    summary:
      'Vacuum-grade nickel-chromium-boron-silicon brazing alloy available in amorphous foil, powder, and paste for high-temp joints.',
    description:
      'Illustrative product listing representing BNi-2 brazing filler metal widely used in vacuum furnace assembly of aerospace heat exchangers, honeycomb seals, and corrosion-resistant stainless hardware.',
    applications: [
      'Aerospace heat exchanger plates and manifolds',
      'Honeycomb turbine sealing assemblies',
      'Stainless and superalloy vacuum furnace brazing',
    ],
    diameters: ['0.001" Foil', '0.002" Foil', '0.004" Foil', 'Powder / Paste'],
    forms: ['Brazing Foil', 'Braze Paste / Powder', 'Brazing Rings'],
    nominalComposition: [
      { element: 'Ni', range: 'Balance (Demo Ref.)' },
      { element: 'Cr', range: '6.0 – 8.0%' },
      { element: 'Si', range: '4.0 – 5.0%' },
      { element: 'B', range: '2.75 – 3.50%' },
    ],
    keyProperties: [
      { label: 'Solidus / Liquidus', value: '971 / 999 °C (Demo Ref.)' },
      { label: 'Furnace Atmosphere', value: 'High Vacuum / Dry Hydrogen' },
      { label: 'Available Formats', value: 'Foil, Paste, Atomized Powder' },
      { label: 'Specification Ref.', value: 'AMS 4777 (Sample)' },
    ],
    image: MEDIA.brazingCopper,
    imageAlt: 'Vacuum-grade brazing alloy rings, coils, and metallic foil sheets',
    imageTone: 'default',
    featured: true,
    demoStockNote: 'Demonstration item — specify foil width/thickness or mesh size in RFQ.',
    docIds: ['doc-pds-bni2', 'doc-guide-brazing', 'doc-cert-template'],
    industries: ['Aerospace & Propulsion', 'Energy & Petrochemical', 'Power Generation & Nuclear'],
  },
  {
    id: 'wt-bz-bau4',
    slug: 'gold-nickel-brazing-bau-4',
    name: 'Gold-Nickel Braze BAu-4 (82Au-18Ni)',
    code: 'WT-BZ-BAU4',
    category: 'brazing',
    categoryLabel: 'Brazing Alloys',
    specification: 'AWS A5.8 / AMS 4787',
    specTags: ['AWS', 'AMS', 'MIL'],
    summary:
      'High-purity precious metal brazing alloy delivering strong, ductile, oxidation-resistant joints in aerospace and medical vacuum assemblies.',
    description:
      'Demonstration record for BAu-4 gold-nickel vacuum brazing alloy commonly specified for critical thin-section joints where exceptional wetting, low vapor pressure, and resistance to corrosion are required.',
    applications: [
      'Jet engine instrumentation and fuel nozzles',
      'Waveguides and RF aerospace assemblies',
      'High-reliability hermetic medical enclosures',
    ],
    diameters: ['0.015"', '0.020"', '0.030"', '0.045"', 'Custom Rings'],
    forms: ['Brazing Rings', 'Brazing Foil', 'Spool Wire'],
    nominalComposition: [
      { element: 'Au', range: '81.5 – 82.5% (Demo Ref.)' },
      { element: 'Ni', range: 'Balance (~18%)' },
    ],
    keyProperties: [
      { label: 'Solidus / Liquidus', value: '950 / 950 °C (Eutectic Ref.)' },
      { label: 'Purity Grade', value: 'Vacuum Grade (Sample)' },
      { label: 'Preform Options', value: 'Rings, washers, custom ribbon' },
      { label: 'Specification Ref.', value: 'AMS 4787 (Sample)' },
    ],
    image: MEDIA.brazingCopper,
    imageAlt: 'Precious metal gold, silver, and copper brazing rings and foils',
    imageTone: 'warm',
    featured: true,
    demoStockNote: 'Demonstration item — precious metal pricing quoted live on official RFQ.',
    docIds: ['doc-guide-brazing', 'doc-cert-template'],
    industries: ['Aerospace & Propulsion', 'Defense & Military', 'Medical Devices'],
  },
  {
    id: 'wt-ae-4130',
    slug: 'aerospace-low-alloy-4130-ams-6457',
    name: 'Chromoly 4130 (AMS 6457 Ref.)',
    code: 'WT-AE-4130',
    category: 'aerospace',
    categoryLabel: 'Aerospace Materials',
    specification: 'AMS 6457 / AWS A5.28 ER80S-D2 Ref.',
    specTags: ['AMS', 'AWS', 'MIL'],
    summary:
      'Low-alloy chromium-molybdenum welding wire specified for tubular aircraft structures, landing gear brackets, and motorsport roll cages.',
    description:
      'Illustrative catalog listing for AMS 6457 reference chromoly filler wire suitable for TIG welding normalized or heat-treatable 4130 steel tubing and plate assemblies.',
    applications: [
      'Aircraft engine mounts and fuselage tubing',
      'Defense chassis and suspension subframes',
      'FIA/SFI-style motorsport tubular frames',
    ],
    diameters: ['0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['TIG Cut Lengths', 'Spool Wire'],
    nominalComposition: [
      { element: 'Cr', range: '0.80 – 1.10% (Demo Ref.)' },
      { element: 'Mo', range: '0.15 – 0.25%' },
      { element: 'C', range: '0.28 – 0.33%' },
      { element: 'Mn', range: '0.40 – 0.60%' },
    ],
    keyProperties: [
      { label: 'Post-Weld Note', value: 'Consult WPS for preheat/PWHT' },
      { label: 'Standard Cut Length', value: '36 in (914 mm)' },
      { label: 'Surface Finish', value: 'Copper-coated or bare (Ref.)' },
      { label: 'Specification Ref.', value: 'AMS 6457 (Sample)' },
    ],
    image: MEDIA.titanium,
    imageAlt: 'Aerospace chromoly precision welding rods and wire coils',
    imageTone: 'slate',
    demoStockNote: 'Demonstration item — confirm DFARS and heat-lot paperwork on RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Aerospace & Propulsion', 'Defense & Military', 'Automotive & Motorsport'],
  },
  {
    id: 'wt-ae-a286',
    slug: 'iron-base-superalloy-a286',
    name: 'Superalloy A-286 (AMS 5804 Ref.)',
    code: 'WT-AE-A286',
    category: 'aerospace',
    categoryLabel: 'Aerospace Materials',
    specification: 'AMS 5804 / AMS 5805 Ref.',
    specTags: ['AMS', 'DFARS'],
    summary:
      'Precipitation-hardening iron-nickel-chromium superalloy wire used for elevated temperature fasteners, turbine cases, and exhaust manifolds.',
    description:
      'Demonstration record representing A-286 filler wire selected for high strength and oxidation resistance in aerospace propulsion and industrial gas turbine hot sections.',
    applications: [
      'Afterburner and exhaust duct fabrication',
      'Turbine casing flanges and repair build-up',
      'High-strength cryogenic hardware',
    ],
    diameters: ['0.025"', '0.030"', '0.035"', '0.045"', '1/16"'],
    forms: ['Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Ni', range: '24.0 – 27.0% (Demo Ref.)' },
      { element: 'Cr', range: '13.5 – 16.0%' },
      { element: 'Ti', range: '1.90 – 2.35%' },
      { element: 'Mo', range: '1.00 – 1.50%' },
    ],
    keyProperties: [
      { label: 'Alloy Family', value: 'Fe-Ni-Cr Superalloy' },
      { label: 'Typical Process', value: 'GTAW / Micro-TIG' },
      { label: 'Cleanliness', value: 'Vacuum-melted grade ref.' },
      { label: 'Specification Ref.', value: 'AMS 5804 (Sample)' },
    ],
    image: MEDIA.nickel,
    imageAlt: 'A-286 superalloy welding wire spool',
    imageTone: 'cool',
    demoStockNote: 'Demonstration item — request chemistry confirmation with quote.',
    docIds: ['doc-cert-template', 'doc-guide-nickel'],
    industries: ['Aerospace & Propulsion', 'Power Generation & Nuclear'],
  },
  {
    id: 'wt-sp-micro',
    slug: 'precision-micro-wire-005-020',
    name: 'Precision Micro-Wire (Laser & Micro-TIG)',
    code: 'WT-SP-MICRO',
    category: 'specialty',
    categoryLabel: 'Speciality Welding Materials',
    specification: 'Custom Drawn / Multi-Alloy Ref.',
    specTags: ['AMS', 'AWS'],
    summary:
      'Ultra-fine diameter filler wire from 0.005" to 0.020" for mold & die laser welding, medical sensors, and micro-electronics repair.',
    description:
      'Illustrative product listing covering fine-drawn nickel, stainless, cobalt, titanium, and tool-steel micro-wire wound on precision spools or cut to custom lengths for intricate laser and micro-TIG operations.',
    applications: [
      'Injection mold and precision die edge restoration',
      'Surgical instrument and implantable sensor assembly',
      'Turbine blade tip micro-build-up',
    ],
    diameters: ['0.005"', '0.008"', '0.010"', '0.012"', '0.015"', '0.020"'],
    forms: ['Micro-Wire', 'Spool Wire', 'TIG Cut Lengths'],
    nominalComposition: [
      { element: 'Alloys', range: '316L, 625, 718, Ti-5, P20, H13 (Ref.)' },
      { element: 'Tolerance', range: 'Tight custom draw tolerance' },
    ],
    keyProperties: [
      { label: 'Diameter Range', value: '0.005" – 0.020" (0.13 – 0.51 mm)' },
      { label: 'Spool Style', value: 'DIN 80 / 100 / Custom micro spools' },
      { label: 'Typical Process', value: 'Nd:YAG Laser / Micro-TIG' },
      { label: 'Minimum Order', value: 'Flexible R&D / Production lots' },
    ],
    image: MEDIA.nickel,
    imageAlt: 'Ultra-fine precision micro-wire spool for laser welding',
    imageTone: 'default',
    demoStockNote: 'Demonstration item — specify base alloy and exact diameter in RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Medical Devices', 'Aerospace & Propulsion', 'Defense & Military'],
  },
  {
    id: 'wt-sp-h13',
    slug: 'h13-tool-steel-repair-rod',
    name: 'H13 Hot-Work Tool Steel Filler',
    code: 'WT-SP-H13',
    category: 'specialty',
    categoryLabel: 'Speciality Welding Materials',
    specification: 'AISI H13 / AMS 6408 Ref.',
    specTags: ['AMS'],
    summary:
      'Chromium-molybdenum-vanadium tool steel filler rod engineered for rebuilding hot-forging, die-casting, and extrusion tooling.',
    description:
      'Demonstration record for H13 tool steel welding filler material delivering thermal-shock resistance and retained hardness after proper preheat and post-weld tempering procedures.',
    applications: [
      'Aluminum and zinc die-casting mold repair',
      'Hot-forging punch and die build-up',
      'High-wear extrusion tooling refurbishment',
    ],
    diameters: ['0.020"', '0.035"', '0.045"', '1/16"', '3/32"', '1/8"'],
    forms: ['TIG Cut Lengths', 'Micro-Wire', 'Spool Wire'],
    nominalComposition: [
      { element: 'Cr', range: '4.75 – 5.50% (Demo Ref.)' },
      { element: 'Mo', range: '1.10 – 1.75%' },
      { element: 'V', range: '0.80 – 1.20%' },
      { element: 'C', range: '0.32 – 0.45%' },
    ],
    keyProperties: [
      { label: 'As-Welded Hardness', value: '50 – 54 HRC (Typical Ref.)' },
      { label: 'Typical Process', value: 'GTAW / Laser Cladding' },
      { label: 'Cut Length', value: '18 in or 36 in (Demo)' },
      { label: 'Preheat Note', value: 'Required — follow WPS' },
    ],
    image: MEDIA.titanium,
    imageAlt: 'H13 hot-work tool steel welding filler rods',
    imageTone: 'slate',
    demoStockNote: 'Demonstration item — confirm hardness and heat-treat goals in RFQ.',
    docIds: ['doc-cert-template'],
    industries: ['Automotive & Motorsport', 'Aerospace & Propulsion'],
  },
];

export const TECHNICAL_DOCS: TechnicalDocument[] = [
  {
    id: 'doc-pds-625',
    title: 'Alloy 625 (ERNiCrMo-3) Product Data Sheet',
    code: 'DEMO-PDS-NI625',
    type: 'Product Data Sheet',
    category: 'nickel',
    categoryLabel: 'Nickel Alloys',
    updatedDate: 'March 2026',
    format: 'Demo Spec Sheet (.txt / preview)',
    summary:
      'Illustrative overview of typical chemistry ranges, standard diameters, packaging options, and general GTAW/GMAW reference notes for ERNiCrMo-3.',
    highlights: [
      'Demonstrates structured B2B product data sheet layout prepared by Orion Fx',
      'Includes reference AWS A5.14 / AMS 5837 cross-check table',
      'Not an issued WeldTool Technologies certificate or certified engineering document',
    ],
    relatedProductIds: ['wt-ni-625'],
    demoNotice:
      'DEMONSTRATION DOCUMENT ONLY — Illustrative reference data created for WeldTool 2.0 redesign review. Not issued by WeldTool Technologies.',
  },
  {
    id: 'doc-pds-ti5',
    title: 'Titanium Ti-6Al-4V (ERTi-5) Product Data Sheet',
    code: 'DEMO-PDS-TI005',
    type: 'Product Data Sheet',
    category: 'titanium',
    categoryLabel: 'Titanium Alloys',
    updatedDate: 'March 2026',
    format: 'Demo Spec Sheet (.txt / preview)',
    summary:
      'Sample specification overview covering typical Grade 5 titanium filler diameters, surface cleanliness expectations, and shielding gas purging notes.',
    highlights: [
      'Illustrates high-clarity technical presentation for aerospace buyers',
      'Covers purge-box and trailing-shield awareness checklist',
      'Sample reference ranges only — verify against actual mill test reports',
    ],
    relatedProductIds: ['wt-ti-5'],
    demoNotice:
      'DEMONSTRATION DOCUMENT ONLY — Do not use for production weld qualification or regulatory compliance.',
  },
  {
    id: 'doc-pds-4043',
    title: 'Aluminium 4043 Filler Metal Data Sheet',
    code: 'DEMO-PDS-AL4043',
    type: 'Product Data Sheet',
    category: 'aluminum',
    categoryLabel: 'Aluminium Alloys',
    updatedDate: 'February 2026',
    format: 'Demo Spec Sheet (.txt / preview)',
    summary:
      'Reference comparison of 4043 silicon-bearing aluminum wire characteristics versus magnesium-bearing 5xxx series filler metals.',
    highlights: [
      'Clear tabular layout for procurement and welding engineers',
      'Typical spool dimensions and diameter availability examples',
      'Illustrative content only for redesign demonstration',
    ],
    relatedProductIds: ['wt-al-4043'],
    demoNotice:
      'DEMONSTRATION DOCUMENT ONLY — Replace with verified OEM data sheets before live deployment.',
  },
  {
    id: 'doc-pds-bni2',
    title: 'BNi-2 Vacuum Brazing Alloy Overview',
    code: 'DEMO-PDS-BNI2',
    type: 'Product Data Sheet',
    category: 'brazing',
    categoryLabel: 'Brazing Alloys',
    updatedDate: 'February 2026',
    format: 'Demo Spec Sheet (.txt / preview)',
    summary:
      'Summary of brazing foil, paste, and powder delivery formats with indicative solidus/liquidus temperature ranges for vacuum furnace joining.',
    highlights: [
      'Demonstrates clear formatting for brazing preforms and custom foil widths',
      'Lists standard vacuum atmosphere considerations',
      'Sample demonstration file prepared by Orion Fx',
    ],
    relatedProductIds: ['wt-bz-bni2'],
    demoNotice:
      'DEMONSTRATION DOCUMENT ONLY — Confirm exact brazing parameters with a qualified metallurgist.',
  },
  {
    id: 'doc-sds-nickel',
    title: 'Nickel-Base Welding Filler Metals — Sample SDS Template',
    code: 'DEMO-SDS-NI01',
    type: 'Safety Data Sheet',
    category: 'nickel',
    categoryLabel: 'Nickel Alloys',
    updatedDate: 'January 2026',
    format: 'Demo SDS Outline (.txt / preview)',
    summary:
      'Illustrative Safety Data Sheet structure highlighting welding fume awareness, PPE categories, and ventilation references for nickel alloys.',
    highlights: [
      'Standard 16-section GHS document architecture preview',
      'Reminds buyers to request lot-specific official SDS with shipment',
      'Does not contain verified legal hazard classifications',
    ],
    relatedProductIds: ['wt-ni-625', 'wt-ni-718'],
    demoNotice:
      'DEMONSTRATION TEMPLATE ONLY — Always obtain the official manufacturer SDS before handling industrial metals.',
  },
  {
    id: 'doc-sds-titanium',
    title: 'Titanium Welding Wire — Sample SDS Template',
    code: 'DEMO-SDS-TI01',
    type: 'Safety Data Sheet',
    category: 'titanium',
    categoryLabel: 'Titanium Alloys',
    updatedDate: 'January 2026',
    format: 'Demo SDS Outline (.txt / preview)',
    summary:
      'Demonstration safety reference template outlining dry storage, grinding dust precautions, and inert gas handling reminders.',
    highlights: [
      'Shows clean document indexing and quick-search UX',
      'Not an official OSHA/GHS compliant safety data sheet',
    ],
    relatedProductIds: ['wt-ti-5', 'wt-ti-2'],
    demoNotice:
      'DEMONSTRATION TEMPLATE ONLY — Request official manufacturer documentation for compliance records.',
  },
  {
    id: 'doc-cert-template',
    title: 'Sample Material Certification (MTR / C of C) Format',
    code: 'DEMO-CERT-SAMPLE',
    type: 'Material Certification',
    category: 'general',
    categoryLabel: 'General Reference',
    updatedDate: 'March 2026',
    format: 'Illustrative Format (.txt / preview)',
    summary:
      'Visual layout guide showing how heat/lot traceability numbers, chemistry tables, and specification revision fields appear on typical aerospace MTRs.',
    highlights: [
      'Contains zero real test results or official signatures',
      'Demonstrates traceability workflow requested by aerospace & defense buyers',
      'Ready to integrate with live ERP/QMS PDF downloads in production',
    ],
    relatedProductIds: ['wt-ni-625', 'wt-ss-316l', 'wt-al-2319'],
    demoNotice:
      'NO OFFICIAL CERTIFICATION — Placeholder layout illustrating certificate structure only. Not valid for inspection or QA sign-off.',
  },
  {
    id: 'doc-guide-nickel',
    title: 'Joining Nickel Superalloys: Heat Input & Interpass Guide',
    code: 'DEMO-WG-NI04',
    type: 'Welding Guide',
    category: 'nickel',
    categoryLabel: 'Nickel Alloys',
    updatedDate: 'February 2026',
    format: 'Demo Technical Guide (.txt / preview)',
    summary:
      'Practical engineering primer discussing weld pool sluggishness, cleanliness standards, stringer beads, and interpass temperature discipline.',
    highlights: [
      'Covers contamination control (sulfur, phosphorus, grease)',
      'Explains why nickel alloys differ from stainless steel weld pools',
    ],
    relatedProductIds: ['wt-ni-625', 'wt-ni-718', 'wt-ae-a286'],
    demoNotice:
      'EDUCATIONAL DEMO GUIDE — Not a Welding Procedure Specification (WPS). Qualify procedures per applicable code.',
  },
  {
    id: 'doc-guide-ti',
    title: 'Titanium Purge & Color-Inspection Reference Guide',
    code: 'DEMO-WG-TI02',
    type: 'Welding Guide',
    category: 'titanium',
    categoryLabel: 'Titanium Alloys',
    updatedDate: 'February 2026',
    format: 'Demo Technical Guide (.txt / preview)',
    summary:
      'Concise guide summarizing shielding gas purity practices, joint degreasing steps, and post-weld oxidation tint awareness.',
    highlights: [
      'Structured for quick reference on mobile and desktop shop floors',
      'Illustrates AEO/SEO-ready educational content hierarchy',
    ],
    relatedProductIds: ['wt-ti-5', 'wt-ti-2'],
    demoNotice:
      'EDUCATIONAL DEMO GUIDE — Always defer to customer engineering drawings and AWS D17.1 / governing standards.',
  },
  {
    id: 'doc-guide-brazing',
    title: 'Selecting Vacuum Brazing Forms: Wire, Foil, Rings & Paste',
    code: 'DEMO-WG-BZ03',
    type: 'Welding Guide',
    category: 'brazing',
    categoryLabel: 'Brazing Alloys',
    updatedDate: 'March 2026',
    format: 'Demo Technical Guide (.txt / preview)',
    summary:
      'Comparison framework helping procurement and manufacturing engineers decide between pre-placed rings, amorphous foil, wire, and dispensed paste.',
    highlights: [
      'Balances cycle repeatability, joint clearance, and tooling costs',
      'Maps common vacuum brazing alloys (BNi-2, BAu-4) to application types',
    ],
    relatedProductIds: ['wt-bz-bni2', 'wt-bz-bau4'],
    demoNotice:
      'EDUCATIONAL DEMO GUIDE — Sample redesign documentation prepared by Orion Fx.',
  },
];

export const TECHNICAL_ARTICLES: TechnicalArticle[] = [
  {
    id: 'art-ams-vs-aws',
    title: 'AWS vs. AMS Filler Metal Specifications: What Procurement Teams Check First',
    category: 'Standards & Traceability',
    readTime: '5 min read',
    published: 'March 2026',
    excerpt:
      'Understand the practical difference between AWS commercial classifications and AMS aerospace procurement requirements when preparing an RFQ.',
    relatedCategoryId: 'aerospace',
    keyTakeaways: [
      'AWS specifications define filler metal chemistry, mechanical requirements, and general classifications.',
      'AMS specifications often add tighter traceability, sampling, packaging, and lot-testing controls used in aerospace.',
      'Always list exact revision levels and flow-down requirements inside your purchase order or RFQ notes.',
    ],
    sections: [
      {
        heading: 'Why Dual-Reference Callouts Matter',
        body: 'Many specialty welding alloys share a familiar chemistry across both commercial AWS and aerospace AMS standards. For example, Alloy 625 filler wire may be referenced as ERNiCrMo-3 under AWS A5.14 while an aerospace drawing calls out AMS 5837. Including both references reduces ambiguity and speeds up quotation review.',
      },
      {
        heading: 'Documentation Package Readiness',
        body: 'When requesting a quote for regulated industries, specify upfront whether you require Certified Material Test Reports (CMTR), Certificates of Conformance (C of C), DFARS compliance documentation, or country-of-melt declarations. Early clarity prevents procurement delays.',
      },
      {
        heading: 'Preparing a Cleaner RFQ',
        body: 'Include target alloy, governing specification revision, wire diameter or foil thickness, spool/cut-length packaging preference, quantity, and required inspection documents. (Note: This article is illustrative technical content for the Orion Fx concept demonstration.)',
      },
    ],
  },
  {
    id: 'art-4043-vs-5356',
    title: 'Choosing Specialty Aluminum Filler Wire for Thin-Wall Aerospace Assemblies',
    category: 'Aluminium Metallurgy',
    readTime: '4 min read',
    published: 'February 2026',
    excerpt:
      'Compare silicon-bearing (4xxx), magnesium-bearing (5xxx), and copper-bearing (2xxx) aluminum wires across fluidity, service temperature, and strength.',
    relatedCategoryId: 'aluminum',
    keyTakeaways: [
      '4043 excels in wetting, low crack sensitivity, and elevated-temperature stability on 6xxx alloys.',
      '2319 is specifically formulated for welding high-strength 2219 aluminum aerospace structures.',
      'Wire shaving, cleanliness, and sealed storage strongly influence radiographic weld quality.',
    ],
    sections: [
      {
        heading: 'Matching Filler Chemistry to Service Conditions',
        body: 'Selecting aluminum filler metal goes beyond matching base-alloy family names. Engineers weigh hot-cracking resistance, anodizing color match, corrosion exposure, and post-weld heat treatment response before locking in a filler specification.',
      },
      {
        heading: 'Managing Wire Cleanliness & Oxide Control',
        body: 'Precision aerospace aluminum wire is frequently shaved or specially cleaned to reduce hydrated surface oxides that can introduce hydrogen porosity. Keeping spools sealed until use and wearing clean gloves protects weld integrity.',
      },
    ],
  },
  {
    id: 'art-nickel-heat-control',
    title: 'Best Practices for Welding Nickel-Base Alloys Without Heat-Affected Cracking',
    category: 'Nickel Alloys',
    readTime: '6 min read',
    published: 'February 2026',
    excerpt:
      'Practical shop-floor guidelines for cleanliness, stringer-bead technique, and interpass temperature management on Alloys 625 and 718.',
    relatedCategoryId: 'nickel',
    keyTakeaways: [
      'Nickel-base weld pools are less fluid than stainless steel and do not wet out aggressively with excess heat.',
      'Strict removal of oils, inks, sulfur, and low-melting contaminants is mandatory before striking an arc.',
      'Controlled interpass temperatures help preserve corrosion resistance and microstructural stability.',
    ],
    sections: [
      {
        heading: 'Contamination Prevention Is Non-Negotiable',
        body: 'Unlike carbon steel, high-nickel alloys are acutely sensitive to sulfur, lead, phosphorus, and machining fluids. Dedicated stainless wire brushes and thorough solvent degreasing immediately prior to welding dramatically lower crack risk.',
      },
      {
        heading: 'Torch Angle & Bead Profile Discipline',
        body: 'Using crisp stringer beads rather than excessive weaving helps minimize heat input and avoids trapped oxides. Ensure full inert gas shielding coverage across the weld face and root on thin-wall tubing.',
      },
    ],
  },
  {
    id: 'art-vacuum-brazing-preforms',
    title: 'Vacuum Brazing Preforms vs. Paste: Scaling Repeatability in Production',
    category: 'Brazing Engineering',
    readTime: '5 min read',
    published: 'January 2026',
    excerpt:
      'A structured comparison for manufacturing engineers evaluating rings, amorphous foil, wire, and dispensed paste for furnace brazing.',
    relatedCategoryId: 'brazing',
    keyTakeaways: [
      'Preformed rings and stamped foils deliver tightly metered alloy volume for high-repeatability assemblies.',
      'Paste and powder formats excel on complex geometries where preforms cannot easily seat.',
      'Consistent joint clearance and surface cleanliness remain the top drivers of braze fill quality.',
    ],
    sections: [
      {
        heading: 'Designing for Repeatable Furnace Cycles',
        body: 'In aerospace and medical vacuum brazing, exact alloy placement directly impacts scrap rates and X-ray inspection yields. Moving from manual wire placement to custom rings or foil ribbons often shortens assembly time while reducing excess fillet build-up.',
      },
      {
        heading: 'Specifying Preforms in an RFQ',
        body: 'Share alloy designation, inner diameter, wire diameter or foil thickness, tolerance window, and estimated annual volume so brazing specialists can recommend the most practical tooling approach.',
      },
    ],
  },
];

export const INDUSTRIES: IndustryProfile[] = [
  {
    id: 'aerospace',
    name: 'Aerospace & Propulsion',
    shortDescription:
      'AMS-referenced nickel, titanium, aluminum, and vacuum brazing alloys for airframes, turbines, and spacecraft.',
    overview:
      'Critical flight hardware demands repeatable chemistry, clean wire surfaces, and clear lot traceability. Our redesigned procurement flow helps aerospace engineers filter directly by AMS/AWS specs and assemble complete multi-item RFQs in minutes.',
    challenges: [
      'Strict specification revision control and flow-down paperwork',
      'Hard-to-find micro-diameters and specialty brazing foils',
      'Short lead-time AOG and R&D prototype requests',
    ],
    typicalSpecs: ['AMS 5837', 'AMS 5832', 'AMS 4954', 'AMS 4777', 'AMS 4787', 'AWS D17.1 Ref.'],
    recommendedCategoryIds: ['nickel', 'titanium', 'brazing', 'aerospace'],
    recommendedProductIds: ['wt-ni-625', 'wt-ni-718', 'wt-ti-5', 'wt-bz-bau4'],
    image: MEDIA.hero,
    imageAlt: 'Precision TIG welding of aerospace turbine nickel-alloy tubing',
  },
  {
    id: 'defense',
    name: 'Defense & Military',
    shortDescription:
      'Traceable specialty filler metals built around MIL, DFARS-referenced, and high-strength structural alloy requirements.',
    overview:
      'Defense contractors and tier-one fabricators need dependable sourcing for exotic grades, specialized cut lengths, and rigorous documentation packaging. (Illustrative demonstration overview — verify specific compliance obligations per order.)',
    challenges: [
      'Country-of-origin and DFARS reference tracking requirements',
      'Joining armor, titanium, and high-strength low-alloy steels',
      'Low-volume legacy sustainment and depot repair stock',
    ],
    typicalSpecs: ['MIL-E-21562 Ref.', 'AMS 6457', 'AMS 4954', 'DFARS Reference'],
    recommendedCategoryIds: ['aerospace', 'titanium', 'nickel'],
    recommendedProductIds: ['wt-ae-4130', 'wt-ti-5', 'wt-ni-718'],
    image: MEDIA.titanium,
    imageAlt: 'Titanium welding coils and straight rods for defense hardware',
  },
  {
    id: 'energy',
    name: 'Energy & Petrochemical',
    shortDescription:
      'Corrosion-resistant nickel, duplex stainless, and cobalt hardfacing alloys for sour service, offshore, and refining.',
    overview:
      'Aggressive chloride environments, elevated pressures, and thermal cycling drive alloy selection across upstream and downstream energy infrastructure. Compare filler metals side by side to accelerate engineering review.',
    challenges: [
      'Sulfide stress cracking and chloride pitting resistance',
      'Dissimilar piping overlays and heat-exchanger cladding',
      'Emergency turnaround maintenance supply',
    ],
    typicalSpecs: ['AWS A5.14', 'AWS A5.9', 'ASME SFA-5.x', 'AWS A5.21'],
    recommendedCategoryIds: ['nickel', 'stainless', 'cobalt'],
    recommendedProductIds: ['wt-ni-625', 'wt-ss-2209', 'wt-co-6'],
    image: MEDIA.nickel,
    imageAlt: 'Nickel-based corrosion-resistant welding wire spool and TIG rods',
  },
  {
    id: 'medical',
    name: 'Medical Devices',
    shortDescription:
      'Ultra-clean micro-wire, titanium, stainless steel, and precious metal brazing materials for precision instrumentation.',
    overview:
      'From laser-welded surgical tools to hermetically sealed sensors, medical device manufacturing demands clean surface finishes, tight diameter tolerances, and disciplined lot documentation.',
    challenges: [
      'Micro-diameters from 0.005" to 0.020" on fine spools',
      'Hermetic vacuum brazing with gold and nickel alloys',
      'Small-batch validation builds and rapid engineering samples',
    ],
    typicalSpecs: ['AWS A5.16', 'AMS 4787', 'AWS A5.9 (316L)'],
    recommendedCategoryIds: ['titanium', 'stainless', 'brazing', 'specialty'],
    recommendedProductIds: ['wt-sp-micro', 'wt-ti-2', 'wt-bz-bau4', 'wt-ss-316l'],
    image: MEDIA.facility,
    imageAlt: 'Precision wire diameter inspection inside a clean industrial facility',
  },
  {
    id: 'power',
    name: 'Power Generation & Nuclear',
    shortDescription:
      'Elevated-temperature superalloys, stainless grades, and cobalt hardfacing rods for turbines, valves, and heat recovery.',
    overview:
      'Turbine outage schedules leave zero margin for missing filler stock. WeldTool 2.0 demonstrates a streamlined technical resource hub where outage planners can quickly look up reference specifications and build consolidated quote requests.',
    challenges: [
      'Hardfacing valve seats to resist steam erosion and galling',
      'Hot-section creep and thermal fatigue resistance',
      'Multi-item consolidated RFQ coordination across maintenance teams',
    ],
    typicalSpecs: ['AWS A5.21', 'AWS A5.14', 'ASME SFA-5.9'],
    recommendedCategoryIds: ['cobalt', 'nickel', 'stainless'],
    recommendedProductIds: ['wt-co-6', 'wt-ae-a286', 'wt-ss-316l'],
    image: MEDIA.nickel,
    imageAlt: 'Specialty high-temperature alloy wire for turbine and valve maintenance',
  },
  {
    id: 'automotive',
    name: 'Automotive & Motorsport',
    shortDescription:
      'Lightweight titanium, 4130 chromoly, silicon bronze, and aluminum filler alloys for performance exhausts and chassis.',
    overview:
      'Motorsport fabricators and specialty EV/automotive builders depend on consistent arc stability, crisp surface finish, and fast sourcing across thin-wall tubing and dissimilar joining alloys.',
    challenges: [
      'Thin-wall titanium and stainless exhaust fabrication',
      'High-strength aluminum and 4130 tubular frame welding',
      'Flexible low-MOQ spools and straight cut lengths',
    ],
    typicalSpecs: ['AWS A5.10', 'AWS A5.7', 'AWS A5.16', 'AMS 6457'],
    recommendedCategoryIds: ['aluminum', 'titanium', 'copper', 'specialty'],
    recommendedProductIds: ['wt-al-4043', 'wt-ti-5', 'wt-cu-ercusi-a', 'wt-sp-h13'],
    image: MEDIA.brazingCopper,
    imageAlt: 'Precision copper, bronze, and brazing filler materials for industrial fabrication',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Hard-to-Find & Niche Alloy Coverage',
    description:
      'Consolidate specialty nickel, titanium, cobalt, aluminum, copper, and vacuum brazing metals under one streamlined RFQ workflow.',
  },
  {
    title: 'Specification-First Navigation',
    description:
      'Search and filter by AWS, AMS, ASME, or MIL reference classifications alongside alloy family, form factor, and diameter.',
  },
  {
    title: 'Custom Diameters & Flexible Formats',
    description:
      'Accommodate R&D micro-wire spools, precision straight TIG cut lengths, brazing foil, rings, paste, and powder specifications.',
  },
  {
    title: 'Structured Technical Documentation',
    description:
      'Access product data sheets, safety templates, welding guides, and sample traceability layouts alongside every alloy listing.',
  },
  {
    title: 'Fast Side-by-Side Comparison',
    description:
      'Compare nominal chemistry references, melting ranges, diameters, and applications before exporting requirements into a quote.',
  },
  {
    title: 'International B2B Procurement Ready',
    description:
      'Built for aerospace buyers, defense contractors, engineers, and global distributors across desktop, tablet, and mobile devices.',
  },
];

export const FAQS = [
  {
    question: 'Is this the official WeldTool Technologies website?',
    answer:
      'No. WeldTool 2.0 is a proposed modern concept redesign demonstration prepared by Orion Fx to showcase improved navigation, product discovery, technical documentation, and quotation workflows. It is not officially approved or connected to live WeldTool systems.',
  },
  {
    question: 'Are product availability, prices, and certifications live?',
    answer:
      'No. All product entries, sample chemistry tables, reference documents, and quote reference numbers inside this demonstration are illustrative sample data. Do not rely on demo entries for engineering qualification, regulatory compliance, or purchasing decisions.',
  },
  {
    question: 'How does the Request a Quote (RFQ) system work in this demo?',
    answer:
      'You can add multiple alloys to your Quote List, specify wire diameters, forms, and quantities, attach company details and technical requirements, and submit locally to receive an instant simulated reference number (e.g., WT-DEMO-482910). No enquiry is transmitted externally.',
  },
  {
    question: 'Can the Material Assistant verify weld compatibility or compliance?',
    answer:
      'No. The Material Assistant is a simulated front-end helper that matches keywords in your query against the sample demo catalog. Engineering compatibility, procedure qualification (WPS/PQR), and regulatory compliance must always be verified by qualified welding engineers.',
  },
  {
    question: 'How is this architecture prepared for SEO, GEO, AEO, and AIO?',
    answer:
      'The demo includes unique per-page titles and descriptions, OpenGraph and Twitter metadata, canonical URL placeholders, robots.txt, XML sitemap, breadcrumb navigation, semantic HTML headings, descriptive image alt text, FAQ content, and Schema.org JSON-LD structured data.',
  },
];
