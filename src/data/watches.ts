import watchHeroImg from '../assets/kronos-watch.png';

export type WatchId =
  | 'chrono-zero'
  | 'eclipse-tourbillon'
  | 'nocturne'
  | 'aether-skeleton'
  | 'vanguard-gmt'
  | 'obsidian-monopusher';

export type WatchCategory = 'Tourbillon' | 'Chronograph' | 'Skeleton';
export type MaterialFilter = 'Titanium' | 'Forged Carbon' | 'Ceramic';
export type AvailabilityStatus = 'Allocation Open' | 'By Application';

export interface TelemetrySpec {
  label: string;
  value: string;
}

export interface WatchSpecifications {
  caliber: string;
  escapement: string;
  powerReserve: string;
  caseMaterial: string;
  diameter: string;
  thickness: string;
  dimensions: string;
  frequency: string;
  jewels: string;
  components: string;
  crystal: string;
  waterResistance: string;
  strap: string;
  tolerance: string;
  architecture: string;
  bridges: string;
  balance: string;
}

export interface WatchModel {
  id: WatchId;
  tabNumber: '01' | '02' | '03' | '04' | '05' | '06';
  featuredOnHero: boolean;
  tabLabel: string;
  name: string;
  referenceCode: string;
  tagline: string;
  description: string;
  basePriceUsd: number;
  image: string;
  heroImage: string;
  category: WatchCategory;
  materialFilter: MaterialFilter;
  editionSize: string;
  availability: AvailabilityStatus;
  visualPreset: {
    filter: string;
    scale: number;
    rotate: number;
    accentGlow: string;
  };
  hudTag: string;
  coordinates: string;
  edition: string;
  specs: TelemetrySpec[];
  technicalSpecs: WatchSpecifications;
}

export const FALLBACK_WATCH_IMAGE = watchHeroImg;

export const WATCHES: WatchModel[] = [
  {
    id: 'chrono-zero',
    tabNumber: '01',
    featuredOnHero: true,
    tabLabel: '01 // CHRONO ZERO',
    name: 'Chrono Zero',
    referenceCode: 'K-904X',
    tagline: 'Coaxial Dual-Barrel Flying Tourbillon',
    description:
      'Hand-finished flying tourbillon in Grade 5 titanium & forged carbon, featuring continuous 120-hour power reserve.',
    basePriceUsd: 148000,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Tourbillon',
    materialFilter: 'Titanium',
    editionSize: 'Limited to 25 Pieces',
    availability: 'Allocation Open',
    visualPreset: {
      filter: 'brightness(0.92) contrast(1.08) saturate(0.95)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(201, 169, 110, 0.14)',
    },
    hudTag: 'K-904X // 45.0mm',
    coordinates: '46.2044° N // 06.1432° E',
    edition: 'Limited to 25 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. K-904X (Tourbillon)' },
      { label: 'POWER RESERVE', value: '120 Hours (Dual Barrel)' },
      { label: 'CASE MATERIAL', value: 'Grade 5 Titanium & Forged Carbon' },
      { label: 'FREQUENCY', value: '28,800 vph (4 Hz)' },
      { label: 'WATER RESISTANCE', value: '100m / 10 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. K-904X (Manual-Wind Tourbillon)',
      escapement: 'Free-Sprung 60-Second Flying Tourbillon',
      powerReserve: '120 Hours (Coaxial Twin Barrel)',
      caseMaterial: 'Grade 5 Titanium & Forged Carbon',
      diameter: '45.0 mm',
      thickness: '11.4 mm',
      dimensions: '45.0 mm × 11.4 mm',
      frequency: '28,800 vph (4 Hz)',
      jewels: '33 Synthetic Rubies (18k Gold Chatons)',
      components: '342 Hand-Beveled Components',
      crystal: 'Box-Domed Sapphire · Dual Anti-Reflective',
      waterResistance: '100m / 10 ATM',
      strap: 'Ballistic FKM Rubber · Grade 5 Titanium Clasp',
      tolerance: '-0.8 / +1.4 sec/day (6-Position Observatory)',
      architecture:
        'Openworked hand-wound flying tourbillon with twin coaxial mainspring barrels',
      bridges: 'Micro-blasted Grade 5 titanium with hand-drawn anglage',
      balance: 'Free-sprung variable inertia titanium balance wheel',
    },
  },
  {
    id: 'eclipse-tourbillon',
    tabNumber: '02',
    featuredOnHero: true,
    tabLabel: '02 // ECLIPSE TOURBILLON',
    name: 'Eclipse Tourbillon',
    referenceCode: 'E-720T',
    tagline: 'Cantilevered Orbital Carbon Architecture',
    description:
      'Ultra-lightweight forged carbon & aerospace titanium construction with visible orbital tourbillon.',
    basePriceUsd: 185000,
    image:
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Tourbillon',
    materialFilter: 'Forged Carbon',
    editionSize: 'Limited to 18 Pieces',
    availability: 'Allocation Open',
    visualPreset: {
      filter: 'brightness(0.96) contrast(1.06) saturate(0.95)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(59, 130, 246, 0.14)',
    },
    hudTag: 'E-720T // 44.0mm',
    coordinates: '46.2089° N // 06.1490° E',
    edition: 'Limited to 18 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. E-720T (Flying Tourbillon)' },
      { label: 'POWER RESERVE', value: '96 Hours (Single Barrel)' },
      { label: 'CASE MATERIAL', value: 'Forged Carbon & Titanium' },
      { label: 'FREQUENCY', value: '21,600 vph (3 Hz)' },
      { label: 'WATER RESISTANCE', value: '50m / 5 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. E-720T (Orbital Flying Tourbillon)',
      escapement: 'Cantilevered Orbital Flying Tourbillon',
      powerReserve: '96 Hours (High-Torque Single Barrel)',
      caseMaterial: 'Forged Carbon & Aerospace Titanium',
      diameter: '44.0 mm',
      thickness: '10.6 mm',
      dimensions: '44.0 mm × 10.6 mm (39g Head Weight)',
      frequency: '21,600 vph (3 Hz)',
      jewels: '29 Ceramic-Lubricated Rubies',
      components: '298 Ultra-Low-Mass Components',
      crystal: 'Sapphire Bridge Dome · Dual Anti-Reflective',
      waterResistance: '50m / 5 ATM',
      strap: 'Woven Cordura-Lined FKM · Micro-Adjust Clasp',
      tolerance: '-1.0 / +1.5 sec/day Across Thermal Range',
      architecture:
        'Cantilevered orbital flying tourbillon suspended from sapphire bridge',
      bridges: 'High-modulus carbon composite & satin-brushed titanium',
      balance: 'Breguet overcoil with gold micro-timing screws',
    },
  },
  {
    id: 'nocturne',
    tabNumber: '03',
    featuredOnHero: true,
    tabLabel: '03 // NOCTURNE',
    name: 'Nocturne',
    referenceCode: 'N-510S',
    tagline: 'High-Frequency 5 Hz Monopusher Chronograph',
    description:
      'Black ceramic & dark ruthenium architecture featuring high-frequency 36,000 vph escapement.',
    basePriceUsd: 162000,
    image:
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Chronograph',
    materialFilter: 'Ceramic',
    editionSize: 'Limited to 12 Pieces',
    availability: 'By Application',
    visualPreset: {
      filter: 'brightness(0.94) contrast(1.1) saturate(0.9)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(148, 163, 184, 0.14)',
    },
    hudTag: 'N-510S // 43.5mm',
    coordinates: '46.1992° N // 06.1388° E',
    edition: 'Limited to 12 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. N-510S (Chronograph)' },
      { label: 'POWER RESERVE', value: '144 Hours (Triple Barrel)' },
      { label: 'CASE MATERIAL', value: 'Black Ceramic & Titanium' },
      { label: 'FREQUENCY', value: '36,000 vph (5 Hz)' },
      { label: 'WATER RESISTANCE', value: '100m / 10 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. N-510S (Monopusher Chronograph)',
      escapement: '5 Hz High-Frequency Silicon Escapement',
      powerReserve: '144 Hours (Triple Series Barrel)',
      caseMaterial: 'Sintered Black Ceramic & Titanium',
      diameter: '43.5 mm',
      thickness: '12.1 mm',
      dimensions: '43.5 mm × 12.1 mm',
      frequency: '36,000 vph (5 Hz)',
      jewels: '41 Synthetic Rubies',
      components: '418 Black-Ruthenium Components',
      crystal: 'Smoked Sapphire Front & Exhibition Caseback',
      waterResistance: '100m / 10 ATM',
      strap: 'Perforated Obsidian Calfskin · FKM Core',
      tolerance: '-0.5 / +1.0 sec/day (1/10th Sec Resolution)',
      architecture:
        'Column-wheel monopusher chronograph with triple-series barrel architecture',
      bridges: 'Galvanic anthracite ruthenium with diamond-cut chamfers',
      balance: '5 Hz silicon-hairspring high-frequency regulator',
    },
  },
  {
    id: 'aether-skeleton',
    tabNumber: '04',
    featuredOnHero: false,
    tabLabel: '04 // AETHER SKELETON',
    name: 'Aether Skeleton',
    referenceCode: 'A-318K',
    tagline: 'Architectural Openworked Titanium Regulator',
    description:
      'Suspended micro-blasted titanium gear train milled for maximal light transmission and structural stiffness.',
    basePriceUsd: 134000,
    image:
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Skeleton',
    materialFilter: 'Titanium',
    editionSize: 'Limited to 30 Pieces',
    availability: 'Allocation Open',
    visualPreset: {
      filter: 'brightness(0.98) contrast(1.06) saturate(0.95)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(201, 169, 110, 0.14)',
    },
    hudTag: 'A-318K // 42.0mm',
    coordinates: '46.2015° N // 06.1410° E',
    edition: 'Limited to 30 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. A-318K (Skeleton)' },
      { label: 'POWER RESERVE', value: '84 Hours (Twin Barrel)' },
      { label: 'CASE MATERIAL', value: 'Brushed Grade 5 Titanium' },
      { label: 'FREQUENCY', value: '28,800 vph (4 Hz)' },
      { label: 'WATER RESISTANCE', value: '100m / 10 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. A-318K (Openworked Manual)',
      escapement: 'Swiss Lever with Diamond-Coated Pallet',
      powerReserve: '84 Hours (Balanced Twin Barrel)',
      caseMaterial: 'Satin-Brushed Grade 5 Titanium',
      diameter: '42.0 mm',
      thickness: '9.8 mm',
      dimensions: '42.0 mm × 9.8 mm',
      frequency: '28,800 vph (4 Hz)',
      jewels: '27 Synthetic Rubies',
      components: '264 Openworked Components',
      crystal: 'Flat Beveled Sapphire · Dual Anti-Reflective',
      waterResistance: '100m / 10 ATM',
      strap: 'Integrated Titanium Link & FKM Hybrid Strap',
      tolerance: '-1.0 / +1.8 sec/day',
      architecture:
        'Symmetrical openworked lattice bridge suspending central coaxial gear train',
      bridges: 'Hand-chamfered Grade 5 titanium with rhodium flanks',
      balance: 'Variable-inertia Glucydur balance wheel',
    },
  },
  {
    id: 'vanguard-gmt',
    tabNumber: '05',
    featuredOnHero: false,
    tabLabel: '05 // VANGUARD GMT',
    name: 'Vanguard GMT',
    referenceCode: 'V-640G',
    tagline: 'Dual-Zone Aerospace Flyback Chronograph',
    description:
      'Built for transcontinental flight with an instant flyback column wheel and 24-hour forged carbon GMT ring.',
    basePriceUsd: 156000,
    image:
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Chronograph',
    materialFilter: 'Forged Carbon',
    editionSize: 'Limited to 20 Pieces',
    availability: 'Allocation Open',
    visualPreset: {
      filter: 'brightness(0.95) contrast(1.08) saturate(0.98)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(59, 130, 246, 0.16)',
    },
    hudTag: 'V-640G // 44.5mm',
    coordinates: '46.2104° N // 06.1502° E',
    edition: 'Limited to 20 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. V-640G (Flyback GMT)' },
      { label: 'POWER RESERVE', value: '72 Hours (Automatic Rotor)' },
      { label: 'CASE MATERIAL', value: 'Forged Carbon & Titanium' },
      { label: 'FREQUENCY', value: '28,800 vph (4 Hz)' },
      { label: 'WATER RESISTANCE', value: '100m / 10 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. V-640G (Integrated Flyback GMT)',
      escapement: 'Vertical Clutch Chronograph · Silicon Hairspring',
      powerReserve: '72 Hours (Ceramic Ball-Bearing Rotor)',
      caseMaterial: 'Forged Carbon Monocoque & Titanium Bezel',
      diameter: '44.5 mm',
      thickness: '12.4 mm',
      dimensions: '44.5 mm × 12.4 mm',
      frequency: '28,800 vph (4 Hz)',
      jewels: '38 Synthetic Rubies',
      components: '386 Integrated Chronograph Parts',
      crystal: 'Box-Domed Sapphire · Internal AR Coating',
      waterResistance: '100m / 10 ATM',
      strap: 'Textured Aerospace FKM Rubber · Titanium Folding Clasp',
      tolerance: '-0.8 / +1.5 sec/day',
      architecture:
        'Integrated column-wheel flyback chronograph with independent jumping local hour',
      bridges: 'DLC-treated brass & micro-blasted titanium',
      balance: 'Free-sprung balance with platinum micro-weights',
    },
  },
  {
    id: 'obsidian-monopusher',
    tabNumber: '06',
    featuredOnHero: false,
    tabLabel: '06 // OBSIDIAN MONOPUSHER',
    name: 'Obsidian Monopusher',
    referenceCode: 'M-880R',
    tagline: 'Sintered Ceramic Full-Skeleton Masterpiece',
    description:
      'Monolithic matte-black ceramic chassis housing an anthracite ruthenium skeletonized movement with gold chatons.',
    basePriceUsd: 210000,
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&auto=format&fit=crop',
    heroImage: watchHeroImg,
    category: 'Skeleton',
    materialFilter: 'Ceramic',
    editionSize: 'Limited to 8 Pieces',
    availability: 'By Application',
    visualPreset: {
      filter: 'brightness(0.94) contrast(1.1) saturate(0.92)',
      scale: 1,
      rotate: 0,
      accentGlow: 'rgba(201, 169, 110, 0.18)',
    },
    hudTag: 'M-880R // 43.0mm',
    coordinates: '46.1978° N // 06.1355° E',
    edition: 'Limited to 8 Pieces Worldwide',
    specs: [
      { label: 'CALIBER', value: 'Cal. M-880R (Skeleton)' },
      { label: 'POWER RESERVE', value: '120 Hours (Dual Barrel)' },
      { label: 'CASE MATERIAL', value: 'Micro-Blasted Black Ceramic' },
      { label: 'FREQUENCY', value: '21,600 vph (3 Hz)' },
      { label: 'WATER RESISTANCE', value: '50m / 5 ATM' },
    ],
    technicalSpecs: {
      caliber: 'Cal. M-880R (Skeletonized Monopusher)',
      escapement: 'Free-Sprung Constant-Force Escapement',
      powerReserve: '120 Hours (Twin Series Barrel)',
      caseMaterial: 'Micro-Blasted Sintered Black Ceramic',
      diameter: '43.0 mm',
      thickness: '11.8 mm',
      dimensions: '43.0 mm × 11.8 mm',
      frequency: '21,600 vph (3 Hz)',
      jewels: '36 Rubies in Solid 18k Rose-Gold Chatons',
      components: '405 Hand-Skeletonized Components',
      crystal: 'Curved Sapphire Crystal · Dual Anti-Reflective',
      waterResistance: '50m / 5 ATM',
      strap: 'Hand-Stitched Matte Alligator over FKM Core',
      tolerance: '-0.5 / +1.0 sec/day (Atelier Certified)',
      architecture:
        'Full-skeleton coaxial monopusher chronograph with constant-force remontoir',
      bridges: 'Black galvanic ruthenium with mirror-beveled interior angles',
      balance: '18k gold-weighted balance wheel with Breguet overcoil',
    },
  },
];

export const HERO_WATCHES: WatchModel[] = WATCHES.filter(
  (watch) => watch.featuredOnHero
);

export const WATCH_CATEGORIES: readonly ('ALL' | Uppercase<WatchCategory>)[] = [
  'ALL',
  'TOURBILLON',
  'CHRONOGRAPH',
  'SKELETON',
];

export const MATERIAL_FILTERS: readonly (
  | 'ALL MATERIALS'
  | Uppercase<MaterialFilter>
)[] = ['ALL MATERIALS', 'TITANIUM', 'FORGED CARBON', 'CERAMIC'];

export interface NavRouteItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: readonly NavRouteItem[] = [
  { label: 'TIMEPIECES', path: '/timepieces' },
  { label: 'CALIBERS', path: '/calibers' },
  { label: 'CRAFTSMANSHIP', path: '/craftsmanship' },
  { label: 'ATELIER', path: '/atelier' },
  { label: 'CONCIERGE', path: '/concierge' },
];

export const BOUTIQUES = [
  'Geneva',
  'Zurich',
  'Dubai',
  'Tokyo',
  'Mumbai',
] as const;

export type BoutiqueLocation = (typeof BOUTIQUES)[number];
