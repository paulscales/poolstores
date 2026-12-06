export type PageKey = 'home' | 'services' | 'portfolio' | 'about' | 'quote';

export interface CompanyInfo {
  name: string;
  motto: string;
  logoUrl: string;
  tagline: string;
  category: string;
  address: string;
  serviceArea: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappDigits: string;
  hoursSummary: string;
  hoursDetail: string;
  instagramUrl: string;
  instagramHandle: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: 'POOL STORES CO. LTD',
  motto: 'Your pool masters',
  logoUrl: '/assets/aistudio/image_dd7992c9.png',
  tagline: 'Engineered Swimming Pools, Water Features & Civil Waterproofing in Kampala',
  category: 'Swimming pool contractor',
  address: 'Entebbe Road, Kampala',
  serviceArea: 'Serves Kampala and nearby areas',
  phoneDisplay: '0701 841003',
  phoneTel: '+256701841003',
  whatsappDigits: '256701841003',
  hoursSummary: 'Closed · Opens 12 am Mon',
  hoursDetail: 'Mon – Sat: Open from 12:00 AM · Sunday: Closed',
  instagramUrl: 'https://www.instagram.com/poolstores256?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==',
  instagramHandle: '@poolstores256',
};

export const PROJECT_IMAGES = {
  completedLapPool: '/assets/aistudio/image_36ac947e.png',
  cascadeWaterFeature: '/assets/aistudio/image_974038a9.png',
  dualLevelDesign: '/assets/aistudio/image_3c27dc73.png',
} as const;

export const ALL_SERVICES_LIST: string[] = [
  'Custom swimming pool design',
  'Design',
  'In-ground pool installation',
  'Fibreglass swimming pool construction',
  'Above-ground pool installation',
  'General construction',
  'Remodelling',
  'General repairs & maintenance',
  'Swimming pool crack repair',
  'Swimming pool equipment repair',
  'Swimming pool tile repair',
  'Cleaning',
  'Swimming pool water feature construction',
  'Fountain',
  'Spa and hot tub installation',
  'Sauna',
  'Steam',
  'Landscaping',
  'Swimming pool equipment',
  'Tiles',
  'Waterproofing materials',
];

export interface ServiceDetail {
  id: string;
  name: string;
  category: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface ServiceGroup {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  services: ServiceDetail[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    number: '01',
    title: 'Pool Design & New Construction',
    description:
      'Complete structural engineering, excavation, reinforced concrete casting, and fibreglass or above-ground installation tailored for residential estates, hotels, and institutions across Kampala.',
    image: PROJECT_IMAGES.completedLapPool,
    imageAlt: 'Completed rectangular in-ground swimming pool with lane tiles and stone coping in Kampala',
    services: [
      {
        id: 'custom-design',
        name: 'Custom swimming pool design',
        category: 'Design & Architecture',
        summary: 'Site-specific 3D layouts, hydraulic circulation schematics, depth profiling, and deck geometry.',
        deliverables: ['Topographic layout study', 'Hydraulic & plumbing drawings', 'Finish & coping schedule'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Dual-level custom architectural swimming pool layout with sunken garden planters',
      },
      {
        id: 'design',
        name: 'Design',
        category: 'Design & Architecture',
        summary: 'Concept-to-construction blueprints covering basin proportions, steps, submerged benches, and lighting zones.',
        deliverables: ['Scaled architectural plans', 'Underwater lighting placement', 'Plant room sizing'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Custom pool geometry with stepped entry and submerged perimeter lighting',
        imagePosition: 'object-left-top',
      },
      {
        id: 'in-ground',
        name: 'In-ground pool installation',
        category: 'Civil Construction',
        summary: 'Excavated, steel-reinforced concrete shells waterproofed and finished with mosaic or ceramic pool tiles.',
        deliverables: ['Rebar cage & concrete pour', 'Multi-coat waterproofing', 'Filtration commissioning'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Finished in-ground lap pool with dual stainless steel ladders and stone deck',
      },
      {
        id: 'fibreglass',
        name: 'Fibreglass swimming pool construction',
        category: 'Composite Shell',
        summary: 'Fast-install, non-porous fibreglass shells engineered for smooth footing, low chemical demand, and rapid handover.',
        deliverables: ['Excavation & compacted bedding', 'Shell crane placement & backfill', 'Coping & perimeter paving'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Clear blue residential pool basin with crisp perimeter border',
        imagePosition: 'object-bottom',
      },
      {
        id: 'above-ground',
        name: 'Above-ground pool installation',
        category: 'Modular Installation',
        summary: 'Level pad preparation, structural bracing, liner fitting, and compact pump-and-filter hookups.',
        deliverables: ['Reinforced concrete pad', 'Frame & liner assembly', 'Skimmer & pump plumbing'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Clear recirculated pool water and mosaic waterline detail',
      },
      {
        id: 'general-construction',
        name: 'General construction',
        category: 'Civil Works',
        summary: 'Poolside boundary walls, pump rooms, retaining masonry, natural stone decks, and surface drainage channels.',
        deliverables: ['Pump house masonry', 'Deck slab & storm drainage', 'Perimeter blockwork'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Residential pool deck, boundary masonry wall, and property civil works',
        imagePosition: 'object-top',
      },
    ],
  },
  {
    number: '02',
    title: 'Remodelling, Structural Repair & Maintenance',
    description:
      'Restoring leaking basins, replacing delaminated tiles, upgrading aged pump rooms, and keeping residential and commercial pool water balanced every week.',
    image: PROJECT_IMAGES.cascadeWaterFeature,
    imageAlt: 'Crystal clear pool water cascade against newly laid mosaic tile wall',
    services: [
      {
        id: 'remodelling',
        name: 'Remodelling',
        category: 'Renovation',
        summary: 'Full structural and visual upgrades: adding infinity edges, shallow sun shelves, steps, or modern LED lighting.',
        deliverables: ['Shell reshaping & extensions', 'Complete re-tiling & coping', 'Variable-speed pump upgrade'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Modern dual-basin pool remodelling concept with cascade wall',
      },
      {
        id: 'general-repairs',
        name: 'General repairs & maintenance',
        category: 'Ongoing Care',
        summary: 'Scheduled preventive inspections, valve replacements, pressure testing, and seasonal water conditioning.',
        deliverables: ['Pressure & leak diagnostics', 'Seal & gasket replacement', 'Scheduled service logs'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Well-maintained residential swimming pool with clean lane markings',
      },
      {
        id: 'crack-repair',
        name: 'Swimming pool crack repair',
        category: 'Structural Remediation',
        summary: 'Epoxy and polyurethane structural injection, rebar treatment, and crystalline waterproof resurfacing.',
        deliverables: ['Crack routing & injection', 'Hydrostatic pressure sealing', 'Waterproof membrane coat'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Watertight mosaic-lined concrete pool wall',
      },
      {
        id: 'equipment-repair',
        name: 'Swimming pool equipment repair',
        category: 'Mechanical & Electrical',
        summary: 'Diagnostics and servicing for circulation pumps, sand filters, chlorinators, heaters, and underwater transformers.',
        deliverables: ['Motor rewinding & seal kits', 'Multiport valve servicing', 'Filter media sand change'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'High-flow cascade fountain output driven by calibrated circulation pump',
      },
      {
        id: 'tile-repair',
        name: 'Swimming pool tile repair',
        category: 'Finishes',
        summary: 'Underwater or drained replacement of popped mosaic tiles, cracked coping stones, and eroded grout lines.',
        deliverables: ['Waterproof tile adhesive', 'Epoxy chemical-resistant grout', 'Exact mosaic matching'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Precision mosaic tile grid along a swimming pool waterline',
      },
      {
        id: 'cleaning',
        name: 'Cleaning',
        category: 'Water Hygiene',
        summary: 'Thorough vacuuming, wall brushing, basket clearing, backwashing, and chlorine/pH balancing for safe swimming.',
        deliverables: ['Algae treatment & shock', 'pH & alkalinity balancing', 'Manual & suction vacuuming'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Sparkling clean residential pool water reflecting sky',
      },
    ],
  },
  {
    number: '03',
    title: 'Water Features, Wellness & Landscaping',
    description:
      'Architectural cascades, courtyard fountains, heated spas, steam rooms, saunas, and tropical poolside planting designed as one integrated outdoor sanctuary.',
    image: PROJECT_IMAGES.dualLevelDesign,
    imageAlt: 'Split-level swimming pool with overflow wall, flowering planters, and palm trees',
    services: [
      {
        id: 'water-features',
        name: 'Swimming pool water feature construction',
        category: 'Architectural Water',
        summary: 'Stainless sheer-descent blades, overflow weir walls, and natural rock cascades integrated into the pool deck.',
        deliverables: ['Dedicated booster plumbing', 'Stainless spillway blades', 'Splash-zone waterproofing'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Smooth sheet waterfall spilling into a mosaic-tiled swimming pool',
      },
      {
        id: 'fountain',
        name: 'Fountain',
        category: 'Architectural Water',
        summary: 'Standalone garden, courtyard, and entrance fountains engineered with concealed reservoirs and timed jets.',
        deliverables: ['Submerged basin waterproofing', 'Brass or stainless nozzles', 'Auto-top-up float valves'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Clear laminar fountain stream falling into tiled basin',
      },
      {
        id: 'spa-hot-tub',
        name: 'Spa and hot tub installation',
        category: 'Hydrotherapy',
        summary: 'Custom tiled hydrotherapy spas and turnkey hot tubs with air-blower jets, heating elements, and ergonomic seating.',
        deliverables: ['Multi-jet hydro plumbing', 'Electric or heat-pump heater', 'Insulated thermal shell'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Lower-level tranquil plunge and spa zone beside main lap pool',
        imagePosition: 'object-right',
      },
      {
        id: 'sauna',
        name: 'Sauna',
        category: 'Thermal Wellness',
        summary: 'Custom cedar or hemlock dry sauna cabins with ventilated benches, stone heaters, and tempered glass doors.',
        deliverables: ['Kiln-dried timber panelling', 'Thermal foil insulation', 'Digital stove & controls'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Integrated outdoor wellness suite next to pool terrace',
      },
      {
        id: 'steam',
        name: 'Steam',
        category: 'Thermal Wellness',
        summary: 'Vapour-sealed tiled steam rooms with sloped drainage ceilings, commercial steam generators, and aromatherapy ports.',
        deliverables: ['100% vapour barrier lining', 'Sloped condensation ceiling', 'Auto-drain steam generator'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Moisture-resistant mosaic tiling suited for pools and steam rooms',
      },
      {
        id: 'landscaping',
        name: 'Landscaping',
        category: 'Outdoor Living',
        summary: 'Poolside softscaping, raised masonry planters, low-litter tropical palms, lawn grading, and stone pathways.',
        deliverables: ['Raised waterproof planters', 'Root-safe tropical planting', 'Garden lighting & edging'],
        image: PROJECT_IMAGES.dualLevelDesign,
        imageAlt: 'Lush pink flowering shrubs and palms framing a custom two-tier pool',
      },
    ],
  },
  {
    number: '04',
    title: 'Materials, Equipment & Finishes',
    description:
      'Direct supply and specification of commercial-grade pumps, filtration systems, vitreous mosaic tiles, and elastomeric waterproofing compounds from our Entebbe Road hub.',
    image: PROJECT_IMAGES.cascadeWaterFeature,
    imageAlt: 'Close-up of blue and slate glass mosaic pool tiles and clear water',
    services: [
      {
        id: 'equipment',
        name: 'Swimming pool equipment',
        category: 'Hardware Supply',
        summary: 'Pumps, sand & cartridge filters, stainless ladders, skimmers, main drains, LED lights, and vacuum kits.',
        deliverables: ['Pumps & sand filters', '316 stainless steel ladders', 'Test kits & pool chemicals'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Installed stainless steel pool ladders and skimmer deck boxes',
      },
      {
        id: 'tiles',
        name: 'Tiles',
        category: 'Surface Finishes',
        summary: 'Slip-resistant stone deck pavers, glass & porcelain mosaic sheets, bullnose coping, and lap-lane marker tiles.',
        deliverables: ['Glass & ceramic mosaics', 'Anti-slip deck slate tiles', 'Submerged lane markers'],
        image: PROJECT_IMAGES.cascadeWaterFeature,
        imageAlt: 'Blue and cool-grey glass mosaic tile installation',
      },
      {
        id: 'waterproofing',
        name: 'Waterproofing materials',
        category: 'Civil Protection',
        summary: 'Flexible cementitious slurries, crystalline concrete admixtures, waterstop tapes, and pool-grade sealants.',
        deliverables: ['2-component slurry membranes', 'Waterstop joint profiles', 'Epoxy primer & grouts'],
        image: PROJECT_IMAGES.completedLapPool,
        imageAlt: 'Watertight concrete pool structure with sealed expansion perimeter',
      },
    ],
  },
];

export type PortfolioCategory =
  | 'All Projects'
  | 'Pool Construction'
  | 'Custom Design'
  | 'Water Features'
  | 'Tiling & Waterproofing';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  location: string;
  year: string;
  summary: string;
  scope: string;
  materials: string;
  recommendedService: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Pool Construction',
  'Custom Design',
  'Water Features',
  'Tiling & Waterproofing',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'kampala-lap-estate',
    title: 'Private Residential Lap Pool & Slate Terrace',
    category: 'Pool Construction',
    location: 'Kampala Metro',
    year: 'Residential Build',
    summary:
      'Full in-ground reinforced concrete lap pool featuring dual submerged swim-lane markers, 316 stainless steel access ladders, recessed deck skimmer boxes, and multi-tone anti-slip stone paving.',
    scope: 'In-ground pool installation · General construction · Waterproofing',
    materials: 'Reinforced concrete shell, blue & navy ceramic lane tiles, textured natural stone deck pavers',
    recommendedService: 'In-ground pool installation',
    image: PROJECT_IMAGES.completedLapPool,
    imageAlt: 'Completed rectangular lap pool with dual stainless ladders and stone-tiled terrace',
    imagePosition: 'object-center',
  },
  {
    id: 'dual-level-courtyard',
    title: 'Split-Level Infinity Basin & Sunken Planter Court',
    category: 'Custom Design',
    location: 'Kampala Architectural Concept',
    year: 'Design & Landscaping',
    summary:
      'Two-tier contemporary pool architecture pairing an upper main basin with a lower plunge level via a central overflow weir wall, integrated tree island planter, and submerged perimeter lighting.',
    scope: 'Custom swimming pool design · Landscaping · Remodelling',
    materials: 'Mosaic weir wall, granite-tone coping, submerged LED strip profiles, tropical shrub borders',
    recommendedService: 'Custom swimming pool design',
    image: PROJECT_IMAGES.dualLevelDesign,
    imageAlt: 'Overhead view of two-level pool design with central waterfall wall and landscaped garden',
    imagePosition: 'object-center',
  },
  {
    id: 'sheer-cascade-mosaic',
    title: 'Sheer-Descent Water Cascade & Glass Mosaic Wall',
    category: 'Water Features',
    location: 'Entebbe Road Corridor',
    year: 'Water Feature',
    summary:
      'Precision-plumbed clear sheet waterfall pouring seamlessly into a deep-blue mosaic pool basin, engineered for tranquil acoustic flow and continuous surface skimming.',
    scope: 'Swimming pool water feature construction · Fountain · Equipment',
    materials: '316 stainless spillway, vitreous glass mosaic grid, dedicated high-head booster pump',
    recommendedService: 'Swimming pool water feature construction',
    image: PROJECT_IMAGES.cascadeWaterFeature,
    imageAlt: 'Clear sheet waterfall cascading into a glass mosaic-tiled swimming pool',
    imagePosition: 'object-center',
  },
  {
    id: 'slate-deck-waterproofing',
    title: 'Anti-Slip Stone Coping & Lane-Marked Basin Finish',
    category: 'Tiling & Waterproofing',
    location: 'Greater Kampala',
    year: 'Civil & Tiling',
    summary:
      'Close-tolerance stone deck layout with expansion-joint drainage perimeter and dual-coat elastomeric waterproofing beneath custom geometric lap-lane tiling.',
    scope: 'Tiles · Waterproofing materials · General construction',
    materials: '2-part cementitious waterproofing membrane, epoxy grout, frost- and UV-stable deck slate',
    recommendedService: 'Tiles',
    image: PROJECT_IMAGES.completedLapPool,
    imageAlt: 'Detail of multi-tone slate pool deck and crisp white perimeter coping',
    imagePosition: 'object-bottom',
  },
  {
    id: 'submerged-step-lighting',
    title: 'Stepped Entry, Palm Island & Night Illumination Plan',
    category: 'Custom Design',
    location: 'Kampala Hillside Residence',
    year: 'Design & Wellness',
    summary:
      'Architectural step geometry and raised waterproof palm planter built inside the shallow sun-lounge zone, paired with balanced dual-basin circulation.',
    scope: 'Design · Spa and hot tub installation · Landscaping',
    materials: 'Waterproofed planter masonry, anti-slip submerged treads, low-voltage LED niche fixtures',
    recommendedService: 'Design',
    image: PROJECT_IMAGES.dualLevelDesign,
    imageAlt: 'Detail of stepped entry, planter island, and dual-level pool geometry',
    imagePosition: 'object-top',
  },
  {
    id: 'waterline-mosaic-detail',
    title: 'Vitreous Mosaic Waterline & Epoxy Grout Sealing',
    category: 'Tiling & Waterproofing',
    location: 'Kampala & Entebbe',
    year: 'Repair & Finish',
    summary:
      'Chemical-resistant glass mosaic tile application along high-exposure waterline and cascade zones to prevent calcium staining and seepage.',
    scope: 'Swimming pool tile repair · Waterproofing materials · Cleaning',
    materials: '25mm vitreous glass mosaic sheets, waterproof polymer adhesive, stain-proof epoxy grout',
    recommendedService: 'Swimming pool tile repair',
    image: PROJECT_IMAGES.cascadeWaterFeature,
    imageAlt: 'Close-up of blue and grey mosaic pool tiles along the waterline',
    imagePosition: 'object-bottom',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Survey',
    description:
      'We inspect soil conditions, plot slope, drainage levels, and utility access around Entebbe Road, Kampala, and nearby districts before recommending a shell type.',
  },
  {
    step: '02',
    title: '3D Design & Material Spec',
    description:
      'Receive exact basin dimensions, circulation hydraulics, tile samples, and a transparent bill of quantities covering civil works and equipment.',
  },
  {
    step: '03',
    title: 'Civil Build & Waterproofing',
    description:
      'Excavation, steel reinforcement, concrete pouring, pressure-tested pipework, and multi-stage waterproofing executed by our dedicated site crew.',
  },
  {
    step: '04',
    title: 'Tiling, Commissioning & Care',
    description:
      'Precision tiling, pump-room calibration, water balancing, and optional ongoing maintenance and chemical supply after handover.',
  },
];

export const ABOUT_VALUES = [
  {
    number: '01',
    title: 'Structural Integrity First',
    description:
      'Every in-ground basin starts with properly spaced steel reinforcement, vibrated concrete, and tested waterstops so shells stay watertight across seasonal ground movement.',
  },
  {
    number: '02',
    title: 'End-to-End Civil & MEP Execution',
    description:
      'Rather than splitting plumbing, tiling, waterproofing, and landscaping across disconnected crews, our team coordinates every trade from excavation to final commissioning.',
  },
  {
    number: '03',
    title: 'Accessible Local Support',
    description:
      'Located along Entebbe Road in Kampala, we supply replacement pumps, tiles, waterproofing materials, and repair crews whenever your pool needs attention.',
  },
];
