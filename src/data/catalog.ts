export type ProductCategory = 'plywood' | 'pine';
export type ProductGrade = 'MR' | 'BWR' | 'BWP';
export type ProductLine = 'Premium Plywood' | 'Premium Pine Boards';

export interface CatalogItem {
  id: string;
  name: string;
  category: ProductCategory;
  productLine: ProductLine;
  thickness: string;
  grade: ProductGrade;
  certification: string;
  recommendedUse: string;
  applicationFocus: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GradeInfo {
  grade: ProductGrade;
  title: string;
  badge: string;
  description: string;
}

export interface ProductRangeCard {
  id: string;
  kicker: string;
  title: string;
  description: string;
  footerLabel: string;
  actionLabel: string;
  actionType: 'filter-plywood' | 'filter-pine' | 'request-sample' | 'view-all-catalog';
  imageUrl: string;
  imageAlt: string;
}

export const SPECIFICATION_IMAGES = {
  termiteResistant: '/src/assets/images/spec_termite_resistant_1797076498545.jpg',
  calibratedThickness: '/src/assets/images/spec_100_calibrated_1797076498402.jpg',
  zeroCoreGap: '/src/assets/images/spec_zero_core_gap_1797076498889.jpg',
} as const;

export const APPLICATION_IMAGES = {
  cabinetDrawers: '/src/assets/images/app_cabinet_drawers_1797075078032.jpg',
  wallCladding: '/src/assets/images/app_wall_cladding_1797075079635.jpg',
  acousticPartition: '/src/assets/images/app_acoustic_partition_1797075078889.jpg',
  studyBookshelf: '/src/assets/images/app_study_bookshelf_1797075077641.jpg',
  diningTable: '/src/assets/images/app_dining_table_1797075078305.jpg',
  flushDoor: '/src/assets/images/app_flush_door_1797075078627.jpg',
  bwpBathroomVanity: '/src/assets/images/bwp_bathroom_vanity_1797075367573.jpg',
  bwrModularKitchen: '/src/assets/images/bwr_modular_kitchen_1797075367362.jpg',
  bwpExteriorSoffit: '/src/assets/images/bwp_exterior_soffit_1797075368579.jpg',
  bwpLaundryWetzone: '/src/assets/images/bwp_laundry_wetzone_1797075368976.jpg',
  bwrWorkbenchCounter: '/src/assets/images/bwr_workbench_counter_1797075367876.jpg',
  bwpExteriorDoor: '/src/assets/images/bwp_exterior_door_1797075369420.jpg',
  kitchenPantryBwr: '/src/assets/images/app_kitchen_pantry_bwr_1797075863858.jpg',
  undersinkCabinetBwp: '/src/assets/images/app_undersink_cabinet_bwp_1797075864563.jpg',
  falseCeilingBwr: '/src/assets/images/app_false_ceiling_bwr_1797075865471.jpg',
  boatMarineBwp: '/src/assets/images/app_boat_marine_bwp_1797075866242.jpg',
  conferenceTableBwr: '/src/assets/images/app_conference_table_bwr_1797075866687.jpg',
  libraryShelvingMr: '/src/assets/images/app_library_shelving_mr_1797075866305.jpg',
  coastalTerraceBwp: '/src/assets/images/app_coastal_terrace_bwp_1797076053112.jpg',
  kitchenDrawersBwr: '/src/assets/images/app_kitchen_drawers_bwr_1797076053376.jpg',
  bedroomWardrobeMr: '/src/assets/images/app_bedroom_wardrobe_mr_1797076053604.jpg',
  kitchenCarcassBwr: '/src/assets/images/app_kitchen_carcass_bwr_1797076053296.jpg',
  kitchenIslandBwr: '/src/assets/images/app_kitchen_island_bwr_1797076054560.jpg',
  exteriorPatioBwp: '/src/assets/images/app_exterior_patio_bwp_1797076056225.jpg',
} as const;

export const STITCH_IMAGES = {
  heroWorkshop:
    'https://lh3.googleusercontent.com/aida/ALJJyrBESO7t9IvNJJSgg4iOYGOg4y7ums5Vp9GD4enBMMl9XGp0Lc27BjVlXxXh0WlpgyNNnns-95_wTCCMwwIDsgL0R6fv0VzC4MvGAUVgGcDs-HzSNnAsFW9krgA6s_gggKjy43xcKjubEM_9TN6eoJwOgF0iwEcW2vXIiPvCadk8eiCjIkWezOnZ7fzjPw__az4L5spTFk5DWJaLtM_1Svxio41DPUp0C1Q5olWdzBiktwwdcL_BN8M',
  logo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCivAXXXQVzcPS_hvFuRuKPQfQiWMqGVLtFYkDj3qREnS4Yw05AtlYS6UQm62PGAMcR8fzHn6KVm0ovFfImqv5wKX6sV4FPq51FYqFvY546IWYkuRh7wTATWya2YgXXdyFlWryO0Oym0J3n-gdcuibbekFYWvDf8EiEn4iqvZ5JaxiWfD_dm3q_gBRV602cO-OYFmhvlhDBbi6CINsY7fE7GkrmCysKA_oCFhiHWVxb1hQgXi5biA',
  plywoodRange:
    'https://lh3.googleusercontent.com/aida/ALJJyrBD3Dm2sa86zDlkSGhZ4KJw349-HtYk6uSuXSVU_ifSlRoe5DtNxODBJTYgQ9QckJJS54qpvEVgix3rxdteF3GsQ83ZcLsVTONuJF5b3eIWrFDVI6FU0RHPexg2M907fhLum-YeHP9Z2SZ2w_QHUytFpG8xLSPXEfVoBH9slBrYTS-lf5okrHREvTCWsPzcphT-4JYfQXijmUr2pgeLFlN0pWJG76vA3uikQKLr1D3HwCkkTVtS0WvDrQ4p3dmZ3R4',
  wardrobesCabinets:
    'https://lh3.googleusercontent.com/aida/ALJJyrA5RwJGdT-710ec_Cgx-Gp9NgQvSqZ2a5Os8aSve-kFHHjhODCJDnfWpmY0LHI9XKozK4VOvDkVgwwWa17HOHsGx8aBl38gg4G19Skt72MQSSzU3rZUd_AX0B9DEmWcAWBFsxd2ZkMyL0CimJBDZLTi8DSTtvXf8VB-TusziWjK4tYS1aW9GJlAHFUZ-RE8bXLEydyYw_IiHgAZZw5I_MWw7BTyLJCn0anWKmmKdRLzUbjkQZdZJ0NVGHkT8U6HhQ0gLjQEIFY',
  bedroomFurniture:
    'https://lh3.googleusercontent.com/aida/ALJJyrBR38aZe2sGtcK4WW4iXRvAq5yaTaLcSJBmrc2HIL16_dpt9zT_oIhVlBKSaP927LYhD1XlY5h41RYnkPsh5rOGoi0ImW5hiDHpKXpQ_MQ_nKfCQ-uYDf-MyuBxrWue3xfPHvsCkTS3M8MnEmPIvi6vpDhs9lIxUAm56EBnrUqpFOzFZZ5-RyetspZR996vH8DNUIRbtgVm96CAyM2OUJXpkRJnWLiwo759BC7oOvIVUDtRx7VHYD6sKfjC3yUqtp9VKMwF',
  livingJoinery:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBcyaACwsh4A2ztstDUX27Y3gRbSi5Hrko0PFO993jDxCnm2ouSkerGBHf7EZqCV8QL4t_lbPSl_dXwKATuJVHnIRtQlhfFNfJqBBf9xd9BYyyXDHILNKj76wI8U2hkbnTaZRU7GslkkGndw6nXeX20GQ-FDnLZ26sKpy9Xro8RhyZDTHyCv9jlfjlI3OekbqxwbrHWxV7Cds1Yjkks1Y3fF93WDDU1cqFRhviZVdNdCy_eX1AaaeYdSrs3R2TEMNiuA',
} as const;

export const PLYWOOD_THICKNESSES = ['6mm', '8mm', '10mm', '12mm', '16mm', '18mm', '19mm'] as const;
export const PINE_THICKNESSES = ['19mm', '22mm', '25mm'] as const;

export const PRODUCT_RANGES: ProductRangeCard[] = [
  {
    id: 'plywood-range',
    kicker: '6mm · 8mm · 10mm · 12mm · 16mm · 18mm · 19mm',
    title: 'Premium Quality Plywood',
    description:
      'Multi-ply alternating grain hardwood core sheets available in MR, BWR, and BWP grades for cabinetry, paneling, and structural furniture.',
    footerLabel: 'Grades: MR · BWR · BWP',
    actionLabel: 'Inspect Specs',
    actionType: 'filter-plywood',
    imageUrl: STITCH_IMAGES.plywoodRange,
    imageAlt: 'Fanned premium hardwood plywood veneer sheets in warm brown and beige tones',
  },
  {
    id: 'pine-boards-range',
    kicker: '19mm · 22mm · 25mm',
    title: 'Cabinets, Wardrobes & Pine Boards',
    description:
      'Warp-resistant solid pine boards in MR, BWR, and BWP grades engineered for tall wardrobe shutters, modular kitchen cabinets, and flush doors.',
    footerLabel: 'Grades: MR · BWR · BWP',
    actionLabel: 'Inspect Pine',
    actionType: 'filter-pine',
    imageUrl: STITCH_IMAGES.wardrobesCabinets,
    imageAlt: 'Custom wooden kitchen cabinets and tall built-in wardrobes crafted from premium pine boards and plywood',
  },
  {
    id: 'beds-furniture-range',
    kicker: 'BIS Certified · ISI Compliant',
    title: 'Beds, Furniture & Interiors',
    description:
      'High screw-holding strength for platform beds, study desks, dining tables, and moisture-protected architectural millwork.',
    footerLabel: 'Custom Bulk Orders',
    actionLabel: 'Request Sample',
    actionType: 'request-sample',
    imageUrl: STITCH_IMAGES.bedroomFurniture,
    imageAlt: 'Custom wooden bed frame, headboard, and bedroom furniture crafted from quality plywood and pine boards',
  },
];

export const ENGINEERING_SPECS: ProductRangeCard[] = [
  {
    id: 'spec-termite-resistant',
    kicker: 'Entire Range · GLP & Preservative Treated',
    title: '100% Termite & Borer Resistant',
    description:
      'Every sheet undergoes Glue-Line Poisoning (GLP) and vacuum-pressure preservative treatment using non-leaching anti-termite and anti-borer compounds across every veneer ply and pine batten, safeguarding interiors from core to face.',
    footerLabel: 'MR · BWR · BWP Protected',
    actionLabel: 'Explore Range',
    actionType: 'view-all-catalog',
    imageUrl: SPECIFICATION_IMAGES.termiteResistant,
    imageAlt: 'Preservative-treated termite-resistant hardwood plywood and seasoned pine timber blocks on stone surface',
  },
  {
    id: 'spec-100-calibrated',
    kicker: 'Uniform Tolerance · Four-Head Wide-Belt Sanded',
    title: '100% Calibrated Thickness',
    description:
      'Precision wide-belt calibration sanders plane both faces of every sheet to exact millimetric tolerance—ensuring dead-flat surfaces for seamless lamination, tight CNC joinery, and crisp flush edge-banding without thickness variation.',
    footerLabel: 'All Sizes: 6mm – 25mm',
    actionLabel: 'Inspect Catalog',
    actionType: 'view-all-catalog',
    imageUrl: SPECIFICATION_IMAGES.calibratedThickness,
    imageAlt: 'Precision vernier caliper measuring 100% calibrated multi-ply plywood sheet thickness on workshop table',
  },
  {
    id: 'spec-zero-core-gap',
    kicker: 'Full-Core Composed · Hydraulic Hot-Pressed',
    title: 'Zero Core Gap Construction',
    description:
      'Full-width composed core veneers and tightly edge-jointed kiln-seasoned pine battens are bonded under uniform hydraulic heat and pressure—eliminating internal voids and core overlaps for superior screw-holding strength and warp resistance.',
    footerLabel: 'Void-Free Solid Core',
    actionLabel: 'Request Sample',
    actionType: 'request-sample',
    imageUrl: SPECIFICATION_IMAGES.zeroCoreGap,
    imageAlt: 'Macro cross-section of multi-layer plywood and pine core edge showing tight glue lines with zero core gaps',
  },
];

export const GRADE_COMPARISON: GradeInfo[] = [
  {
    grade: 'MR',
    title: 'MR Grade',
    badge: 'BIS · ISI Compliant',
    description:
      'Moisture Resistant bonded sheets ideal for dry interior furniture, wardrobes, beds, and office partitions.',
  },
  {
    grade: 'BWR',
    title: 'BWR Grade',
    badge: 'BIS · ISI Compliant',
    description:
      'Boiling Water Resistant phenol-bonded sheets engineered for humid zones, kitchen cabinets, and heavy-duty joinery.',
  },
  {
    grade: 'BWP',
    title: 'BWP Grade',
    badge: 'BIS · ISI Compliant',
    description:
      'Boiling Water Proof phenolic resin boards built for wet areas, bathrooms, and high-moisture architectural builds.',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 6mm Plywood
  {
    id: 'ply-6-mr',
    name: '6mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '6mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Cabinet backing, drawer bottoms, interior paneling',
    applicationFocus: 'Dry Interior Drawer Bottoms & Backing',
    imageUrl: APPLICATION_IMAGES.cabinetDrawers,
    imageAlt: 'Custom hardwood plywood drawers and precision cabinet backing',
  },
  {
    id: 'ply-6-bwr',
    name: '6mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '6mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Kitchen cabinet backs, humid wall paneling',
    applicationFocus: 'Kitchen Cabinet Backs & Humid Lining',
    imageUrl: APPLICATION_IMAGES.bwrModularKitchen,
    imageAlt: 'Contemporary modular kitchen cabinets with moisture-resistant plywood backing',
  },
  {
    id: 'ply-6-bwp',
    name: '6mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '6mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Wet-zone cabinet liners, marine interior backing',
    applicationFocus: 'Marine Cabin Interior & Wet-Zone Liners',
    imageUrl: APPLICATION_IMAGES.boatMarineBwp,
    imageAlt: 'Curved waterproof marine-grade teak plywood cabin paneling and cabinetry',
  },

  // 8mm Plywood
  {
    id: 'ply-8-mr',
    name: '8mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '8mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Decorative wall cladding, false ceilings, wardrobe backs',
    applicationFocus: 'Living Room Wall Cladding & Cove Ceilings',
    imageUrl: APPLICATION_IMAGES.wallCladding,
    imageAlt: 'Warm hardwood veneer wall paneling and architectural false ceiling',
  },
  {
    id: 'ply-8-bwr',
    name: '8mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '8mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Moisture-safe wall paneling, ceiling liners',
    applicationFocus: 'Humid-Zone Slatted Ceilings & Spa Liners',
    imageUrl: APPLICATION_IMAGES.falseCeilingBwr,
    imageAlt: 'Moisture-resistant slatted timber ceiling panels in humid spa interior',
  },
  {
    id: 'ply-8-bwp',
    name: '8mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '8mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Bath vanity paneling, exterior soffit cladding',
    applicationFocus: 'Exterior Soffit Cladding & Covered Eaves',
    imageUrl: APPLICATION_IMAGES.bwpExteriorSoffit,
    imageAlt: 'Modern covered porch exterior with waterproof wood soffit cladding',
  },

  // 10mm Plywood
  {
    id: 'ply-10-mr',
    name: '10mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '10mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Acoustic wall panels, ceiling framing, interior partitions',
    applicationFocus: 'Acoustic Panels & Studio Partitions',
    imageUrl: APPLICATION_IMAGES.acousticPartition,
    imageAlt: 'Modern timber partition wall and slatted acoustic wood paneling',
  },
  {
    id: 'ply-10-bwr',
    name: '10mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '10mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Humid-area partitions, kitchen wall framing',
    applicationFocus: 'Commercial Counter Framing & Partitions',
    imageUrl: APPLICATION_IMAGES.bwrWorkbenchCounter,
    imageAlt: 'Studio reception counter and engineered timber workbench framing',
  },
  {
    id: 'ply-10-bwp',
    name: '10mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '10mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Waterproof partitions, coastal interior lining',
    applicationFocus: 'Waterproof Coastal & Balcony Partitions',
    imageUrl: APPLICATION_IMAGES.coastalTerraceBwp,
    imageAlt: 'Modern coastal balcony with waterproof slatted wood partition wall',
  },

  // 12mm Plywood
  {
    id: 'ply-12-mr',
    name: '12mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '12mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Drawer sides, medium shelving, wardrobe dividers',
    applicationFocus: 'Built-In Bookshelves & Study Desks',
    imageUrl: APPLICATION_IMAGES.studyBookshelf,
    imageAlt: 'Custom floor-to-ceiling wooden bookshelf and study desk',
  },
  {
    id: 'ply-12-bwr',
    name: '12mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '12mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Kitchen drawers, utility shelving, vanity sides',
    applicationFocus: 'Wide Kitchen Drawers & Utility Dividers',
    imageUrl: APPLICATION_IMAGES.kitchenDrawersBwr,
    imageAlt: 'Open wide kitchen plywood drawer box with wooden dividers and stacked plates',
  },
  {
    id: 'ply-12-bwp',
    name: '12mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '12mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Under-sink cabinetry, wet-zone furniture drawers',
    applicationFocus: 'Under-Sink Marine Drawers & Plumbing Cutouts',
    imageUrl: APPLICATION_IMAGES.undersinkCabinetBwp,
    imageAlt: 'Open waterproof marine plywood drawers around stainless steel sink plumbing',
  },

  // 16mm Plywood
  {
    id: 'ply-16-mr',
    name: '16mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '16mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Wardrobe shutters, study desks, bedroom storage',
    applicationFocus: 'Full-Height Wardrobe Shutters & Study Desk',
    imageUrl: APPLICATION_IMAGES.bedroomWardrobeMr,
    imageAlt: 'Minimalist bedroom with floor-to-ceiling wood wardrobe shutters and study desk',
  },
  {
    id: 'ply-16-bwr',
    name: '16mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '16mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Modular kitchen boxes, humid-room wardrobes',
    applicationFocus: 'Modular Kitchen Boxes & Tall Wardrobes',
    imageUrl: STITCH_IMAGES.wardrobesCabinets,
    imageAlt: 'Modular wooden kitchen cabinetry and built-in tall wardrobes',
  },
  {
    id: 'ply-16-bwp',
    name: '16mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '16mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Waterproof kitchen shutters, bathroom vanities',
    applicationFocus: 'Waterproof Bath Vanities & Shutters',
    imageUrl: APPLICATION_IMAGES.bwpBathroomVanity,
    imageAlt: 'Waterproof dark engineered wood bathroom vanity cabinet',
  },

  // 18mm Plywood
  {
    id: 'ply-18-mr',
    name: '18mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '18mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Wardrobes, bed boxes, living room cabinets',
    applicationFocus: 'Platform Beds & Bedroom Furniture',
    imageUrl: STITCH_IMAGES.bedroomFurniture,
    imageAlt: 'Custom wooden platform bed frame and headboard furniture',
  },
  {
    id: 'ply-18-bwr',
    name: '18mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '18mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Kitchen carcasses, structural furniture frames',
    applicationFocus: 'Modular Kitchen Carcasses & Tall Housing',
    imageUrl: APPLICATION_IMAGES.kitchenCarcassBwr,
    imageAlt: 'Luxury kitchen with tall engineered timber oven housing and cabinet carcasses',
  },
  {
    id: 'ply-18-bwp',
    name: '18mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '18mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Wet kitchen cabinets, marine-grade furniture',
    applicationFocus: 'Wet-Zone Utility & Laundry Joinery',
    imageUrl: APPLICATION_IMAGES.bwpLaundryWetzone,
    imageAlt: 'Waterproof wet-zone utility and sink cabinetry',
  },

  // 19mm Plywood
  {
    id: 'ply-19-mr',
    name: '19mm MR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '19mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Heavy-load bed frames, dining tables, commercial counters',
    applicationFocus: 'Heavy-Load Dining Tables & Frames',
    imageUrl: APPLICATION_IMAGES.diningTable,
    imageAlt: 'Minimalist heavy-load hardwood dining table and chairs',
  },
  {
    id: 'ply-19-bwr',
    name: '19mm BWR Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '19mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Heavy kitchen countertops, structural interior joinery',
    applicationFocus: 'Heavy Waterfall Kitchen Islands & Counters',
    imageUrl: APPLICATION_IMAGES.kitchenIslandBwr,
    imageAlt: 'Thick 19mm engineered hardwood waterfall kitchen island counter',
  },
  {
    id: 'ply-19-bwp',
    name: '19mm BWP Grade Plywood',
    category: 'plywood',
    productLine: 'Premium Plywood',
    thickness: '19mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Exterior architectural joinery, coastal & wet-area builds',
    applicationFocus: 'Outdoor Pergolas & Patio Built-In Seating',
    imageUrl: APPLICATION_IMAGES.exteriorPatioBwp,
    imageAlt: 'Covered outdoor patio lounge with weatherproof marine plywood built-in seating',
  },

  // 19mm Pine Board
  {
    id: 'pine-19-mr',
    name: '19mm MR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '19mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Tall wardrobe shutters, modular cabinetry, table tops',
    applicationFocus: 'Living Room Wall Joinery & Built-Ins',
    imageUrl: STITCH_IMAGES.livingJoinery,
    imageAlt: 'Custom walnut and pine board wall paneling and living room cabinetry',
  },
  {
    id: 'pine-19-bwr',
    name: '19mm BWR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '19mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Moisture-resistant tall cabinets, kitchen pantry doors',
    applicationFocus: 'Tall Kitchen Pantry Doors & Shelving',
    imageUrl: APPLICATION_IMAGES.kitchenPantryBwr,
    imageAlt: 'Tall floor-to-ceiling engineered pine kitchen pantry doors open to shelves',
  },
  {
    id: 'pine-19-bwp',
    name: '19mm BWP Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '19mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'All-weather shutters, wet-zone built-in cabinetry',
    applicationFocus: 'All-Weather Exterior Shutters & Veranda',
    imageUrl: APPLICATION_IMAGES.bwpExteriorSoffit,
    imageAlt: 'Weatherproof outdoor porch timber paneling and shutters',
  },

  // 22mm Pine Board
  {
    id: 'pine-22-mr',
    name: '22mm MR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '22mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Long-span bookshelves, dining surfaces, heavy shutters',
    applicationFocus: 'Long-Span Library Walls & Reading Benches',
    imageUrl: APPLICATION_IMAGES.libraryShelvingMr,
    imageAlt: 'Floor-to-ceiling long-span pine architectural library bookshelf',
  },
  {
    id: 'pine-22-bwr',
    name: '22mm BWR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '22mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Humid-zone tall doors, commercial workbenches',
    applicationFocus: 'Commercial Timber Workbenches & Studios',
    imageUrl: APPLICATION_IMAGES.bwrWorkbenchCounter,
    imageAlt: 'Heavy-duty engineered pine commercial workbench in architectural studio',
  },
  {
    id: 'pine-22-bwp',
    name: '22mm BWP Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '22mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Waterproof solid-core doors, high-moisture partitions',
    applicationFocus: 'Waterproof Utility & High-Moisture Joinery',
    imageUrl: APPLICATION_IMAGES.bwpLaundryWetzone,
    imageAlt: 'Waterproof solid-core pine cabinetry for wet utility rooms',
  },

  // 25mm Pine Board
  {
    id: 'pine-25-mr',
    name: '25mm MR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '25mm',
    grade: 'MR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Heavy-duty flush doors, conference tables, bed platforms',
    applicationFocus: 'Interior Solid-Core Flush Doors',
    imageUrl: APPLICATION_IMAGES.flushDoor,
    imageAlt: 'Tall solid-core pine wood flush door in modern gallery hallway',
  },
  {
    id: 'pine-25-bwr',
    name: '25mm BWR Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '25mm',
    grade: 'BWR',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Load-bearing spans, moisture-resistant main doors',
    applicationFocus: 'Boardroom Conference Tables & Spans',
    imageUrl: APPLICATION_IMAGES.conferenceTableBwr,
    imageAlt: 'Executive boardroom featuring thick 25mm engineered pine conference table',
  },
  {
    id: 'pine-25-bwp',
    name: '25mm BWP Grade Pine Board',
    category: 'pine',
    productLine: 'Premium Pine Boards',
    thickness: '25mm',
    grade: 'BWP',
    certification: 'BIS Certified · ISI',
    recommendedUse: 'Exterior-grade flush doors, wet-area heavy joinery',
    applicationFocus: 'Exterior-Grade Main Entrance Doors',
    imageUrl: APPLICATION_IMAGES.bwpExteriorDoor,
    imageAlt: 'Exterior-grade solid pine main entrance door in stone porch',
  },
];
