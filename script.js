/* WeldTool 2.0 — Standalone Static Site (Plain HTML, CSS & JS) */
/* Prepared by Orion Fx — Zero frameworks, zero build step required */
(function () {
  "use strict";

  const DATA = {
    "MEDIA": {
      "hero": "./assets/hero_aerospace_welding_1798042820049.jpg",
      "nickel": "./assets/alloy_nickel_spool_1798042822232.jpg",
      "titanium": "./assets/alloy_titanium_rods_1798042821061.jpg",
      "stainlessAluminum": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
      "brazingCopper": "./assets/alloy_brazing_copper_1798042822318.jpg",
      "facility": "./assets/facility_quality_lab_1798042822304.jpg"
    },
    "ALLOY_CATEGORIES": [
      {
        "id": "nickel",
        "name": "Nickel Alloys",
        "shortName": "Nickel",
        "description": "High-temperature and corrosion-resistant filler metals engineered for turbines, chemical processing, and sour-service piping.",
        "commonSpecs": [
          "AWS A5.14",
          "AMS 5832",
          "AMS 5837",
          "ASME SFA-5.14"
        ],
        "primaryApplications": "Gas turbines, exhaust systems, heat exchangers, offshore process equipment",
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Precision-wound nickel alloy welding wire spool beside straight TIG filler rods",
        "accentTint": "#244B68",
        "iconKey": "atom"
      },
      {
        "id": "stainless",
        "name": "Stainless Steel",
        "shortName": "Stainless",
        "description": "Austenitic, duplex, super-duplex, and precipitation-hardening stainless filler metals for sanitary, cryogenic, and structural joining.",
        "commonSpecs": [
          "AWS A5.9",
          "AMS 5680",
          "ASME SFA-5.9",
          "MIL-E-21562"
        ],
        "primaryApplications": "Food & pharma tubing, pressure vessels, marine hardware, cryogenic tanks",
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "Stainless steel welding wire spools and straight filler rods arranged on brushed grey surface",
        "accentTint": "#10243A",
        "iconKey": "shield"
      },
      {
        "id": "aluminum",
        "name": "Aluminium Alloys",
        "shortName": "Aluminium",
        "description": "Aerospace and precision-grade aluminum filler wire covering 1xxx, 2xxx, 4xxx, and 5xxx series in spooled and cut-length formats.",
        "commonSpecs": [
          "AWS A5.10",
          "AMS 4189",
          "AMS 4190",
          "ASME SFA-5.10"
        ],
        "primaryApplications": "Airframe assemblies, propellant tanks, motorsport frames, marine structures",
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "High-purity aluminum welding wire spools with gleaming metallic finish",
        "accentTint": "#2F5E82",
        "iconKey": "feather"
      },
      {
        "id": "titanium",
        "name": "Titanium Alloys",
        "shortName": "Titanium",
        "description": "Commercially pure and alloyed titanium welding wire offering high strength-to-weight ratios and exceptional corrosion resistance.",
        "commonSpecs": [
          "AWS A5.16",
          "AMS 4951",
          "AMS 4954",
          "AMS 4956"
        ],
        "primaryApplications": "Aerospace airframes, surgical implants, heat exchangers, defense vessels",
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Aerospace titanium welding wire coils and bundled straight cut filler lengths",
        "accentTint": "#3D5266",
        "iconKey": "plane"
      },
      {
        "id": "cobalt",
        "name": "Cobalt Alloys",
        "shortName": "Cobalt",
        "description": "Wear-, galling-, and thermal-fatigue-resistant cobalt filler metals for valve seating, hot-section repair, and hardfacing.",
        "commonSpecs": [
          "AWS A5.21",
          "AMS 5789",
          "AMS 5894"
        ],
        "primaryApplications": "Turbine vane restoration, industrial valves, extrusion screws, power generation",
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Cobalt-based alloy welding wire spool and precision rods on light grey table",
        "accentTint": "#244B68",
        "iconKey": "flame"
      },
      {
        "id": "copper",
        "name": "Copper Alloys",
        "shortName": "Copper",
        "description": "Silicon bronze, aluminum bronze, cupronickel, and deoxidized copper filler metals for electrical, marine, and dissimilar joining.",
        "commonSpecs": [
          "AWS A5.7",
          "MIL-E-21562",
          "ASME SFA-5.7"
        ],
        "primaryApplications": "Seawater piping, electrical busbars, ship propellers, heat transfer coils",
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Copper and bronze alloy coils, foils, and precision rings on brushed steel",
        "accentTint": "#B25C1A",
        "iconKey": "zap"
      },
      {
        "id": "brazing",
        "name": "Brazing Alloys",
        "shortName": "Brazing",
        "description": "Vacuum-grade silver, gold, copper, aluminum, nickel, and palladium brazing alloys supplied as wire, rings, foil, paste, and flux.",
        "commonSpecs": [
          "AWS A5.8",
          "AMS 4777",
          "AMS 4787",
          "BVAg Series"
        ],
        "primaryApplications": "Vacuum furnace assemblies, honeycomb seals, wave guides, medical sensors",
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Silver, copper, and gold vacuum-grade brazing rings, coils, and metallic foils",
        "accentTint": "#C8781F",
        "iconKey": "layers"
      },
      {
        "id": "aerospace",
        "name": "Aerospace Materials",
        "shortName": "Aerospace",
        "description": "Lot-traceable specialty filler metals stocked to AMS, MIL, and critical propulsion reference specifications for regulated programs.",
        "commonSpecs": [
          "AMS Series",
          "MIL Spec",
          "DFARS Reference",
          "AWS A5.x"
        ],
        "primaryApplications": "Propulsion casings, landing gear, spacecraft structures, turbine ducting",
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Precision coiled aerospace welding filler metals inspected for strict dimensional consistency",
        "accentTint": "#10243A",
        "iconKey": "compass"
      },
      {
        "id": "specialty",
        "name": "Speciality Welding Materials",
        "shortName": "Speciality",
        "description": "Hard-to-find micro-wire, tool steels, magnesium filler metals, spray powders, and custom cut-length alloys for niche repairs.",
        "commonSpecs": [
          "Custom Drawn",
          "AMS / AWS Ref.",
          "Tool & Die Grades"
        ],
        "primaryApplications": "Laser & micro-TIG repair, injection mold tooling, additive feedstock, R&D builds",
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Fine specialty micro-wire spool and straight filler rods for niche industrial applications",
        "accentTint": "#2C4A63",
        "iconKey": "wrench"
      }
    ],
    "PRODUCTS": [
      {
        "id": "wt-ni-625",
        "slug": "alloy-625-ernicrmo-3",
        "name": "Alloy 625 (ERNiCrMo-3)",
        "code": "WT-NI-625",
        "category": "nickel",
        "categoryLabel": "Nickel Alloys",
        "specification": "AWS A5.14 / AMS 5837",
        "specTags": [
          "AWS",
          "AMS",
          "ASME"
        ],
        "summary": "Nickel-chromium-molybdenum filler metal engineered for high strength and corrosion resistance from cryogenic to elevated temperatures.",
        "description": "Illustrative catalog entry representing ERNiCrMo-3 nickel-base filler metal commonly specified for joining high-nickel alloys, dissimilar stainless-to-carbon joints, and seawater-exposed fabrication. Reference specifications shown for demonstration only.",
        "applications": [
          "Aerospace exhaust ducts and thrust reverser components",
          "Offshore oil, gas, and seawater heat exchanger piping",
          "Chemical processing vessels and flare stack tips",
          "Dissimilar metal overlay and weld cladding"
        ],
        "diameters": [
          "0.020\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths",
          "Micro-Wire"
        ],
        "nominalComposition": [
          {
            "element": "Ni",
            "range": "58.0% min (Demo Ref.)"
          },
          {
            "element": "Cr",
            "range": "20.0 – 23.0%"
          },
          {
            "element": "Mo",
            "range": "8.0 – 10.0%"
          },
          {
            "element": "Nb + Ta",
            "range": "3.15 – 4.15%"
          }
        ],
        "keyProperties": [
          {
            "label": "Melting Range",
            "value": "1290 – 1350 °C (Ref.)"
          },
          {
            "label": "Shielding Gas",
            "value": "100% Ar (GTAW)"
          },
          {
            "label": "Standard Cut Length",
            "value": "36 in (914 mm)"
          },
          {
            "label": "Traceability",
            "value": "Lot-traceable sample format"
          }
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Alloy 625 nickel-based precision welding wire spool and TIG rods",
        "imageTone": "default",
        "featured": true,
        "demoStockNote": "Demonstration item — confirm live stock & certifications upon formal RFQ.",
        "docIds": [
          "doc-pds-625",
          "doc-sds-nickel",
          "doc-cert-template",
          "doc-guide-nickel"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Energy & Petrochemical",
          "Power Generation & Nuclear"
        ]
      },
      {
        "id": "wt-ni-718",
        "slug": "alloy-718-ernicrmo-5",
        "name": "Alloy 718 (Precipitation Hardening)",
        "code": "WT-NI-718",
        "category": "nickel",
        "categoryLabel": "Nickel Alloys",
        "specification": "AMS 5832 / AWS A5.14 Ref.",
        "specTags": [
          "AMS",
          "AWS",
          "DFARS"
        ],
        "summary": "Age-hardenable nickel-chromium alloy filler wire used widely in gas turbine hot-section fabrication and weld build-up.",
        "description": "Illustrative demonstration listing for Alloy 718 filler wire designed for applications requiring creep-rupture strength and stability up to elevated operating temperatures following post-weld heat treatment.",
        "applications": [
          "Jet engine casing and diffuser repair",
          "Rocket propulsion manifold assemblies",
          "High-strength fasteners and cryogenic turbomachinery"
        ],
        "diameters": [
          "0.025\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Ni + Co",
            "range": "50.0 – 55.0% (Demo Ref.)"
          },
          {
            "element": "Cr",
            "range": "17.0 – 21.0%"
          },
          {
            "element": "Nb + Ta",
            "range": "4.75 – 5.50%"
          },
          {
            "element": "Mo",
            "range": "2.8 – 3.3%"
          }
        ],
        "keyProperties": [
          {
            "label": "Heat Treatable",
            "value": "Yes (Precipitation Hardening)"
          },
          {
            "label": "Typical Process",
            "value": "GTAW / Laser"
          },
          {
            "label": "Standard Packaging",
            "value": "10 lb / 25 lb spool or tube"
          },
          {
            "label": "Compliance Ref.",
            "value": "AMS 5832 (Illustrative)"
          }
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Alloy 718 aerospace nickel welding wire spool",
        "imageTone": "cool",
        "featured": false,
        "demoStockNote": "Demonstration item — verify current heat-lot availability prior to ordering.",
        "docIds": [
          "doc-sds-nickel",
          "doc-cert-template",
          "doc-guide-nickel"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Defense & Military"
        ]
      },
      {
        "id": "wt-ti-5",
        "slug": "titanium-ti-6al-4v-erti-5",
        "name": "Titanium Ti-6Al-4V (ERTi-5)",
        "code": "WT-TI-005",
        "category": "titanium",
        "categoryLabel": "Titanium Alloys",
        "specification": "AWS A5.16 / AMS 4954",
        "specTags": [
          "AWS",
          "AMS",
          "DFARS"
        ],
        "summary": "High-strength alpha-beta titanium filler metal for aerospace structural welding, defense hardware, and motorsport engineering.",
        "description": "Demonstration record for ERTi-5 welding wire. Commonly specified where weld joints must closely match the strength, fatigue behavior, and lightweight characteristics of Grade 5 titanium base material.",
        "applications": [
          "Airframe brackets, housings, and propulsion components",
          "Defense vehicle lightweight structural assemblies",
          "High-performance automotive exhaust and suspension parts"
        ],
        "diameters": [
          "0.020\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Ti",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Al",
            "range": "5.5 – 6.75%"
          },
          {
            "element": "V",
            "range": "3.5 – 4.5%"
          },
          {
            "element": "O",
            "range": "0.18% max"
          }
        ],
        "keyProperties": [
          {
            "label": "Shielding Requirement",
            "value": "High-purity Ar + Trailing Purge"
          },
          {
            "label": "Surface Condition",
            "value": "Clean, bright-drawn finish"
          },
          {
            "label": "Standard Cut Length",
            "value": "36 in (914 mm)"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 4954 (Sample)"
          }
        ],
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Titanium Ti-6Al-4V coiled wire and straight TIG lengths",
        "imageTone": "default",
        "featured": true,
        "demoStockNote": "Demonstration item — confirm ELI vs standard grade and mill test certs at RFQ.",
        "docIds": [
          "doc-pds-ti5",
          "doc-sds-titanium",
          "doc-guide-ti"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Defense & Military",
          "Automotive & Motorsport"
        ]
      },
      {
        "id": "wt-ti-2",
        "slug": "titanium-cp-grade-2-erti-2",
        "name": "Titanium CP Grade 2 (ERTi-2)",
        "code": "WT-TI-002",
        "category": "titanium",
        "categoryLabel": "Titanium Alloys",
        "specification": "AWS A5.16 / AMS 4951",
        "specTags": [
          "AWS",
          "AMS"
        ],
        "summary": "Commercially pure titanium filler metal suited for corrosion-critical chemical vessels, medical housings, and marine heat exchangers.",
        "description": "Illustrative catalog listing for unalloyed ERTi-2 welding filler wire prized for its weldability, ductility, and resistance to oxidizing and chloride-rich service environments.",
        "applications": [
          "Chemical processing reactors and piping",
          "Desalination and marine condensers",
          "Non-implantable medical equipment enclosures"
        ],
        "diameters": [
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Ti",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Fe",
            "range": "0.20% max"
          },
          {
            "element": "O",
            "range": "0.16% max"
          },
          {
            "element": "C",
            "range": "0.08% max"
          }
        ],
        "keyProperties": [
          {
            "label": "Typical Process",
            "value": "GTAW / GMAW"
          },
          {
            "label": "Ductility",
            "value": "High (Unalloyed CP)"
          },
          {
            "label": "Standard Cut Length",
            "value": "36 in (914 mm)"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 4951 (Sample)"
          }
        ],
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Commercially pure Grade 2 titanium welding coils",
        "imageTone": "slate",
        "demoStockNote": "Demonstration item — verify current lot certification prior to procurement.",
        "docIds": [
          "doc-sds-titanium",
          "doc-guide-ti",
          "doc-cert-template"
        ],
        "industries": [
          "Energy & Petrochemical",
          "Medical Devices",
          "Aerospace & Propulsion"
        ]
      },
      {
        "id": "wt-al-4043",
        "slug": "aluminum-4043-ams-4190",
        "name": "Aluminium 4043 (AMS 4190 Ref.)",
        "code": "WT-AL-4043",
        "category": "aluminum",
        "categoryLabel": "Aluminium Alloys",
        "specification": "AWS A5.10 / AMS 4190",
        "specTags": [
          "AWS",
          "AMS"
        ],
        "summary": "Silicon-bearing aluminum filler metal providing smooth fluidity, reduced crack sensitivity, and clean weld appearance on 6xxx alloys.",
        "description": "Illustrative product listing for ER4043 precision aluminum filler wire, widely utilized in aerospace brackets, heat exchangers, and general aluminum manufacturing requiring reliable wetting and minimal hot cracking.",
        "applications": [
          "6061 and 6063 structural fabrications",
          "Heat exchangers and automotive cooling modules",
          "Cast aluminum component repair"
        ],
        "diameters": [
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "3/64\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Al",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Si",
            "range": "4.5 – 6.0%"
          },
          {
            "element": "Fe",
            "range": "0.80% max"
          },
          {
            "element": "Cu",
            "range": "0.30% max"
          }
        ],
        "keyProperties": [
          {
            "label": "Anodize Match",
            "value": "Grey tint (typical)"
          },
          {
            "label": "Shielding Gas",
            "value": "100% Ar / Ar-He mix"
          },
          {
            "label": "Spool Options",
            "value": "1 lb, 16 lb, 20 lb (Demo)"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 4190 (Sample)"
          }
        ],
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "Aluminum 4043 precision-wound welding spools and straight rods",
        "imageTone": "default",
        "featured": true,
        "demoStockNote": "Demonstration item — request current certifications and packaging specs.",
        "docIds": [
          "doc-pds-4043",
          "doc-cert-template"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Automotive & Motorsport"
        ]
      },
      {
        "id": "wt-al-2319",
        "slug": "aluminum-2319-aerospace",
        "name": "Aluminium 2319 (ER2319)",
        "code": "WT-AL-2319",
        "category": "aluminum",
        "categoryLabel": "Aluminium Alloys",
        "specification": "AWS A5.10 / AMS 4191 Ref.",
        "specTags": [
          "AWS",
          "AMS",
          "MIL"
        ],
        "summary": "Copper-bearing aluminum alloy wire formulated specifically for welding 2219 high-strength aerospace and cryogenic tank structures.",
        "description": "Demonstration listing representing specialized ER2319 filler metal used in launch vehicle tanks, airframe rings, and defense applications where post-weld mechanical strength and cryogenic toughness are critical.",
        "applications": [
          "Aerospace fuel and cryogenic propellant tanks",
          "2219 forged ring and bulkhead joining",
          "Defense structural assemblies"
        ],
        "diameters": [
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Al",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Cu",
            "range": "5.8 – 6.8%"
          },
          {
            "element": "Mn",
            "range": "0.20 – 0.40%"
          },
          {
            "element": "Zr",
            "range": "0.10 – 0.25%"
          }
        ],
        "keyProperties": [
          {
            "label": "Primary Base Match",
            "value": "2219 Aluminum"
          },
          {
            "label": "Typical Process",
            "value": "AC/DC GTAW, GMAW"
          },
          {
            "label": "Cleaning Grade",
            "value": "Shaved / Vacuum-packed"
          },
          {
            "label": "Specification Ref.",
            "value": "AWS A5.10 / AMS Ref."
          }
        ],
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "Aerospace Aluminum 2319 welding filler wire spools",
        "imageTone": "cool",
        "demoStockNote": "Demonstration item — confirm shaved finish and lot traceability on RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Defense & Military"
        ]
      },
      {
        "id": "wt-ss-316l",
        "slug": "stainless-316l-er316l",
        "name": "Stainless 316L / 316LSi (ER316L)",
        "code": "WT-SS-316L",
        "category": "stainless",
        "categoryLabel": "Stainless Steel",
        "specification": "AWS A5.9 / ASME SFA-5.9",
        "specTags": [
          "AWS",
          "ASME"
        ],
        "summary": "Low-carbon molybdenum-bearing austenitic stainless filler metal resisting pitting and intergranular carbide precipitation.",
        "description": "Illustrative product record for ER316L stainless steel welding wire, commonly used in pharmaceutical piping, chemical processing vessels, marine equipment, and food-grade fabrication.",
        "applications": [
          "Sanitary food, beverage, and pharmaceutical tubing",
          "Marine deck fittings and coastal structures",
          "Chemical storage tanks and piping spools"
        ],
        "diameters": [
          "0.023\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths",
          "Micro-Wire"
        ],
        "nominalComposition": [
          {
            "element": "Cr",
            "range": "18.0 – 20.0% (Demo Ref.)"
          },
          {
            "element": "Ni",
            "range": "11.0 – 14.0%"
          },
          {
            "element": "Mo",
            "range": "2.0 – 3.0%"
          },
          {
            "element": "C",
            "range": "0.03% max"
          }
        ],
        "keyProperties": [
          {
            "label": "Carbon Grade",
            "value": "Low Carbon (L)"
          },
          {
            "label": "Ferrite Number",
            "value": "Controlled (typ. 5–10 FN Ref.)"
          },
          {
            "label": "Standard Cut Length",
            "value": "36 in (914 mm)"
          },
          {
            "label": "Specification Ref.",
            "value": "AWS A5.9 (Sample)"
          }
        ],
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "Stainless steel 316L welding wire spool and TIG cut lengths",
        "imageTone": "slate",
        "featured": true,
        "demoStockNote": "Demonstration item — verify ferrite number and chemistry certs at RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Medical Devices",
          "Energy & Petrochemical",
          "Power Generation & Nuclear"
        ]
      },
      {
        "id": "wt-ss-2209",
        "slug": "duplex-stainless-2209",
        "name": "Duplex Stainless 2209 (ER2209)",
        "code": "WT-SS-2209",
        "category": "stainless",
        "categoryLabel": "Stainless Steel",
        "specification": "AWS A5.9 / ASME SFA-5.9",
        "specTags": [
          "AWS",
          "ASME"
        ],
        "summary": "High-strength duplex filler metal balanced with elevated nickel to maintain austenite-ferrite ratios in corrosive chloride service.",
        "description": "Demonstration record for ER2209 duplex welding wire suited for offshore piping, desalination hardware, and pulp-and-paper pressure vessels requiring chloride stress-corrosion resistance.",
        "applications": [
          "Subsea manifolds and offshore process piping",
          "Desalination evaporators and brine headers",
          "Chemical transport vessels and structural decks"
        ],
        "diameters": [
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Cr",
            "range": "21.5 – 23.5% (Demo Ref.)"
          },
          {
            "element": "Ni",
            "range": "7.5 – 9.5%"
          },
          {
            "element": "Mo",
            "range": "2.5 – 3.5%"
          },
          {
            "element": "N",
            "range": "0.08 – 0.20%"
          }
        ],
        "keyProperties": [
          {
            "label": "Microstructure",
            "value": "Balanced Austenite / Ferrite"
          },
          {
            "label": "PREn Resistance",
            "value": "High chloride pitting resistance"
          },
          {
            "label": "Typical Process",
            "value": "GTAW / GMAW / SAW"
          },
          {
            "label": "Specification Ref.",
            "value": "AWS A5.9 (Sample)"
          }
        ],
        "image": "./assets/alloy_stainless_aluminum_1798042823135.jpg",
        "imageAlt": "Duplex stainless 2209 welding filler wire spool",
        "imageTone": "default",
        "demoStockNote": "Demonstration item — confirm impact testing requirements on RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Energy & Petrochemical",
          "Power Generation & Nuclear"
        ]
      },
      {
        "id": "wt-co-6",
        "slug": "cobalt-alloy-6-ercocr-a",
        "name": "Cobalt Alloy 6 (ERCoCr-A)",
        "code": "WT-CO-006",
        "category": "cobalt",
        "categoryLabel": "Cobalt Alloys",
        "specification": "AWS A5.21 / AMS 5894 Ref.",
        "specTags": [
          "AWS",
          "AMS"
        ],
        "summary": "Cobalt-chromium-tungsten hardfacing alloy engineered for metal-to-metal wear, erosion, cavitation, and elevated temperature service.",
        "description": "Illustrative product listing representing ERCoCr-A cobalt-based hardfacing rods and wire used in valve seat overlays, turbine blade shroud repair, and high-wear industrial tooling.",
        "applications": [
          "Steam and power-plant valve seating surfaces",
          "Gas turbine wear-ring build-up",
          "Chemical pump sleeves and extrusion dies"
        ],
        "diameters": [
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\"",
          "5/32\""
        ],
        "forms": [
          "TIG Cut Lengths",
          "Spool Wire",
          "Braze Paste / Powder"
        ],
        "nominalComposition": [
          {
            "element": "Co",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Cr",
            "range": "27.0 – 32.0%"
          },
          {
            "element": "W",
            "range": "4.0 – 6.0%"
          },
          {
            "element": "C",
            "range": "0.90 – 1.40%"
          }
        ],
        "keyProperties": [
          {
            "label": "Hardness Range",
            "value": "36 – 42 HRC (Typical Ref.)"
          },
          {
            "label": "Service Focus",
            "value": "Abrasion, galling, hot hardness"
          },
          {
            "label": "Typical Process",
            "value": "GTAW / PTA / Oxy-fuel"
          },
          {
            "label": "Specification Ref.",
            "value": "AWS A5.21 (Sample)"
          }
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Cobalt Alloy 6 hardfacing welding rods and wire",
        "imageTone": "slate",
        "featured": true,
        "demoStockNote": "Demonstration item — confirm cast rod vs drawn wire form at RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Power Generation & Nuclear",
          "Energy & Petrochemical",
          "Aerospace & Propulsion"
        ]
      },
      {
        "id": "wt-cu-ercusi-a",
        "slug": "silicon-bronze-ercusi-a",
        "name": "Silicon Bronze (ERCusi-A)",
        "code": "WT-CU-SIA",
        "category": "copper",
        "categoryLabel": "Copper Alloys",
        "specification": "AWS A5.7 / ASME SFA-5.7",
        "specTags": [
          "AWS",
          "ASME"
        ],
        "summary": "Versatile copper-silicon filler wire used for joining silicon bronze, copper-zinc alloys, and MIG brazing galvanized or dissimilar steel.",
        "description": "Demonstration record for ERCusi-A silicon bronze filler metal known for smooth arc flow, corrosion resistance in marine service, and low heat-input joining of thin-gauge sheet metal.",
        "applications": [
          "Marine fittings, tanks, and architectural metalwork",
          "Automotive coated sheet-metal MIG brazing",
          "Copper-to-steel dissimilar joints"
        ],
        "diameters": [
          "0.025\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Cu",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Si",
            "range": "2.8 – 4.0%"
          },
          {
            "element": "Mn",
            "range": "0.50 – 1.50%"
          },
          {
            "element": "Zn",
            "range": "1.0% max"
          }
        ],
        "keyProperties": [
          {
            "label": "Color Match",
            "value": "Warm bronze-copper finish"
          },
          {
            "label": "Shielding Gas",
            "value": "100% Ar"
          },
          {
            "label": "Typical Process",
            "value": "GMAW / GTAW"
          },
          {
            "label": "Specification Ref.",
            "value": "AWS A5.7 (Sample)"
          }
        ],
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Copper silicon bronze coils and metallic rings",
        "imageTone": "warm",
        "demoStockNote": "Demonstration item — confirm packaging weight and finish on quote.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Automotive & Motorsport",
          "Energy & Petrochemical"
        ]
      },
      {
        "id": "wt-bz-bni2",
        "slug": "vacuum-brazing-bni-2-ams-4777",
        "name": "Nickel Braze Alloy BNi-2",
        "code": "WT-BZ-BNI2",
        "category": "brazing",
        "categoryLabel": "Brazing Alloys",
        "specification": "AWS A5.8 / AMS 4777",
        "specTags": [
          "AWS",
          "AMS"
        ],
        "summary": "Vacuum-grade nickel-chromium-boron-silicon brazing alloy available in amorphous foil, powder, and paste for high-temp joints.",
        "description": "Illustrative product listing representing BNi-2 brazing filler metal widely used in vacuum furnace assembly of aerospace heat exchangers, honeycomb seals, and corrosion-resistant stainless hardware.",
        "applications": [
          "Aerospace heat exchanger plates and manifolds",
          "Honeycomb turbine sealing assemblies",
          "Stainless and superalloy vacuum furnace brazing"
        ],
        "diameters": [
          "0.001\" Foil",
          "0.002\" Foil",
          "0.004\" Foil",
          "Powder / Paste"
        ],
        "forms": [
          "Brazing Foil",
          "Braze Paste / Powder",
          "Brazing Rings"
        ],
        "nominalComposition": [
          {
            "element": "Ni",
            "range": "Balance (Demo Ref.)"
          },
          {
            "element": "Cr",
            "range": "6.0 – 8.0%"
          },
          {
            "element": "Si",
            "range": "4.0 – 5.0%"
          },
          {
            "element": "B",
            "range": "2.75 – 3.50%"
          }
        ],
        "keyProperties": [
          {
            "label": "Solidus / Liquidus",
            "value": "971 / 999 °C (Demo Ref.)"
          },
          {
            "label": "Furnace Atmosphere",
            "value": "High Vacuum / Dry Hydrogen"
          },
          {
            "label": "Available Formats",
            "value": "Foil, Paste, Atomized Powder"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 4777 (Sample)"
          }
        ],
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Vacuum-grade brazing alloy rings, coils, and metallic foil sheets",
        "imageTone": "default",
        "featured": true,
        "demoStockNote": "Demonstration item — specify foil width/thickness or mesh size in RFQ.",
        "docIds": [
          "doc-pds-bni2",
          "doc-guide-brazing",
          "doc-cert-template"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Energy & Petrochemical",
          "Power Generation & Nuclear"
        ]
      },
      {
        "id": "wt-bz-bau4",
        "slug": "gold-nickel-brazing-bau-4",
        "name": "Gold-Nickel Braze BAu-4 (82Au-18Ni)",
        "code": "WT-BZ-BAU4",
        "category": "brazing",
        "categoryLabel": "Brazing Alloys",
        "specification": "AWS A5.8 / AMS 4787",
        "specTags": [
          "AWS",
          "AMS",
          "MIL"
        ],
        "summary": "High-purity precious metal brazing alloy delivering strong, ductile, oxidation-resistant joints in aerospace and medical vacuum assemblies.",
        "description": "Demonstration record for BAu-4 gold-nickel vacuum brazing alloy commonly specified for critical thin-section joints where exceptional wetting, low vapor pressure, and resistance to corrosion are required.",
        "applications": [
          "Jet engine instrumentation and fuel nozzles",
          "Waveguides and RF aerospace assemblies",
          "High-reliability hermetic medical enclosures"
        ],
        "diameters": [
          "0.015\"",
          "0.020\"",
          "0.030\"",
          "0.045\"",
          "Custom Rings"
        ],
        "forms": [
          "Brazing Rings",
          "Brazing Foil",
          "Spool Wire"
        ],
        "nominalComposition": [
          {
            "element": "Au",
            "range": "81.5 – 82.5% (Demo Ref.)"
          },
          {
            "element": "Ni",
            "range": "Balance (~18%)"
          }
        ],
        "keyProperties": [
          {
            "label": "Solidus / Liquidus",
            "value": "950 / 950 °C (Eutectic Ref.)"
          },
          {
            "label": "Purity Grade",
            "value": "Vacuum Grade (Sample)"
          },
          {
            "label": "Preform Options",
            "value": "Rings, washers, custom ribbon"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 4787 (Sample)"
          }
        ],
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Precious metal gold, silver, and copper brazing rings and foils",
        "imageTone": "warm",
        "featured": true,
        "demoStockNote": "Demonstration item — precious metal pricing quoted live on official RFQ.",
        "docIds": [
          "doc-guide-brazing",
          "doc-cert-template"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Defense & Military",
          "Medical Devices"
        ]
      },
      {
        "id": "wt-ae-4130",
        "slug": "aerospace-low-alloy-4130-ams-6457",
        "name": "Chromoly 4130 (AMS 6457 Ref.)",
        "code": "WT-AE-4130",
        "category": "aerospace",
        "categoryLabel": "Aerospace Materials",
        "specification": "AMS 6457 / AWS A5.28 ER80S-D2 Ref.",
        "specTags": [
          "AMS",
          "AWS",
          "MIL"
        ],
        "summary": "Low-alloy chromium-molybdenum welding wire specified for tubular aircraft structures, landing gear brackets, and motorsport roll cages.",
        "description": "Illustrative catalog listing for AMS 6457 reference chromoly filler wire suitable for TIG welding normalized or heat-treatable 4130 steel tubing and plate assemblies.",
        "applications": [
          "Aircraft engine mounts and fuselage tubing",
          "Defense chassis and suspension subframes",
          "FIA/SFI-style motorsport tubular frames"
        ],
        "diameters": [
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "TIG Cut Lengths",
          "Spool Wire"
        ],
        "nominalComposition": [
          {
            "element": "Cr",
            "range": "0.80 – 1.10% (Demo Ref.)"
          },
          {
            "element": "Mo",
            "range": "0.15 – 0.25%"
          },
          {
            "element": "C",
            "range": "0.28 – 0.33%"
          },
          {
            "element": "Mn",
            "range": "0.40 – 0.60%"
          }
        ],
        "keyProperties": [
          {
            "label": "Post-Weld Note",
            "value": "Consult WPS for preheat/PWHT"
          },
          {
            "label": "Standard Cut Length",
            "value": "36 in (914 mm)"
          },
          {
            "label": "Surface Finish",
            "value": "Copper-coated or bare (Ref.)"
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 6457 (Sample)"
          }
        ],
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Aerospace chromoly precision welding rods and wire coils",
        "imageTone": "slate",
        "demoStockNote": "Demonstration item — confirm DFARS and heat-lot paperwork on RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Defense & Military",
          "Automotive & Motorsport"
        ]
      },
      {
        "id": "wt-ae-a286",
        "slug": "iron-base-superalloy-a286",
        "name": "Superalloy A-286 (AMS 5804 Ref.)",
        "code": "WT-AE-A286",
        "category": "aerospace",
        "categoryLabel": "Aerospace Materials",
        "specification": "AMS 5804 / AMS 5805 Ref.",
        "specTags": [
          "AMS",
          "DFARS"
        ],
        "summary": "Precipitation-hardening iron-nickel-chromium superalloy wire used for elevated temperature fasteners, turbine cases, and exhaust manifolds.",
        "description": "Demonstration record representing A-286 filler wire selected for high strength and oxidation resistance in aerospace propulsion and industrial gas turbine hot sections.",
        "applications": [
          "Afterburner and exhaust duct fabrication",
          "Turbine casing flanges and repair build-up",
          "High-strength cryogenic hardware"
        ],
        "diameters": [
          "0.025\"",
          "0.030\"",
          "0.035\"",
          "0.045\"",
          "1/16\""
        ],
        "forms": [
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Ni",
            "range": "24.0 – 27.0% (Demo Ref.)"
          },
          {
            "element": "Cr",
            "range": "13.5 – 16.0%"
          },
          {
            "element": "Ti",
            "range": "1.90 – 2.35%"
          },
          {
            "element": "Mo",
            "range": "1.00 – 1.50%"
          }
        ],
        "keyProperties": [
          {
            "label": "Alloy Family",
            "value": "Fe-Ni-Cr Superalloy"
          },
          {
            "label": "Typical Process",
            "value": "GTAW / Micro-TIG"
          },
          {
            "label": "Cleanliness",
            "value": "Vacuum-melted grade ref."
          },
          {
            "label": "Specification Ref.",
            "value": "AMS 5804 (Sample)"
          }
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "A-286 superalloy welding wire spool",
        "imageTone": "cool",
        "demoStockNote": "Demonstration item — request chemistry confirmation with quote.",
        "docIds": [
          "doc-cert-template",
          "doc-guide-nickel"
        ],
        "industries": [
          "Aerospace & Propulsion",
          "Power Generation & Nuclear"
        ]
      },
      {
        "id": "wt-sp-micro",
        "slug": "precision-micro-wire-005-020",
        "name": "Precision Micro-Wire (Laser & Micro-TIG)",
        "code": "WT-SP-MICRO",
        "category": "specialty",
        "categoryLabel": "Speciality Welding Materials",
        "specification": "Custom Drawn / Multi-Alloy Ref.",
        "specTags": [
          "AMS",
          "AWS"
        ],
        "summary": "Ultra-fine diameter filler wire from 0.005\" to 0.020\" for mold & die laser welding, medical sensors, and micro-electronics repair.",
        "description": "Illustrative product listing covering fine-drawn nickel, stainless, cobalt, titanium, and tool-steel micro-wire wound on precision spools or cut to custom lengths for intricate laser and micro-TIG operations.",
        "applications": [
          "Injection mold and precision die edge restoration",
          "Surgical instrument and implantable sensor assembly",
          "Turbine blade tip micro-build-up"
        ],
        "diameters": [
          "0.005\"",
          "0.008\"",
          "0.010\"",
          "0.012\"",
          "0.015\"",
          "0.020\""
        ],
        "forms": [
          "Micro-Wire",
          "Spool Wire",
          "TIG Cut Lengths"
        ],
        "nominalComposition": [
          {
            "element": "Alloys",
            "range": "316L, 625, 718, Ti-5, P20, H13 (Ref.)"
          },
          {
            "element": "Tolerance",
            "range": "Tight custom draw tolerance"
          }
        ],
        "keyProperties": [
          {
            "label": "Diameter Range",
            "value": "0.005\" – 0.020\" (0.13 – 0.51 mm)"
          },
          {
            "label": "Spool Style",
            "value": "DIN 80 / 100 / Custom micro spools"
          },
          {
            "label": "Typical Process",
            "value": "Nd:YAG Laser / Micro-TIG"
          },
          {
            "label": "Minimum Order",
            "value": "Flexible R&D / Production lots"
          }
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Ultra-fine precision micro-wire spool for laser welding",
        "imageTone": "default",
        "demoStockNote": "Demonstration item — specify base alloy and exact diameter in RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Medical Devices",
          "Aerospace & Propulsion",
          "Defense & Military"
        ]
      },
      {
        "id": "wt-sp-h13",
        "slug": "h13-tool-steel-repair-rod",
        "name": "H13 Hot-Work Tool Steel Filler",
        "code": "WT-SP-H13",
        "category": "specialty",
        "categoryLabel": "Speciality Welding Materials",
        "specification": "AISI H13 / AMS 6408 Ref.",
        "specTags": [
          "AMS"
        ],
        "summary": "Chromium-molybdenum-vanadium tool steel filler rod engineered for rebuilding hot-forging, die-casting, and extrusion tooling.",
        "description": "Demonstration record for H13 tool steel welding filler material delivering thermal-shock resistance and retained hardness after proper preheat and post-weld tempering procedures.",
        "applications": [
          "Aluminum and zinc die-casting mold repair",
          "Hot-forging punch and die build-up",
          "High-wear extrusion tooling refurbishment"
        ],
        "diameters": [
          "0.020\"",
          "0.035\"",
          "0.045\"",
          "1/16\"",
          "3/32\"",
          "1/8\""
        ],
        "forms": [
          "TIG Cut Lengths",
          "Micro-Wire",
          "Spool Wire"
        ],
        "nominalComposition": [
          {
            "element": "Cr",
            "range": "4.75 – 5.50% (Demo Ref.)"
          },
          {
            "element": "Mo",
            "range": "1.10 – 1.75%"
          },
          {
            "element": "V",
            "range": "0.80 – 1.20%"
          },
          {
            "element": "C",
            "range": "0.32 – 0.45%"
          }
        ],
        "keyProperties": [
          {
            "label": "As-Welded Hardness",
            "value": "50 – 54 HRC (Typical Ref.)"
          },
          {
            "label": "Typical Process",
            "value": "GTAW / Laser Cladding"
          },
          {
            "label": "Cut Length",
            "value": "18 in or 36 in (Demo)"
          },
          {
            "label": "Preheat Note",
            "value": "Required — follow WPS"
          }
        ],
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "H13 hot-work tool steel welding filler rods",
        "imageTone": "slate",
        "demoStockNote": "Demonstration item — confirm hardness and heat-treat goals in RFQ.",
        "docIds": [
          "doc-cert-template"
        ],
        "industries": [
          "Automotive & Motorsport",
          "Aerospace & Propulsion"
        ]
      }
    ],
    "TECHNICAL_DOCS": [
      {
        "id": "doc-pds-625",
        "title": "Alloy 625 (ERNiCrMo-3) Product Data Sheet",
        "code": "DEMO-PDS-NI625",
        "type": "Product Data Sheet",
        "category": "nickel",
        "categoryLabel": "Nickel Alloys",
        "updatedDate": "March 2026",
        "format": "Demo Spec Sheet (.txt / preview)",
        "summary": "Illustrative overview of typical chemistry ranges, standard diameters, packaging options, and general GTAW/GMAW reference notes for ERNiCrMo-3.",
        "highlights": [
          "Demonstrates structured B2B product data sheet layout prepared by Orion Fx",
          "Includes reference AWS A5.14 / AMS 5837 cross-check table",
          "Not an issued WeldTool Technologies certificate or certified engineering document"
        ],
        "relatedProductIds": [
          "wt-ni-625"
        ],
        "demoNotice": "DEMONSTRATION DOCUMENT ONLY — Illustrative reference data created for WeldTool 2.0 redesign review. Not issued by WeldTool Technologies."
      },
      {
        "id": "doc-pds-ti5",
        "title": "Titanium Ti-6Al-4V (ERTi-5) Product Data Sheet",
        "code": "DEMO-PDS-TI005",
        "type": "Product Data Sheet",
        "category": "titanium",
        "categoryLabel": "Titanium Alloys",
        "updatedDate": "March 2026",
        "format": "Demo Spec Sheet (.txt / preview)",
        "summary": "Sample specification overview covering typical Grade 5 titanium filler diameters, surface cleanliness expectations, and shielding gas purging notes.",
        "highlights": [
          "Illustrates high-clarity technical presentation for aerospace buyers",
          "Covers purge-box and trailing-shield awareness checklist",
          "Sample reference ranges only — verify against actual mill test reports"
        ],
        "relatedProductIds": [
          "wt-ti-5"
        ],
        "demoNotice": "DEMONSTRATION DOCUMENT ONLY — Do not use for production weld qualification or regulatory compliance."
      },
      {
        "id": "doc-pds-4043",
        "title": "Aluminium 4043 Filler Metal Data Sheet",
        "code": "DEMO-PDS-AL4043",
        "type": "Product Data Sheet",
        "category": "aluminum",
        "categoryLabel": "Aluminium Alloys",
        "updatedDate": "February 2026",
        "format": "Demo Spec Sheet (.txt / preview)",
        "summary": "Reference comparison of 4043 silicon-bearing aluminum wire characteristics versus magnesium-bearing 5xxx series filler metals.",
        "highlights": [
          "Clear tabular layout for procurement and welding engineers",
          "Typical spool dimensions and diameter availability examples",
          "Illustrative content only for redesign demonstration"
        ],
        "relatedProductIds": [
          "wt-al-4043"
        ],
        "demoNotice": "DEMONSTRATION DOCUMENT ONLY — Replace with verified OEM data sheets before live deployment."
      },
      {
        "id": "doc-pds-bni2",
        "title": "BNi-2 Vacuum Brazing Alloy Overview",
        "code": "DEMO-PDS-BNI2",
        "type": "Product Data Sheet",
        "category": "brazing",
        "categoryLabel": "Brazing Alloys",
        "updatedDate": "February 2026",
        "format": "Demo Spec Sheet (.txt / preview)",
        "summary": "Summary of brazing foil, paste, and powder delivery formats with indicative solidus/liquidus temperature ranges for vacuum furnace joining.",
        "highlights": [
          "Demonstrates clear formatting for brazing preforms and custom foil widths",
          "Lists standard vacuum atmosphere considerations",
          "Sample demonstration file prepared by Orion Fx"
        ],
        "relatedProductIds": [
          "wt-bz-bni2"
        ],
        "demoNotice": "DEMONSTRATION DOCUMENT ONLY — Confirm exact brazing parameters with a qualified metallurgist."
      },
      {
        "id": "doc-sds-nickel",
        "title": "Nickel-Base Welding Filler Metals — Sample SDS Template",
        "code": "DEMO-SDS-NI01",
        "type": "Safety Data Sheet",
        "category": "nickel",
        "categoryLabel": "Nickel Alloys",
        "updatedDate": "January 2026",
        "format": "Demo SDS Outline (.txt / preview)",
        "summary": "Illustrative Safety Data Sheet structure highlighting welding fume awareness, PPE categories, and ventilation references for nickel alloys.",
        "highlights": [
          "Standard 16-section GHS document architecture preview",
          "Reminds buyers to request lot-specific official SDS with shipment",
          "Does not contain verified legal hazard classifications"
        ],
        "relatedProductIds": [
          "wt-ni-625",
          "wt-ni-718"
        ],
        "demoNotice": "DEMONSTRATION TEMPLATE ONLY — Always obtain the official manufacturer SDS before handling industrial metals."
      },
      {
        "id": "doc-sds-titanium",
        "title": "Titanium Welding Wire — Sample SDS Template",
        "code": "DEMO-SDS-TI01",
        "type": "Safety Data Sheet",
        "category": "titanium",
        "categoryLabel": "Titanium Alloys",
        "updatedDate": "January 2026",
        "format": "Demo SDS Outline (.txt / preview)",
        "summary": "Demonstration safety reference template outlining dry storage, grinding dust precautions, and inert gas handling reminders.",
        "highlights": [
          "Shows clean document indexing and quick-search UX",
          "Not an official OSHA/GHS compliant safety data sheet"
        ],
        "relatedProductIds": [
          "wt-ti-5",
          "wt-ti-2"
        ],
        "demoNotice": "DEMONSTRATION TEMPLATE ONLY — Request official manufacturer documentation for compliance records."
      },
      {
        "id": "doc-cert-template",
        "title": "Sample Material Certification (MTR / C of C) Format",
        "code": "DEMO-CERT-SAMPLE",
        "type": "Material Certification",
        "category": "general",
        "categoryLabel": "General Reference",
        "updatedDate": "March 2026",
        "format": "Illustrative Format (.txt / preview)",
        "summary": "Visual layout guide showing how heat/lot traceability numbers, chemistry tables, and specification revision fields appear on typical aerospace MTRs.",
        "highlights": [
          "Contains zero real test results or official signatures",
          "Demonstrates traceability workflow requested by aerospace & defense buyers",
          "Ready to integrate with live ERP/QMS PDF downloads in production"
        ],
        "relatedProductIds": [
          "wt-ni-625",
          "wt-ss-316l",
          "wt-al-2319"
        ],
        "demoNotice": "NO OFFICIAL CERTIFICATION — Placeholder layout illustrating certificate structure only. Not valid for inspection or QA sign-off."
      },
      {
        "id": "doc-guide-nickel",
        "title": "Joining Nickel Superalloys: Heat Input & Interpass Guide",
        "code": "DEMO-WG-NI04",
        "type": "Welding Guide",
        "category": "nickel",
        "categoryLabel": "Nickel Alloys",
        "updatedDate": "February 2026",
        "format": "Demo Technical Guide (.txt / preview)",
        "summary": "Practical engineering primer discussing weld pool sluggishness, cleanliness standards, stringer beads, and interpass temperature discipline.",
        "highlights": [
          "Covers contamination control (sulfur, phosphorus, grease)",
          "Explains why nickel alloys differ from stainless steel weld pools"
        ],
        "relatedProductIds": [
          "wt-ni-625",
          "wt-ni-718",
          "wt-ae-a286"
        ],
        "demoNotice": "EDUCATIONAL DEMO GUIDE — Not a Welding Procedure Specification (WPS). Qualify procedures per applicable code."
      },
      {
        "id": "doc-guide-ti",
        "title": "Titanium Purge & Color-Inspection Reference Guide",
        "code": "DEMO-WG-TI02",
        "type": "Welding Guide",
        "category": "titanium",
        "categoryLabel": "Titanium Alloys",
        "updatedDate": "February 2026",
        "format": "Demo Technical Guide (.txt / preview)",
        "summary": "Concise guide summarizing shielding gas purity practices, joint degreasing steps, and post-weld oxidation tint awareness.",
        "highlights": [
          "Structured for quick reference on mobile and desktop shop floors",
          "Illustrates AEO/SEO-ready educational content hierarchy"
        ],
        "relatedProductIds": [
          "wt-ti-5",
          "wt-ti-2"
        ],
        "demoNotice": "EDUCATIONAL DEMO GUIDE — Always defer to customer engineering drawings and AWS D17.1 / governing standards."
      },
      {
        "id": "doc-guide-brazing",
        "title": "Selecting Vacuum Brazing Forms: Wire, Foil, Rings & Paste",
        "code": "DEMO-WG-BZ03",
        "type": "Welding Guide",
        "category": "brazing",
        "categoryLabel": "Brazing Alloys",
        "updatedDate": "March 2026",
        "format": "Demo Technical Guide (.txt / preview)",
        "summary": "Comparison framework helping procurement and manufacturing engineers decide between pre-placed rings, amorphous foil, wire, and dispensed paste.",
        "highlights": [
          "Balances cycle repeatability, joint clearance, and tooling costs",
          "Maps common vacuum brazing alloys (BNi-2, BAu-4) to application types"
        ],
        "relatedProductIds": [
          "wt-bz-bni2",
          "wt-bz-bau4"
        ],
        "demoNotice": "EDUCATIONAL DEMO GUIDE — Sample redesign documentation prepared by Orion Fx."
      }
    ],
    "TECHNICAL_ARTICLES": [
      {
        "id": "art-ams-vs-aws",
        "title": "AWS vs. AMS Filler Metal Specifications: What Procurement Teams Check First",
        "category": "Standards & Traceability",
        "readTime": "5 min read",
        "published": "March 2026",
        "excerpt": "Understand the practical difference between AWS commercial classifications and AMS aerospace procurement requirements when preparing an RFQ.",
        "relatedCategoryId": "aerospace",
        "keyTakeaways": [
          "AWS specifications define filler metal chemistry, mechanical requirements, and general classifications.",
          "AMS specifications often add tighter traceability, sampling, packaging, and lot-testing controls used in aerospace.",
          "Always list exact revision levels and flow-down requirements inside your purchase order or RFQ notes."
        ],
        "sections": [
          {
            "heading": "Why Dual-Reference Callouts Matter",
            "body": "Many specialty welding alloys share a familiar chemistry across both commercial AWS and aerospace AMS standards. For example, Alloy 625 filler wire may be referenced as ERNiCrMo-3 under AWS A5.14 while an aerospace drawing calls out AMS 5837. Including both references reduces ambiguity and speeds up quotation review."
          },
          {
            "heading": "Documentation Package Readiness",
            "body": "When requesting a quote for regulated industries, specify upfront whether you require Certified Material Test Reports (CMTR), Certificates of Conformance (C of C), DFARS compliance documentation, or country-of-melt declarations. Early clarity prevents procurement delays."
          },
          {
            "heading": "Preparing a Cleaner RFQ",
            "body": "Include target alloy, governing specification revision, wire diameter or foil thickness, spool/cut-length packaging preference, quantity, and required inspection documents. (Note: This article is illustrative technical content for the Orion Fx concept demonstration.)"
          }
        ]
      },
      {
        "id": "art-4043-vs-5356",
        "title": "Choosing Specialty Aluminum Filler Wire for Thin-Wall Aerospace Assemblies",
        "category": "Aluminium Metallurgy",
        "readTime": "4 min read",
        "published": "February 2026",
        "excerpt": "Compare silicon-bearing (4xxx), magnesium-bearing (5xxx), and copper-bearing (2xxx) aluminum wires across fluidity, service temperature, and strength.",
        "relatedCategoryId": "aluminum",
        "keyTakeaways": [
          "4043 excels in wetting, low crack sensitivity, and elevated-temperature stability on 6xxx alloys.",
          "2319 is specifically formulated for welding high-strength 2219 aluminum aerospace structures.",
          "Wire shaving, cleanliness, and sealed storage strongly influence radiographic weld quality."
        ],
        "sections": [
          {
            "heading": "Matching Filler Chemistry to Service Conditions",
            "body": "Selecting aluminum filler metal goes beyond matching base-alloy family names. Engineers weigh hot-cracking resistance, anodizing color match, corrosion exposure, and post-weld heat treatment response before locking in a filler specification."
          },
          {
            "heading": "Managing Wire Cleanliness & Oxide Control",
            "body": "Precision aerospace aluminum wire is frequently shaved or specially cleaned to reduce hydrated surface oxides that can introduce hydrogen porosity. Keeping spools sealed until use and wearing clean gloves protects weld integrity."
          }
        ]
      },
      {
        "id": "art-nickel-heat-control",
        "title": "Best Practices for Welding Nickel-Base Alloys Without Heat-Affected Cracking",
        "category": "Nickel Alloys",
        "readTime": "6 min read",
        "published": "February 2026",
        "excerpt": "Practical shop-floor guidelines for cleanliness, stringer-bead technique, and interpass temperature management on Alloys 625 and 718.",
        "relatedCategoryId": "nickel",
        "keyTakeaways": [
          "Nickel-base weld pools are less fluid than stainless steel and do not wet out aggressively with excess heat.",
          "Strict removal of oils, inks, sulfur, and low-melting contaminants is mandatory before striking an arc.",
          "Controlled interpass temperatures help preserve corrosion resistance and microstructural stability."
        ],
        "sections": [
          {
            "heading": "Contamination Prevention Is Non-Negotiable",
            "body": "Unlike carbon steel, high-nickel alloys are acutely sensitive to sulfur, lead, phosphorus, and machining fluids. Dedicated stainless wire brushes and thorough solvent degreasing immediately prior to welding dramatically lower crack risk."
          },
          {
            "heading": "Torch Angle & Bead Profile Discipline",
            "body": "Using crisp stringer beads rather than excessive weaving helps minimize heat input and avoids trapped oxides. Ensure full inert gas shielding coverage across the weld face and root on thin-wall tubing."
          }
        ]
      },
      {
        "id": "art-vacuum-brazing-preforms",
        "title": "Vacuum Brazing Preforms vs. Paste: Scaling Repeatability in Production",
        "category": "Brazing Engineering",
        "readTime": "5 min read",
        "published": "January 2026",
        "excerpt": "A structured comparison for manufacturing engineers evaluating rings, amorphous foil, wire, and dispensed paste for furnace brazing.",
        "relatedCategoryId": "brazing",
        "keyTakeaways": [
          "Preformed rings and stamped foils deliver tightly metered alloy volume for high-repeatability assemblies.",
          "Paste and powder formats excel on complex geometries where preforms cannot easily seat.",
          "Consistent joint clearance and surface cleanliness remain the top drivers of braze fill quality."
        ],
        "sections": [
          {
            "heading": "Designing for Repeatable Furnace Cycles",
            "body": "In aerospace and medical vacuum brazing, exact alloy placement directly impacts scrap rates and X-ray inspection yields. Moving from manual wire placement to custom rings or foil ribbons often shortens assembly time while reducing excess fillet build-up."
          },
          {
            "heading": "Specifying Preforms in an RFQ",
            "body": "Share alloy designation, inner diameter, wire diameter or foil thickness, tolerance window, and estimated annual volume so brazing specialists can recommend the most practical tooling approach."
          }
        ]
      }
    ],
    "INDUSTRIES": [
      {
        "id": "aerospace",
        "name": "Aerospace & Propulsion",
        "shortDescription": "AMS-referenced nickel, titanium, aluminum, and vacuum brazing alloys for airframes, turbines, and spacecraft.",
        "overview": "Critical flight hardware demands repeatable chemistry, clean wire surfaces, and clear lot traceability. Our redesigned procurement flow helps aerospace engineers filter directly by AMS/AWS specs and assemble complete multi-item RFQs in minutes.",
        "challenges": [
          "Strict specification revision control and flow-down paperwork",
          "Hard-to-find micro-diameters and specialty brazing foils",
          "Short lead-time AOG and R&D prototype requests"
        ],
        "typicalSpecs": [
          "AMS 5837",
          "AMS 5832",
          "AMS 4954",
          "AMS 4777",
          "AMS 4787",
          "AWS D17.1 Ref."
        ],
        "recommendedCategoryIds": [
          "nickel",
          "titanium",
          "brazing",
          "aerospace"
        ],
        "recommendedProductIds": [
          "wt-ni-625",
          "wt-ni-718",
          "wt-ti-5",
          "wt-bz-bau4"
        ],
        "image": "./assets/hero_aerospace_welding_1798042820049.jpg",
        "imageAlt": "Precision TIG welding of aerospace turbine nickel-alloy tubing"
      },
      {
        "id": "defense",
        "name": "Defense & Military",
        "shortDescription": "Traceable specialty filler metals built around MIL, DFARS-referenced, and high-strength structural alloy requirements.",
        "overview": "Defense contractors and tier-one fabricators need dependable sourcing for exotic grades, specialized cut lengths, and rigorous documentation packaging. (Illustrative demonstration overview — verify specific compliance obligations per order.)",
        "challenges": [
          "Country-of-origin and DFARS reference tracking requirements",
          "Joining armor, titanium, and high-strength low-alloy steels",
          "Low-volume legacy sustainment and depot repair stock"
        ],
        "typicalSpecs": [
          "MIL-E-21562 Ref.",
          "AMS 6457",
          "AMS 4954",
          "DFARS Reference"
        ],
        "recommendedCategoryIds": [
          "aerospace",
          "titanium",
          "nickel"
        ],
        "recommendedProductIds": [
          "wt-ae-4130",
          "wt-ti-5",
          "wt-ni-718"
        ],
        "image": "./assets/alloy_titanium_rods_1798042821061.jpg",
        "imageAlt": "Titanium welding coils and straight rods for defense hardware"
      },
      {
        "id": "energy",
        "name": "Energy & Petrochemical",
        "shortDescription": "Corrosion-resistant nickel, duplex stainless, and cobalt hardfacing alloys for sour service, offshore, and refining.",
        "overview": "Aggressive chloride environments, elevated pressures, and thermal cycling drive alloy selection across upstream and downstream energy infrastructure. Compare filler metals side by side to accelerate engineering review.",
        "challenges": [
          "Sulfide stress cracking and chloride pitting resistance",
          "Dissimilar piping overlays and heat-exchanger cladding",
          "Emergency turnaround maintenance supply"
        ],
        "typicalSpecs": [
          "AWS A5.14",
          "AWS A5.9",
          "ASME SFA-5.x",
          "AWS A5.21"
        ],
        "recommendedCategoryIds": [
          "nickel",
          "stainless",
          "cobalt"
        ],
        "recommendedProductIds": [
          "wt-ni-625",
          "wt-ss-2209",
          "wt-co-6"
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Nickel-based corrosion-resistant welding wire spool and TIG rods"
      },
      {
        "id": "medical",
        "name": "Medical Devices",
        "shortDescription": "Ultra-clean micro-wire, titanium, stainless steel, and precious metal brazing materials for precision instrumentation.",
        "overview": "From laser-welded surgical tools to hermetically sealed sensors, medical device manufacturing demands clean surface finishes, tight diameter tolerances, and disciplined lot documentation.",
        "challenges": [
          "Micro-diameters from 0.005\" to 0.020\" on fine spools",
          "Hermetic vacuum brazing with gold and nickel alloys",
          "Small-batch validation builds and rapid engineering samples"
        ],
        "typicalSpecs": [
          "AWS A5.16",
          "AMS 4787",
          "AWS A5.9 (316L)"
        ],
        "recommendedCategoryIds": [
          "titanium",
          "stainless",
          "brazing",
          "specialty"
        ],
        "recommendedProductIds": [
          "wt-sp-micro",
          "wt-ti-2",
          "wt-bz-bau4",
          "wt-ss-316l"
        ],
        "image": "./assets/facility_quality_lab_1798042822304.jpg",
        "imageAlt": "Precision wire diameter inspection inside a clean industrial facility"
      },
      {
        "id": "power",
        "name": "Power Generation & Nuclear",
        "shortDescription": "Elevated-temperature superalloys, stainless grades, and cobalt hardfacing rods for turbines, valves, and heat recovery.",
        "overview": "Turbine outage schedules leave zero margin for missing filler stock. WeldTool 2.0 demonstrates a streamlined technical resource hub where outage planners can quickly look up reference specifications and build consolidated quote requests.",
        "challenges": [
          "Hardfacing valve seats to resist steam erosion and galling",
          "Hot-section creep and thermal fatigue resistance",
          "Multi-item consolidated RFQ coordination across maintenance teams"
        ],
        "typicalSpecs": [
          "AWS A5.21",
          "AWS A5.14",
          "ASME SFA-5.9"
        ],
        "recommendedCategoryIds": [
          "cobalt",
          "nickel",
          "stainless"
        ],
        "recommendedProductIds": [
          "wt-co-6",
          "wt-ae-a286",
          "wt-ss-316l"
        ],
        "image": "./assets/alloy_nickel_spool_1798042822232.jpg",
        "imageAlt": "Specialty high-temperature alloy wire for turbine and valve maintenance"
      },
      {
        "id": "automotive",
        "name": "Automotive & Motorsport",
        "shortDescription": "Lightweight titanium, 4130 chromoly, silicon bronze, and aluminum filler alloys for performance exhausts and chassis.",
        "overview": "Motorsport fabricators and specialty EV/automotive builders depend on consistent arc stability, crisp surface finish, and fast sourcing across thin-wall tubing and dissimilar joining alloys.",
        "challenges": [
          "Thin-wall titanium and stainless exhaust fabrication",
          "High-strength aluminum and 4130 tubular frame welding",
          "Flexible low-MOQ spools and straight cut lengths"
        ],
        "typicalSpecs": [
          "AWS A5.10",
          "AWS A5.7",
          "AWS A5.16",
          "AMS 6457"
        ],
        "recommendedCategoryIds": [
          "aluminum",
          "titanium",
          "copper",
          "specialty"
        ],
        "recommendedProductIds": [
          "wt-al-4043",
          "wt-ti-5",
          "wt-cu-ercusi-a",
          "wt-sp-h13"
        ],
        "image": "./assets/alloy_brazing_copper_1798042822318.jpg",
        "imageAlt": "Precision copper, bronze, and brazing filler materials for industrial fabrication"
      }
    ],
    "WHY_CHOOSE_ITEMS": [
      {
        "title": "Hard-to-Find & Niche Alloy Coverage",
        "description": "Consolidate specialty nickel, titanium, cobalt, aluminum, copper, and vacuum brazing metals under one streamlined RFQ workflow."
      },
      {
        "title": "Specification-First Navigation",
        "description": "Search and filter by AWS, AMS, ASME, or MIL reference classifications alongside alloy family, form factor, and diameter."
      },
      {
        "title": "Custom Diameters & Flexible Formats",
        "description": "Accommodate R&D micro-wire spools, precision straight TIG cut lengths, brazing foil, rings, paste, and powder specifications."
      },
      {
        "title": "Structured Technical Documentation",
        "description": "Access product data sheets, safety templates, welding guides, and sample traceability layouts alongside every alloy listing."
      },
      {
        "title": "Fast Side-by-Side Comparison",
        "description": "Compare nominal chemistry references, melting ranges, diameters, and applications before exporting requirements into a quote."
      },
      {
        "title": "International B2B Procurement Ready",
        "description": "Built for aerospace buyers, defense contractors, engineers, and global distributors across desktop, tablet, and mobile devices."
      }
    ],
    "FAQS": [
      {
        "question": "Is this the official WeldTool Technologies website?",
        "answer": "No. WeldTool 2.0 is a proposed modern concept redesign demonstration prepared by Orion Fx to showcase improved navigation, product discovery, technical documentation, and quotation workflows. It is not officially approved or connected to live WeldTool systems."
      },
      {
        "question": "Are product availability, prices, and certifications live?",
        "answer": "No. All product entries, sample chemistry tables, reference documents, and quote reference numbers inside this demonstration are illustrative sample data. Do not rely on demo entries for engineering qualification, regulatory compliance, or purchasing decisions."
      },
      {
        "question": "How does the Request a Quote (RFQ) system work in this demo?",
        "answer": "You can add multiple alloys to your Quote List, specify wire diameters, forms, and quantities, attach company details and technical requirements, and submit locally to receive an instant simulated reference number (e.g., WT-DEMO-482910). No enquiry is transmitted externally."
      },
      {
        "question": "Can the Material Assistant verify weld compatibility or compliance?",
        "answer": "No. The Material Assistant is a simulated front-end helper that matches keywords in your query against the sample demo catalog. Engineering compatibility, procedure qualification (WPS/PQR), and regulatory compliance must always be verified by qualified welding engineers."
      },
      {
        "question": "How is this architecture prepared for SEO, GEO, AEO, and AIO?",
        "answer": "The demo includes unique per-page titles and descriptions, OpenGraph and Twitter metadata, canonical URL placeholders, robots.txt, XML sitemap, breadcrumb navigation, semantic HTML headings, descriptive image alt text, FAQ content, and Schema.org JSON-LD structured data."
      }
    ]
  };
  const ICONS = {"arrow-left":"<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />","arrow-right":"<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />","arrow-up":"<path d=\"m5 12 7-7 7 7\" /><path d=\"M12 19V5\" />","atom":"<circle cx=\"12\" cy=\"12\" r=\"1\" /><path d=\"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z\" /><path d=\"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z\" />","award":"<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" />","book-open":"<path d=\"M12 7v14\" /><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","bot":"<path d=\"M12 8V4H8\" /><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" /><path d=\"M2 14h2\" /><path d=\"M20 14h2\" /><path d=\"M15 13v2\" /><path d=\"M9 13v2\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m9 12 2 2 4-4\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","clipboard-check":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"m9 14 2 2 4-4\" />","compass":"<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />","download":"<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />","feather":"<path d=\"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z\" /><path d=\"M16 8 2 22\" /><path d=\"M17.5 15H9\" />","file-search":"<path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /><path d=\"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3\" /><path d=\"m9 18-1.5-1.5\" /><circle cx=\"5\" cy=\"14\" r=\"3\" />","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /><path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","git-compare-arrows":"<circle cx=\"5\" cy=\"6\" r=\"3\" /><path d=\"M12 6h5a2 2 0 0 1 2 2v7\" /><path d=\"m15 9-3-3 3-3\" /><circle cx=\"19\" cy=\"18\" r=\"3\" /><path d=\"M12 18H7a2 2 0 0 1-2-2V9\" /><path d=\"m9 15 3 3-3 3\" />","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" />","headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />","layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","list":"<path d=\"M3 5h.01\" /><path d=\"M3 12h.01\" /><path d=\"M3 19h.01\" /><path d=\"M8 5h13\" /><path d=\"M8 12h13\" /><path d=\"M8 19h13\" />","mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />","menu":"<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />","message-square":"<path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\" />","minus":"<path d=\"M5 12h14\" />","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" />","plus":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />","search":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /><path d=\"m21.854 2.147-10.94 10.939\" />","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />","trash-2":"<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","truck":"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /><path d=\"M15 18H9\" /><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" /><circle cx=\"17\" cy=\"18\" r=\"2\" /><circle cx=\"7\" cy=\"18\" r=\"2\" />","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />","x":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />","zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />","circle-alert":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />"};

  const MEDIA = DATA.MEDIA;
  const ALLOY_CATEGORIES = DATA.ALLOY_CATEGORIES;
  const PRODUCTS = DATA.PRODUCTS;
  const TECHNICAL_DOCS = DATA.TECHNICAL_DOCS;
  const TECHNICAL_ARTICLES = DATA.TECHNICAL_ARTICLES;
  const INDUSTRIES = DATA.INDUSTRIES;
  const WHY_CHOOSE_ITEMS = DATA.WHY_CHOOSE_ITEMS;
  const FAQS = DATA.FAQS;

  const QUOTE_STORAGE_KEY = 'weldtool2_quote_items';
  const COMPARE_STORAGE_KEY = 'weldtool2_compare_ids';

  const NAV_LINKS = [
    { label: 'Home', route: 'home' },
    { label: 'Products', route: 'categories' },
    { label: 'Shop', route: 'products' },
    { label: 'Line Card', route: 'line-card' },
    { label: 'About Us', route: 'about' },
    { label: 'Product Data Sheets', route: 'resources', param: 'tab:docs' },
    { label: 'Contact Us', route: 'contact' },
  ];

  const POLICIES = [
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
      summary: 'Usage boundaries for this Orion Fx concept redesign demonstration.',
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

  const SYNONYM_MAP = {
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
    'for', 'and', 'the', 'with', 'need', 'best', 'want', 'find', 'show',
    'what', 'use', 'used', 'welding', 'alloy', 'alloys', 'wire', 'material',
    'materials', 'grade', 'from', 'that', 'this',
  ]);

  const QUICK_SEARCH_TERMS = ['Alloy 625', 'AMS 4954', 'Ti-6Al-4V', 'BNi-2', '4043', '316L'];
  const POPULAR_TERMS = ['Alloy 625', 'AMS 4954', 'Ti-6Al-4V', 'BNi-2', 'Inconel', 'Micro-Wire', '316L'];
  const SPEC_FILTERS = ['ALL', 'AWS', 'AMS', 'ASME', 'MIL', 'DFARS'];
  const DOC_TYPES = ['All', 'Product Data Sheet', 'Safety Data Sheet', 'Material Certification', 'Welding Guide'];
  const WHY_ICONS = ['layers', 'file-search', 'circle-check', 'file-text', 'award', 'globe'];
  const PROMPT_GROUPS = [
    { label: 'Nickel / Seawater', query: 'Nickel alloy for seawater exhaust piping' },
    { label: 'Aerospace Titanium', query: 'Titanium wire AMS 4954 for brackets' },
    { label: 'Vacuum Brazing', query: 'Vacuum brazing foil for heat exchangers' },
    { label: 'Micro-TIG / Tooling', query: 'Fine micro-wire for laser mold repair' },
    { label: 'Aluminium 6061', query: 'Aluminum filler wire for 6061 fabrication' },
  ];
  const WELCOME_MESSAGE = {
    id: 'welcome',
    role: 'assistant',
    text: 'Enter a material name, application, alloy grade, AWS/AMS specification, or welding requirement below. I will match relevant entries from the local demonstration catalogue with direct links to specifications and sample documentation.',
  };

  /* -------------------- State -------------------- */
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore quota / private mode */
    }
  }

  const state = {
    route: 'home',
    routeParam: undefined,
    selectedProductId: PRODUCTS[0].id,
    homeActiveSection: 'home',
    mobileMenuOpen: false,
    showScrollTop: false,
    toast: null,
    toastTimer: null,

    quoteItems: readStorage(QUOTE_STORAGE_KEY, []),
    compareIds: readStorage(COMPARE_STORAGE_KEY, []),

    // Home state
    heroQuery: '',
    heroCategory: 'all',
    homeDocSearch: '',

    // Catalogue state
    prodQuery: '',
    prodCategory: 'all',
    prodSpec: 'ALL',
    prodSort: 'featured',
    prodView: 'grid',

    // Product detail state
    pdpDiameter: '',
    pdpForm: '',
    pdpQty: 25,
    pdpUnit: 'lbs',
    pdpTab: 'overview',
    pdpJustAdded: false,

    // Industries state
    selectedIndustryId: INDUSTRIES[0].id,

    // Resources state
    resTab: 'docs',
    resDocType: 'All',
    resSearch: '',
    resOpenFaq: 0,

    // Quote page state
    rfqSelectedProductId: PRODUCTS[0].id,
    rfqCompany: '',
    rfqName: '',
    rfqEmail: '',
    rfqPhone: '',
    rfqCountry: 'United States',
    rfqIndustry: INDUSTRIES[0].name,
    rfqUrgency: 'Standard RFQ (2–5 business days)',
    rfqNotes: '',
    rfqErrors: {},
    rfqReceipt: null,

    // Contact page state
    cName: '',
    cCompany: '',
    cEmail: '',
    cTopic: 'Technical Material Enquiry',
    cMessage: '',
    cErrors: {},
    cRefNumber: null,

    // Drawers & modals
    quoteDrawerOpen: false,
    compareOpen: false,
    compareHighlightDiffs: false,
    compareAddSelectId: '',
    assistantOpen: false,
    assistantInput: '',
    assistantMessages: [WELCOME_MESSAGE],
    activeDocId: null,
    activeArticleId: null,
    activePolicyId: null,

    // Search bar dropdown state
    searchDropdowns: {
      home: { open: false, activeIndex: -1 },
      cat: { open: false, activeIndex: -1 },
    },
  };

  /* -------------------- Utilities -------------------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, cls) {
    const inner = ICONS[name] || ICONS.layers || '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="' + esc(cls || 'h-4 w-4') + '" aria-hidden="true">' + inner + '</svg>';
  }

  function categoryIcon(key, cls) {
    const map = {
      atom: 'atom',
      shield: 'shield',
      feather: 'feather',
      plane: 'plane',
      flame: 'flame',
      zap: 'zap',
      layers: 'layers',
      compass: 'compass',
      wrench: 'wrench',
    };
    return icon(map[key] || 'wrench', cls || 'h-5 w-5');
  }

  function brandMark() {
    return (
      '<span class="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">' +
      '<svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="shrink-0">' +
      '<rect x="1" y="1" width="30" height="30" rx="6" fill="#18334E" stroke="rgba(255,255,255,0.18)" />' +
      '<path d="M7 10L11.5 22L16 12.5L20.5 22L25 10" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />' +
      '<circle cx="16" cy="24.2" r="2.2" fill="#F28C28" />' +
      '</svg>' +
      '<span class="font-display text-[17px] font-bold tracking-tight whitespace-nowrap shrink-0 text-white">' +
      'WeldTool <span class="text-[#F28C28]">2.0</span>' +
      '</span></span>'
    );
  }

  function alloyImage(src, alt, opts) {
    opts = opts || {};
    const aspectClass =
      opts.aspect === '4/3' ? 'aspect-[4/3]' : opts.aspect === '16/9' ? 'aspect-[16/9]' : '';
    const toneFilter =
      opts.tone === 'cool'
        ? 'saturate-[0.85] contrast-[1.04] brightness-[0.99]'
        : opts.tone === 'warm'
          ? 'saturate-[1.12] contrast-[1.03]'
          : opts.tone === 'slate'
            ? 'grayscale-[0.28] contrast-[1.06]'
            : '';
    return (
      '<div class="relative overflow-hidden bg-[#F3F6F8] ' + aspectClass + ' ' + esc(opts.className || '') + '">' +
      '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" data-alloy-img="1" class="h-full w-full object-cover ' + toneFilter + ' ' + esc(opts.imgClassName || '') + '" />' +
      '</div>'
    );
  }

  function breadcrumbs(items, light) {
    const cls = light ? 'text-slate-300' : 'text-[#526477]';
    return (
      '<nav aria-label="Breadcrumb" class="text-[13px] ' + cls + '"><ol class="flex flex-wrap items-center gap-1.5">' +
      items
        .map(function (item, idx) {
          const isLast = idx === items.length - 1;
          const sep = idx > 0 ? icon('chevron-right', 'h-3.5 w-3.5 shrink-0 ' + (light ? 'text-slate-400' : 'text-[#94A3B8]')) : '';
          if (isLast || !item.route) {
            return (
              '<li class="inline-flex items-center gap-1.5">' +
              sep +
              '<span ' + (isLast ? 'aria-current="page"' : '') + ' class="font-medium ' + (light ? 'text-white' : 'text-[#10243A]') + '">' +
              esc(item.label) +
              '</span></li>'
            );
          }
          return (
            '<li class="inline-flex items-center gap-1.5">' +
            sep +
            '<button type="button" data-action="nav" data-route="' + esc(item.route) + '" data-param="' + esc(item.param || '') + '" class="transition-colors hover:underline whitespace-nowrap ' +
            (light ? 'text-slate-300 hover:text-white' : 'text-[#526477] hover:text-[#10243A]') +
            '">' + esc(item.label) + '</button></li>'
          );
        })
        .join('') +
      '</ol></nav>'
    );
  }

  function updateSeo(title, description, canonicalPath, structuredData) {
    const fullTitle = title.indexOf('WeldTool 2.0') >= 0 ? title : title + ' | WeldTool 2.0';
    document.title = fullTitle;
    function setMeta(selector, value, propName, attrName) {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, propName);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    }
    setMeta('meta[name="description"]', description, 'description', 'name');
    setMeta('meta[property="og:title"]', fullTitle, 'og:title', 'property');
    setMeta('meta[property="og:description"]', description, 'og:description', 'property');
    setMeta('meta[name="twitter:title"]', fullTitle, 'twitter:title', 'name');
    setMeta('meta[name="twitter:description"]', description, 'twitter:description', 'name');

    const origin =
      window.location &&
      window.location.origin &&
      window.location.origin !== 'null' &&
      /^https?:\/\//.test(window.location.origin)
        ? window.location.origin
        : 'https://weldtool-concept.example';
    const canonicalUrl = origin + (canonicalPath || '/');
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:url"]', canonicalUrl, 'og:url', 'property');

    const existing = document.getElementById('route-jsonld');
    if (existing) existing.remove();
    if (structuredData) {
      const s = document.createElement('script');
      s.id = 'route-jsonld';
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify(structuredData);
      document.head.appendChild(s);
    }
  }

  function downloadTextFile(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* -------------------- Smart Search Engine -------------------- */
  function tokenizeQuery(raw) {
    const clean = raw.toLowerCase().replace(/[^a-z0-9.\-/ ]+/g, ' ').trim();
    if (!clean) return [];
    const words = clean.split(/\s+/).filter(Boolean);
    const meaningful = words.filter(function (w) {
      return w.length >= 2 && !STOP_WORDS.has(w);
    });
    return meaningful.length > 0 ? meaningful : words;
  }

  function smartSearchProducts(rawQuery, categoryFilter, specFilter) {
    categoryFilter = categoryFilter || 'all';
    specFilter = specFilter || 'ALL';
    const trimmed = String(rawQuery || '').trim().toLowerCase();
    const basePool = PRODUCTS.filter(function (p) {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (specFilter !== 'ALL' && p.specTags.indexOf(specFilter) === -1) return false;
      return true;
    });
    if (!trimmed) {
      return basePool.map(function (product) {
        return { product: product, score: product.featured ? 10 : 1, matchReasons: [] };
      });
    }
    const tokens = tokenizeQuery(trimmed);
    const expanded = new Set(tokens);
    tokens.forEach(function (t) {
      const syns = SYNONYM_MAP[t];
      if (syns) syns.forEach(function (s) { expanded.add(s); });
    });

    const results = [];
    basePool.forEach(function (product) {
      let score = 0;
      const reasons = new Set();
      const name = product.name.toLowerCase();
      const code = product.code.toLowerCase();
      const spec = product.specification.toLowerCase();
      const category = product.categoryLabel.toLowerCase();
      const summary = product.summary.toLowerCase();
      const desc = product.description.toLowerCase();
      const forms = product.forms.join(' ').toLowerCase();
      const apps = product.applications.join(' ').toLowerCase();
      const industries = product.industries.join(' ').toLowerCase();
      const composition = product.nominalComposition.map(function (c) { return c.element + ' ' + c.range; }).join(' ').toLowerCase();

      if (code === trimmed) {
        score += 100;
        reasons.add('Exact product code match (' + product.code + ')');
      } else if (code.indexOf(trimmed) >= 0) {
        score += 65;
        reasons.add('Code match (' + product.code + ')');
      }
      if (name.indexOf(trimmed) >= 0) {
        score += 60;
        reasons.add('Product name match');
      }
      if (spec.indexOf(trimmed) >= 0) {
        score += 55;
        reasons.add('Specification match (' + product.specification + ')');
      }

      expanded.forEach(function (token) {
        const isDirect = tokens.indexOf(token) >= 0;
        const w = isDirect ? 1 : 0.65;
        if (code.indexOf(token) >= 0) { score += 35 * w; reasons.add('Code: ' + product.code); }
        if (name.indexOf(token) >= 0) { score += 30 * w; reasons.add('Name matches "' + token + '"'); }
        if (spec.indexOf(token) >= 0) { score += 28 * w; reasons.add('Spec: ' + product.specification); }
        if (category.indexOf(token) >= 0) { score += 20 * w; reasons.add('Category: ' + product.categoryLabel); }
        if (forms.indexOf(token) >= 0) { score += 16 * w; reasons.add('Form: ' + product.forms.join(', ')); }
        if (apps.indexOf(token) >= 0) { score += 14 * w; reasons.add('Application match'); }
        if (industries.indexOf(token) >= 0) { score += 10 * w; reasons.add('Industry match'); }
        if (composition.indexOf(token) >= 0) { score += 12 * w; reasons.add('Composition match'); }
        if (summary.indexOf(token) >= 0 || desc.indexOf(token) >= 0) { score += 8 * w; }
      });

      if (score > 0) {
        results.push({
          product: product,
          score: score + (product.featured ? 1.5 : 0),
          matchReasons: Array.from(reasons).slice(0, 3),
        });
      }
    });

    return results.sort(function (a, b) { return b.score - a.score; });
  }

  function getAutocompleteSuggestions(rawQuery, categoryFilter) {
    categoryFilter = categoryFilter || 'all';
    const trimmed = String(rawQuery || '').trim().toLowerCase();
    const products = smartSearchProducts(rawQuery, categoryFilter).slice(0, 5);
    const categories = trimmed
      ? ALLOY_CATEGORIES.filter(function (c) {
          return (
            c.name.toLowerCase().indexOf(trimmed) >= 0 ||
            c.shortName.toLowerCase().indexOf(trimmed) >= 0 ||
            c.commonSpecs.some(function (s) { return s.toLowerCase().indexOf(trimmed) >= 0; }) ||
            c.primaryApplications.toLowerCase().indexOf(trimmed) >= 0
          );
        }).slice(0, 3)
      : ALLOY_CATEGORIES.slice(0, 4);

    let specs;
    if (trimmed) {
      const set = new Set();
      PRODUCTS.forEach(function (p) {
        p.specification.split('/').forEach(function (s) {
          const clean = s.trim();
          if (clean.toLowerCase().indexOf(trimmed) >= 0) set.add(clean);
        });
      });
      specs = Array.from(set).slice(0, 4);
    } else {
      specs = ['AMS 5837', 'AMS 4954', 'AWS A5.14', 'AMS 4777'];
    }
    return { products: products, categories: categories, specs: specs };
  }

  function getRelatedDocs(product) {
    return TECHNICAL_DOCS.filter(function (d) { return product.docIds.indexOf(d.id) >= 0; });
  }

  function buildAssistantResponse(query) {
    const results = smartSearchProducts(query).slice(0, 3);
    if (results.length > 0) {
      return {
        reply: 'I found ' + results.length + ' illustrative catalogue ' + (results.length === 1 ? 'entry' : 'entries') + ' matching "' + query + '". Review the product details, sample technical documents, and comparison options below before consulting qualified engineering personnel.',
        matches: results.map(function (r) {
          return { product: r.product, matchReasons: r.matchReasons, docs: getRelatedDocs(r.product) };
        }),
      };
    }
    const fallback = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 3);
    return {
      reply: 'No exact match was found for "' + query + '" in this demonstration catalogue. Try an alloy family (nickel, titanium, aluminum, cobalt, copper, stainless, brazing), a specification (AMS 5837, AMS 4954), or explore these featured sample alloys:',
      matches: fallback.map(function (p) {
        return { product: p, matchReasons: ['Featured demo catalogue entry'], docs: getRelatedDocs(p) };
      }),
    };
  }

  /* -------------------- Shared Component Renderers -------------------- */
  function isLinkActive(route) {
    if (state.route === 'home' && state.homeActiveSection) {
      return state.homeActiveSection === route;
    }
    if (route === 'products' && state.route === 'product') return true;
    return state.route === route;
  }

  function renderHeader() {
    const qc = state.quoteItems.length;
    const cc = state.compareIds.length;
    const desktopLinks = NAV_LINKS.map(function (link) {
      const active = isLinkActive(link.route);
      return (
        '<button type="button" data-action="nav" data-route="' + esc(link.route) + '" data-param="' + esc(link.param || '') + '" class="relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ' +
        (active ? 'text-[#F28C28]' : 'text-slate-200 hover:text-white') + '">' +
        esc(link.label) +
        (active ? '<span aria-hidden="true" class="absolute inset-x-0 bottom-0 h-[2px] bg-[#F28C28] rounded-full"></span>' : '') +
        '</button>'
      );
    }).join('');

    const mobilePanel = state.mobileMenuOpen
      ? '<div class="lg:hidden border-t border-white/10 bg-[#0B1929]">' +
        '<nav aria-label="Mobile Navigation" class="mx-auto max-w-[1280px] px-4 py-4 flex flex-col gap-1">' +
        NAV_LINKS.map(function (link) {
          const active = isLinkActive(link.route);
          return (
            '<button type="button" data-action="nav" data-route="' + esc(link.route) + '" data-param="' + esc(link.param || '') + '" class="min-h-[44px] px-3 py-2 text-left text-[15px] font-medium rounded-md ' +
            (active ? 'text-[#F28C28] bg-white/5' : 'text-slate-100 hover:bg-white/5') + '">' +
            esc(link.label) + '</button>'
          );
        }).join('') +
        '<button type="button" data-action="nav" data-route="industries" class="min-h-[44px] px-3 py-2 text-left text-[15px] font-medium rounded-md ' +
        (state.route === 'industries' ? 'text-[#F28C28] bg-white/5' : 'text-slate-300 hover:bg-white/5') + '">Industries Served</button>' +
        '<div class="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">' +
        '<button type="button" data-action="open-assistant" class="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-medium text-slate-100 rounded-md border border-white/20 hover:bg-white/10">AI Material Assistant (Demo)</button>' +
        (cc > 0 ? '<button type="button" data-action="open-compare" class="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-medium text-slate-100 rounded-md bg-[#244B68] hover:bg-[#1B3B52] tabular-nums">Compare Selected (' + cc + ')</button>' : '') +
        '<button type="button" data-action="nav" data-route="quote" class="min-h-[44px] px-4 py-2.5 text-center text-[14px] font-semibold text-[#0B1929] rounded-md bg-[#F28C28] hover:bg-[#DC7716] hover:text-white tabular-nums">' +
        (qc > 0 ? 'Request a Quote (' + qc + ')' : 'Request a Quote') + '</button>' +
        '</div></nav></div>'
      : '';

    return (
      '<header class="sticky top-0 z-40 w-full bg-[#10243A]/98 backdrop-blur-sm border-b border-white/10">' +
      '<div class="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">' +
      '<button type="button" data-action="nav" data-route="home" class="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-offset-4" aria-label="WeldTool 2.0 Home">' + brandMark() + '</button>' +
      '<nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-4 xl:gap-6">' + desktopLinks + '</nav>' +
      '<div class="hidden lg:flex items-center shrink-0">' +
      '<button type="button" data-action="' + (qc > 0 ? 'open-quote-drawer' : 'nav') + '" data-route="quote" class="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[13.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white whitespace-nowrap shrink-0 tabular-nums">' +
      icon('file-text', 'h-4 w-4 shrink-0') + (qc > 0 ? 'Quote (' + qc + ')' : 'Request a Quote') +
      '</button></div>' +
      '<button type="button" data-action="toggle-mobile-menu" class="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-white hover:bg-white/10 min-h-[44px] min-w-[44px]" aria-expanded="' + state.mobileMenuOpen + '" aria-label="' + (state.mobileMenuOpen ? 'Close menu' : 'Open menu') + '">' +
      icon(state.mobileMenuOpen ? 'x' : 'menu', 'h-6 w-6') +
      '</button></div>' + mobilePanel + '</header>'
    );
  }

  function renderFooter() {
    const quickLinks = NAV_LINKS.map(function (item) {
      return (
        '<li><button type="button" data-action="nav" data-route="' + esc(item.route) + '" data-param="' + esc(item.param || '') + '" class="text-slate-300 hover:text-white transition-colors">' +
        esc(item.label) + '</button></li>'
      );
    }).join('');

    const catLinks = ALLOY_CATEGORIES.slice(0, 7).map(function (cat) {
      return (
        '<li><button type="button" data-action="nav" data-route="products" data-param="category:' + esc(cat.id) + '" class="text-slate-300 hover:text-white transition-colors">' +
        esc(cat.name) + '</button></li>'
      );
    }).join('');

    const policyLinks = POLICIES.map(function (policy, idx) {
      return (
        '<span class="inline-flex items-center gap-4">' +
        '<button type="button" data-action="open-policy" data-policy-id="' + esc(policy.id) + '" class="hover:text-[#F28C28] transition-colors whitespace-nowrap">' +
        esc(policy.label) + '</button>' +
        (idx < POLICIES.length - 1 ? '<span aria-hidden="true" class="text-white/20 hidden sm:inline">·</span>' : '') +
        '</span>'
      );
    }).join('');

    return (
      '<footer class="bg-[#10243A] text-slate-300 border-t border-white/10">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14">' +
      '<div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">' +
      '<div>' +
      '<button type="button" data-action="nav" data-route="home" class="mb-4 inline-flex items-center" aria-label="WeldTool 2.0 Home">' + brandMark() + '</button>' +
      '<p class="text-[14px] leading-relaxed text-slate-300 max-w-xs">Modern B2B industrial demonstration showcasing specialty welding filler metals, alloy discovery, technical documentation, and structured RFQ workflows.</p>' +
      '<div class="mt-5 flex flex-col gap-1.5 text-[12px] text-slate-400">' +
      '<span class="inline-flex items-center gap-1.5">' + icon('globe', 'h-3.5 w-3.5 text-[#F28C28]') + 'Reference inspiration: weldtool.com</span>' +
      '<span class="inline-flex items-center gap-1.5">' + icon('info', 'h-3.5 w-3.5 text-[#F28C28]') + 'Illustrative demo catalog &amp; specs only</span>' +
      '</div></div>' +
      '<div><h3 class="text-[15px] font-semibold text-white mb-4">Quick Links</h3><ul class="space-y-2.5 text-[14px]">' + quickLinks +
      '<li><button type="button" data-action="open-assistant" class="text-[#F28C28] hover:underline transition-colors">AI Material Assistant (Demo)</button></li></ul></div>' +
      '<div><h3 class="text-[15px] font-semibold text-white mb-4">Alloy Categories</h3><ul class="space-y-2.5 text-[14px]">' + catLinks + '</ul></div>' +
      '<div><h3 class="text-[15px] font-semibold text-white mb-4">Enquiry Desk (Demo)</h3>' +
      '<p class="text-[13px] leading-relaxed text-slate-300 mb-4">Official company phone, street address, and email are intentionally omitted from this concept redesign. Use the interactive enquiry or RFQ forms to preview submissions locally.</p>' +
      '<div class="mb-5 flex items-center gap-2 text-[13px] text-slate-300">' + icon('mail', 'h-4 w-4 text-[#F28C28] shrink-0') + '<span>Local demo submission only</span></div>' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[14px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Get a Quote ' + icon('arrow-right', 'h-4 w-4') + '</button></div></div>' +
      '<div class="mt-12 pt-6 border-t border-white/10 space-y-4">' +
      '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-slate-400">' +
      '<p class="text-slate-200 font-medium">Concept Redesign Demonstration – Prepared by Orion Fx</p>' +
      '<p>Not an official WeldTool Technologies website. Sample data for presentation only.</p></div>' +
      '<div class="pt-4 border-t border-white/10 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">' +
      '<span class="text-[12.5px] font-semibold text-white">Policies</span>' +
      '<nav aria-label="Policies" class="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-slate-300">' + policyLinks + '</nav>' +
      '</div></div></div></footer>'
    );
  }

  function renderProductCard(product) {
    const isCompared = state.compareIds.indexOf(product.id) >= 0;
    const isInQuote = state.quoteItems.some(function (i) { return i.productId === product.id; });
    const diaPreview = product.diameters.slice(0, 3).join(', ') + (product.diameters.length > 3 ? '…' : '');
    return (
      '<article class="group flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">' +
      '<button type="button" data-action="view-product" data-product-id="' + esc(product.id) + '" class="block w-full text-left focus-visible:outline-offset-[-2px]" aria-label="View details for ' + esc(product.name) + '">' +
      alloyImage(product.image, product.imageAlt, { aspect: '4/3', tone: product.imageTone, imgClassName: 'transition-transform duration-300 group-hover:scale-[1.03]' }) +
      '</button>' +
      '<div class="flex flex-1 flex-col p-5">' +
      '<div class="mb-1.5 flex items-center gap-2 text-[12px] text-[#526477]">' +
      '<span class="font-mono font-medium text-[#244B68] tabular-nums">' + esc(product.code) + '</span>' +
      '<span aria-hidden="true">·</span><span>' + esc(product.categoryLabel) + '</span></div>' +
      '<h3 class="text-[17px] font-semibold leading-snug text-[#10243A] mb-1.5">' +
      '<button type="button" data-action="view-product" data-product-id="' + esc(product.id) + '" class="text-left hover:text-[#244B68] transition-colors">' + esc(product.name) + '</button></h3>' +
      '<p class="text-[12px] font-mono text-[#526477] mb-3 tabular-nums">' + esc(product.specification) + '</p>' +
      '<p class="text-[14px] leading-relaxed text-[#526477] line-clamp-2 mb-5">' + esc(product.summary) + '</p>' +
      '<div class="mt-auto pt-4 border-t border-[#DCE4EB] flex flex-col gap-2.5">' +
      '<div class="flex items-center justify-between text-[12px] text-[#526477]">' +
      '<span class="truncate">Diameters: ' + esc(diaPreview) + '</span>' +
      '<button type="button" data-action="view-product" data-product-id="' + esc(product.id) + '" class="inline-flex items-center gap-1 font-medium text-[#244B68] hover:text-[#10243A] whitespace-nowrap shrink-0 ml-2">Details ' + icon('arrow-right', 'h-3.5 w-3.5') + '</button></div>' +
      '<div class="flex items-center gap-2">' +
      '<button type="button" data-action="quick-quote" data-product-id="' + esc(product.id) + '" class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ' +
      (isInQuote ? 'bg-[#244B68] text-white hover:bg-[#1B3B52]' : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white') + '">' +
      icon(isInQuote ? 'check' : 'plus', 'h-3.5 w-3.5 shrink-0') + (isInQuote ? 'Added to Quote' : 'Add to Quote') + '</button>' +
      '<button type="button" data-action="toggle-compare" data-product-id="' + esc(product.id) + '" aria-pressed="' + isCompared + '" aria-label="' + esc(isCompared ? 'Remove ' + product.name + ' from compare' : 'Compare ' + product.name) + '" title="' + (isCompared ? 'In comparison' : 'Compare alloy') + '" class="inline-flex items-center justify-center rounded-md border px-2.5 py-2 text-[13px] font-medium transition-colors shrink-0 ' +
      (isCompared ? 'border-[#10243A] bg-[#10243A] text-white' : 'border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]') + '">' +
      icon('git-compare-arrows', 'h-4 w-4') + '</button></div></div></div></article>'
    );
  }

  function renderSearchDropdownInner(scope) {
    const isHome = scope === 'home';
    const val = isHome ? state.heroQuery : state.prodQuery;
    const cat = isHome ? state.heroCategory : state.prodCategory;
    const dd = state.searchDropdowns[scope];
    if (!dd.open) return '';

    const suggestions = getAutocompleteSuggestions(val, cat);
    const hasQuery = val.trim().length > 0;
    const noMatches = hasQuery && suggestions.products.length === 0;

    if (noMatches) {
      return (
        '<div role="listbox" class="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-[#DCE4EB] bg-white shadow-xl">' +
        '<div class="p-5 space-y-4"><div>' +
        '<p class="text-[15px] font-semibold text-[#10243A]">No direct matches for “' + esc(val.trim()) + '”</p>' +
        '<p class="mt-1 text-[13px] text-[#526477]">Try checking the spelling, switching category filters, or asking the simulated AI Material Assistant for related alloys.</p></div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
        '<button type="button" data-action="ask-assistant-query" data-query="' + esc(val.trim()) + '" class="inline-flex items-center gap-1.5 rounded-md bg-[#F28C28] px-3.5 py-2 text-[13px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">' + icon('bot', 'h-4 w-4') + 'Ask Material Assistant</button>' +
        '<button type="button" data-action="reset-search" data-scope="' + esc(scope) + '" class="rounded-md border border-[#DCE4EB] px-3.5 py-2 text-[13px] font-medium text-[#244B68] hover:bg-[#F3F6F8]">Reset Search</button></div>' +
        '<div class="border-t border-[#DCE4EB] pt-3"><p class="text-[12px] font-medium text-[#526477] mb-2">Popular catalog searches:</p><div class="flex flex-wrap gap-2">' +
        POPULAR_TERMS.map(function (term) {
          return '<button type="button" data-action="pick-search-term" data-scope="' + esc(scope) + '" data-term="' + esc(term) + '" class="rounded border border-[#DCE4EB] bg-[#F3F6F8] px-2.5 py-1 font-mono text-[12px] text-[#244B68] hover:border-[#244B68]">' + esc(term) + '</button>';
        }).join('') + '</div></div></div></div>'
      );
    }

    return (
      '<div role="listbox" class="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-lg border border-[#DCE4EB] bg-white shadow-xl">' +
      '<div class="grid grid-cols-1 lg:grid-cols-12">' +
      '<div class="lg:col-span-8 p-3">' +
      '<div class="px-2 pb-2 flex items-center justify-between text-[12px] text-[#526477]">' +
      '<span class="font-semibold text-[#10243A]">' + (hasQuery ? 'Matching Products' : 'Suggested Featured Alloys') + '</span>' +
      '<span class="tabular-nums">' + suggestions.products.length + ' shown · Local demo database</span></div>' +
      '<div class="divide-y divide-[#DCE4EB]">' +
      suggestions.products.map(function (res, idx) {
        const p = res.product;
        const active = dd.activeIndex === idx;
        return (
          '<button type="button" role="option" aria-selected="' + active + '" data-action="view-product" data-product-id="' + esc(p.id) + '" class="flex w-full items-center gap-3.5 rounded-md p-2.5 text-left transition-colors ' + (active ? 'bg-[#F3F6F8]' : 'hover:bg-[#F3F6F8]/70') + '">' +
          alloyImage(p.image, p.imageAlt, { tone: p.imageTone, className: 'h-14 w-18 shrink-0 rounded border border-[#DCE4EB]' }) +
          '<div class="min-w-0 flex-1">' +
          '<div class="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#526477]">' +
          '<span class="font-mono font-semibold text-[#244B68] tabular-nums">' + esc(p.code) + '</span>' +
          '<span aria-hidden="true">·</span><span>' + esc(p.categoryLabel) + '</span></div>' +
          '<p class="text-[14px] font-semibold text-[#10243A] truncate">' + esc(p.name) + '</p>' +
          '<p class="font-mono text-[11.5px] text-[#526477] truncate tabular-nums">' + esc(p.specification) + (res.matchReasons.length > 0 ? ' — ' + esc(res.matchReasons[0]) : '') + '</p></div>' +
          icon('arrow-right', 'h-4 w-4 text-[#244B68] shrink-0') + '</button>'
        );
      }).join('') + '</div></div>' +
      '<div class="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#DCE4EB] bg-[#F8FAFC] p-4 space-y-4">' +
      '<div><p class="text-[12px] font-semibold text-[#10243A] mb-2">Alloy Categories</p><div class="flex flex-col gap-1">' +
      suggestions.categories.map(function (c) {
        return '<button type="button" data-action="pick-search-cat" data-scope="' + esc(scope) + '" data-cat="' + esc(c.id) + '" class="flex items-center justify-between rounded px-2 py-1.5 text-[13px] text-[#244B68] hover:bg-white hover:text-[#10243A] text-left"><span>' + esc(c.name) + '</span>' + icon('arrow-right', 'h-3.5 w-3.5 opacity-60') + '</button>';
      }).join('') + '</div></div>' +
      (suggestions.specs.length > 0
        ? '<div><p class="text-[12px] font-semibold text-[#10243A] mb-2">Specification Lookups</p><div class="flex flex-wrap gap-1.5">' +
          suggestions.specs.map(function (spec) {
            return '<button type="button" data-action="pick-search-spec" data-scope="' + esc(scope) + '" data-term="' + esc(spec) + '" class="rounded border border-[#DCE4EB] bg-white px-2.5 py-1 font-mono text-[11.5px] text-[#244B68] hover:border-[#244B68] tabular-nums">' + esc(spec) + '</button>';
          }).join('') + '</div></div>'
        : '') +
      '<div class="pt-2 border-t border-[#DCE4EB]">' +
      '<button type="button" data-action="ask-assistant-query" data-query="' + esc(val.trim()) + '" class="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#DCE4EB] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#10243A] hover:border-[#244B68]">' +
      icon('bot', 'h-3.5 w-3.5 text-[#F28C28]') + 'Need help choosing? Ask Assistant</button></div></div></div></div>'
    );
  }

  function renderSmartSearchBar(scope) {
    const isHero = scope === 'home';
    const val = isHero ? state.heroQuery : state.prodQuery;
    const cat = isHero ? state.heroCategory : state.prodCategory;
    const id = isHero ? 'home-product-search' : 'catalogue-search';
    const placeholder = isHero
      ? 'Search by alloy name, code, AWS/AMS spec, or application (e.g., Alloy 625, AMS 4954, foil)'
      : 'Smart search: Alloy 625, Inconel, AMS 4954, foil, cryogenic...';

    const catOptions = '<option value="all"' + (cat === 'all' ? ' selected' : '') + '>All Categories</option>' +
      ALLOY_CATEGORIES.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (cat === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>';
      }).join('');

    return (
      '<div class="relative w-full" data-search-wrapper="' + esc(scope) + '">' +
      '<form data-search-form="' + esc(scope) + '" class="flex flex-col gap-2.5 ' + (isHero ? 'lg:flex-row lg:items-center' : 'sm:flex-row sm:items-center') + '" role="search" aria-label="Smart alloy product search">' +
      '<div class="flex flex-1 flex-col sm:flex-row rounded-md border border-[#DCE4EB] focus-within:border-[#244B68] focus-within:ring-2 focus-within:ring-[#244B68]/15 overflow-hidden ' + (isHero ? 'bg-[#F3F6F8] focus-within:bg-white' : 'bg-white') + '">' +
      '<label for="' + id + '-cat" class="sr-only">Filter search by alloy category</label>' +
      '<select id="' + id + '-cat" data-search-cat="' + esc(scope) + '" class="border-b sm:border-b-0 sm:border-r border-[#DCE4EB] bg-transparent px-3.5 py-3 text-[13.5px] font-medium text-[#10243A] focus:outline-none sm:w-44 shrink-0">' + catOptions + '</select>' +
      '<div class="relative flex-1 flex items-center">' +
      icon('search', 'pointer-events-none absolute left-3.5 h-4 w-4 text-[#526477]') +
      '<label for="' + id + '" class="sr-only">Search specialty welding alloys</label>' +
      '<input id="' + id + '" type="text" autocomplete="off" data-search-input="' + esc(scope) + '" value="' + esc(val) + '" placeholder="' + esc(placeholder) + '" role="combobox" aria-autocomplete="list" class="w-full bg-transparent pl-10 pr-9 text-[14.5px] text-[#10243A] placeholder:text-[#66788A] focus:outline-none ' + (isHero ? 'py-3.5' : 'py-2.5') + '" />' +
      '<button type="button" data-action="clear-search" data-scope="' + esc(scope) + '" aria-label="Clear search query" class="absolute right-2.5 rounded p-1 text-[#526477] hover:bg-[#DCE4EB]/50 hover:text-[#10243A] ' + (val.trim() ? '' : 'hidden') + '">' + icon('x', 'h-4 w-4') + '</button>' +
      '</div></div>' +
      '<div class="flex flex-col sm:flex-row gap-2 shrink-0">' +
      '<button type="submit" class="inline-flex items-center justify-center gap-2 rounded-md bg-[#244B68] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B3B52] whitespace-nowrap ' + (isHero ? 'min-h-[48px] py-3' : 'min-h-[44px] py-2.5') + '">' + icon('search', 'h-4 w-4') + 'Search</button>' +
      (isHero ? '<button type="button" data-action="ask-assistant-query" data-query="' + esc(val.trim()) + '" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-5 py-3 text-[14px] font-semibold text-[#10243A] transition-colors hover:border-[#244B68] hover:bg-[#F3F6F8] whitespace-nowrap">' + icon('bot', 'h-4 w-4 text-[#F28C28]') + 'Material Assistant</button>' : '') +
      '</div></form>' +
      '<div id="search-dd-' + esc(scope) + '">' + renderSearchDropdownInner(scope) + '</div></div>'
    );
  }

  function renderHomeDocsList() {
    const q = state.homeDocSearch.trim().toLowerCase();
    const list = TECHNICAL_DOCS.filter(function (d) {
      if (!q) return true;
      return (
        d.title.toLowerCase().indexOf(q) >= 0 ||
        d.code.toLowerCase().indexOf(q) >= 0 ||
        d.type.toLowerCase().indexOf(q) >= 0 ||
        d.categoryLabel.toLowerCase().indexOf(q) >= 0
      );
    }).slice(0, 4);

    if (list.length === 0) {
      return '<div class="px-6 py-10 text-center text-[14px] text-[#526477]">No demonstration documents matched “' + esc(state.homeDocSearch) + '”.</div>';
    }
    return list.map(function (doc) {
      return (
        '<div class="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F3F6F8]/70 transition-colors">' +
        '<div class="min-w-0">' +
        '<div class="flex flex-wrap items-center gap-2 text-[12px] text-[#526477]">' +
        '<span class="font-mono text-[#244B68] font-medium tabular-nums">' + esc(doc.code) + '</span>' +
        '<span aria-hidden="true">·</span><span>' + esc(doc.type) + '</span>' +
        '<span aria-hidden="true">·</span><span>' + esc(doc.categoryLabel) + '</span></div>' +
        '<h3 class="mt-1 text-[15.5px] font-semibold text-[#10243A]">' + esc(doc.title) + '</h3></div>' +
        '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#244B68] transition-colors hover:border-[#244B68] hover:bg-[#244B68] hover:text-white whitespace-nowrap shrink-0 self-start sm:self-center">' +
        icon('file-text', 'h-3.5 w-3.5') + 'Preview Demo</button></div>'
      );
    }).join('');
  }

  /* -------------------- Page Renderers (Part 1) -------------------- */
  function renderHomePage() {
    updateSeo(
      'WeldTool 2.0 – Specialty Welding Alloys & Precision Materials',
      'Specialty welding filler metals including nickel, titanium, aluminum, stainless steel, cobalt, copper, and vacuum brazing alloys. Concept redesign by Orion Fx.',
      '/',
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'WeldTool 2.0 Homepage (Concept Redesign Demo)',
        description: 'Specialty welding alloys, precision materials, technical documentation, and B2B quotation demo prepared by Orion Fx.',
      }
    );
    const featured = PRODUCTS.filter(function (p) { return p.featured; }).slice(0, 6);

    return (
      '<section id="section-home" class="relative overflow-hidden bg-[#10243A] text-white">' +
      '<div class="absolute inset-0">' +
      '<img src="' + esc(MEDIA.hero) + '" alt="Precision aerospace TIG welding on nickel alloy turbine piping with warm arc illumination" class="h-full w-full object-cover object-center" />' +
      '<div class="absolute inset-0 bg-gradient-to-r from-[#0B1929]/95 via-[#10243A]/85 to-[#10243A]/30" aria-hidden="true"></div>' +
      '<div class="absolute inset-0 bg-gradient-to-t from-[#0B1929]/75 via-transparent to-[#0B1929]/35" aria-hidden="true"></div></div>' +
      '<div class="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">' +
      '<div class="max-w-2xl">' +
      '<h1 class="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white">Specialty Welding Alloys. <span class="text-[#F28C28]">Precision Materials.</span> Reliable Supply.</h1>' +
      '<p class="mt-6 max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-slate-200">A modern B2B catalog and specification-first quotation platform for nickel, titanium, aluminum, stainless steel, cobalt, copper, and vacuum brazing filler metals serving aerospace, defense, energy, and precision manufacturing.</p>' +
      '<div class="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">' +
      '<button type="button" data-action="nav" data-route="products" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Shop Products ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-[15px] font-semibold text-[#10243A] transition-colors hover:bg-[#F3F6F8]">Request a Quote</button></div>' +
      '<p class="mt-6 text-[12.5px] text-slate-300">Concept redesign demonstration prepared by Orion Fx · Illustrative catalog data only</p>' +
      '</div></div></section>' +

      '<section aria-label="Smart Product Search" class="relative z-20 border-b border-[#DCE4EB] bg-white">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6">' +
      renderSmartSearchBar('home') +
      '<div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">' +
      '<span class="text-[#526477] font-medium">Quick lookups:</span>' +
      QUICK_SEARCH_TERMS.map(function (term) {
        return '<button type="button" data-action="nav" data-route="products" data-param="q:' + esc(term) + '" class="font-mono text-[12.5px] text-[#244B68] hover:text-[#F28C28] hover:underline transition-colors">' + esc(term) + '</button>';
      }).join('') + '</div></div></section>' +

      '<section id="section-categories" class="bg-[#F3F6F8] py-16 sm:py-20 scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="mx-auto max-w-2xl text-center mb-12">' +
      '<h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">Shop by Alloy Categories</h2>' +
      '<p class="mt-3 text-[15.5px] leading-relaxed text-[#526477]">Browse precision filler metals organized by metallurgical family and industry specification references.</p></div>' +
      '<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">' +
      ALLOY_CATEGORIES.map(function (c) {
        return (
          '<button type="button" data-action="nav" data-route="products" data-param="category:' + esc(c.id) + '" class="group flex flex-col items-start rounded-lg border border-[#DCE4EB] bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">' +
          '<div class="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28] transition-colors group-hover:bg-[#F28C28] group-hover:text-white">' + categoryIcon(c.iconKey, 'h-5 w-5') + '</div>' +
          '<h3 class="text-[18px] font-semibold text-[#10243A] mb-2">' + esc(c.name) + '</h3>' +
          '<p class="text-[14px] leading-relaxed text-[#526477] mb-4">' + esc(c.description) + '</p>' +
          '<div class="mt-auto pt-3 w-full border-t border-[#DCE4EB] flex items-center justify-between gap-3 text-[12.5px]">' +
          '<span class="font-mono text-[#526477] truncate">' + esc(c.commonSpecs.slice(0, 2).join(' · ')) + '</span>' +
          '<span class="inline-flex items-center gap-1 font-semibold text-[#244B68] group-hover:text-[#F28C28] whitespace-nowrap shrink-0">Explore ' + icon('arrow-right', 'h-3.5 w-3.5') + '</span></div></button>'
        );
      }).join('') + '</div>' +
      '<div class="mt-10 text-center"><button type="button" data-action="nav" data-route="categories" class="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#244B68]">View All Alloy Families ' + icon('arrow-right', 'h-4 w-4') + '</button></div>' +
      '</div></section>' +

      '<section id="section-shop" class="bg-white py-16 sm:py-20 scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">' +
      '<div><h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">Featured Products</h2>' +
      '<p class="mt-2 text-[15px] text-[#526477]">Illustrative sample filler metals representing key aerospace, corrosion, and brazing families.</p></div>' +
      '<button type="button" data-action="nav" data-route="products" class="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap self-start sm:self-auto">View Full Catalogue (' + PRODUCTS.length + ') ' + icon('arrow-right', 'h-4 w-4') + '</button></div>' +
      '<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">' + featured.map(renderProductCard).join('') + '</div></div></section>' +

      '<section id="section-industries" class="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB] scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="mx-auto max-w-2xl text-center mb-12">' +
      '<h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">Industries Served</h2>' +
      '<p class="mt-3 text-[15.5px] leading-relaxed text-[#526477]">Engineered filler metal sourcing workflows structured for regulated, high-temperature, and mission-critical manufacturing sectors.</p></div>' +
      '<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">' +
      INDUSTRIES.map(function (ind) {
        return (
          '<article class="flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">' +
          alloyImage(ind.image, ind.imageAlt, { aspect: '16/9' }) +
          '<div class="flex flex-1 flex-col p-6">' +
          '<h3 class="text-[18px] font-semibold text-[#10243A] mb-2">' + esc(ind.name) + '</h3>' +
          '<p class="text-[14px] leading-relaxed text-[#526477] mb-4">' + esc(ind.shortDescription) + '</p>' +
          '<div class="mt-auto pt-3 border-t border-[#DCE4EB] flex items-center justify-between text-[13px]">' +
          '<span class="font-mono text-[12px] text-[#526477] truncate">' + esc(ind.typicalSpecs.slice(0, 2).join(' · ')) + '</span>' +
          '<button type="button" data-action="nav" data-route="industries" data-param="' + esc(ind.id) + '" class="inline-flex items-center gap-1 font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap shrink-0 ml-2">Explore ' + icon('arrow-right', 'h-3.5 w-3.5') + '</button></div></div></article>'
        );
      }).join('') + '</div></div></section>' +

      '<section id="section-about" class="bg-white py-16 sm:py-20 scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">' +
      '<div class="lg:col-span-7">' +
      '<h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A] mb-4">Why Choose WeldTool 2.0?</h2>' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477] mb-8 max-w-xl">Designed around the daily workflow of welding engineers, aerospace procurement teams, and international industrial distributors.</p>' +
      '<div class="grid grid-cols-1 gap-6 sm:grid-cols-2">' +
      WHY_CHOOSE_ITEMS.map(function (item, idx) {
        return (
          '<div class="flex items-start gap-4">' +
          '<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">' + icon(WHY_ICONS[idx % WHY_ICONS.length], 'h-5 w-5') + '</div>' +
          '<div><h3 class="text-[15.5px] font-semibold text-[#10243A]">' + esc(item.title) + '</h3>' +
          '<p class="mt-1 text-[13.5px] leading-relaxed text-[#526477]">' + esc(item.description) + '</p></div></div>'
        );
      }).join('') + '</div></div>' +
      '<div class="lg:col-span-5"><div class="rounded-lg bg-[#244B68] p-8 text-white shadow-sm">' +
      '<h3 class="font-display text-[24px] font-bold text-white mb-3">Get Started Today</h3>' +
      '<p class="text-[14.5px] leading-relaxed text-slate-200 mb-6">Build a multi-line RFQ list with diameters, forms, quantities, and technical specifications. Test the complete local quotation flow with zero account setup required.</p>' +
      '<ul class="space-y-2.5 text-[13.5px] text-slate-100 mb-7">' +
      '<li class="flex items-center gap-2.5">' + icon('shield-check', 'h-4 w-4 text-[#F28C28] shrink-0') + 'Multi-alloy RFQ builder &amp; reference confirmation</li>' +
      '<li class="flex items-center gap-2.5">' + icon('clipboard-check', 'h-4 w-4 text-[#F28C28] shrink-0') + 'Side-by-side AWS / AMS specification comparison</li>' +
      '<li class="flex items-center gap-2.5">' + icon('truck', 'h-4 w-4 text-[#F28C28] shrink-0') + 'International &amp; specialty cut-length enquiry options</li></ul>' +
      '<div class="flex flex-col gap-3">' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-5 py-3 text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Request a Quote ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="nav" data-route="products" class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-[14.5px] font-semibold text-[#10243A] transition-colors hover:bg-[#F3F6F8]">Browse All Products</button>' +
      '</div></div></div></div></div></section>' +

      '<section id="section-datasheets" class="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB] scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-8">' +
      '<div class="max-w-xl"><h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">Technical Documentation Centre</h2>' +
      '<p class="mt-2 text-[15px] text-[#526477]">Search sample Product Data Sheets, Safety Data Sheets, Material Certification layouts, and welding guides. Demonstration files only.</p></div>' +
      '<div class="w-full lg:w-80 relative">' + icon('search', 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526477]') +
      '<label for="home-doc-search" class="sr-only">Filter technical documents</label>' +
      '<input id="home-doc-search" type="text" data-input="home-doc-search" value="' + esc(state.homeDocSearch) + '" placeholder="Search docs (e.g., 625, SDS, brazing)" class="w-full rounded-md border border-[#DCE4EB] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#10243A] placeholder:text-[#66788A] focus:border-[#244B68] focus:outline-none" /></div></div>' +
      '<div class="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white"><div id="home-docs-list" class="divide-y divide-[#DCE4EB]">' + renderHomeDocsList() + '</div></div>' +
      '<div class="mt-7 flex justify-end"><button type="button" data-action="nav" data-route="resources" class="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28]">Open Full Technical Library (' + TECHNICAL_DOCS.length + ' Demo Files) ' + icon('arrow-right', 'h-4 w-4') + '</button></div>' +
      '</div></section>' +

      '<section class="bg-white py-16 sm:py-20">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch">' +
      alloyImage(MEDIA.facility, 'Clean American aerospace specialty metal distribution facility and micrometer wire inspection workbench', { aspect: '16/9', className: 'rounded-lg border border-[#DCE4EB] lg:h-full lg:aspect-auto' }) +
      '<div class="flex flex-col justify-center">' +
      '<h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A] mb-4">Engineering &amp; Technical Support</h2>' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477] mb-6">Specialty alloy procurement often starts with an incomplete drawing callout, a hard-to-source diameter, or a legacy AMS specification. This redesign gives engineers faster routes to documentation, comparison tools, and technical enquiries.</p>' +
      '<div class="space-y-4 mb-8">' +
      '<div class="flex items-start gap-3">' + icon('headphones', 'h-5 w-5 text-[#F28C28] shrink-0 mt-0.5') +
      '<div><h3 class="text-[15px] font-semibold text-[#10243A]">Direct Technical Enquiry Flow</h3><p class="text-[13.5px] text-[#526477]">Submit custom diameter, packaging, or specification questions through the structured Contact &amp; RFQ forms.</p></div></div>' +
      '<div class="flex items-start gap-3">' + icon('bot', 'h-5 w-5 text-[#F28C28] shrink-0 mt-0.5') +
      '<div><h3 class="text-[15px] font-semibold text-[#10243A]">AI Material Assistant Interface (Demo)</h3><p class="text-[13.5px] text-[#526477]">Explore sample catalog items by describing your base metal or application. Clearly labeled as simulated discovery only.</p></div></div></div>' +
      '<div class="flex flex-wrap gap-3">' +
      '<button type="button" data-action="open-assistant" class="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1B3B52]">' + icon('bot', 'h-4 w-4') + 'Launch Material Assistant</button>' +
      '<button type="button" data-action="nav" data-route="contact" class="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#10243A] hover:border-[#244B68] hover:bg-[#F3F6F8]">Contact Support (Demo)</button>' +
      '</div></div></div></div></section>' +

      '<section class="bg-[#F3F6F8] py-16 sm:py-20 border-t border-[#DCE4EB]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">' +
      '<div><h2 class="font-display text-[30px] sm:text-[36px] font-bold tracking-tight text-[#10243A]">Featured Technical Articles</h2>' +
      '<p class="mt-2 text-[15px] text-[#526477]">Search-friendly metallurgical guides written for buyers and welding engineers.</p></div>' +
      '<button type="button" data-action="nav" data-route="resources" data-param="tab:articles" class="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap">Read All Articles ' + icon('arrow-right', 'h-4 w-4') + '</button></div>' +
      '<div class="grid grid-cols-1 gap-6 md:grid-cols-3">' +
      TECHNICAL_ARTICLES.slice(0, 3).map(function (a) {
        return (
          '<article class="flex flex-col rounded-lg border border-[#DCE4EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">' +
          '<div class="mb-3 flex items-center gap-2 text-[12px] text-[#526477]"><span class="font-medium text-[#244B68]">' + esc(a.category) + '</span><span aria-hidden="true">·</span><span>' + esc(a.readTime) + '</span></div>' +
          '<h3 class="text-[18px] font-semibold leading-snug text-[#10243A] mb-3"><button type="button" data-action="open-article" data-article-id="' + esc(a.id) + '" class="text-left hover:text-[#244B68] transition-colors">' + esc(a.title) + '</button></h3>' +
          '<p class="text-[14px] leading-relaxed text-[#526477] mb-5">' + esc(a.excerpt) + '</p>' +
          '<div class="mt-auto pt-3 border-t border-[#DCE4EB] flex items-center justify-between text-[13px]">' +
          '<span class="text-[#526477]">' + esc(a.published) + '</span>' +
          '<button type="button" data-action="open-article" data-article-id="' + esc(a.id) + '" class="inline-flex items-center gap-1.5 font-semibold text-[#244B68] hover:text-[#F28C28]">' + icon('book-open', 'h-3.5 w-3.5') + 'Read Guide</button></div></article>'
        );
      }).join('') + '</div></div></section>' +

      '<section id="section-contact" class="bg-[#10243A] bg-industrial-grid py-16 text-white scroll-mt-[68px]">' +
      '<div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">' +
      '<div class="max-w-2xl"><h2 class="font-display text-[28px] sm:text-[34px] font-bold tracking-tight text-white">Need Specialty Welding Alloys or Hard-to-Find Specifications?</h2>' +
      '<p class="mt-3 text-[15.5px] leading-relaxed text-slate-200">Combine multiple alloys, custom wire diameters, brazing foils, and documentation requests inside a single streamlined RFQ workflow.</p></div>' +
      '<div class="flex flex-col sm:flex-row gap-3 shrink-0">' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#F28C28] px-6 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white whitespace-nowrap">Start Request a Quote ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="nav" data-route="contact" class="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/25 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap">Contact Us</button>' +
      '</div></div></section>'
    );
  }

  function renderCategoriesPage() {
    updateSeo(
      'Alloy Categories – Welding & Brazing Metal Families',
      'Explore all 9 specialty welding alloy categories including nickel, stainless steel, aluminum, titanium, cobalt, copper, brazing, and aerospace grades.',
      '/categories'
    );
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Alloy Categories' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Alloy Categories</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Navigate specialty welding and brazing materials across nine primary metallurgical families. Select any family to view representative demonstration products.</p></div></section>' +
      '<section class="bg-[#F3F6F8] py-14"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"><div class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">' +
      ALLOY_CATEGORIES.map(function (cat) {
        const count = PRODUCTS.filter(function (p) { return p.category === cat.id; }).length;
        return (
          '<article class="flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#244B68]/45 hover:shadow-md">' +
          alloyImage(cat.image, cat.imageAlt, { aspect: '4/3' }) +
          '<div class="flex flex-1 flex-col p-6">' +
          '<div class="mb-3 flex items-center justify-between">' +
          '<div class="flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">' + categoryIcon(cat.iconKey, 'h-5 w-5') + '</div>' +
          '<span class="text-[12px] font-medium text-[#526477] tabular-nums">' + count + ' sample ' + (count === 1 ? 'entry' : 'entries') + '</span></div>' +
          '<h2 class="text-[20px] font-bold text-[#10243A] mb-2">' + esc(cat.name) + '</h2>' +
          '<p class="text-[14px] leading-relaxed text-[#526477] mb-4">' + esc(cat.description) + '</p>' +
          '<div class="mb-4 space-y-2 text-[13px] border-t border-[#DCE4EB] pt-4">' +
          '<div><span class="font-semibold text-[#10243A]">Typical Specs: </span><span class="font-mono text-[12px] text-[#244B68]">' + esc(cat.commonSpecs.join(', ')) + '</span></div>' +
          '<div><span class="font-semibold text-[#10243A]">Applications: </span><span class="text-[#526477]">' + esc(cat.primaryApplications) + '</span></div></div>' +
          '<button type="button" data-action="nav" data-route="products" data-param="category:' + esc(cat.id) + '" class="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#10243A]">Browse ' + esc(cat.shortName) + ' Alloys ' + icon('arrow-right', 'h-4 w-4') + '</button></div></article>'
        );
      }).join('') + '</div></div></section>'
    );
  }

  function getFilteredProducts() {
    const res = smartSearchProducts(state.prodQuery, state.prodCategory, state.prodSpec);
    const list = res.map(function (r) { return r.product; });
    if (state.prodSort === 'relevance') return list;
    return list.slice().sort(function (a, b) {
      if (state.prodSort === 'name') return a.name.localeCompare(b.name);
      if (state.prodSort === 'code') return a.code.localeCompare(b.code);
      if (state.prodSort === 'category') return a.categoryLabel.localeCompare(b.categoryLabel);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }

  function renderProductsResultsInner() {
    const filtered = getFilteredProducts();
    const hasFilter = Boolean(state.prodQuery || state.prodCategory !== 'all' || state.prodSpec !== 'ALL');
    const bar =
      '<div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">' +
      '<p class="text-[14px] text-[#526477] tabular-nums">Showing <strong class="text-[#10243A]">' + filtered.length + '</strong> of ' + PRODUCTS.length + ' demonstration products</p>' +
      '<div class="flex flex-wrap items-center gap-3">' +
      (hasFilter ? '<button type="button" data-action="reset-prod-filters" class="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#526477] hover:text-[#10243A]">' + icon('rotate-ccw', 'h-3.5 w-3.5') + 'Reset filters</button>' : '') +
      (state.compareIds.length > 0 ? '<button type="button" data-action="open-compare" class="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1B3B52] tabular-nums">' + icon('git-compare-arrows', 'h-4 w-4') + 'Compare Selected (' + state.compareIds.length + '/4)</button>' : '') +
      '</div></div>';

    if (filtered.length === 0) {
      return (
        bar +
        '<div class="rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] py-14 px-6 text-center space-y-5">' +
        '<div><p class="text-[19px] font-semibold text-[#10243A] mb-2">No matching alloys found' + (state.prodQuery ? ' for “' + esc(state.prodQuery) + '”' : '') + '</p>' +
        '<p class="text-[14px] text-[#526477] max-w-lg mx-auto">Try clearing a category or specification filter, searching by an alloy family name or alias (e.g., Inconel, Stellite, Chromoly, Brazing Foil), or launching the simulated Material Assistant.</p></div>' +
        '<div class="flex flex-wrap items-center justify-center gap-3">' +
        '<button type="button" data-action="ask-assistant-query" data-query="' + esc(state.prodQuery.trim()) + '" class="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">' + icon('bot', 'h-4 w-4') + 'Ask Material Assistant</button>' +
        '<button type="button" data-action="reset-prod-filters" class="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#244B68]">Show All Products (' + PRODUCTS.length + ')</button></div>' +
        '<div class="pt-4 border-t border-[#DCE4EB] max-w-xl mx-auto"><p class="text-[12px] font-semibold text-[#526477] mb-2.5">Try one of these sample lookups:</p><div class="flex flex-wrap justify-center gap-2">' +
        ['Alloy 625', 'AMS 4954', 'BNi-2', '316L', 'Micro-Wire', 'H13'].map(function (t) {
          return '<button type="button" data-action="pick-prod-sample" data-term="' + esc(t) + '" class="rounded border border-[#DCE4EB] bg-white px-3 py-1 font-mono text-[12px] text-[#244B68] hover:border-[#244B68]">' + esc(t) + '</button>';
        }).join('') + '</div></div></div>'
      );
    }

    if (state.prodView === 'grid') {
      return bar + '<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">' + filtered.map(renderProductCard).join('') + '</div>';
    }

    return (
      bar +
      '<div class="overflow-x-auto rounded-lg border border-[#DCE4EB]">' +
      '<table class="w-full min-w-[780px] border-collapse text-left text-[13.5px]">' +
      '<thead class="bg-[#F3F6F8] text-[#10243A] border-b border-[#DCE4EB]"><tr>' +
      '<th class="px-4 py-3 font-semibold">Code</th><th class="px-4 py-3 font-semibold">Product Name</th><th class="px-4 py-3 font-semibold">Category</th><th class="px-4 py-3 font-semibold">Sample Spec Ref.</th><th class="px-4 py-3 font-semibold">Forms</th><th class="px-4 py-3 font-semibold text-right">Actions</th></tr></thead>' +
      '<tbody class="divide-y divide-[#DCE4EB] bg-white">' +
      filtered.map(function (p) {
        const isCompared = state.compareIds.indexOf(p.id) >= 0;
        const inQuote = state.quoteItems.some(function (i) { return i.productId === p.id; });
        return (
          '<tr class="hover:bg-[#F3F6F8]/60 transition-colors">' +
          '<td class="px-4 py-3.5 font-mono text-[12.5px] text-[#244B68] whitespace-nowrap tabular-nums">' + esc(p.code) + '</td>' +
          '<td class="px-4 py-3.5 font-semibold text-[#10243A]"><button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="hover:text-[#244B68] hover:underline text-left">' + esc(p.name) + '</button></td>' +
          '<td class="px-4 py-3.5 text-[#526477] whitespace-nowrap">' + esc(p.categoryLabel) + '</td>' +
          '<td class="px-4 py-3.5 font-mono text-[12.5px] text-[#526477] tabular-nums">' + esc(p.specification) + '</td>' +
          '<td class="px-4 py-3.5 text-[#526477]">' + esc(p.forms.join(', ')) + '</td>' +
          '<td class="px-4 py-3.5"><div class="flex items-center justify-end gap-2">' +
          '<button type="button" data-action="toggle-compare" data-product-id="' + esc(p.id) + '" class="rounded border px-2.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ' + (isCompared ? 'border-[#10243A] bg-[#10243A] text-white' : 'border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]') + '">' + (isCompared ? 'Compared' : 'Compare') + '</button>' +
          '<button type="button" data-action="quick-quote" data-product-id="' + esc(p.id) + '" class="inline-flex items-center gap-1 rounded px-3 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap ' + (inQuote ? 'bg-[#244B68] text-white' : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white') + '">' + icon(inQuote ? 'check' : 'plus', 'h-3 w-3') + (inQuote ? 'Added' : 'Quote') + '</button>' +
          '<button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="p-1.5 text-[#244B68] hover:text-[#F28C28]" aria-label="View ' + esc(p.name) + '">' + icon('arrow-right', 'h-4 w-4') + '</button>' +
          '</div></td></tr>'
        );
      }).join('') + '</tbody></table></div>'
    );
  }

  function renderProductsPage() {
    updateSeo(
      'Products Catalogue – Specialty Welding Filler Metals',
      'Search and filter specialty nickel, titanium, aluminum, stainless steel, cobalt, copper, and vacuum brazing alloys by AWS/AMS specification.',
      '/products'
    );
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Products Catalogue' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Products Catalogue</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Filter illustrative specialty welding filler metals by alloy family, product code, or reference specification. Demonstration data only — verify live stock and certs upon official RFQ.</p></div></section>' +

      '<section class="relative z-20 border-b border-[#DCE4EB] bg-[#F3F6F8] py-5"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-4">' +
      renderSmartSearchBar('cat') +
      '<div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-2.5">' +
      '<label for="spec-filter" class="sr-only">Filter by specification standard</label>' +
      '<select id="spec-filter" data-change="prod-spec" class="rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2 text-[13.5px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      SPEC_FILTERS.map(function (s) {
        return '<option value="' + esc(s) + '"' + (state.prodSpec === s ? ' selected' : '') + '>' + (s === 'ALL' ? 'All Specifications' : s + ' Reference') + '</option>';
      }).join('') + '</select>' +
      '<label for="sort-select" class="sr-only">Sort products</label>' +
      '<select id="sort-select" data-change="prod-sort" class="rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2 text-[13.5px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      [['relevance', 'Sort: Best Match'], ['featured', 'Sort: Featured'], ['name', 'Sort: Name (A–Z)'], ['code', 'Sort: Product Code'], ['category', 'Sort: Category']].map(function (pair) {
        return '<option value="' + pair[0] + '"' + (state.prodSort === pair[0] ? ' selected' : '') + '>' + pair[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div class="inline-flex rounded-md border border-[#DCE4EB] bg-white p-1">' +
      '<button type="button" data-action="set-prod-view" data-view="grid" aria-pressed="' + (state.prodView === 'grid') + '" aria-label="Grid view" class="rounded p-1.5 transition-colors ' + (state.prodView === 'grid' ? 'bg-[#10243A] text-white' : 'text-[#526477] hover:text-[#10243A]') + '">' + icon('layout-grid', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="set-prod-view" data-view="table" aria-pressed="' + (state.prodView === 'table') + '" aria-label="Table view" class="rounded p-1.5 transition-colors ' + (state.prodView === 'table' ? 'bg-[#10243A] text-white' : 'text-[#526477] hover:text-[#10243A]') + '">' + icon('list', 'h-4 w-4') + '</button></div></div>' +
      '<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Alloy categories">' +
      '<button type="button" data-action="set-prod-cat" data-cat="all" class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ' + (state.prodCategory === 'all' ? 'bg-[#10243A] text-white' : 'bg-white border border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]') + '">All (' + PRODUCTS.length + ')</button>' +
      ALLOY_CATEGORIES.map(function (c) {
        const count = PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
        return '<button type="button" data-action="set-prod-cat" data-cat="' + esc(c.id) + '" class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap tabular-nums ' + (state.prodCategory === c.id ? 'bg-[#10243A] text-white' : 'bg-white border border-[#DCE4EB] text-[#244B68] hover:border-[#244B68]') + '">' + esc(c.shortName) + ' (' + count + ')</button>';
      }).join('') + '</div></div></section>' +

      '<section class="bg-white py-10"><div id="products-results" class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' + renderProductsResultsInner() + '</div></section>'
    );
  }

  function renderLineCardPage() {
    updateSeo(
      'Line Card – Specialty Welding Alloys Matrix',
      'Reference line card summarizing specialty nickel, stainless steel, aluminum, titanium, cobalt, copper, and brazing alloys with AWS/AMS specs.',
      '/line-card'
    );
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">' +
      '<div>' + breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Line Card' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Alloy Line Card</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Scannable specification overview across nine specialty welding and brazing alloy families. Illustrative demonstration data prepared by Orion Fx.</p></div>' +
      '<div class="flex flex-wrap gap-2.5 shrink-0 print:hidden">' +
      '<button type="button" data-action="print-page" class="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white/20 whitespace-nowrap">' + icon('printer', 'h-4 w-4') + 'Print Line Card</button>' +
      '<button type="button" data-action="download-line-card" class="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-[13.5px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white whitespace-nowrap">' + icon('download', 'h-4 w-4') + 'Download Demo (.txt)</button></div></div></section>' +
      '<section class="bg-[#F3F6F8] py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">' +
      ALLOY_CATEGORIES.map(function (cat) {
        const items = PRODUCTS.filter(function (p) { return p.category === cat.id; });
        return (
          '<section class="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white">' +
          '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#DCE4EB] bg-[#F8FAFC] px-6 py-4">' +
          '<div class="flex items-center gap-3">' +
          '<div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">' + categoryIcon(cat.iconKey, 'h-4.5 w-4.5') + '</div>' +
          '<div><h2 class="text-[18px] font-bold text-[#10243A]">' + esc(cat.name) + '</h2>' +
          '<p class="font-mono text-[12px] text-[#244B68] tabular-nums">' + esc(cat.commonSpecs.join(' · ')) + '</p></div></div>' +
          '<button type="button" data-action="nav" data-route="products" data-param="category:' + esc(cat.id) + '" class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#244B68] hover:text-[#F28C28] whitespace-nowrap self-start sm:self-center print:hidden">Filter in Shop ' + icon('arrow-right', 'h-3.5 w-3.5') + '</button></div>' +
          '<div class="overflow-x-auto"><table class="w-full min-w-[680px] border-collapse text-left text-[13.5px]">' +
          '<thead class="border-b border-[#DCE4EB] text-[#526477] text-[12px]"><tr><th class="px-6 py-2.5 font-semibold w-36">Code</th><th class="px-4 py-2.5 font-semibold">Alloy / Grade</th><th class="px-4 py-2.5 font-semibold">Reference Spec</th><th class="px-4 py-2.5 font-semibold">Forms</th><th class="px-6 py-2.5 font-semibold">Sample Diameters</th></tr></thead>' +
          '<tbody class="divide-y divide-[#DCE4EB]">' +
          items.map(function (p) {
            return (
              '<tr class="hover:bg-[#F3F6F8]/60 transition-colors">' +
              '<td class="px-6 py-3 font-mono text-[12.5px] text-[#244B68] tabular-nums whitespace-nowrap">' + esc(p.code) + '</td>' +
              '<td class="px-4 py-3 font-semibold text-[#10243A]"><button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="text-left hover:text-[#244B68] hover:underline">' + esc(p.name) + '</button></td>' +
              '<td class="px-4 py-3 font-mono text-[12.5px] text-[#526477] tabular-nums">' + esc(p.specification) + '</td>' +
              '<td class="px-4 py-3 text-[#526477]">' + esc(p.forms.join(', ')) + '</td>' +
              '<td class="px-6 py-3 text-[#526477] tabular-nums">' + esc(p.diameters.join(', ')) + '</td></tr>'
            );
          }).join('') + '</tbody></table></div>' +
          '<div class="border-t border-[#DCE4EB] bg-white px-6 py-2.5 text-[12.5px] text-[#526477]"><span class="font-semibold text-[#10243A]">Typical Applications: </span>' + esc(cat.primaryApplications) + '</div></section>'
        );
      }).join('') +
      '<div class="rounded-lg bg-[#10243A] p-7 text-white flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">' +
      '<div><h2 class="font-display text-[22px] font-bold">Looking for an alloy not listed on this demo line card?</h2>' +
      '<p class="mt-1 text-[14px] text-slate-200">Submit a custom alloy, diameter, or specification request inside the RFQ builder.</p></div>' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex items-center justify-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white whitespace-nowrap shrink-0">Request a Quote ' + icon('arrow-right', 'h-4 w-4') + '</button></div>' +
      '</div></section>'
    );
  }

  /* -------------------- Page Renderers (Part 2) -------------------- */
  function renderProductDetailPage() {
    const product = PRODUCTS.find(function (p) { return p.id === state.selectedProductId; }) || PRODUCTS[0];
    if (!state.pdpDiameter || product.diameters.indexOf(state.pdpDiameter) === -1) {
      state.pdpDiameter = product.diameters[0] || 'Custom';
    }
    if (!state.pdpForm || product.forms.indexOf(state.pdpForm) === -1) {
      state.pdpForm = product.forms[0] || 'Spool Wire';
    }
    updateSeo(
      product.name + ' – ' + product.code,
      product.summary,
      '/products/' + product.slug,
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        sku: product.code,
        category: product.categoryLabel,
        description: product.summary,
        brand: { '@type': 'Brand', name: 'WeldTool 2.0 (Concept Demo)' },
      }
    );

    const isCompared = state.compareIds.indexOf(product.id) >= 0;
    const relatedDocs = getRelatedDocs(product);
    const relatedProducts = PRODUCTS.filter(function (p) { return p.id !== product.id && p.category === product.category; })
      .concat(PRODUCTS.filter(function (p) { return p.id !== product.id && p.category !== product.category; }))
      .slice(0, 3);

    let tabBody = '';
    if (state.pdpTab === 'overview') {
      tabBody =
        '<div class="grid grid-cols-1 gap-8 md:grid-cols-2">' +
        '<div><h2 class="text-[18px] font-semibold text-[#10243A] mb-4">Typical Industrial Applications</h2>' +
        '<ul class="space-y-2.5 text-[14.5px] text-[#526477]">' +
        product.applications.map(function (app) {
          return '<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true"></span><span>' + esc(app) + '</span></li>';
        }).join('') + '</ul>' +
        '<div class="mt-6"><h3 class="text-[14px] font-semibold text-[#10243A] mb-1.5">Primary Industries</h3><p class="text-[14px] text-[#526477]">' + esc(product.industries.join(' · ')) + '</p></div></div>' +
        '<div><h2 class="text-[18px] font-semibold text-[#10243A] mb-4">Reference Handling &amp; Supply Attributes</h2>' +
        '<dl class="divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">' +
        product.keyProperties.map(function (prop) {
          return '<div class="flex items-center justify-between gap-4 px-4 py-3 text-[14px]"><dt class="text-[#526477]">' + esc(prop.label) + '</dt><dd class="font-semibold text-[#10243A] text-right tabular-nums">' + esc(prop.value) + '</dd></div>';
        }).join('') + '</dl></div></div>';
    } else if (state.pdpTab === 'composition') {
      tabBody =
        '<div class="max-w-2xl"><p class="text-[13.5px] text-[#526477] mb-4">Illustrative nominal reference ranges only. Always verify against actual certified mill test reports (CMTR) for production work.</p>' +
        '<div class="overflow-hidden rounded-lg border border-[#DCE4EB]"><table class="w-full text-left text-[14px]">' +
        '<thead class="bg-[#F3F6F8] border-b border-[#DCE4EB]"><tr><th class="px-4 py-3 font-semibold text-[#10243A]">Element / Group</th><th class="px-4 py-3 font-semibold text-[#10243A]">Illustrative Range</th></tr></thead>' +
        '<tbody class="divide-y divide-[#DCE4EB]">' +
        product.nominalComposition.map(function (c) {
          return '<tr><td class="px-4 py-3 font-mono font-semibold text-[#244B68]">' + esc(c.element) + '</td><td class="px-4 py-3 text-[#10243A] tabular-nums">' + esc(c.range) + '</td></tr>';
        }).join('') + '</tbody></table></div></div>';
    } else {
      tabBody =
        '<div class="space-y-3 max-w-3xl">' +
        relatedDocs.map(function (doc) {
          return (
            '<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-[#DCE4EB] bg-white p-4">' +
            '<div><p class="font-mono text-[12px] text-[#244B68] tabular-nums">' + esc(doc.code) + ' · ' + esc(doc.type) + '</p>' +
            '<h3 class="text-[15px] font-semibold text-[#10243A]">' + esc(doc.title) + '</h3></div>' +
            '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center gap-1.5 rounded-md border border-[#DCE4EB] px-4 py-2 text-[13px] font-semibold text-[#244B68] hover:bg-[#244B68] hover:text-white whitespace-nowrap self-start sm:self-center">' + icon('file-text', 'h-3.5 w-3.5') + 'Preview Demo</button></div>'
          );
        }).join('') + '</div>';
    }

    return (
      '<div class="border-b border-[#DCE4EB] bg-[#F3F6F8] py-4"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">' +
      breadcrumbs([
        { label: 'Home', route: 'home' },
        { label: 'Products', route: 'products' },
        { label: product.categoryLabel, route: 'products', param: 'category:' + product.category },
        { label: product.name },
      ], false) +
      '<button type="button" data-action="nav" data-route="products" class="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#244B68] hover:text-[#10243A]">' + icon('arrow-left', 'h-3.5 w-3.5') + 'Back to Catalogue</button></div></div>' +

      '<section class="bg-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">' +
      '<div class="lg:col-span-6 lg:sticky lg:top-[88px]">' +
      alloyImage(product.image, product.imageAlt, { aspect: '4/3', tone: product.imageTone, className: 'rounded-lg border border-[#DCE4EB]' }) +
      '<div class="mt-4 flex items-start gap-2.5 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[12.5px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<p>' + esc(product.demoStockNote) + '</p></div></div>' +

      '<div class="lg:col-span-6">' +
      '<div class="mb-2 flex flex-wrap items-center gap-2 text-[13px] text-[#526477]"><span class="font-mono font-semibold text-[#244B68] tabular-nums">' + esc(product.code) + '</span><span aria-hidden="true">·</span><span>' + esc(product.categoryLabel) + '</span></div>' +
      '<h1 class="font-display text-[30px] sm:text-[36px] font-bold leading-tight text-[#10243A]">' + esc(product.name) + '</h1>' +
      '<p class="mt-2 font-mono text-[13.5px] text-[#244B68] tabular-nums">Sample Reference Spec: ' + esc(product.specification) + '</p>' +
      '<p class="mt-5 text-[15px] leading-relaxed text-[#526477]">' + esc(product.description) + '</p>' +

      '<div class="mt-7 rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] p-6 space-y-5">' +
      '<div><label class="block text-[13px] font-semibold text-[#10243A] mb-2">Select Form Factor</label><div class="flex flex-wrap gap-2">' +
      product.forms.map(function (f) {
        return '<button type="button" data-action="pdp-form" data-value="' + esc(f) + '" class="rounded-md px-3.5 py-2 text-[13px] font-medium transition-colors ' + (state.pdpForm === f ? 'bg-[#10243A] text-white' : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]') + '">' + esc(f) + '</button>';
      }).join('') + '</div></div>' +

      '<div><label class="block text-[13px] font-semibold text-[#10243A] mb-2">Available Diameter / Thickness (Sample)</label><div class="flex flex-wrap gap-2">' +
      product.diameters.map(function (d) {
        return '<button type="button" data-action="pdp-dia" data-value="' + esc(d) + '" class="rounded-md px-3 py-1.5 font-mono text-[12.5px] font-medium transition-colors tabular-nums ' + (state.pdpDiameter === d ? 'bg-[#10243A] text-white' : 'border border-[#DCE4EB] bg-white text-[#10243A] hover:border-[#244B68]') + '">' + esc(d) + '</button>';
      }).join('') + '</div></div>' +

      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
      '<div><label for="pdp-qty" class="block text-[13px] font-semibold text-[#10243A] mb-2">Estimated Quantity</label>' +
      '<div class="flex items-center rounded-md border border-[#DCE4EB] bg-white">' +
      '<button type="button" data-action="pdp-qty-step" data-delta="-5" class="px-3 py-2.5 text-[#10243A] hover:bg-[#F3F6F8]" aria-label="Decrease quantity">' + icon('minus', 'h-4 w-4') + '</button>' +
      '<input id="pdp-qty" type="number" min="1" data-input="pdp-qty" value="' + esc(state.pdpQty) + '" class="w-full py-2 text-center text-[14px] font-semibold text-[#10243A] focus:outline-none tabular-nums" />' +
      '<button type="button" data-action="pdp-qty-step" data-delta="5" class="px-3 py-2.5 text-[#10243A] hover:bg-[#F3F6F8]" aria-label="Increase quantity">' + icon('plus', 'h-4 w-4') + '</button></div></div>' +
      '<div><label for="pdp-unit" class="block text-[13px] font-semibold text-[#10243A] mb-2">Unit</label>' +
      '<select id="pdp-unit" data-change="pdp-unit" class="w-full rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      [['lbs', 'lbs'], ['kg', 'kg'], ['spools', 'spools'], ['boxes', 'boxes'], ['pcs', 'pcs / rings']].map(function (u) {
        return '<option value="' + u[0] + '"' + (state.pdpUnit === u[0] ? ' selected' : '') + '>' + u[1] + '</option>';
      }).join('') + '</select></div></div>' +

      '<div class="flex flex-col sm:flex-row gap-3 pt-1">' +
      '<button type="button" data-action="pdp-add-quote" class="inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors ' + (state.pdpJustAdded ? 'bg-[#244B68] text-white' : 'bg-[#F28C28] text-[#0B1929] hover:bg-[#DC7716] hover:text-white') + '">' +
      icon(state.pdpJustAdded ? 'check' : 'plus', 'h-4 w-4') + (state.pdpJustAdded ? 'Added to Quotation List' : 'Add to Quote List') + '</button>' +
      '<button type="button" data-action="toggle-compare" data-product-id="' + esc(product.id) + '" aria-pressed="' + isCompared + '" class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border px-4 py-3 text-[14px] font-semibold transition-colors ' + (isCompared ? 'border-[#10243A] bg-[#10243A] text-white' : 'border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]') + '">' +
      icon('git-compare-arrows', 'h-4 w-4') + (isCompared ? 'In Compare' : 'Compare') + '</button></div>' +
      '<p class="text-[12px] text-[#526477]">Pricing, mill certifications, and exact heat-lot availability are provided upon formal Request a Quote submission.</p>' +
      '</div></div></div>' +

      '<div class="mt-14"><div class="flex flex-wrap gap-2 border-b border-[#DCE4EB]" role="tablist" aria-label="Product technical tabs">' +
      [['overview', 'Applications & Properties'], ['composition', 'Sample Chemistry Ref.'], ['documents', 'Technical Documents (' + relatedDocs.length + ')']].map(function (t) {
        const active = state.pdpTab === t[0];
        return '<button type="button" role="tab" aria-selected="' + active + '" data-action="pdp-tab" data-tab="' + t[0] + '" class="px-5 py-3 text-[14px] font-semibold border-b-2 transition-colors whitespace-nowrap ' + (active ? 'border-[#F28C28] text-[#10243A]' : 'border-transparent text-[#526477] hover:text-[#10243A]') + '">' + esc(t[1]) + '</button>';
      }).join('') + '</div><div class="py-8">' + tabBody + '</div></div></div></section>' +

      '<section class="border-t border-[#DCE4EB] bg-[#F3F6F8] py-14"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<h2 class="font-display text-[26px] font-bold text-[#10243A] mb-8">Related Specialty Alloys</h2>' +
      '<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">' + relatedProducts.map(renderProductCard).join('') + '</div></div></section>'
    );
  }

  function renderIndustriesPage() {
    updateSeo(
      'Industries Served – Aerospace, Defense, Energy & Medical',
      'Explore specialty welding filler metal applications across aerospace, defense, petrochemical, medical devices, power generation, and motorsport.',
      '/industries'
    );
    const active = INDUSTRIES.find(function (i) { return i.id === state.selectedIndustryId; }) || INDUSTRIES[0];
    const recommended = PRODUCTS.filter(function (p) { return active.recommendedProductIds.indexOf(p.id) >= 0; });

    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Industries Served' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Industries Served</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Select a sector below to inspect typical specification references, joining challenges, and matching sample alloys from the demo catalog.</p></div></section>' +

      '<section class="border-b border-[#DCE4EB] bg-[#F3F6F8] py-4"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8"><div class="flex flex-wrap gap-2" role="tablist" aria-label="Industries">' +
      INDUSTRIES.map(function (ind) {
        const sel = state.selectedIndustryId === ind.id;
        return '<button type="button" role="tab" aria-selected="' + sel + '" data-action="select-industry" data-id="' + esc(ind.id) + '" class="rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap ' + (sel ? 'bg-[#10243A] text-white' : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]') + '">' + esc(ind.name) + '</button>';
      }).join('') + '</div></div></section>' +

      '<section class="bg-white py-14"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">' +
      '<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">' +
      '<div class="lg:col-span-6">' + alloyImage(active.image, active.imageAlt, { aspect: '16/9', className: 'rounded-lg border border-[#DCE4EB] lg:h-full lg:aspect-auto' }) + '</div>' +
      '<div class="lg:col-span-6 flex flex-col justify-center">' +
      '<h2 class="font-display text-[28px] sm:text-[32px] font-bold text-[#10243A] mb-3">' + esc(active.name) + '</h2>' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477] mb-6">' + esc(active.overview) + '</p>' +
      '<h3 class="text-[14px] font-semibold text-[#10243A] mb-2.5">Common Procurement &amp; Joining Focus Areas</h3>' +
      '<ul class="space-y-2 text-[14px] text-[#526477] mb-6">' +
      active.challenges.map(function (c) {
        return '<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true"></span><span>' + esc(c) + '</span></li>';
      }).join('') + '</ul>' +
      '<div class="mb-7"><h3 class="text-[13px] font-semibold text-[#10243A] mb-1.5">Representative Standards (Reference Only)</h3><p class="font-mono text-[13px] text-[#244B68] tabular-nums">' + esc(active.typicalSpecs.join(' · ')) + '</p></div>' +
      '<div class="flex flex-wrap gap-3">' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">Request Sector Quote ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="nav" data-route="products" data-param="category:' + esc(active.recommendedCategoryIds[0]) + '" class="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] px-5 py-2.5 text-[14px] font-semibold text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]">Filter Matching Alloys</button></div></div></div>' +

      '<div class="border-t border-[#DCE4EB] pt-10"><h3 class="font-display text-[22px] font-bold text-[#10243A] mb-6">Illustrative Alloys for ' + esc(active.name) + '</h3>' +
      '<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">' +
      recommended.map(function (p) {
        return (
          '<button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="group flex flex-col overflow-hidden rounded-lg border border-[#DCE4EB] bg-white text-left transition-all hover:border-[#244B68]/50 hover:shadow-md">' +
          alloyImage(p.image, p.imageAlt, { aspect: '4/3', tone: p.imageTone }) +
          '<div class="p-4 flex flex-col flex-1"><span class="font-mono text-[11.5px] text-[#244B68] tabular-nums">' + esc(p.code) + '</span>' +
          '<span class="mt-1 text-[15px] font-semibold text-[#10243A] group-hover:text-[#244B68]">' + esc(p.name) + '</span>' +
          '<span class="mt-1 font-mono text-[11.5px] text-[#526477] tabular-nums">' + esc(p.specification) + '</span>' +
          '<span class="mt-auto pt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#244B68] group-hover:text-[#F28C28]">View Specification ' + icon('arrow-right', 'h-3.5 w-3.5') + '</span></div></button>'
        );
      }).join('') + '</div></div></div></section>'
    );
  }

  function renderResourcesBodyInner() {
    const q = state.resSearch.trim().toLowerCase();
    if (state.resTab === 'docs') {
      const docs = TECHNICAL_DOCS.filter(function (d) {
        if (state.resDocType !== 'All' && d.type !== state.resDocType) return false;
        if (!q) return true;
        return (
          d.title.toLowerCase().indexOf(q) >= 0 ||
          d.code.toLowerCase().indexOf(q) >= 0 ||
          d.categoryLabel.toLowerCase().indexOf(q) >= 0 ||
          d.summary.toLowerCase().indexOf(q) >= 0
        );
      });
      return (
        '<div class="space-y-6"><div class="flex flex-wrap gap-2">' +
        DOC_TYPES.map(function (t) {
          const active = state.resDocType === t;
          return '<button type="button" data-action="set-doc-type" data-type="' + esc(t) + '" class="rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ' + (active ? 'bg-[#244B68] text-white' : 'border border-[#DCE4EB] bg-white text-[#526477] hover:border-[#244B68] hover:text-[#10243A]') + '">' + esc(t) + '</button>';
        }).join('') + '</div>' +
        (docs.length === 0
          ? '<div class="rounded-lg border border-[#DCE4EB] bg-[#F3F6F8] py-12 text-center text-[14px] text-[#526477]">No demonstration documents matched your filter.</div>'
          : '<div class="divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">' +
            docs.map(function (doc) {
              return (
                '<div class="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between hover:bg-[#F3F6F8]/60 transition-colors">' +
                '<div class="min-w-0"><div class="flex flex-wrap items-center gap-2 text-[12px] text-[#526477]">' +
                '<span class="font-mono font-medium text-[#244B68] tabular-nums">' + esc(doc.code) + '</span>' +
                '<span aria-hidden="true">·</span><span>' + esc(doc.type) + '</span>' +
                '<span aria-hidden="true">·</span><span>' + esc(doc.categoryLabel) + '</span>' +
                '<span aria-hidden="true">·</span><span>Reviewed ' + esc(doc.updatedDate) + '</span></div>' +
                '<h2 class="mt-1 text-[16.5px] font-semibold text-[#10243A]">' + esc(doc.title) + '</h2>' +
                '<p class="mt-1 text-[13.5px] text-[#526477] max-w-2xl">' + esc(doc.summary) + '</p></div>' +
                '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap shrink-0 self-start sm:self-center">' + icon('file-text', 'h-4 w-4') + 'Preview / Download Demo</button></div>'
              );
            }).join('') + '</div>') + '</div>'
      );
    }

    if (state.resTab === 'articles') {
      const arts = TECHNICAL_ARTICLES.filter(function (a) {
        if (!q) return true;
        return a.title.toLowerCase().indexOf(q) >= 0 || a.category.toLowerCase().indexOf(q) >= 0 || a.excerpt.toLowerCase().indexOf(q) >= 0;
      });
      return (
        '<div class="grid grid-cols-1 gap-6 md:grid-cols-2">' +
        arts.map(function (a) {
          return (
            '<article class="flex flex-col rounded-lg border border-[#DCE4EB] bg-white p-6 hover:border-[#244B68]/45 hover:shadow-md transition-all">' +
            '<div class="mb-2 flex items-center gap-2 text-[12px] text-[#526477]"><span class="font-medium text-[#244B68]">' + esc(a.category) + '</span><span aria-hidden="true">·</span><span>' + esc(a.readTime) + '</span><span aria-hidden="true">·</span><span>' + esc(a.published) + '</span></div>' +
            '<h2 class="text-[20px] font-bold text-[#10243A] mb-3"><button type="button" data-action="open-article" data-article-id="' + esc(a.id) + '" class="text-left hover:text-[#244B68]">' + esc(a.title) + '</button></h2>' +
            '<p class="text-[14.5px] leading-relaxed text-[#526477] mb-5">' + esc(a.excerpt) + '</p>' +
            '<button type="button" data-action="open-article" data-article-id="' + esc(a.id) + '" class="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#244B68] hover:text-[#F28C28] self-start">' + icon('book-open', 'h-4 w-4') + 'Read Full Guide</button></article>'
          );
        }).join('') + '</div>'
      );
    }

    return (
      '<div class="max-w-3xl divide-y divide-[#DCE4EB] rounded-lg border border-[#DCE4EB]">' +
      FAQS.map(function (faq, idx) {
        const open = state.resOpenFaq === idx;
        return (
          '<div><button type="button" aria-expanded="' + open + '" data-action="toggle-faq" data-idx="' + idx + '" class="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-[16px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]">' +
          '<span>' + esc(faq.question) + '</span>' +
          icon('chevron-down', 'h-5 w-5 shrink-0 text-[#244B68] transition-transform ' + (open ? 'rotate-180' : '')) + '</button>' +
          (open ? '<div class="px-6 pb-5 text-[14.5px] leading-relaxed text-[#526477]">' + esc(faq.answer) + '</div>' : '') + '</div>'
        );
      }).join('') + '</div>'
    );
  }

  function renderResourcesPage() {
    updateSeo(
      'Technical Resources – Data Sheets, SDS, Guides & FAQs',
      'Search sample Product Data Sheets, Safety Data Sheets, certification layouts, welding guides, and metallurgical articles. Demonstration content only.',
      '/resources',
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(function (f) {
          return { '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } };
        }),
      }
    );
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Technical Resources' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Technical Resources</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Browse demonstration Product Data Sheets, Safety Data Sheets, sample certification templates, welding guides, and search-friendly engineering articles.</p></div></section>' +
      '<div class="border-b border-[#F28C28]/35 bg-[#FFF2E5]"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-3 flex items-start gap-2.5 text-[13px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<p>All documents in this library are clearly labeled demonstration files prepared by Orion Fx. No official WeldTool Technologies certifications or lab test results are reproduced here.</p></div></div>' +
      '<section class="border-b border-[#DCE4EB] bg-[#F3F6F8] py-5"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">' +
      '<div class="flex flex-wrap gap-2" role="tablist" aria-label="Resource sections">' +
      [['docs', 'Documentation (' + TECHNICAL_DOCS.length + ')'], ['articles', 'Technical Articles (' + TECHNICAL_ARTICLES.length + ')'], ['faq', 'FAQs (' + FAQS.length + ')']].map(function (t) {
        const active = state.resTab === t[0];
        return '<button type="button" role="tab" aria-selected="' + active + '" data-action="set-res-tab" data-tab="' + t[0] + '" class="rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap tabular-nums ' + (active ? 'bg-[#10243A] text-white' : 'border border-[#DCE4EB] bg-white text-[#244B68] hover:border-[#244B68]') + '">' + esc(t[1]) + '</button>';
      }).join('') + '</div>' +
      (state.resTab !== 'faq'
        ? '<div class="relative w-full md:w-80">' + icon('search', 'pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526477]') +
          '<label for="resources-search" class="sr-only">Search technical documents or articles</label>' +
          '<input id="resources-search" type="text" data-input="res-search" value="' + esc(state.resSearch) + '" placeholder="Search title, alloy, code, topic..." class="w-full rounded-md border border-[#DCE4EB] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#10243A] placeholder:text-[#66788A] focus:border-[#244B68] focus:outline-none" /></div>'
        : '') +
      '</div></section>' +
      '<section class="bg-white py-12"><div id="resources-body" class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' + renderResourcesBodyInner() + '</div></section>'
    );
  }

  function renderQuotePage() {
    if (state.rfqReceipt) {
      const r = state.rfqReceipt;
      updateSeo('Demo Quote Reference Generated', 'Simulated Request a Quote confirmation inside the WeldTool 2.0 concept redesign.', '/quote');
      return (
        '<section class="bg-[#F3F6F8] py-16"><div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">' +
        '<div class="rounded-lg border border-[#DCE4EB] bg-white p-8 shadow-sm">' +
        '<div class="flex items-start gap-3 mb-5">' + icon('circle-check', 'h-8 w-8 text-[#244B68] shrink-0') +
        '<div><p class="text-[12.5px] font-semibold text-[#C8660C]">Simulated Local Submission — Not Sent Externally</p><h1 class="font-display text-[28px] font-bold text-[#10243A]">Demo Quote Request Logged</h1></div></div>' +
        '<div class="rounded-md bg-[#F3F6F8] border border-[#DCE4EB] p-4 mb-6 flex flex-wrap items-center justify-between gap-4">' +
        '<div><p class="text-[12px] text-[#526477]">Reference Number</p><p class="font-mono text-[20px] font-semibold text-[#10243A] tabular-nums">' + esc(r.reference) + '</p></div>' +
        '<div class="text-right"><p class="text-[12px] text-[#526477]">Timestamp</p><p class="text-[13.5px] font-medium text-[#10243A]">' + esc(r.submittedAt) + '</p></div></div>' +
        '<dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] mb-6 border-b border-[#DCE4EB] pb-6">' +
        '<div><dt class="text-[#526477] text-[12px]">Company</dt><dd class="font-semibold text-[#10243A]">' + esc(r.company) + '</dd></div>' +
        '<div><dt class="text-[#526477] text-[12px]">Contact</dt><dd class="font-semibold text-[#10243A]">' + esc(r.contactName) + '</dd></div>' +
        '<div><dt class="text-[#526477] text-[12px]">Email / Phone</dt><dd class="text-[#10243A]">' + esc(r.email) + ' · ' + esc(r.phone) + '</dd></div>' +
        '<div><dt class="text-[#526477] text-[12px]">Sector &amp; Priority</dt><dd class="text-[#10243A]">' + esc(r.industry) + ' · ' + esc(r.urgency) + '</dd></div></dl>' +
        (r.items.length > 0
          ? '<div class="mb-6"><h2 class="text-[15px] font-semibold text-[#10243A] mb-3">Requested Alloy Line Items (' + r.items.length + ')</h2><div class="divide-y divide-[#DCE4EB] rounded-md border border-[#DCE4EB]">' +
            r.items.map(function (item) {
              return '<div class="flex items-center justify-between px-4 py-3 text-[13.5px]"><div><span class="font-mono text-[#244B68] mr-2">' + esc(item.code) + '</span><span class="font-semibold text-[#10243A]">' + esc(item.name) + '</span><span class="block text-[12px] text-[#526477]">' + esc(item.form) + ' · Dia. ' + esc(item.diameter) + '</span></div><span class="font-semibold text-[#10243A] tabular-nums">' + esc(item.quantity) + ' ' + esc(item.unit) + '</span></div>';
            }).join('') + '</div></div>'
          : '') +
        (r.notes ? '<div class="mb-6"><h2 class="text-[14px] font-semibold text-[#10243A] mb-1">Technical Requirements</h2><p class="text-[13.5px] text-[#526477] whitespace-pre-line">' + esc(r.notes) + '</p></div>' : '') +
        '<div class="flex flex-wrap items-center gap-3 pt-2">' +
        '<button type="button" data-action="print-page" class="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]">' + icon('printer', 'h-4 w-4') + 'Print Demo Summary</button>' +
        '<button type="button" data-action="nav" data-route="products" class="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A]">Continue Browsing Alloys</button>' +
        '<button type="button" data-action="rfq-new" class="text-[13.5px] font-medium text-[#526477] hover:text-[#10243A]">Start Another Demo RFQ</button></div></div></div></section>'
      );
    }

    updateSeo(
      'Request a Quote – Multi-Alloy RFQ Builder',
      'Build a specialty welding alloy quotation request with custom diameters, forms, quantities, and technical specifications.',
      '/quote'
    );
    const e = state.rfqErrors;
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Request a Quote' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Request a Quote</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Select one or multiple specialty filler metals, choose diameters and quantities, and submit your simulated RFQ locally to receive a demo reference number.</p></div></section>' +

      '<section class="bg-[#F3F6F8] py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<div class="mb-8 flex items-start gap-3 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[13px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<p>Demonstration RFQ workflow only: submissions are simulated in your browser and are <strong>not</strong> sent to WeldTool Technologies.</p></div>' +

      '<form data-form="rfq" class="grid grid-cols-1 gap-8 lg:grid-cols-12" novalidate>' +
      '<div class="lg:col-span-7 space-y-6">' +
      '<div class="rounded-lg border border-[#DCE4EB] bg-white p-6">' +
      '<h2 class="text-[18px] font-bold text-[#10243A] mb-4">1. Add Products to Quotation List</h2>' +
      '<div class="flex flex-col sm:flex-row gap-3">' +
      '<label for="quote-product-select" class="sr-only">Select a specialty welding alloy</label>' +
      '<select id="quote-product-select" data-change="rfq-product-select" class="flex-1 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      PRODUCTS.map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (state.rfqSelectedProductId === p.id ? ' selected' : '') + '>' + esc(p.code + ' — ' + p.name + ' (' + p.specification + ')') + '</option>';
      }).join('') + '</select>' +
      '<button type="button" data-action="rfq-add-selected" class="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap">' + icon('plus', 'h-4 w-4') + 'Add Line Item</button></div>' +
      (e.items ? '<p class="mt-3 text-[13px] font-medium text-red-700">' + esc(e.items) + '</p>' : '') +
      '<div class="mt-6">' +
      (state.quoteItems.length === 0
        ? '<div class="rounded-md border border-dashed border-[#DCE4EB] bg-[#F3F6F8] py-8 px-4 text-center text-[14px] text-[#526477]">No products added yet. Select an alloy above or browse the <button type="button" data-action="nav" data-route="products" class="font-semibold text-[#244B68] underline">Products Catalogue</button>.</div>'
        : '<div class="space-y-4">' +
          state.quoteItems.map(function (item, idx) {
            const prod = PRODUCTS.find(function (p) { return p.id === item.productId; });
            const diaOpts = prod ? prod.diameters : [item.diameter];
            const formOpts = prod ? prod.forms : [item.form];
            return (
              '<div class="rounded-md border border-[#DCE4EB] bg-[#F3F6F8] p-4">' +
              '<div class="flex items-start justify-between gap-3 mb-3"><div>' +
              '<p class="font-mono text-[12px] text-[#244B68] tabular-nums">' + esc(item.code) + ' · ' + esc(item.specification) + '</p>' +
              '<h3 class="text-[15px] font-semibold text-[#10243A]">' + esc(item.name) + '</h3></div>' +
              '<button type="button" data-action="rfq-remove-item" data-idx="' + idx + '" class="rounded p-1.5 text-[#526477] hover:bg-white hover:text-red-700" aria-label="Remove ' + esc(item.name) + '">' + icon('trash-2', 'h-4 w-4') + '</button></div>' +
              '<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">' +
              '<div><label class="block text-[11.5px] font-medium text-[#526477] mb-1">Form</label><select data-rfq-field="form" data-idx="' + idx + '" class="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A]">' +
              formOpts.map(function (f) { return '<option value="' + esc(f) + '"' + (item.form === f ? ' selected' : '') + '>' + esc(f) + '</option>'; }).join('') + '</select></div>' +
              '<div><label class="block text-[11.5px] font-medium text-[#526477] mb-1">Diameter</label><select data-rfq-field="diameter" data-idx="' + idx + '" class="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 font-mono text-[12.5px] text-[#10243A]">' +
              diaOpts.map(function (d) { return '<option value="' + esc(d) + '"' + (item.diameter === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select></div>' +
              '<div><label class="block text-[11.5px] font-medium text-[#526477] mb-1">Quantity</label><input type="number" min="1" data-rfq-field="quantity" data-idx="' + idx + '" value="' + esc(item.quantity) + '" class="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A] tabular-nums" /></div>' +
              '<div><label class="block text-[11.5px] font-medium text-[#526477] mb-1">Unit</label><select data-rfq-field="unit" data-idx="' + idx + '" class="w-full rounded border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[13px] text-[#10243A]">' +
              ['lbs', 'kg', 'spools', 'boxes', 'pcs'].map(function (u) { return '<option value="' + u + '"' + (item.unit === u ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select></div></div></div>'
            );
          }).join('') + '</div>') + '</div></div>' +

      '<div class="rounded-lg border border-[#DCE4EB] bg-white p-6">' +
      '<h2 class="text-[18px] font-bold text-[#10243A] mb-3">2. Additional Technical Requirements</h2>' +
      '<label for="quote-notes" class="block text-[13px] text-[#526477] mb-2">Specify required specification revisions, certifications (e.g., CMTR / C of C / DFARS), custom cut lengths, or non-standard alloys.</label>' +
      '<textarea id="quote-notes" rows="4" data-input="rfqNotes" placeholder="Example: Require 36 in straight lengths, lot-specific CMTR, and AMS revision confirmation..." class="w-full rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none">' + esc(state.rfqNotes) + '</textarea></div></div>' +

      '<div class="lg:col-span-5"><div class="rounded-lg border border-[#DCE4EB] bg-white p-6 space-y-4 lg:sticky lg:top-[88px]">' +
      '<h2 class="text-[18px] font-bold text-[#10243A]">3. Company &amp; Contact Details</h2>' +
      '<div><label for="rfq-company" class="block text-[13px] font-semibold text-[#10243A] mb-1">Company Name *</label><input id="rfq-company" type="text" data-input="rfqCompany" value="' + esc(state.rfqCompany) + '" placeholder="AeroFab Manufacturing" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.company ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.company) + '</p>' : '') + '</div>' +
      '<div><label for="rfq-name" class="block text-[13px] font-semibold text-[#10243A] mb-1">Full Name *</label><input id="rfq-name" type="text" data-input="rfqName" value="' + esc(state.rfqName) + '" placeholder="Jordan Ellis" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.contactName ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.contactName) + '</p>' : '') + '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
      '<div><label for="rfq-email" class="block text-[13px] font-semibold text-[#10243A] mb-1">Work Email *</label><input id="rfq-email" type="email" data-input="rfqEmail" value="' + esc(state.rfqEmail) + '" placeholder="buyer@company.com" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.email ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.email) + '</p>' : '') + '</div>' +
      '<div><label for="rfq-phone" class="block text-[13px] font-semibold text-[#10243A] mb-1">Phone *</label><input id="rfq-phone" type="tel" data-input="rfqPhone" value="' + esc(state.rfqPhone) + '" placeholder="+1 (555) 010-0199" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.phone ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.phone) + '</p>' : '') + '</div></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
      '<div><label for="rfq-country" class="block text-[13px] font-semibold text-[#10243A] mb-1">Country / Region</label><input id="rfq-country" type="text" data-input="rfqCountry" value="' + esc(state.rfqCountry) + '" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" /></div>' +
      '<div><label for="rfq-industry" class="block text-[13px] font-semibold text-[#10243A] mb-1">Industry</label><select id="rfq-industry" data-change="rfqIndustry" class="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      INDUSTRIES.map(function (i) { return '<option' + (state.rfqIndustry === i.name ? ' selected' : '') + '>' + esc(i.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div><label for="rfq-urgency" class="block text-[13px] font-semibold text-[#10243A] mb-1">Response Priority</label><select id="rfq-urgency" data-change="rfqUrgency" class="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
      ['Standard RFQ (2–5 business days)', 'Urgent Production Requirement', 'R&D / Prototype Planning'].map(function (u) { return '<option' + (state.rfqUrgency === u ? ' selected' : '') + '>' + esc(u) + '</option>'; }).join('') + '</select></div>' +
      '<button type="submit" class="inline-flex w-full min-h-[48px] items-center justify-center rounded-md bg-[#F28C28] px-5 py-3 text-[15px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Submit Demo Quote Request</button>' +
      '<p class="text-[12px] text-[#526477] text-center">Generates a local confirmation &amp; reference number only.</p>' +
      '</div></div></form></div></section>'
    );
  }

  function renderAboutPage() {
    updateSeo(
      'About Us – WeldTool 2.0 Concept Overview',
      'Learn about the WeldTool 2.0 modern B2B redesign concept prepared by Orion Fx for specialty welding alloy discovery and industrial procurement.',
      '/about'
    );
    const pillars = [
      { icon: 'layers', title: 'Specification-First Architecture', text: 'Product pages, category hubs, and tables prioritize AWS/AMS references, diameters, forms, and chemical composition over clutter.' },
      { icon: 'shield', title: 'Transparent Documentation UX', text: 'Clear separation between demonstration sample documents and future verified OEM PDFs, material test reports, and SDS archives.' },
      { icon: 'globe', title: 'SEO, GEO, AEO & Mobile Readiness', text: 'Built with semantic headings, breadcrumbs, Schema.org structured data, sitemap, robots.txt, and responsive touch-friendly controls.' },
    ];
    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'About Us' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">About WeldTool 2.0</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">A modern industrial e-commerce concept demonstrating how specialty welding filler metal sourcing can be faster, clearer, and mobile-ready for global engineering teams.</p></div></section>' +

      '<section class="bg-white py-16"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">' +
      '<div class="lg:col-span-6 space-y-5">' +
      '<h2 class="font-display text-[28px] sm:text-[32px] font-bold text-[#10243A]">Designed for Precision Alloy Procurement</h2>' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477]">Specialty welding suppliers serve some of the most demanding industries in manufacturing—aerospace propulsion, defense, energy, medical devices, power generation, and precision tooling. Buyers in these sectors do not shop like consumers; they search by alloy code, AWS/AMS specification, diameter, form factor, and documentation readiness.</p>' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477]">WeldTool 2.0 reimagines the digital catalog experience around that exact workflow—pairing an authoritative American industrial aesthetic with fast specification filtering, side-by-side alloy comparisons, a clean technical documentation centre, and a multi-item Request a Quote system.</p>' +
      '<div class="pt-2 flex flex-wrap gap-3">' +
      '<button type="button" data-action="nav" data-route="products" class="inline-flex items-center gap-2 rounded-md bg-[#F28C28] px-5 py-2.5 text-[14px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">Explore Products ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
      '<button type="button" data-action="nav" data-route="contact" class="inline-flex items-center gap-2 rounded-md border border-[#DCE4EB] px-5 py-2.5 text-[14px] font-semibold text-[#244B68] hover:border-[#244B68] hover:bg-[#F3F6F8]">Contact Us</button></div></div>' +
      '<div class="lg:col-span-6">' + alloyImage(MEDIA.facility, 'Clean modern aerospace metal distribution facility and wire inspection table', { aspect: '16/9', className: 'rounded-lg border border-[#DCE4EB]' }) + '</div></div></section>' +

      '<section class="bg-[#F3F6F8] py-16 border-t border-[#DCE4EB]"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      '<h2 class="font-display text-[26px] sm:text-[30px] font-bold text-[#10243A] mb-8">Core Redesign Pillars</h2>' +
      '<div class="grid grid-cols-1 gap-6 md:grid-cols-3">' +
      pillars.map(function (item) {
        return (
          '<div class="rounded-lg border border-[#DCE4EB] bg-white p-6">' +
          '<div class="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#FFF2E5] text-[#F28C28]">' + icon(item.icon, 'h-5 w-5') + '</div>' +
          '<h3 class="text-[17px] font-semibold text-[#10243A] mb-2">' + esc(item.title) + '</h3>' +
          '<p class="text-[14px] leading-relaxed text-[#526477]">' + esc(item.text) + '</p></div>'
        );
      }).join('') + '</div>' +
      '<div class="mt-10 rounded-lg border border-[#DCE4EB] bg-white p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">' +
      '<div class="max-w-2xl"><div class="inline-flex items-center gap-2 text-[13px] font-semibold text-[#244B68] mb-1">' + icon('circle-check', 'h-4 w-4 text-[#F28C28]') + 'Concept Redesign Notice</div>' +
      '<p class="text-[14px] leading-relaxed text-[#526477]"><strong>Concept Redesign Demonstration – Prepared by Orion Fx.</strong> This application is an independent demonstration inspired by the public product focus of weldtool.com. It does not claim official endorsement, live inventory, verified certifications, or pricing from WeldTool Technologies.</p></div>' +
      '<button type="button" data-action="nav" data-route="quote" class="inline-flex items-center justify-center rounded-md bg-[#10243A] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#244B68] whitespace-nowrap shrink-0">Preview RFQ Flow</button></div></div></section>'
    );
  }

  function renderContactPage() {
    updateSeo(
      'Contact Us – Customer Enquiry (Demo)',
      'Submit a simulated technical or procurement enquiry inside the WeldTool 2.0 concept redesign demonstration.',
      '/contact'
    );
    const e = state.cErrors;
    const rightCard = state.cRefNumber
      ? '<div class="py-6 space-y-4"><div class="flex items-start gap-3">' + icon('circle-check', 'h-7 w-7 text-[#244B68] shrink-0') +
        '<div><p class="text-[12.5px] font-semibold text-[#C8660C]">Simulated Enquiry Confirmation — Not Sent Externally</p><h2 class="font-display text-[24px] font-bold text-[#10243A]">Thank you, ' + esc(state.cName) + '</h2></div></div>' +
        '<p class="text-[14.5px] text-[#526477]">Your demonstration enquiry under <strong>' + esc(state.cTopic) + '</strong> has been recorded locally with reference:</p>' +
        '<p class="font-mono text-[20px] font-semibold text-[#10243A] tabular-nums bg-[#F3F6F8] border border-[#DCE4EB] rounded-md px-4 py-3 inline-block">' + esc(state.cRefNumber) + '</p>' +
        '<div><button type="button" data-action="contact-reset" class="rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#10243A]">Send Another Demo Enquiry</button></div></div>'
      : '<form data-form="contact" class="space-y-5" novalidate>' +
        '<div class="flex items-start gap-2.5 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] px-4 py-3 text-[12.5px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<p>Simulated contact form for concept presentation only. No data leaves your browser.</p></div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
        '<div><label for="c-name" class="block text-[13px] font-semibold text-[#10243A] mb-1">Full Name *</label><input id="c-name" type="text" data-input="cName" value="' + esc(state.cName) + '" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.name ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.name) + '</p>' : '') + '</div>' +
        '<div><label for="c-company" class="block text-[13px] font-semibold text-[#10243A] mb-1">Company / Organization</label><input id="c-company" type="text" data-input="cCompany" value="' + esc(state.cCompany) + '" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" /></div></div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">' +
        '<div><label for="c-email" class="block text-[13px] font-semibold text-[#10243A] mb-1">Email Address *</label><input id="c-email" type="email" data-input="cEmail" value="' + esc(state.cEmail) + '" class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none" />' + (e.email ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.email) + '</p>' : '') + '</div>' +
        '<div><label for="c-topic" class="block text-[13px] font-semibold text-[#10243A] mb-1">Enquiry Topic</label><select id="c-topic" data-change="cTopic" class="w-full rounded-md border border-[#DCE4EB] bg-white px-3 py-2.5 text-[14px] text-[#10243A] focus:border-[#244B68] focus:outline-none">' +
        ['Technical Material Enquiry', 'Custom Diameter / Cut Length', 'Documentation / Certification Request', 'International Distribution', 'Redesign Concept Feedback'].map(function (t) { return '<option' + (state.cTopic === t ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></div></div>' +
        '<div><label for="c-message" class="block text-[13px] font-semibold text-[#10243A] mb-1">Message *</label><textarea id="c-message" rows="5" data-input="cMessage" placeholder="Describe your alloy specification, welding process, or enquiry..." class="w-full rounded-md border border-[#DCE4EB] px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none">' + esc(state.cMessage) + '</textarea>' + (e.message ? '<p class="mt-1 text-[12px] text-red-700">' + esc(e.message) + '</p>' : '') + '</div>' +
        '<button type="submit" class="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#F28C28] px-6 py-2.5 text-[14.5px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Submit Demo Enquiry</button></form>';

    return (
      '<section class="bg-[#10243A] text-white py-12"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">' +
      breadcrumbs([{ label: 'Home', route: 'home' }, { label: 'Contact Us' }], true) +
      '<h1 class="mt-4 font-display text-[32px] sm:text-[40px] font-bold tracking-tight">Contact Us</h1>' +
      '<p class="mt-2 max-w-2xl text-[15.5px] text-slate-200">Test the customer enquiry workflow below. Official WeldTool contact channels are intentionally omitted from this concept redesign.</p></div></section>' +
      '<section class="bg-[#F3F6F8] py-14"><div class="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">' +
      '<div class="lg:col-span-5 space-y-6">' +
      '<div class="rounded-lg border border-[#DCE4EB] bg-white p-6 space-y-4"><h2 class="text-[19px] font-bold text-[#10243A]">Demo Concept Channels</h2>' +
      '<div class="flex items-start gap-3 text-[14px] text-[#526477]">' + icon('info', 'h-5 w-5 text-[#F28C28] shrink-0 mt-0.5') + '<p>To avoid inventing official company details, street addresses, direct phone numbers, and corporate emails are excluded from this presentation build prepared by Orion Fx.</p></div>' +
      '<div class="flex items-start gap-3 text-[14px] text-[#526477]">' + icon('mail', 'h-5 w-5 text-[#244B68] shrink-0 mt-0.5') + '<p>All enquiries submitted on this page are simulated locally in your browser and return a demonstration reference number.</p></div></div>' +
      '<div class="rounded-lg bg-[#244B68] p-6 text-white"><div class="flex items-center gap-2 mb-2">' + icon('message-square', 'h-5 w-5 text-[#F28C28]') + '<h2 class="text-[18px] font-bold">Looking for a Quick Alloy Match?</h2></div>' +
      '<p class="text-[14px] text-slate-200 mb-5">Launch the simulated Material Assistant to search sample catalog alloys by application, base metal, or specification keyword.</p>' +
      '<button type="button" data-action="open-assistant" class="w-full rounded-md bg-white px-4 py-2.5 text-[14px] font-semibold text-[#10243A] hover:bg-[#F3F6F8]">Open Material Assistant (Demo)</button></div></div>' +
      '<div class="lg:col-span-7"><div class="rounded-lg border border-[#DCE4EB] bg-white p-6 sm:p-8">' + rightCard + '</div></div></div></section>'
    );
  }

  /* -------------------- Drawers, Modals & Floating Utilities -------------------- */
  function renderQuoteDrawer() {
    if (!state.quoteDrawerOpen) return '';
    const items = state.quoteItems;
    return (
      '<div class="fixed inset-0 z-50 flex justify-end bg-[#0B1929]/60 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="quote-drawer-title">' +
      '<button type="button" data-action="close-quote-drawer" class="flex-1 cursor-default" aria-label="Close quotation list"></button>' +
      '<aside class="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">' +
      '<div class="flex items-center justify-between border-b border-[#DCE4EB] bg-[#10243A] px-6 py-4 text-white"><div>' +
      '<h2 id="quote-drawer-title" class="text-[17px] font-semibold">Quotation List</h2>' +
      '<p class="text-[12px] text-slate-300 tabular-nums">' + items.length + ' ' + (items.length === 1 ? 'line item' : 'line items') + ' · Demo RFQ cart</p></div>' +
      '<button type="button" data-action="close-quote-drawer" class="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white" aria-label="Close quotation drawer">' + icon('x', 'h-5 w-5') + '</button></div>' +
      '<div class="flex-1 overflow-y-auto px-6 py-5">' +
      (items.length === 0
        ? '<div class="py-12 text-center"><p class="text-[16px] font-semibold text-[#10243A] mb-2">Your quotation list is empty</p>' +
          '<p class="text-[14px] text-[#526477] mb-6 max-w-xs mx-auto">Add specialty welding alloys from the catalogue to request pricing, diameters, and documentation packages.</p>' +
          '<button type="button" data-action="drawer-browse" class="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1B3B52]">Browse Products ' + icon('arrow-right', 'h-4 w-4') + '</button></div>'
        : '<ul class="divide-y divide-[#DCE4EB]">' +
          items.map(function (item, idx) {
            return (
              '<li class="py-4 first:pt-0"><div class="flex items-start justify-between gap-3"><div class="min-w-0">' +
              '<p class="font-mono text-[12px] text-[#244B68] tabular-nums">' + esc(item.code) + '</p>' +
              '<h3 class="text-[15px] font-semibold text-[#10243A] truncate">' + esc(item.name) + '</h3>' +
              '<p class="mt-1 text-[12px] text-[#526477]">' + esc(item.form) + ' · Dia. ' + esc(item.diameter) + '</p></div>' +
              '<button type="button" data-action="drawer-remove" data-idx="' + idx + '" class="rounded p-1.5 text-[#526477] hover:bg-[#F3F6F8] hover:text-red-700" aria-label="Remove ' + esc(item.name) + '">' + icon('trash-2', 'h-4 w-4') + '</button></div>' +
              '<div class="mt-3 flex items-center justify-between"><div class="inline-flex items-center rounded-md border border-[#DCE4EB]">' +
              '<button type="button" data-action="drawer-qty" data-idx="' + idx + '" data-delta="-5" class="px-2.5 py-1.5 text-[#10243A] hover:bg-[#F3F6F8]" aria-label="Decrease quantity">' + icon('minus', 'h-3.5 w-3.5') + '</button>' +
              '<span class="min-w-[68px] text-center text-[13px] font-semibold text-[#10243A] tabular-nums">' + esc(item.quantity) + ' ' + esc(item.unit) + '</span>' +
              '<button type="button" data-action="drawer-qty" data-idx="' + idx + '" data-delta="5" class="px-2.5 py-1.5 text-[#10243A] hover:bg-[#F3F6F8]" aria-label="Increase quantity">' + icon('plus', 'h-3.5 w-3.5') + '</button></div>' +
              '<span class="text-[12px] text-[#526477]">Quoted on RFQ</span></div></li>'
            );
          }).join('') + '</ul>') +
      '</div>' +
      (items.length > 0
        ? '<div class="border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-5 space-y-3">' +
          '<p class="text-[12px] text-[#526477]">Demo quotation list only. Live pricing and lead times are confirmed via formal RFQ review.</p>' +
          '<button type="button" data-action="drawer-proceed" class="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-3 text-[14px] font-semibold text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white">Complete Quote Request ' + icon('arrow-right', 'h-4 w-4') + '</button>' +
          '<button type="button" data-action="drawer-clear" class="w-full py-1.5 text-[13px] font-medium text-[#526477] hover:text-[#10243A]">Clear Quotation List</button></div>'
        : '') +
      '</aside></div>'
    );
  }

  function renderCompareDrawer() {
    if (!state.compareOpen) return '';
    const products = PRODUCTS.filter(function (p) { return state.compareIds.indexOf(p.id) >= 0; });
    const available = PRODUCTS.filter(function (p) { return state.compareIds.indexOf(p.id) === -1; });
    function isDiff(vals) { return new Set(vals).size > 1; }

    const rows = [
      { label: 'Product Code', diff: isDiff(products.map(function (p) { return p.code; })), render: function (p) { return '<span class="font-mono font-medium text-[#244B68] tabular-nums">' + esc(p.code) + '</span>'; } },
      { label: 'Alloy Category', diff: isDiff(products.map(function (p) { return p.categoryLabel; })), render: function (p) { return '<span class="text-[#10243A]">' + esc(p.categoryLabel) + '</span>'; } },
      { label: 'Reference Spec', note: 'Sample info', diff: isDiff(products.map(function (p) { return p.specification; })), render: function (p) { return '<span class="font-mono text-[#10243A] tabular-nums">' + esc(p.specification) + '</span>'; } },
      { label: 'Product Forms', diff: isDiff(products.map(function (p) { return p.forms.join(', '); })), render: function (p) { return '<span class="text-[#526477]">' + esc(p.forms.join(', ')) + '</span>'; } },
      { label: 'Available Diameters', note: 'Sample sizes', diff: isDiff(products.map(function (p) { return p.diameters.join(', '); })), render: function (p) { return '<span class="text-[#526477] tabular-nums">' + esc(p.diameters.join(', ')) + '</span>'; } },
      { label: 'Nominal Composition', note: 'Demo ref.', diff: isDiff(products.map(function (p) { return p.nominalComposition.map(function (c) { return c.element + ':' + c.range; }).join('|'); })), render: function (p) { return '<ul class="space-y-1 text-[#526477] tabular-nums">' + p.nominalComposition.slice(0, 4).map(function (c) { return '<li><span class="font-mono font-medium text-[#10243A]">' + esc(c.element) + ':</span> ' + esc(c.range) + '</li>'; }).join('') + '</ul>'; } },
      { label: 'Applications', diff: isDiff(products.map(function (p) { return p.applications.join('|'); })), render: function (p) { return '<ul class="space-y-1 text-[#526477]">' + p.applications.slice(0, 3).map(function (a) { return '<li class="leading-snug">· ' + esc(a) + '</li>'; }).join('') + '</ul>'; } },
      { label: 'Primary Industries', diff: isDiff(products.map(function (p) { return p.industries.join('|'); })), render: function (p) { return '<span class="text-[#526477]">' + esc(p.industries.join(' · ')) + '</span>'; } },
      { label: 'Documentation', note: 'Demo files', diff: isDiff(products.map(function (p) { return p.docIds.join('|'); })), render: function (p) {
        const docs = getRelatedDocs(p);
        if (docs.length === 0) return '<span class="text-[#526477]">No sample files attached</span>';
        return '<div class="flex flex-col gap-1.5 items-start">' + docs.map(function (doc) {
          return '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center gap-1.5 text-left text-[12px] font-medium text-[#244B68] hover:text-[#F28C28] hover:underline">' + icon('file-text', 'h-3.5 w-3.5 shrink-0') + '<span>' + esc(doc.type) + '</span></button>';
        }).join('') + '</div>';
      } },
    ];
    const visibleRows = state.compareHighlightDiffs && products.length > 1 ? rows.filter(function (r) { return r.diff; }) : rows;

    const selVal = state.compareAddSelectId || (available[0] ? available[0].id : '');

    return (
      '<div class="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-3 sm:p-5 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="compare-modal-title">' +
      '<div class="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">' +
      '<div class="flex flex-wrap items-center justify-between gap-3 bg-[#10243A] px-5 sm:px-6 py-4 text-white"><div>' +
      '<h2 id="compare-modal-title" class="text-[18px] font-semibold tabular-nums">Product Comparison (' + products.length + '/4)</h2>' +
      '<p class="text-[12px] text-slate-300">Compare specifications, forms, applications, and documentation side by side</p></div>' +
      '<div class="flex items-center gap-3">' +
      (products.length > 0 ? '<button type="button" data-action="compare-clear" class="text-[13px] font-medium text-slate-300 hover:text-white">Clear All</button>' : '') +
      '<button type="button" data-action="close-compare" class="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white" aria-label="Close comparison dialog">' + icon('x', 'h-5 w-5') + '</button></div></div>' +

      '<div class="flex flex-col gap-3 border-b border-[#DCE4EB] bg-[#F3F6F8] px-5 sm:px-6 py-3 lg:flex-row lg:items-center lg:justify-between">' +
      '<div class="flex items-start gap-2 text-[12px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<span>Sample information only — specifications and certifications must be verified against official mill test reports prior to ordering.</span></div>' +
      '<div class="flex flex-wrap items-center gap-3 shrink-0">' +
      (products.length > 1 ? '<label class="inline-flex items-center gap-2 text-[13px] font-medium text-[#10243A] cursor-pointer"><input type="checkbox" data-change="compare-diffs" class="h-4 w-4 accent-[#F28C28]"' + (state.compareHighlightDiffs ? ' checked' : '') + ' />Differences only</label>' : '') +
      (products.length < 4 && available.length > 0
        ? '<div class="flex items-center gap-1.5"><label for="compare-add-select" class="sr-only">Add another alloy to compare</label>' +
          '<select id="compare-add-select" data-change="compare-add-select" class="max-w-[190px] rounded-md border border-[#DCE4EB] bg-white px-2.5 py-1.5 text-[12.5px] text-[#10243A]">' +
          available.map(function (p) { return '<option value="' + esc(p.id) + '"' + (selVal === p.id ? ' selected' : '') + '>' + esc(p.code + ' — ' + p.name) + '</option>'; }).join('') + '</select>' +
          '<button type="button" data-action="compare-add-selected" class="inline-flex items-center gap-1 rounded-md bg-[#244B68] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-[#10243A] whitespace-nowrap">' + icon('plus', 'h-3.5 w-3.5') + 'Add</button></div>'
        : '') +
      '</div></div>' +

      '<div class="flex-1 overflow-auto p-5 sm:p-6">' +
      (products.length === 0
        ? '<div class="py-12 text-center space-y-4"><p class="text-[17px] font-semibold text-[#10243A]">Select up to 4 alloys to compare</p><p class="text-[14px] text-[#526477] max-w-md mx-auto">Use the dropdown above or click the compare icon on any product card in the Shop catalogue to inspect specifications side by side.</p></div>'
        : '<div class="hidden md:block overflow-x-auto"><table class="w-full min-w-[700px] border-collapse text-left text-[13px]">' +
          '<thead><tr class="border-b border-[#DCE4EB]"><th class="w-44 py-3 pr-4 font-semibold text-[#526477] align-bottom">Attribute</th>' +
          products.map(function (p) {
            return '<th class="w-56 px-3 pb-4 align-top"><div class="flex flex-col gap-2">' + alloyImage(p.image, p.imageAlt, { aspect: '4/3', tone: p.imageTone, className: 'rounded-md border border-[#DCE4EB]' }) +
              '<div class="flex items-start justify-between gap-2"><button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="text-left text-[14px] font-semibold text-[#10243A] hover:text-[#244B68]">' + esc(p.name) + '</button>' +
              '<button type="button" data-action="compare-remove" data-product-id="' + esc(p.id) + '" class="rounded p-1 text-[#526477] hover:bg-[#F3F6F8] hover:text-red-700 shrink-0" aria-label="Remove ' + esc(p.name) + '">' + icon('trash-2', 'h-3.5 w-3.5') + '</button></div></div></th>';
          }).join('') + '</tr></thead><tbody class="divide-y divide-[#DCE4EB]">' +
          visibleRows.map(function (row) {
            return '<tr class="' + (row.diff && products.length > 1 ? 'bg-[#FFF9F2]' : 'bg-white') + '"><td class="py-3.5 pr-4 align-top"><span class="block font-semibold text-[#10243A]">' + esc(row.label) + '</span>' + (row.note ? '<span class="text-[11px] text-[#526477]">' + esc(row.note) + '</span>' : '') + '</td>' +
              products.map(function (p) { return '<td class="px-3 py-3.5 align-top">' + row.render(p) + '</td>'; }).join('') + '</tr>';
          }).join('') +
          '<tr><td class="py-4 pr-4 font-semibold text-[#10243A]">Action</td>' +
          products.map(function (p) {
            return '<td class="px-3 py-4"><div class="flex flex-col gap-2">' +
              '<button type="button" data-action="quick-quote" data-product-id="' + esc(p.id) + '" class="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#F28C28] px-3 py-2 text-[13px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">' + icon('plus', 'h-3.5 w-3.5') + 'Add to Quote</button>' +
              '<button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="w-full rounded-md border border-[#DCE4EB] py-1.5 text-[12px] font-medium text-[#244B68] hover:bg-[#F3F6F8]">View Full Specs</button></div></td>';
          }).join('') + '</tr></tbody></table></div>' +
          '<div class="md:hidden space-y-5">' +
          products.map(function (p) {
            const docs = getRelatedDocs(p);
            return (
              '<article class="overflow-hidden rounded-lg border border-[#DCE4EB] bg-white">' +
              '<div class="flex items-start justify-between gap-3 border-b border-[#DCE4EB] bg-[#F8FAFC] p-4">' +
              '<div class="flex items-center gap-3 min-w-0">' + alloyImage(p.image, p.imageAlt, { tone: p.imageTone, className: 'h-14 w-16 shrink-0 rounded border border-[#DCE4EB]' }) +
              '<div class="min-w-0"><p class="font-mono text-[11.5px] text-[#244B68] tabular-nums">' + esc(p.code) + ' · ' + esc(p.categoryLabel) + '</p><h3 class="text-[15px] font-semibold text-[#10243A] truncate">' + esc(p.name) + '</h3></div></div>' +
              '<button type="button" data-action="compare-remove" data-product-id="' + esc(p.id) + '" class="rounded p-1.5 text-[#526477] hover:bg-white hover:text-red-700" aria-label="Remove ' + esc(p.name) + '">' + icon('trash-2', 'h-4 w-4') + '</button></div>' +
              '<dl class="divide-y divide-[#DCE4EB] px-4 text-[13px]">' +
              '<div class="py-2.5 flex justify-between gap-3"><dt class="text-[#526477]">Sample Spec</dt><dd class="font-mono text-[#10243A] text-right tabular-nums">' + esc(p.specification) + '</dd></div>' +
              '<div class="py-2.5 flex justify-between gap-3"><dt class="text-[#526477]">Forms</dt><dd class="text-[#10243A] text-right">' + esc(p.forms.join(', ')) + '</dd></div>' +
              '<div class="py-2.5"><dt class="text-[#526477] mb-1">Sample Diameters</dt><dd class="text-[#10243A] tabular-nums">' + esc(p.diameters.join(', ')) + '</dd></div>' +
              '<div class="py-2.5"><dt class="text-[#526477] mb-1">Applications</dt><dd class="text-[#10243A]">' + esc(p.applications.slice(0, 2).join(' · ')) + '</dd></div>' +
              (docs.length > 0 ? '<div class="py-2.5"><dt class="text-[#526477] mb-1.5">Demo Docs</dt><dd class="flex flex-wrap gap-2">' + docs.map(function (doc) { return '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center gap-1 rounded border border-[#DCE4EB] px-2 py-1 text-[11.5px] font-medium text-[#244B68]">' + icon('file-text', 'h-3 w-3') + esc(doc.type) + '</button>'; }).join('') + '</dd></div>' : '') +
              '</dl><div class="border-t border-[#DCE4EB] p-3 flex gap-2">' +
              '<button type="button" data-action="quick-quote" data-product-id="' + esc(p.id) + '" class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#F28C28] py-2 text-[13px] font-semibold text-[#0B1929]">' + icon('plus', 'h-3.5 w-3.5') + 'Add to Quote</button>' +
              '<button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="rounded-md border border-[#DCE4EB] px-3.5 py-2 text-[13px] font-medium text-[#244B68]">Details</button></div></article>'
            );
          }).join('') + '</div>') +
      '</div></div></div>'
    );
  }

  function renderMaterialAssistant() {
    if (!state.assistantOpen) return '';
    return (
      '<div class="fixed inset-0 z-50 flex justify-end bg-[#0B1929]/60 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="assistant-drawer-title">' +
      '<button type="button" data-action="close-assistant" class="flex-1 cursor-default" aria-label="Close material assistant"></button>' +
      '<aside class="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">' +
      '<div class="flex items-center justify-between bg-[#10243A] px-5 sm:px-6 py-4 text-white">' +
      '<div class="flex items-center gap-3"><div class="flex h-9 w-9 items-center justify-center rounded-md bg-[#F28C28]/20 text-[#F28C28]">' + icon('bot', 'h-5 w-5') + '</div>' +
      '<div><h2 id="assistant-drawer-title" class="text-[16px] font-semibold">AI Welding Material Assistant</h2><p class="text-[11.5px] text-slate-300">Simulated assistant · Local demo catalogue</p></div></div>' +
      '<div class="flex items-center gap-1">' +
      (state.assistantMessages.length > 1 ? '<button type="button" data-action="assistant-reset" class="rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white" title="Restart conversation" aria-label="Restart conversation">' + icon('rotate-ccw', 'h-4 w-4') + '</button>' : '') +
      '<button type="button" data-action="close-assistant" class="rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white" aria-label="Close assistant">' + icon('x', 'h-5 w-5') + '</button></div></div>' +
      '<div class="flex items-start gap-2.5 border-b border-[#DCE4EB] bg-[#FFF2E5] px-5 py-3 text-[12px] text-[#7A3F06]">' + icon('circle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') +
      '<p class="leading-snug"><strong>Informational Only:</strong> Suggestions are simulated from sample catalogue data and must be verified by qualified welding or materials engineering personnel prior to use.</p></div>' +
      '<div id="assistant-scroll" class="flex-1 overflow-y-auto px-5 py-5 space-y-5">' +
      state.assistantMessages.map(function (msg) {
        return (
          '<div class="flex flex-col ' + (msg.role === 'user' ? 'items-end' : 'items-start') + '">' +
          '<div class="max-w-[92%] rounded-lg px-4 py-3 text-[13.5px] leading-relaxed ' + (msg.role === 'user' ? 'bg-[#244B68] text-white' : 'border border-[#DCE4EB] bg-[#F3F6F8] text-[#10243A]') + '">' + esc(msg.text) + '</div>' +
          (msg.matches && msg.matches.length > 0
            ? '<div class="mt-3 w-full space-y-3">' +
              msg.matches.map(function (m) {
                const p = m.product;
                const isCompared = state.compareIds.indexOf(p.id) >= 0;
                return (
                  '<div class="rounded-lg border border-[#DCE4EB] bg-white p-4 space-y-3"><div>' +
                  '<p class="font-mono text-[11.5px] text-[#244B68] tabular-nums">' + esc(p.code) + ' · ' + esc(p.specification) + '</p>' +
                  '<h3 class="text-[15px] font-semibold text-[#10243A]">' + esc(p.name) + '</h3>' +
                  (m.matchReasons.length > 0 ? '<p class="mt-1 text-[12px] text-[#526477]">Matched via: ' + esc(m.matchReasons.join(' · ')) + '</p>' : '') + '</div>' +
                  (m.docs.length > 0 ? '<div class="border-t border-[#DCE4EB] pt-2.5 flex flex-wrap gap-2">' + m.docs.map(function (doc) { return '<button type="button" data-action="open-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center gap-1 rounded border border-[#DCE4EB] bg-[#F8FAFC] px-2 py-1 text-[11.5px] font-medium text-[#244B68] hover:border-[#244B68] hover:bg-white">' + icon('file-text', 'h-3 w-3 shrink-0') + esc(doc.type) + '</button>'; }).join('') + '</div>' : '') +
                  '<div class="flex flex-wrap items-center gap-2">' +
                  '<button type="button" data-action="view-product" data-product-id="' + esc(p.id) + '" class="inline-flex items-center gap-1 rounded-md border border-[#DCE4EB] px-3 py-1.5 text-[12.5px] font-medium text-[#244B68] hover:bg-[#F3F6F8]">Product Details ' + icon('arrow-right', 'h-3.5 w-3.5') + '</button>' +
                  '<button type="button" data-action="quick-quote" data-product-id="' + esc(p.id) + '" class="inline-flex items-center gap-1 rounded-md bg-[#F28C28] px-3 py-1.5 text-[12.5px] font-semibold text-[#0B1929] hover:bg-[#DC7716] hover:text-white">' + icon('plus', 'h-3.5 w-3.5') + 'Add to Quote</button>' +
                  '<button type="button" data-action="toggle-compare" data-product-id="' + esc(p.id) + '" aria-pressed="' + isCompared + '" class="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-[12.5px] font-medium ' + (isCompared ? 'border-[#10243A] bg-[#10243A] text-white' : 'border-[#DCE4EB] text-[#526477] hover:border-[#244B68] hover:text-[#10243A]') + '">' + icon('git-compare-arrows', 'h-3.5 w-3.5') + (isCompared ? 'Compared' : 'Compare') + '</button></div></div>'
                );
              }).join('') + '</div>'
            : '') + '</div>'
        );
      }).join('') +
      (state.assistantMessages.length === 1
        ? '<div class="pt-2"><p class="text-[12.5px] font-semibold text-[#10243A] mb-2.5">Example requirements to test:</p><div class="grid grid-cols-1 gap-2">' +
          PROMPT_GROUPS.map(function (item) {
            return '<button type="button" data-action="assistant-prompt" data-query="' + esc(item.query) + '" class="flex items-center justify-between gap-3 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-left transition-colors hover:border-[#244B68] hover:bg-[#F3F6F8]"><span class="min-w-0"><span class="block text-[11.5px] font-semibold text-[#244B68]">' + esc(item.label) + '</span><span class="block text-[13px] text-[#526477] truncate">' + esc(item.query) + '</span></span>' + icon('arrow-right', 'h-4 w-4 text-[#244B68] shrink-0') + '</button>';
          }).join('') + '</div></div>'
        : '') +
      '</div>' +
      '<form data-form="assistant" class="border-t border-[#DCE4EB] bg-[#F3F6F8] p-4 flex items-center gap-2">' +
      '<label for="assistant-input" class="sr-only">Enter material name, alloy grade, application, or welding requirement</label>' +
      '<input id="assistant-input" type="text" data-input="assistantInput" value="' + esc(state.assistantInput) + '" placeholder="e.g., Alloy 625, titanium exhaust, vacuum brazing..." class="flex-1 rounded-md border border-[#DCE4EB] bg-white px-3.5 py-2.5 text-[14px] text-[#10243A] placeholder:text-[#7A8B9C] focus:border-[#244B68] focus:outline-none" />' +
      '<button type="submit" id="assistant-send-btn" class="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md bg-[#F28C28] text-[#0B1929] transition-colors hover:bg-[#DC7716] hover:text-white disabled:opacity-45" aria-label="Send query"' + (state.assistantInput.trim() ? '' : ' disabled') + '>' + icon('send', 'h-4 w-4') + '</button></form>' +
      '</aside></div>'
    );
  }

  function renderDocModal() {
    if (!state.activeDocId) return '';
    const doc = TECHNICAL_DOCS.find(function (d) { return d.id === state.activeDocId; });
    if (!doc) return '';
    return (
      '<div class="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="doc-preview-title">' +
      '<div class="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">' +
      '<div class="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-4 text-white"><div class="flex items-start gap-3">' + icon('file-text', 'h-5 w-5 text-[#F28C28] shrink-0 mt-0.5') +
      '<div><p class="font-mono text-[12px] text-slate-300 tabular-nums">' + esc(doc.code) + ' · ' + esc(doc.type) + '</p><h2 id="doc-preview-title" class="text-[18px] font-semibold leading-snug">' + esc(doc.title) + '</h2></div></div>' +
      '<button type="button" data-action="close-doc" class="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Close document preview">' + icon('x', 'h-5 w-5') + '</button></div>' +
      '<div class="flex-1 overflow-y-auto p-6 space-y-5">' +
      '<div class="flex items-start gap-3 rounded-md border border-[#F28C28]/40 bg-[#FFF2E5] p-4 text-[13px] text-[#7A3F06]">' + icon('triangle-alert', 'h-4 w-4 shrink-0 mt-0.5 text-[#C8660C]') + '<p class="leading-relaxed">' + esc(doc.demoNotice) + '</p></div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-[#DCE4EB] py-4 text-[13px]">' +
      '<div><p class="text-[#526477] text-[12px]">Category</p><p class="font-semibold text-[#10243A]">' + esc(doc.categoryLabel) + '</p></div>' +
      '<div><p class="text-[#526477] text-[12px]">Last Reviewed</p><p class="font-semibold text-[#10243A]">' + esc(doc.updatedDate) + '</p></div>' +
      '<div><p class="text-[#526477] text-[12px]">Format</p><p class="font-semibold text-[#10243A]">' + esc(doc.format) + '</p></div></div>' +
      '<div><h3 class="text-[15px] font-semibold text-[#10243A] mb-2">Document Summary</h3><p class="text-[14px] leading-relaxed text-[#526477]">' + esc(doc.summary) + '</p></div>' +
      '<div><h3 class="text-[15px] font-semibold text-[#10243A] mb-2">Contents &amp; Notes</h3><ul class="space-y-2 text-[14px] text-[#526477]">' +
      doc.highlights.map(function (h) { return '<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true"></span><span>' + esc(h) + '</span></li>'; }).join('') + '</ul></div></div>' +
      '<div class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-4">' +
      '<button type="button" data-action="close-doc" class="rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#10243A] hover:bg-slate-50">Close Preview</button>' +
      '<button type="button" data-action="download-doc" data-doc-id="' + esc(doc.id) + '" class="inline-flex items-center justify-center gap-2 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1B3B52]">' + icon('download', 'h-4 w-4') + 'Download Demo File (.txt)</button></div></div></div>'
    );
  }

  function renderArticleModal() {
    if (!state.activeArticleId) return '';
    const a = TECHNICAL_ARTICLES.find(function (x) { return x.id === state.activeArticleId; });
    if (!a) return '';
    return (
      '<div class="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="article-modal-title">' +
      '<div class="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">' +
      '<div class="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-5 text-white"><div class="flex items-start gap-3">' + icon('book-open', 'h-5 w-5 text-[#F28C28] shrink-0 mt-1') +
      '<div><p class="text-[12px] text-slate-300">' + esc(a.category) + ' · ' + esc(a.published) + ' · ' + esc(a.readTime) + '</p><h2 id="article-modal-title" class="mt-1 font-display text-[20px] sm:text-[22px] font-bold leading-snug">' + esc(a.title) + '</h2></div></div>' +
      '<button type="button" data-action="close-article" class="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Close article">' + icon('x', 'h-5 w-5') + '</button></div>' +
      '<article class="flex-1 overflow-y-auto px-6 py-6 space-y-6">' +
      '<p class="text-[15.5px] leading-relaxed text-[#526477]">' + esc(a.excerpt) + '</p>' +
      '<div class="rounded-md border border-[#DCE4EB] bg-[#F3F6F8] p-5"><h3 class="text-[14px] font-semibold text-[#10243A] mb-2.5">Key Engineering Takeaways</h3><ul class="space-y-2 text-[14px] text-[#526477]">' +
      a.keyTakeaways.map(function (pt) { return '<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 rounded-full bg-[#F28C28] shrink-0" aria-hidden="true"></span><span>' + esc(pt) + '</span></li>'; }).join('') + '</ul></div>' +
      a.sections.map(function (s) { return '<section><h3 class="text-[18px] font-bold text-[#10243A] mb-2">' + esc(s.heading) + '</h3><p class="text-[14.5px] leading-relaxed text-[#526477]">' + esc(s.body) + '</p></section>'; }).join('') +
      '<p class="pt-4 border-t border-[#DCE4EB] text-[12px] text-[#526477]">Illustrative educational content prepared by Orion Fx for the WeldTool 2.0 redesign concept. Verify all engineering parameters against official governing codes and qualified Welding Procedure Specifications.</p></article>' +
      '<div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-4">' +
      '<button type="button" data-action="close-article" class="rounded-md border border-[#DCE4EB] bg-white px-4 py-2 text-[13px] font-medium text-[#10243A] hover:bg-slate-50">Close Guide</button>' +
      '<button type="button" data-action="nav" data-route="products" data-param="category:' + esc(a.relatedCategoryId) + '" class="inline-flex items-center gap-1.5 rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#10243A]">Browse Related Alloys ' + icon('arrow-right', 'h-3.5 w-3.5') + '</button></div></div></div>'
    );
  }

  function renderPolicyModal() {
    if (!state.activePolicyId) return '';
    const policy = POLICIES.find(function (p) { return p.id === state.activePolicyId; });
    if (!policy) return '';
    return (
      '<div class="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/70 p-4 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="policy-modal-title">' +
      '<div class="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl">' +
      '<div class="flex items-start justify-between gap-4 bg-[#10243A] px-6 py-4 text-white"><div class="flex items-start gap-3">' + icon('shield-check', 'h-5 w-5 text-[#F28C28] shrink-0 mt-0.5') +
      '<div><p class="text-[11.5px] text-slate-300">Demo Policy · Concept Redesign</p><h2 id="policy-modal-title" class="text-[18px] font-semibold leading-snug">' + esc(policy.label) + '</h2></div></div>' +
      '<button type="button" data-action="close-policy" class="rounded-md p-1.5 text-slate-300 hover:bg-white/10 hover:text-white" aria-label="Close policy dialog">' + icon('x', 'h-5 w-5') + '</button></div>' +
      '<div class="flex-1 overflow-y-auto px-6 py-5 space-y-5"><p class="text-[14.5px] leading-relaxed text-[#526477]">' + esc(policy.summary) + '</p>' +
      policy.sections.map(function (s) { return '<div class="space-y-1.5"><h3 class="text-[15px] font-semibold text-[#10243A]">' + esc(s.heading) + '</h3><p class="text-[14px] leading-relaxed text-[#526477]">' + esc(s.body) + '</p></div>'; }).join('') + '</div>' +
      '<div class="border-t border-[#DCE4EB] bg-[#F3F6F8] px-6 py-3.5 flex justify-end"><button type="button" data-action="close-policy" class="rounded-md bg-[#244B68] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#10243A]">Close</button></div></div></div>'
    );
  }

  function renderFloatingControls() {
    const show = state.showScrollTop;
    return (
      '<div class="fixed bottom-5 right-5 z-30 hidden sm:flex flex-col items-end gap-2.5">' +
      (state.compareIds.length > 0 ? '<button type="button" data-action="open-compare" class="inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg transition-colors hover:bg-[#10243A] tabular-nums">' + icon('git-compare-arrows', 'h-4 w-4 text-[#F28C28]') + 'Compare (' + state.compareIds.length + ')</button>' : '') +
      '<div class="flex items-center gap-2.5">' +
      '<button id="go-top-btn" type="button" data-action="go-top" aria-hidden="' + (!show) + '" tabindex="' + (show ? 0 : -1) + '" class="group inline-flex items-center gap-2 rounded-md bg-[#244B68] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg border border-white/15 transition-all duration-300 ease-out hover:bg-[#F28C28] hover:text-[#0B1929] whitespace-nowrap ' + (show ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95 pointer-events-none') + '" aria-label="Go to top">' + icon('arrow-up', 'h-4 w-4 text-[#F28C28] transition-colors group-hover:text-[#0B1929]') + 'Go to Top</button>' +
      '<button type="button" data-action="open-assistant" class="inline-flex items-center gap-2 rounded-md bg-[#10243A] px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg border border-white/15 transition-colors hover:bg-[#244B68] whitespace-nowrap" aria-label="Open AI Welding Material Assistant demo">' + icon('bot', 'h-4 w-4 text-[#F28C28]') + 'Material Assistant</button>' +
      '</div></div>'
    );
  }

  function renderToast() {
    if (!state.toast) return '';
    return (
      '<div id="wt-toast" role="status" aria-live="polite" class="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-md bg-[#10243A] px-4 py-2.5 text-[13px] font-medium text-white shadow-lg">' +
      icon('check', 'h-4 w-4 text-[#F28C28]') + esc(state.toast) + '</div>'
    );
  }

  /* -------------------- Render & State Actions -------------------- */
  function render() {
    const root = document.getElementById('root');
    if (!root) return;

    let mainHtml = '';
    if (state.route === 'home') mainHtml = renderHomePage();
    else if (state.route === 'products') mainHtml = renderProductsPage();
    else if (state.route === 'categories') mainHtml = renderCategoriesPage();
    else if (state.route === 'line-card') mainHtml = renderLineCardPage();
    else if (state.route === 'product') mainHtml = renderProductDetailPage();
    else if (state.route === 'industries') mainHtml = renderIndustriesPage();
    else if (state.route === 'resources') mainHtml = renderResourcesPage();
    else if (state.route === 'quote') mainHtml = renderQuotePage();
    else if (state.route === 'about') mainHtml = renderAboutPage();
    else if (state.route === 'contact') mainHtml = renderContactPage();

    root.innerHTML =
      '<div class="flex min-h-screen flex-col bg-white text-[#10243A]">' +
      '<div id="header-host">' + renderHeader() + '</div>' +
      '<main class="flex-1">' + mainHtml + '</main>' +
      renderFooter() +
      renderFloatingControls() +
      '<div id="toast-host">' + renderToast() + '</div>' +
      renderQuoteDrawer() +
      renderCompareDrawer() +
      renderMaterialAssistant() +
      renderDocModal() +
      renderArticleModal() +
      renderPolicyModal() +
      '</div>';

    // Keep assistant chat scrolled to bottom when open
    const scrollBox = document.getElementById('assistant-scroll');
    if (scrollBox && state.assistantMessages.length > 1) {
      scrollBox.scrollTop = scrollBox.scrollHeight;
    }
  }

  function refreshHeaderOnly() {
    const host = document.getElementById('header-host');
    if (host) host.innerHTML = renderHeader();
  }

  function showToast(msg) {
    state.toast = msg;
    const host = document.getElementById('toast-host');
    if (host) host.innerHTML = renderToast();
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      state.toast = null;
      const h = document.getElementById('toast-host');
      if (h) h.innerHTML = '';
    }, 2400);
  }

  function navigate(nextRoute, param) {
    state.route = nextRoute;
    state.routeParam = param || undefined;
    state.mobileMenuOpen = false;
    state.activeArticleId = null;
    state.searchDropdowns.home.open = false;
    state.searchDropdowns.cat.open = false;

    if (nextRoute === 'products') {
      state.prodSpec = 'ALL';
      if (param && param.indexOf('q:') === 0) {
        state.prodQuery = param.slice(2);
        state.prodCategory = 'all';
        state.prodSort = 'relevance';
      } else if (param && param.indexOf('category:') === 0) {
        state.prodQuery = '';
        state.prodCategory = param.slice(9);
        state.prodSort = 'featured';
      } else if (param && param.indexOf('catq:') === 0) {
        const parts = param.slice(5).split('|');
        state.prodCategory = parts[0] || 'all';
        state.prodQuery = parts.slice(1).join('|');
        state.prodSort = state.prodQuery ? 'relevance' : 'featured';
      } else {
        state.prodQuery = '';
        state.prodCategory = 'all';
        state.prodSort = 'featured';
      }
    } else if (nextRoute === 'industries') {
      if (param && INDUSTRIES.some(function (i) { return i.id === param; })) {
        state.selectedIndustryId = param;
      }
    } else if (nextRoute === 'resources') {
      if (param === 'tab:articles') state.resTab = 'articles';
      else if (param === 'tab:faq') state.resTab = 'faq';
      else state.resTab = 'docs';
    } else if (nextRoute === 'home') {
      state.homeActiveSection = 'home';
    }

    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function viewProduct(productId) {
    const prod = PRODUCTS.find(function (p) { return p.id === productId; });
    if (!prod) return;
    state.selectedProductId = prod.id;
    state.pdpDiameter = prod.diameters[0] || 'Custom';
    state.pdpForm = prod.forms[0] || 'Spool Wire';
    state.pdpQty = 25;
    state.pdpUnit = 'lbs';
    state.pdpTab = 'overview';
    state.pdpJustAdded = false;
    state.compareOpen = false;
    state.assistantOpen = false;
    state.searchDropdowns.home.open = false;
    state.searchDropdowns.cat.open = false;
    state.route = 'product';
    state.routeParam = prod.slug;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addConfiguredQuote(product, diameter, form, qty, unit) {
    const idx = state.quoteItems.findIndex(function (i) {
      return i.productId === product.id && i.diameter === diameter && i.form === form;
    });
    if (idx >= 0) {
      state.quoteItems[idx].quantity += qty;
    } else {
      state.quoteItems.push({
        productId: product.id,
        code: product.code,
        name: product.name,
        categoryLabel: product.categoryLabel,
        specification: product.specification,
        diameter: diameter,
        form: form,
        quantity: qty,
        unit: unit,
      });
    }
    writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
    showToast('Added ' + product.code + ' to Quotation List');
  }

  function toggleCompare(productId) {
    const prod = PRODUCTS.find(function (p) { return p.id === productId; });
    const idx = state.compareIds.indexOf(productId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
      showToast('Removed ' + (prod ? prod.code : 'item') + ' from comparison');
    } else if (state.compareIds.length >= 4) {
      showToast('Maximum 4 alloys can be compared at once');
      return;
    } else {
      state.compareIds.push(productId);
      showToast('Added ' + (prod ? prod.code : 'item') + ' to comparison');
    }
    writeStorage(COMPARE_STORAGE_KEY, state.compareIds);
    render();
  }

  function runAssistantQuery(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed) return;
    const res = buildAssistantResponse(trimmed);
    state.assistantMessages.push({ id: 'u-' + Date.now(), role: 'user', text: trimmed });
    state.assistantMessages.push({ id: 'a-' + (Date.now() + 1), role: 'assistant', text: res.reply, matches: res.matches });
    state.assistantInput = '';
    render();
  }

  function openAssistant(prefill) {
    state.assistantOpen = true;
    state.mobileMenuOpen = false;
    state.searchDropdowns.home.open = false;
    state.searchDropdowns.cat.open = false;
    if (prefill && String(prefill).trim()) {
      runAssistantQuery(prefill);
    } else {
      render();
    }
  }

  function updateSearchDropdown(scope) {
    const ddHost = document.getElementById('search-dd-' + scope);
    if (ddHost) ddHost.innerHTML = renderSearchDropdownInner(scope);
    const val = scope === 'home' ? state.heroQuery : state.prodQuery;
    const clearBtn = document.querySelector('[data-action="clear-search"][data-scope="' + scope + '"]');
    if (clearBtn) clearBtn.classList.toggle('hidden', !val.trim());
  }

  /* -------------------- Global Scroll-Spy -------------------- */
  const SCROLL_SECTIONS = [
    { id: 'section-home', nav: 'home' },
    { id: 'section-categories', nav: 'categories' },
    { id: 'section-shop', nav: 'products' },
    { id: 'section-industries', nav: 'line-card' },
    { id: 'section-about', nav: 'about' },
    { id: 'section-datasheets', nav: 'resources' },
    { id: 'section-contact', nav: 'contact' },
  ];

  function handleScroll() {
    const y = window.scrollY;
    const nextShow = y > 180;
    if (nextShow !== state.showScrollTop) {
      state.showScrollTop = nextShow;
      const btn = document.getElementById('go-top-btn');
      if (btn) {
        btn.setAttribute('aria-hidden', String(!nextShow));
        btn.setAttribute('tabindex', nextShow ? '0' : '-1');
        btn.classList.toggle('opacity-100', nextShow);
        btn.classList.toggle('translate-y-0', nextShow);
        btn.classList.toggle('scale-100', nextShow);
        btn.classList.toggle('opacity-0', !nextShow);
        btn.classList.toggle('translate-y-2', !nextShow);
        btn.classList.toggle('scale-95', !nextShow);
        btn.classList.toggle('pointer-events-none', !nextShow);
      }
    }

    if (state.route !== 'home') return;

    const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
    let matched = 'home';
    if (nearBottom) {
      matched = 'contact';
    } else {
      const marker = y + 160;
      for (let i = 0; i < SCROLL_SECTIONS.length; i++) {
        const el = document.getElementById(SCROLL_SECTIONS[i].id);
        if (el && el.offsetTop <= marker) matched = SCROLL_SECTIONS[i].nav;
      }
    }
    if (matched !== state.homeActiveSection) {
      state.homeActiveSection = matched;
      refreshHeaderOnly();
    }
  }

  /* -------------------- Delegated Event Listeners -------------------- */
  document.addEventListener('error', function (e) {
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.dataset && img.dataset.alloyImg === '1') {
      const alt = img.getAttribute('alt') || 'Alloy image';
      const fallback = document.createElement('div');
      fallback.className = 'relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#10243A] via-[#1B3A57] to-[#244B68] text-white/85 p-4 text-center';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', alt);
      fallback.innerHTML = icon('layers', 'h-8 w-8 text-[#F28C28] mb-2') + '<span class="text-xs font-medium line-clamp-2">' + esc(alt) + '</span>';
      img.replaceWith(fallback);
    }
  }, true);

  document.addEventListener('click', function (e) {
    // Close search dropdowns on click outside
    ['home', 'cat'].forEach(function (scope) {
      if (!state.searchDropdowns[scope].open) return;
      const wrap = document.querySelector('[data-search-wrapper="' + scope + '"]');
      if (wrap && !wrap.contains(e.target)) {
        state.searchDropdowns[scope].open = false;
        state.searchDropdowns[scope].activeIndex = -1;
        updateSearchDropdown(scope);
      }
    });

    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'nav') {
      navigate(target.dataset.route, target.dataset.param || undefined);
    } else if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
    } else if (action === 'go-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'view-product') {
      viewProduct(target.dataset.productId);
    } else if (action === 'quick-quote') {
      const p = PRODUCTS.find(function (x) { return x.id === target.dataset.productId; });
      if (p) {
        addConfiguredQuote(p, p.diameters[0] || 'Custom', p.forms[0] || 'Spool Wire', 25, 'lbs');
        render();
      }
    } else if (action === 'toggle-compare') {
      toggleCompare(target.dataset.productId);
    } else if (action === 'open-compare') {
      state.compareOpen = true;
      state.mobileMenuOpen = false;
      render();
    } else if (action === 'close-compare') {
      state.compareOpen = false;
      render();
    } else if (action === 'compare-clear') {
      state.compareIds = [];
      writeStorage(COMPARE_STORAGE_KEY, state.compareIds);
      render();
    } else if (action === 'compare-remove') {
      state.compareIds = state.compareIds.filter(function (id) { return id !== target.dataset.productId; });
      writeStorage(COMPARE_STORAGE_KEY, state.compareIds);
      render();
    } else if (action === 'compare-add-selected') {
      const avail = PRODUCTS.filter(function (p) { return state.compareIds.indexOf(p.id) === -1; });
      const id = state.compareAddSelectId || (avail[0] ? avail[0].id : '');
      if (id && state.compareIds.length < 4 && state.compareIds.indexOf(id) === -1) {
        state.compareIds.push(id);
        state.compareAddSelectId = '';
        writeStorage(COMPARE_STORAGE_KEY, state.compareIds);
        render();
      }
    } else if (action === 'open-quote-drawer') {
      state.quoteDrawerOpen = true;
      render();
    } else if (action === 'close-quote-drawer') {
      state.quoteDrawerOpen = false;
      render();
    } else if (action === 'drawer-browse') {
      state.quoteDrawerOpen = false;
      navigate('products');
    } else if (action === 'drawer-proceed') {
      state.quoteDrawerOpen = false;
      navigate('quote');
    } else if (action === 'drawer-clear') {
      state.quoteItems = [];
      writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      render();
    } else if (action === 'drawer-remove') {
      const idx = Number(target.dataset.idx);
      state.quoteItems.splice(idx, 1);
      writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      render();
    } else if (action === 'drawer-qty') {
      const idx = Number(target.dataset.idx);
      const delta = Number(target.dataset.delta);
      if (state.quoteItems[idx]) {
        state.quoteItems[idx].quantity = Math.max(1, state.quoteItems[idx].quantity + delta);
        writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
        render();
      }
    } else if (action === 'open-assistant') {
      openAssistant(undefined);
    } else if (action === 'ask-assistant-query') {
      openAssistant(target.dataset.query || undefined);
    } else if (action === 'close-assistant') {
      state.assistantOpen = false;
      render();
    } else if (action === 'assistant-reset') {
      state.assistantMessages = [WELCOME_MESSAGE];
      state.assistantInput = '';
      render();
    } else if (action === 'assistant-prompt') {
      runAssistantQuery(target.dataset.query);
    } else if (action === 'open-doc') {
      state.activeDocId = target.dataset.docId;
      render();
    } else if (action === 'close-doc') {
      state.activeDocId = null;
      render();
    } else if (action === 'download-doc') {
      const doc = TECHNICAL_DOCS.find(function (d) { return d.id === target.dataset.docId; });
      if (doc) {
        const text = [
          '====================================================================',
          'WELDTOOL 2.0 — CONCEPT REDESIGN DEMONSTRATION DOCUMENT',
          'Prepared by Orion Fx (Not an official WeldTool Technologies release)',
          '====================================================================',
          '',
          'Title:       ' + doc.title,
          'Demo Code:   ' + doc.code,
          'Type:        ' + doc.type,
          'Category:    ' + doc.categoryLabel,
          'Updated:     ' + doc.updatedDate,
          '',
          'NOTICE:',
          doc.demoNotice,
          '',
          'SUMMARY:',
          doc.summary,
          '',
          'DOCUMENT HIGHLIGHTS:',
        ].concat(doc.highlights.map(function (h) { return '- ' + h; })).concat([
          '',
          '====================================================================',
          'Replace this demonstration text file with verified OEM PDF documents',
          'prior to production launch.',
          '====================================================================',
        ]).join('\n');
        downloadTextFile(doc.code + '.txt', text);
      }
    } else if (action === 'open-article') {
      state.activeArticleId = target.dataset.articleId;
      render();
    } else if (action === 'close-article') {
      state.activeArticleId = null;
      render();
    } else if (action === 'open-policy') {
      state.activePolicyId = target.dataset.policyId;
      render();
    } else if (action === 'close-policy') {
      state.activePolicyId = null;
      render();
    } else if (action === 'print-page') {
      window.print();
    } else if (action === 'download-line-card') {
      const lines = [
        '========================================================================',
        'WELDTOOL 2.0 — SPECIALTY WELDING ALLOY LINE CARD (DEMO)',
        'Concept Redesign Demonstration – Prepared by Orion Fx',
        'Illustrative reference summary only — not live inventory or official cert.',
        '========================================================================',
        '',
      ];
      ALLOY_CATEGORIES.forEach(function (cat) {
        lines.push('[' + cat.name.toUpperCase() + ']');
        lines.push('Specs: ' + cat.commonSpecs.join(', '));
        lines.push('Applications: ' + cat.primaryApplications);
        PRODUCTS.filter(function (p) { return p.category === cat.id; }).forEach(function (p) {
          lines.push('  - ' + p.code + ' | ' + p.name + ' | ' + p.specification + ' | Forms: ' + p.forms.join(', '));
        });
        lines.push('');
      });
      downloadTextFile('WeldTool-2.0-Demo-Line-Card.txt', lines.join('\n'));
    } else if (action === 'clear-search') {
      const scope = target.dataset.scope;
      if (scope === 'home') {
        state.heroQuery = '';
        state.searchDropdowns.home.activeIndex = -1;
        const el = document.getElementById('home-product-search');
        if (el) { el.value = ''; el.focus(); }
        updateSearchDropdown('home');
      } else {
        state.prodQuery = '';
        state.searchDropdowns.cat.activeIndex = -1;
        const el = document.getElementById('catalogue-search');
        if (el) { el.value = ''; el.focus(); }
        updateSearchDropdown('cat');
        const resHost = document.getElementById('products-results');
        if (resHost) resHost.innerHTML = renderProductsResultsInner();
      }
    } else if (action === 'reset-search') {
      const scope = target.dataset.scope;
      if (scope === 'home') {
        state.heroQuery = '';
        state.heroCategory = 'all';
        render();
      } else {
        state.prodQuery = '';
        state.prodCategory = 'all';
        render();
      }
    } else if (action === 'pick-search-term') {
      const scope = target.dataset.scope;
      const term = target.dataset.term;
      if (scope === 'home') {
        state.heroQuery = term;
        state.heroCategory = 'all';
        const el = document.getElementById('home-product-search');
        if (el) el.value = term;
        updateSearchDropdown('home');
      } else {
        state.prodQuery = term;
        state.prodCategory = 'all';
        state.prodSort = 'relevance';
        state.searchDropdowns.cat.open = false;
        render();
      }
    } else if (action === 'pick-search-cat') {
      const scope = target.dataset.scope;
      const cat = target.dataset.cat;
      state.searchDropdowns[scope].open = false;
      if (scope === 'home') {
        const q = state.heroQuery.trim();
        navigate('products', q ? 'catq:' + cat + '|' + q : 'category:' + cat);
      } else {
        state.prodCategory = cat;
        render();
      }
    } else if (action === 'pick-search-spec') {
      const scope = target.dataset.scope;
      const spec = target.dataset.term;
      state.searchDropdowns[scope].open = false;
      if (scope === 'home') {
        navigate('products', 'q:' + spec);
      } else {
        state.prodQuery = spec;
        state.prodCategory = 'all';
        state.prodSort = 'relevance';
        render();
      }
    } else if (action === 'set-prod-cat') {
      state.prodCategory = target.dataset.cat;
      render();
    } else if (action === 'set-prod-view') {
      state.prodView = target.dataset.view;
      render();
    } else if (action === 'reset-prod-filters') {
      state.prodQuery = '';
      state.prodCategory = 'all';
      state.prodSpec = 'ALL';
      state.prodSort = 'featured';
      render();
    } else if (action === 'pick-prod-sample') {
      state.prodQuery = target.dataset.term;
      state.prodCategory = 'all';
      state.prodSpec = 'ALL';
      state.prodSort = 'relevance';
      render();
    } else if (action === 'pdp-form') {
      state.pdpForm = target.dataset.value;
      render();
    } else if (action === 'pdp-dia') {
      state.pdpDiameter = target.dataset.value;
      render();
    } else if (action === 'pdp-qty-step') {
      state.pdpQty = Math.max(1, state.pdpQty + Number(target.dataset.delta));
      const inp = document.getElementById('pdp-qty');
      if (inp) inp.value = String(state.pdpQty);
    } else if (action === 'pdp-tab') {
      state.pdpTab = target.dataset.tab;
      render();
    } else if (action === 'pdp-add-quote') {
      const prod = PRODUCTS.find(function (p) { return p.id === state.selectedProductId; }) || PRODUCTS[0];
      addConfiguredQuote(prod, state.pdpDiameter || prod.diameters[0] || 'Custom', state.pdpForm || prod.forms[0] || 'Spool Wire', state.pdpQty, state.pdpUnit);
      state.pdpJustAdded = true;
      render();
      setTimeout(function () {
        state.pdpJustAdded = false;
        if (state.route === 'product') render();
      }, 1800);
    } else if (action === 'select-industry') {
      state.selectedIndustryId = target.dataset.id;
      render();
    } else if (action === 'set-res-tab') {
      state.resTab = target.dataset.tab;
      render();
    } else if (action === 'set-doc-type') {
      state.resDocType = target.dataset.type;
      const body = document.getElementById('resources-body');
      if (body) body.innerHTML = renderResourcesBodyInner();
    } else if (action === 'toggle-faq') {
      const idx = Number(target.dataset.idx);
      state.resOpenFaq = state.resOpenFaq === idx ? null : idx;
      const body = document.getElementById('resources-body');
      if (body) body.innerHTML = renderResourcesBodyInner();
    } else if (action === 'rfq-add-selected') {
      const prod = PRODUCTS.find(function (p) { return p.id === state.rfqSelectedProductId; }) || PRODUCTS[0];
      addConfiguredQuote(prod, prod.diameters[0] || 'Custom', prod.forms[0] || 'Spool Wire', 25, 'lbs');
      render();
    } else if (action === 'rfq-remove-item') {
      state.quoteItems.splice(Number(target.dataset.idx), 1);
      writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      render();
    } else if (action === 'rfq-new') {
      state.rfqReceipt = null;
      state.rfqErrors = {};
      render();
    } else if (action === 'contact-reset') {
      state.cRefNumber = null;
      state.cMessage = '';
      render();
    }
  });

  document.addEventListener('focusin', function (e) {
    const scope = e.target && e.target.dataset && e.target.dataset.searchInput;
    if (scope) {
      state.searchDropdowns[scope].open = true;
      updateSearchDropdown(scope);
    }
  });

  document.addEventListener('input', function (e) {
    const el = e.target;
    if (!el || !el.dataset) return;

    if (el.dataset.searchInput) {
      const scope = el.dataset.searchInput;
      if (scope === 'home') {
        state.heroQuery = el.value;
      } else {
        state.prodQuery = el.value;
        if (el.value.trim()) state.prodSort = 'relevance';
        const resHost = document.getElementById('products-results');
        if (resHost) resHost.innerHTML = renderProductsResultsInner();
      }
      state.searchDropdowns[scope].open = true;
      state.searchDropdowns[scope].activeIndex = -1;
      updateSearchDropdown(scope);
    } else if (el.dataset.input === 'home-doc-search') {
      state.homeDocSearch = el.value;
      const host = document.getElementById('home-docs-list');
      if (host) host.innerHTML = renderHomeDocsList();
    } else if (el.dataset.input === 'res-search') {
      state.resSearch = el.value;
      const host = document.getElementById('resources-body');
      if (host) host.innerHTML = renderResourcesBodyInner();
    } else if (el.dataset.input === 'pdp-qty') {
      state.pdpQty = Math.max(1, Number(el.value) || 1);
    } else if (el.dataset.input === 'assistantInput') {
      state.assistantInput = el.value;
      const btn = document.getElementById('assistant-send-btn');
      if (btn) btn.disabled = !el.value.trim();
    } else if (el.dataset.input && Object.prototype.hasOwnProperty.call(state, el.dataset.input)) {
      state[el.dataset.input] = el.value;
    } else if (el.dataset.rfqField === 'quantity') {
      const idx = Number(el.dataset.idx);
      if (state.quoteItems[idx]) {
        state.quoteItems[idx].quantity = Math.max(1, Number(el.value) || 1);
        writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      }
    }
  });

  document.addEventListener('change', function (e) {
    const el = e.target;
    if (!el || !el.dataset) return;
    if (el.dataset.searchCat) {
      const scope = el.dataset.searchCat;
      if (scope === 'home') state.heroCategory = el.value;
      else {
        state.prodCategory = el.value;
        const resHost = document.getElementById('products-results');
        if (resHost) resHost.innerHTML = renderProductsResultsInner();
      }
      state.searchDropdowns[scope].activeIndex = -1;
      updateSearchDropdown(scope);
    } else if (el.dataset.change === 'prod-spec') {
      state.prodSpec = el.value;
      const resHost = document.getElementById('products-results');
      if (resHost) resHost.innerHTML = renderProductsResultsInner();
    } else if (el.dataset.change === 'prod-sort') {
      state.prodSort = el.value;
      const resHost = document.getElementById('products-results');
      if (resHost) resHost.innerHTML = renderProductsResultsInner();
    } else if (el.dataset.change === 'pdp-unit') {
      state.pdpUnit = el.value;
    } else if (el.dataset.change === 'compare-diffs') {
      state.compareHighlightDiffs = el.checked;
      render();
    } else if (el.dataset.change === 'compare-add-select') {
      state.compareAddSelectId = el.value;
    } else if (el.dataset.change === 'rfq-product-select') {
      state.rfqSelectedProductId = el.value;
    } else if (el.dataset.change === 'rfqIndustry') {
      state.rfqIndustry = el.value;
    } else if (el.dataset.change === 'rfqUrgency') {
      state.rfqUrgency = el.value;
    } else if (el.dataset.change === 'cTopic') {
      state.cTopic = el.value;
    } else if (el.dataset.rfqField) {
      const idx = Number(el.dataset.idx);
      const field = el.dataset.rfqField;
      if (state.quoteItems[idx]) {
        state.quoteItems[idx][field] = field === 'quantity' ? Math.max(1, Number(el.value) || 1) : el.value;
        writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.activePolicyId) { state.activePolicyId = null; render(); return; }
      if (state.activeDocId) { state.activeDocId = null; render(); return; }
      if (state.activeArticleId) { state.activeArticleId = null; render(); return; }
      if (state.compareOpen) { state.compareOpen = false; render(); return; }
      if (state.quoteDrawerOpen) { state.quoteDrawerOpen = false; render(); return; }
      if (state.assistantOpen) { state.assistantOpen = false; render(); return; }
    }
    const el = e.target;
    const scope = el && el.dataset && el.dataset.searchInput;
    if (!scope) return;
    const val = scope === 'home' ? state.heroQuery : state.prodQuery;
    const cat = scope === 'home' ? state.heroCategory : state.prodCategory;
    const suggestions = getAutocompleteSuggestions(val, cat);
    const count = suggestions.products.length;
    const dd = state.searchDropdowns[scope];
    if (e.key === 'Escape') {
      dd.open = false; dd.activeIndex = -1; updateSearchDropdown(scope);
    } else if (!dd.open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      dd.open = true; updateSearchDropdown(scope);
    } else if (e.key === 'ArrowDown' && count > 0) {
      e.preventDefault(); dd.activeIndex = (dd.activeIndex + 1) % count; updateSearchDropdown(scope);
    } else if (e.key === 'ArrowUp' && count > 0) {
      e.preventDefault(); dd.activeIndex = dd.activeIndex <= 0 ? count - 1 : dd.activeIndex - 1; updateSearchDropdown(scope);
    } else if (e.key === 'Enter' && dd.open && dd.activeIndex >= 0 && suggestions.products[dd.activeIndex]) {
      e.preventDefault();
      dd.open = false;
      viewProduct(suggestions.products[dd.activeIndex].product.id);
    }
  });

  document.addEventListener('submit', function (e) {
    const form = e.target;
    if (!form || !form.dataset) return;
    if (form.dataset.searchForm) {
      e.preventDefault();
      const scope = form.dataset.searchForm;
      state.searchDropdowns[scope].open = false;
      if (scope === 'home') {
        const q = state.heroQuery.trim();
        const cat = state.heroCategory;
        if (cat !== 'all' && q) navigate('products', 'catq:' + cat + '|' + q);
        else if (cat !== 'all') navigate('products', 'category:' + cat);
        else if (q) navigate('products', 'q:' + q);
        else navigate('products');
      } else {
        if (state.prodQuery.trim()) state.prodSort = 'relevance';
        render();
      }
    } else if (form.dataset.form === 'assistant') {
      e.preventDefault();
      runAssistantQuery(state.assistantInput);
    } else if (form.dataset.form === 'rfq') {
      e.preventDefault();
      const errs = {};
      if (!state.rfqCompany.trim()) errs.company = 'Please enter your company name.';
      if (!state.rfqName.trim()) errs.contactName = 'Please enter your name.';
      if (!state.rfqEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.rfqEmail.trim())) {
        errs.email = 'Please enter a valid work email address.';
      }
      if (!state.rfqPhone.trim() || state.rfqPhone.replace(/\D/g, '').length < 7) {
        errs.phone = 'Please enter a valid phone number.';
      }
      if (state.quoteItems.length === 0 && !state.rfqNotes.trim()) {
        errs.items = 'Add at least one product line item or describe your material requirements in the technical notes.';
      }
      state.rfqErrors = errs;
      if (Object.keys(errs).length > 0) { render(); return; }
      state.rfqReceipt = {
        reference: 'WT-DEMO-' + Math.floor(100000 + Math.random() * 900000),
        submittedAt: new Date().toLocaleString(),
        company: state.rfqCompany.trim(),
        contactName: state.rfqName.trim(),
        email: state.rfqEmail.trim(),
        phone: state.rfqPhone.trim(),
        country: state.rfqCountry.trim(),
        industry: state.rfqIndustry,
        urgency: state.rfqUrgency,
        notes: state.rfqNotes.trim(),
        items: state.quoteItems.slice(),
      };
      state.quoteItems = [];
      writeStorage(QUOTE_STORAGE_KEY, state.quoteItems);
      render();
      showToast('Demo quote reference generated');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (form.dataset.form === 'contact') {
      e.preventDefault();
      const errs = {};
      if (!state.cName.trim()) errs.name = 'Please enter your name.';
      if (!state.cEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.cEmail.trim())) {
        errs.email = 'Please enter a valid email address.';
      }
      if (!state.cMessage.trim() || state.cMessage.trim().length < 10) {
        errs.message = 'Please enter at least 10 characters describing your enquiry.';
      }
      state.cErrors = errs;
      if (Object.keys(errs).length > 0) { render(); return; }
      state.cRefNumber = 'WT-INQ-' + Math.floor(100000 + Math.random() * 900000);
      render();
    }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  render();
  handleScroll();
})();
