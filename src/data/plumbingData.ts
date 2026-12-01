export interface ServiceItem {
  id: string;
  title: string;
  category: 'emergency' | 'heating-cooling' | 'installations';
  benefit: string;
  image?: string;
  alt: string;
  visualType:
    | 'photo'
    | 'emergency-valve'
    | 'fixtures-faucet'
    | 'heating-boiler'
    | 'cooling-ac'
    | 'remodel-blueprint'
    | 'renewable-heatpump';
}

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  propertyType: string;
  rating: number;
  text: string;
  service: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceAreaItem {
  name: string;
  region: string;
  note: string;
  mapQuery: string;
}

export const BUSINESS_INFO = {
  name: 'Benjamin Plumbing and Heating',
  shortName: 'Benjamin Plumbing & Heating',
  phoneDisplay: '347-542-5279',
  phoneHref: 'tel:+13475425279',
  email: 'service@benjaminplumbingny.com',
  address: '247 W 37th St, New York, NY 10018',
  hours: 'Open 24/7',
  tagline: 'Licensed Residential & Commercial Plumbing & Heating Contractor',
} as const;

export const IMAGES = {
  heroTechnician: '/src/assets/images/hero_nyc_plumber_1796090535741.jpg',
  aboutEngineer: '/src/assets/images/about_plumbing_engineer_1796090535161.jpg',
  waterHeater: '/src/assets/images/service_water_heater_1796090535639.jpg',
  drainCleaning: '/src/assets/images/service_drain_cleaning_1796090536134.jpg',
  leakRepair: '/src/assets/images/service_leak_repair_1796090536490.jpg',
  ctaVan: '/src/assets/images/cta_service_van_1796090536585.jpg',
} as const;

export const HERO_STATS = [
  {
    value: '24/7',
    label: 'Live NY Dispatch',
    detail: 'Engineers answer day and night, 365 days',
  },
  {
    value: '100%',
    label: 'Licensed & Insured',
    detail: 'Residential & commercial NY coverage',
  },
  {
    value: 'Flat Rate',
    label: 'Same Price in NY',
    detail: 'Zero travel or borough surcharges',
  },
  {
    value: 'Price-Beat',
    label: 'Written Quote Match',
    detail: "We'll beat any genuine licensed quote",
  },
] as const;

export const VALUE_BENEFITS = [
  {
    id: 'beat-quote',
    title: "We'll Beat Any Written Quote",
    outcome:
      'Have a genuine written estimate from a licensed NY contractor? Show it to our engineers and pay less for the same scope and materials.',
  },
  {
    id: 'no-travel-fee',
    title: 'No Travel Surcharges',
    outcome:
      'Manhattan, Brooklyn, Queens, the Bronx, Staten Island, or surrounding NY—you get the exact same fair price regardless of distance.',
  },
  {
    id: 'available-247',
    title: 'Available 24/7, 365',
    outcome:
      'Burst pipes and cold radiators happen at midnight and on holidays. Reach a real plumbing specialist any hour with fast local arrival.',
  },
  {
    id: 'done-right',
    title: 'Work Done Right the First Time',
    outcome:
      'Talk directly to the engineer handling your repair. We use modern diagnostic gear to fix the root issue cleanly so it stays fixed.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    category: 'emergency',
    benefit:
      'Rapid 24/7 shutoff, burst pipe repair, and urgent water restoration anywhere in NYC.',
    alt: '24/7 emergency plumber in New York shutoff valve and burst pipe repair schematic',
    visualType: 'emergency-valve',
  },
  {
    id: 'water-heaters',
    title: 'Water Heaters',
    category: 'heating-cooling',
    benefit:
      'Same-day tank and tankless water heater repair, replacement, and pressure testing.',
    image: IMAGES.waterHeater,
    alt: 'Modern high-efficiency tankless water heater installed with copper piping by licensed plumber in New York',
    visualType: 'photo',
  },
  {
    id: 'drain-cleaning',
    title: 'Drain Cleaning',
    category: 'emergency',
    benefit:
      'Clear stubborn kitchen, bath, and main sewer backups safely without pipe damage.',
    image: IMAGES.drainCleaning,
    alt: 'Licensed NYC plumbing technician clearing a residential sink drain with motorized drain auger',
    visualType: 'photo',
  },
  {
    id: 'leak-detection',
    title: 'Leak Detection & Repair',
    category: 'emergency',
    benefit:
      'Pinpoint hidden wall, ceiling, and slab leaks fast with thermal and acoustic diagnostics.',
    image: IMAGES.leakRepair,
    alt: 'New York plumber using a thermal imaging camera to locate and repair a concealed copper pipe leak',
    visualType: 'photo',
  },
  {
    id: 'fixtures',
    title: 'Toilets, Faucets & Fixtures',
    category: 'installations',
    benefit:
      'Leak-free installation and repair for toilets, sinks, shower valves, and commercial fixtures.',
    alt: 'Commercial and residential toilet, faucet, and fixture installation schematic in NYC',
    visualType: 'fixtures-faucet',
  },
  {
    id: 'heating-circulators',
    title: 'Heating & Hot Water Circulators',
    category: 'heating-cooling',
    benefit:
      'Boiler repair, radiant heat balancing, baseboard lines, and hot water circulator pumps.',
    alt: 'Hydronic boiler and hot water circulator pump schematic for New York heating repair',
    visualType: 'heating-boiler',
  },
  {
    id: 'air-conditioning',
    title: 'Air Conditioning',
    category: 'heating-cooling',
    benefit:
      'Central AC, ductless mini-split, and commercial cooling service built for NYC summers.',
    alt: 'Residential and commercial air conditioning cooling coil and airflow service diagram',
    visualType: 'cooling-ac',
  },
  {
    id: 'remodeling-construction',
    title: 'Remodeling & New Construction',
    category: 'installations',
    benefit:
      'Code-compliant rough-in piping, risers, and fixture finishing for renovations and new builds.',
    alt: 'Residential remodeling and new construction plumbing riser blueprint for New York properties',
    visualType: 'remodel-blueprint',
  },
  {
    id: 'renewable-energy',
    title: 'Renewable Energy',
    category: 'heating-cooling',
    benefit:
      'High-efficiency heat pump water heaters and modern energy-saving hydronic systems.',
    alt: 'Renewable energy heat pump water heater and clean thermal exchange diagram',
    visualType: 'renewable-heatpump',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Call or Request a Quote',
    description:
      'Call 347-542-5279 or submit our 30-second quote form. You talk directly to a knowledgeable plumbing and heating engineer—never a call-center script.',
  },
  {
    step: '02',
    title: 'Licensed Pro Arrives with Upfront Pricing',
    description:
      'A background-checked technician arrives promptly, inspects the problem with modern equipment, and gives you a clear, flat New York price before work begins.',
  },
  {
    step: '03',
    title: 'Done Right, Tested & Left Spotless',
    description:
      'We complete the repair or installation to NYC code, pressure-test every connection, verify your heat or water flow, and leave your home clean.',
  },
] as const;

export const TRUST_CREDENTIALS = [
  {
    title: 'Licensed & Insured in NY',
    detail: 'Full residential and commercial liability coverage for total peace of mind.',
  },
  {
    title: 'Written Price-Beat Guarantee',
    detail: "We'll beat any genuine written estimate from a licensed NY competitor.",
  },
  {
    title: '100% Satisfaction Focus',
    detail: 'We stand behind every pipe, valve, boiler, and fixture we service.',
  },
  {
    title: 'Background-Checked Pros',
    detail: 'Courteous, uniformed engineers you can trust inside your home or building.',
  },
] as const;

export const BRANDS_SERVICED = [
  'Bradford White',
  'Navien',
  'Rheem',
  'Weil-McLain',
  'Taco Comfort',
  'Kohler',
  'Moen',
  'Carrier',
] as const;

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'David M.',
    neighborhood: 'Park Slope, Brooklyn',
    propertyType: 'Brownstone Homeowner',
    rating: 5,
    service: 'Heating & Hot Water Circulator',
    text: 'Lost heat on a freezing Sunday night. I spoke directly with an engineer on the phone, they arrived in under an hour, replaced our failed circulator pump, and charged the exact flat price quoted.',
  },
  {
    id: 'rev-2',
    author: 'Rachel K.',
    neighborhood: 'Astoria, Queens',
    propertyType: 'Homeowner',
    rating: 5,
    service: 'Water Heater Replacement',
    text: 'Our basement water heater started leaking early morning. Benjamin Plumbing beat a written quote I had from another company by $250 and finished the new installation cleanly the same afternoon.',
  },
  {
    id: 'rev-3',
    author: 'Anthony S.',
    neighborhood: 'Upper East Side, Manhattan',
    propertyType: 'Co-op Property Manager',
    rating: 5,
    service: 'Leak Detection & Repair',
    text: 'We manage three pre-war buildings and rely on them for pinhole copper leaks and riser repairs. Zero runaround, thermal camera pinpointed the leak without tearing open extra drywall.',
  },
  {
    id: 'rev-4',
    author: 'Carmen V.',
    neighborhood: 'Riverdale, The Bronx',
    propertyType: 'Homeowner',
    rating: 5,
    service: 'Drain Cleaning',
    text: 'Two other companies tried snaking our main kitchen line and gave up. Their technician cleared the grease blockage completely, showed me the flow test, and left the floor spotless.',
  },
  {
    id: 'rev-5',
    author: 'Steven L.',
    neighborhood: 'St. George, Staten Island',
    propertyType: 'Small Commercial Owner',
    rating: 5,
    service: 'Commercial Plumbing & Fixtures',
    text: 'No extra bridge toll or travel fee for Staten Island. They installed two commercial restrooms and an upgraded backflow setup on schedule and passed inspection on the first try.',
  },
  {
    id: 'rev-6',
    author: 'Miriam R.',
    neighborhood: 'Williamsburg, Brooklyn',
    propertyType: 'Apartment Landlord',
    rating: 5,
    service: 'Emergency Plumbing',
    text: 'A tenant called about a burst supply valve at 11 PM. Having an actual engineer answer 347-542-5279 and walk us through the shutoff before arriving saved the ceiling downstairs.',
  },
];

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    name: 'Manhattan',
    region: 'All Neighborhoods',
    note: 'Pre-war risers, brownstones, co-ops, and commercial storefronts',
    mapQuery: 'Manhattan, New York, NY',
  },
  {
    name: 'Brooklyn',
    region: 'Park Slope · Williamsburg · Bay Ridge',
    note: 'Townhouse boilers, main drains, and full bathroom remodels',
    mapQuery: 'Brooklyn, New York, NY',
  },
  {
    name: 'Queens',
    region: 'Astoria · Forest Hills · Bayside',
    note: 'Multi-family water heaters, leak detection, and sewer lines',
    mapQuery: 'Queens, New York, NY',
  },
  {
    name: 'The Bronx',
    region: 'Riverdale · Pelham Bay · Fordham',
    note: 'Heating systems, circulators, and 24/7 emergency response',
    mapQuery: 'The Bronx, New York, NY',
  },
  {
    name: 'Staten Island',
    region: 'St. George · New Dorp · Tottenville',
    note: 'Same flat NY pricing with zero bridge or travel surcharges',
    mapQuery: 'Staten Island, New York, NY',
  },
  {
    name: 'Long Island & Westchester',
    region: 'Nassau · Yonkers · New Rochelle',
    note: 'Residential & commercial plumbing, AC, and renewable energy',
    mapQuery: 'New York Metropolitan Area, NY',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do you offer 24/7 emergency service?',
    answer:
      'Yes. Our licensed plumbing and heating engineers are available 24 hours a day, 7 days a week, including nights, weekends, and holidays. When you call 347-542-5279 with a burst pipe, sewer backup, or sudden loss of heat, you speak directly with an engineer and get rapid NYC dispatch.',
  },
  {
    id: 'faq-2',
    question: 'Do you charge more for my area?',
    answer:
      'Never. We charge the exact same flat, transparent pricing anywhere in New York City and surrounding areas. Whether your property is in Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island, or Westchester, you never pay extra mileage fees, bridge tolls, or neighborhood surcharges.',
  },
  {
    id: 'faq-3',
    question: 'Will you really beat a written quote?',
    answer:
      'Yes. If you have a genuine written estimate from another licensed New York plumbing or heating contractor for the same scope of work and materials, show it to us. Our engineers will review the specifications and beat that price while delivering licensed workmanship and full warranty coverage.',
  },
  {
    id: 'faq-4',
    question: 'Are you licensed and insured?',
    answer:
      "Yes. Benjamin Plumbing and Heating is a fully licensed and insured residential and commercial plumbing and heating contractor serving New York. Every engineer on our team is qualified, background-checked, and carries full liability and workers' compensation coverage so homeowners, landlords, and property managers are completely protected.",
  },
  {
    id: 'faq-5',
    question: 'Why is my water bill suddenly higher?',
    answer:
      'A sudden spike in your New York water bill usually points to a silent leak—most often a running toilet flapper, a dripping pressure valve, or a pinhole leak behind drywall or under a slab. Our engineers use acoustic and thermal detection to pinpoint and stop hidden leaks quickly.',
  },
  {
    id: 'faq-6',
    question: "What shouldn't I put down my drains?",
    answer:
      'Keep cooking grease, fats, coffee grounds, eggshells, hair, and so-called flushable wipes out of your sinks and toilets. Even wipes labeled flushable do not break down in older New York cast-iron pipes and quickly create stubborn main-line clogs. Use mesh drain strainers and dispose of grease in the trash.',
  },
  {
    id: 'faq-7',
    question: 'How often should I service my water heater?',
    answer:
      "We recommend servicing tank and tankless water heaters once a year. An annual checkup flushes mineral sediment, inspects the anode rod, tests safety relief valves, and checks burner or heating efficiency. Routine maintenance prevents unexpected cold showers, lowers utility costs, and extends the unit's working life.",
  },
  {
    id: 'faq-8',
    question: 'Do you work on heating and AC?',
    answer:
      'Yes. In addition to full plumbing, we service, repair, and install residential and commercial heating systems, hot water circulators, boilers, central air conditioning, ductless mini-splits, and renewable energy systems like heat pump water heaters. One licensed team handles your water, heating, and cooling under one roof.',
  },
];
