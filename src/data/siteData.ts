export type GalleryCategory =
  | 'Mechanical'
  | 'Structural'
  | 'Electrical'
  | 'Civil'
  | 'Geotechnical'
  | 'Project Management';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: GalleryCategory;
  summary: string;
  description: string;
  capabilities: string[];
  image?: string;
  imageAlt?: string;
  schematicType?:
    | 'project-management'
    | 'component-repairs'
    | 'corrosion-protection'
    | 'dewatering'
    | 'safety-products';
  relatedProjectSlugs: string[];
  verificationNote?: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  year: string;
  location: string;
  client: string;
  category: GalleryCategory;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  scopeOfWork: string[];
  technicalDetails: { label: string; value: string }[];
  relatedServiceIds: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  caption: string;
  image: string;
  imageAlt: string;
  relatedProjectSlug?: string;
}

export interface AccreditationItem {
  id: string;
  code: string;
  title: string;
  statusLabel: string;
  verificationPending: boolean;
  summary: string;
  details: string[];
  note: string;
}

export const IMAGES = {
  heroMining: '/src/assets/images/hero_mining_engineering_1797752015604.jpg',
  truckBumper: '/src/assets/images/project_truck_bumper_1797752017229.jpg',
  slopeStabilisation: '/src/assets/images/project_slope_stabilisation_1797752017029.jpg',
  nylonNetWide: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_23.18.26_f96282cf.jpeg',
  nylonNetRopeAccess: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_23.20.08_c1287898.jpeg',
  workshopPortal: '/src/assets/images/project_workshop_portal_1797752016807.jpg',
  mechanicalPiping: '/src/assets/images/service_mechanical_piping_1797752019346.jpg',
  electricalSwitchgear: '/src/assets/images/service_electrical_civil_1797752018463.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Fortech Engineering',
  legalName: 'Fortech Engineering t/a Dilekedi (Pty) Ltd.',
  tagline: 'Precision Engineering. Industrial Excellence. Reliable Solutions.',
  addressLine1: '67 Sussex Street',
  addressLine2: 'Mokopane, 0600',
  region: 'Limpopo, South Africa',
  fullAddress: '67 Sussex Street, Mokopane, 0600, Limpopo, South Africa',
  phonePrimary: '+27 73 208 6659',
  phonePrimaryHref: 'tel:+27732086659',
  phoneSecondary: '+27 72 947 0329',
  phoneSecondaryHref: 'tel:+27729470329',
  email: 'info@fortechengineering.co.za',
  emailHref: 'mailto:info@fortechengineering.co.za',
  hours: 'Monday to Friday, 08:00–17:00',
  leadership: [
    {
      name: 'Jabulani Nkosi',
      role: 'Director',
      focus: 'Strategic oversight, engineering execution governance, client relations, and multidisciplinary project delivery.',
    },
    {
      name: 'Alec Madzivanyika',
      role: 'Marketing',
      focus: 'Business development, stakeholder engagement, tender coordination, and industry partnerships.',
    },
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'mechanical-engineering',
    number: '01',
    slug: 'mechanical-engineering-design',
    title: 'Mechanical Engineering & Design',
    shortTitle: 'Mechanical Engineering',
    category: 'Mechanical',
    summary: 'Industrial HVAC, process piping, P&ID diagrams, 3D CAD, FEA, BIM, and technical drafting.',
    description:
      'Comprehensive mechanical design and engineering services supporting mining plants, workshops, and heavy industrial facilities. From concept schematics to fabrication-ready drawings, our technical workflows prioritize constructability, operational safety, and long-term maintainability.',
    capabilities: [
      'Industrial HVAC system layout and sizing',
      'Process piping routing and isometric drafting',
      'P&ID diagrams and technical documentation',
      '3D CAD modelling and assembly detailing',
      'Finite Element Analysis (FEA) support',
      'Building Information Modelling (BIM) coordination',
    ],
    image: IMAGES.mechanicalPiping,
    imageAlt: 'Precision-fabricated industrial process piping manifold, flanged valves, and galvanized HVAC ductwork inside a mining mechanical room',
    relatedProjectSlugs: ['heavy-truck-bumper-shield-fabrication'],
  },
  {
    id: 'structural-engineering',
    number: '02',
    slug: 'structural-engineering',
    title: 'Structural Engineering',
    shortTitle: 'Structural Engineering',
    category: 'Structural',
    summary: 'Steel structures, concrete structures, heavy foundations, fabrication, and industrial buildings.',
    description:
      'Integrated structural design and construction execution for demanding mining and industrial environments. We deliver steel portal frames, heavy equipment foundations, concrete slabs, and reinforced structures engineered for South African operating conditions.',
    capabilities: [
      'Industrial steel portal frame structures',
      'Reinforced concrete structures and heavy slabs',
      'Heavy machinery and plant foundations',
      'Structural steel fabrication and erection',
      'Industrial building extensions and upgrades',
      'Engineering calculations and SANS-aligned design',
    ],
    image: IMAGES.workshopPortal,
    imageAlt: 'Completed 1,200 square metre dark charcoal steel portal frame industrial workshop with smooth concrete floor slab',
    relatedProjectSlugs: ['structural-workshop-improvements-portal-frame'],
  },
  {
    id: 'electrical-systems',
    number: '03',
    slug: 'electrical-systems',
    title: 'Electrical Systems',
    shortTitle: 'Electrical Systems',
    category: 'Electrical',
    summary: 'Power distribution, backup generation, and industrial automation support.',
    description:
      'Reliable electrical infrastructure installation and technical support tailored to industrial workshops, plant utilities, and site operations. We focus on safe power distribution, continuity of supply, and practical automation integration.',
    capabilities: [
      'Industrial power distribution installations',
      'Switchgear and control panel integration',
      'Backup generation systems support',
      'Cable routing, trays, and reticulation',
      'Process and facility automation support',
      'Testing, handover documentation, and SANS alignment',
    ],
    image: IMAGES.electricalSwitchgear,
    imageAlt: 'Industrial electrical switchgear room featuring matte charcoal control cabinets and overhead galvanized cable trays',
    relatedProjectSlugs: ['structural-workshop-improvements-portal-frame'],
  },
  {
    id: 'project-management',
    number: '04',
    slug: 'project-management',
    title: 'Project Management',
    shortTitle: 'Project Management',
    category: 'Project Management',
    summary: 'Feasibility studies, site supervision, project coordination, and commissioning.',
    description:
      'End-to-end engineering project coordination linking design intent, procurement, fabrication, site execution, and safe handover. Our structured supervision practices align schedules, safety compliance, and multidisciplinary contractor interfaces.',
    capabilities: [
      'Technical feasibility studies and scoping',
      'Site supervision and contractor coordination',
      'Multidisciplinary interface management',
      'Progress tracking and quality verification',
      'Commissioning readiness and handover packs',
      'SHEQ compliance and mine-site execution discipline',
    ],
    schematicType: 'project-management',
    relatedProjectSlugs: [
      'structural-workshop-improvements-portal-frame',
      'slope-stabilisation-net-ground-support',
    ],
  },
  {
    id: 'steel-fabrication',
    number: '05',
    slug: 'steel-fabrication',
    title: 'Steel Fabrication',
    shortTitle: 'Steel Fabrication',
    category: 'Structural',
    summary: 'Custom industrial fabrication, mining truck protection components, steel structures, and equipment.',
    description:
      'Purpose-built heavy steel fabrication for open-pit mining fleets and industrial plants. From custom haul truck protective bumpers and impact shields to structural assemblies and site equipment, fabrication is executed with strict dimensional and weld-quality control.',
    capabilities: [
      'Heavy-duty mining truck bumper and shield fabrication',
      'Komatsu and Caterpillar haul truck protection assemblies',
      'Structural steel beams, frames, and brackets',
      'Custom industrial chutes, guards, and platforms',
      'Heavy plate cutting, forming, and structural welding',
      'Surface preparation and protective coating handover',
    ],
    image: IMAGES.truckBumper,
    imageAlt: 'Custom-welded heavy steel mining haul truck bumper and impact shield assembly on workshop trestles',
    relatedProjectSlugs: ['heavy-truck-bumper-shield-fabrication'],
  },
  {
    id: 'geotechnical-engineering',
    number: '06',
    slug: 'geotechnical-engineering',
    title: 'Geotechnical Engineering & Rope Access',
    shortTitle: 'Geotechnical & Rope Access',
    category: 'Geotechnical',
    summary: 'Slope stabilisation, high-wall nylon rockfall netting, rock bolting, rope-access scaling, and cleaning of silos and bins on mining plants.',
    description:
      'High-wall ground support, nylon rockfall protection netting, and specialised industrial rope-access solutions engineered for active mining benches, steep cuttings, and processing plants. Executed with disciplined rope-access safety systems including cleaning of silos and bins on mining plants.',
    capabilities: [
      'Open-pit high-wall slope stabilisation',
      'Nylon net installation on high walls for rockfall protection',
      'Precision drilling and rock bolt installation',
      'Rope-access rock scaling and loose-rock clearing',
      'Rope-access cleaning of silos and bins on mining plants',
      'Bench protection and safety-critical execution in active pits',
    ],
    image: IMAGES.nylonNetWide,
    imageAlt: 'High-wall rock face protected with yellow nylon rockfall protection netting',
    relatedProjectSlugs: ['slope-stabilisation-net-ground-support'],
  },
  {
    id: 'mechanical-component-repairs',
    number: '07',
    slug: 'mechanical-component-repairs',
    title: 'Mechanical Component Repairs',
    shortTitle: 'Component Repairs',
    category: 'Mechanical',
    summary: 'Refurbishment, repair, and life-extension of heavy mining and industrial mechanical assemblies.',
    description:
      'Practical repair and refurbishment support to restore worn mechanical assemblies, brackets, housings, and heavy industrial components back to serviceable tolerances, minimizing downtime across mine and plant operations.',
    capabilities: [
      'Structural crack repair and weld restoration',
      'Heavy mining component refurbishment',
      'Wear-plate replacement and reinforcement',
      'Dimensional inspection and alignment checks',
      'Preventative mechanical maintenance support',
    ],
    schematicType: 'component-repairs',
    relatedProjectSlugs: ['heavy-truck-bumper-shield-fabrication'],
  },
  {
    id: 'civil-construction',
    number: '08',
    slug: 'civil-construction',
    title: 'Civil Construction',
    shortTitle: 'Civil Construction',
    category: 'Civil',
    summary: 'Concrete construction, workshop improvements, foundations, V-drains, and rehabilitation.',
    description:
      'Civil construction and industrial infrastructure rehabilitation across mining complexes and workshops. We deliver heavy-duty concrete slabs, structural bases, stormwater V-drains, and functional facility upgrades designed for constant heavy-vehicle loading.',
    capabilities: [
      'Industrial concrete base and slab construction',
      'Workshop floor upgrades and expansions',
      'Heavy equipment and portal column foundations',
      'Concrete V-drain construction and rehabilitation',
      'Surface drainage grading and stormwater control',
      'Site civil rehabilitation and maintenance',
    ],
    schematicType: 'dewatering',
    relatedProjectSlugs: ['structural-workshop-improvements-portal-frame'],
  },
  {
    id: 'corrosion-protection',
    number: '09',
    slug: 'corrosion-protection-systems',
    title: 'Corrosion Protection Systems',
    shortTitle: 'Corrosion Protection',
    category: 'Structural',
    summary: 'Industrial coating systems and surface protection extending steel and concrete service life.',
    description:
      'Protective coating and corrosion mitigation systems designed for abrasive, chemically aggressive, and weather-exposed mining and industrial environments. Applied to structural steel, workshops, pipework, and heavy fabricated equipment.',
    capabilities: [
      'Surface preparation for structural steel and concrete',
      'Protective primer and industrial topcoat application',
      'Workshop structural steel corrosion protection',
      'Fabricated mining component coating systems',
      'Maintenance coating and rehabilitation work',
    ],
    schematicType: 'corrosion-protection',
    relatedProjectSlugs: [
      'structural-workshop-improvements-portal-frame',
      'heavy-truck-bumper-shield-fabrication',
    ],
  },
  {
    id: 'dewatering-infrastructure',
    number: '10',
    slug: 'dewatering-infrastructure-support',
    title: 'Dewatering Infrastructure Support',
    shortTitle: 'Dewatering Support',
    category: 'Civil',
    summary: 'Industrial drainage, water handling support, and mine dewatering infrastructure assistance.',
    description:
      'Practical engineering and construction support for mine and site dewatering infrastructure, helping operations manage surface runoff, workshop drainage channels, and water-transfer pipework safely and reliably.',
    capabilities: [
      'Site V-drain and runoff channel rehabilitation',
      'Pipework routing and support structures for dewatering',
      'Pump base and containment slab construction',
      'Drainage infrastructure maintenance and upgrades',
      'Integration with site civil and mechanical teams',
    ],
    schematicType: 'dewatering',
    relatedProjectSlugs: ['structural-workshop-improvements-portal-frame'],
  },
  {
    id: 'industrial-safety-products',
    number: '11',
    slug: 'industrial-safety-products',
    title: 'Industrial Safety Products',
    shortTitle: 'Safety Products',
    category: 'Geotechnical',
    summary: 'Supply and installation support for engineered safety products in mining and heavy industry.',
    description:
      'Targeted supply and integration of physical safety and asset-protection products designed to reduce operational risk around heavy mobile equipment, workshops, walkways, and steep pit high-walls.',
    capabilities: [
      'Engineered heavy-vehicle impact and bumper guards',
      'Ground support and rockfall containment netting',
      'Workshop physical guarding and protective barriers',
      'SANS-aligned safety fabrication support',
      'Site-specific risk-reduction installation support',
    ],
    schematicType: 'safety-products',
    relatedProjectSlugs: [
      'heavy-truck-bumper-shield-fabrication',
      'slope-stabilisation-net-ground-support',
    ],
  },
  {
    id: 'plant-electricians-instrumentation',
    number: '12',
    slug: 'plant-electricians-instrumentation-mechanicians',
    title: 'Plant Electricians & Instrumentation Mechanicians',
    shortTitle: 'Electricians & Instrumentation',
    category: 'Electrical',
    summary: 'Qualified plant electricians and instrumentation mechanicians supporting mining processing plants, fault-finding, calibration, and maintenance.',
    description:
      'Dedicated electrical and instrumentation maintenance support for mining processing plants and heavy industrial operations. Our electricians and instrumentation mechanicians assist with breakdown response, planned maintenance, loop checks, sensor calibration, and control reliability.',
    capabilities: [
      'Plant electrical maintenance and fault-finding',
      'Instrumentation mechanician support for processing plants',
      'Instrument calibration, testing, and control loop checks',
      'Field sensors, transmitters, valves, and actuator servicing',
      'Motor control centre (MCC) and switchgear support',
      'Shutdown, commissioning, and ongoing plant technical support',
    ],
    image: IMAGES.electricalSwitchgear,
    imageAlt: 'Industrial plant electrical switchgear, control cabinets, and instrumentation distribution room',
    relatedProjectSlugs: ['structural-workshop-improvements-portal-frame'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'heavy-truck-bumper-shield-fabrication',
    number: '01',
    title: 'Heavy Truck Bumper & Shield Fabrication',
    year: '2025',
    location: 'Sandsloot Pit',
    client: 'Valterra Platinum Mine',
    category: 'Structural',
    summary:
      'Custom heavy-duty protective bumper and shield structures fabricated for Komatsu and Caterpillar mining haul trucks.',
    description:
      'Designed and fabricated custom heavy-duty front bumper and impact shield assemblies to strengthen asset protection and reduce collision damage risk on active Komatsu and Caterpillar open-pit haulage fleets at Sandsloot Pit.',
    image: IMAGES.truckBumper,
    imageAlt: 'Heavy-duty welded steel mining haul truck bumper and protective shield assembly inside fabrication workshop',
    scopeOfWork: [
      'Custom heavy-duty protective bumper fabrication for mining haul trucks',
      'Impact shield plate assemblies compatible with Komatsu and Caterpillar fleet profiles',
      'Heavy structural steel welding and gusset reinforcement',
      'Dimensional fitment checks prior to site delivery',
      'Surface preparation and industrial protective coating',
    ],
    technicalDetails: [
      { label: 'Client', value: 'Valterra Platinum Mine' },
      { label: 'Site Location', value: 'Sandsloot Pit' },
      { label: 'Project Year', value: '2025' },
      { label: 'Fleet Application', value: 'Komatsu & Caterpillar mining trucks' },
      { label: 'Primary Discipline', value: 'Steel Fabrication & Mechanical Support' },
      { label: 'Standards Context', value: 'SANS-aligned fabrication & welding' },
    ],
    relatedServiceIds: ['steel-fabrication', 'mechanical-engineering', 'mechanical-component-repairs', 'corrosion-protection'],
  },
  {
    slug: 'slope-stabilisation-net-ground-support',
    number: '02',
    title: 'Slope Stabilisation Net & Ground Support',
    year: '2024',
    location: 'Sandsloot Pit',
    client: 'Valterra Platinum Mine',
    category: 'Geotechnical',
    summary:
      'High-wall slope stabilisation, nylon rockfall protection netting, rock bolting, and rope-access rock scaling.',
    description:
      'Executed high-wall ground support and slope stabilisation works along steep open-pit rock faces at Sandsloot Pit. Utilizing disciplined rope-access procedures, the project integrated mechanical scaling, anchored rock bolts, and high-wall nylon rockfall protection netting to protect haul roads and pit personnel.',
    image: IMAGES.nylonNetWide,
    imageAlt: 'Steep open-pit mine high-wall protected with yellow nylon rockfall protection netting at Sandsloot Pit',
    scopeOfWork: [
      'Rope-access rock scaling to safely clear loose rock hazards',
      'Nylon net installation on high walls for rockfall protection',
      'High-wall rock bolting and anchor installation',
      'Bench edge ground support execution in active mining environment',
      'Safety-focused access control and work-zone supervision',
    ],
    technicalDetails: [
      { label: 'Client', value: 'Valterra Platinum Mine' },
      { label: 'Site Location', value: 'Sandsloot Pit' },
      { label: 'Project Year', value: '2024' },
      { label: 'Access Method', value: 'Rope-access geotechnical execution' },
      { label: 'Primary Discipline', value: 'Geotechnical Engineering & Rope Access' },
      { label: 'Ground Support', value: 'Nylon rockfall netting & rock bolting' },
    ],
    relatedServiceIds: ['geotechnical-engineering', 'industrial-safety-products', 'project-management'],
  },
  {
    slug: 'structural-workshop-improvements-portal-frame',
    number: '03',
    title: 'Structural Workshop Improvements & Portal Frame Layout',
    year: '2025',
    location: 'Services Complex',
    client: 'Valterra Platinum Mine',
    category: 'Civil',
    summary:
      '1,200 m² workshop expansion including concrete base construction, portal frame layout, V-drain rehabilitation, and corrosion protection.',
    description:
      'Delivered multidisciplinary structural and civil improvements across a 1,200 square metre industrial workshop facility at the Services Complex. Works unified steel portal frame engineering, heavy-duty concrete base construction, drainage V-drain rehabilitation, and protective coating systems.',
    image: IMAGES.workshopPortal,
    imageAlt: '1,200 square metre industrial steel portal frame workshop with new concrete slab and V-drain channel',
    scopeOfWork: [
      'Structural steel portal frame layout and workshop expansion works',
      'Industrial concrete base and slab construction',
      'Stormwater and wash-bay V-drain rehabilitation',
      'Structural steel corrosion protection system application',
      'Multidisciplinary site coordination within an operational complex',
    ],
    technicalDetails: [
      { label: 'Client', value: 'Valterra Platinum Mine' },
      { label: 'Site Location', value: 'Services Complex' },
      { label: 'Project Year', value: '2025' },
      { label: 'Floor Area', value: '1,200 m²' },
      { label: 'Primary Discipline', value: 'Structural Engineering & Civil Construction' },
      { label: 'Drainage Scope', value: 'Concrete V-drain rehabilitation' },
    ],
    relatedServiceIds: ['structural-engineering', 'civil-construction', 'corrosion-protection', 'dewatering-infrastructure', 'project-management'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Open-Pit Mining Infrastructure & Plant Overview',
    category: 'Project Management',
    location: 'Limpopo Mining Region',
    caption: 'Multidisciplinary contractor support spanning steel structures, civil infrastructure, mechanical piping, and ground support across active South African mining operations.',
    image: IMAGES.heroMining,
    imageAlt: 'Wide view of South African open-pit mining infrastructure and steel processing plant at dusk',
  },
  {
    id: 'gal-2',
    title: 'Heavy Truck Bumper & Impact Shield Fabrication',
    category: 'Structural',
    location: 'Sandsloot Pit · 2025',
    caption: 'Custom heavy-duty protective bumper and shield assembly built for Komatsu and Caterpillar mining trucks.',
    image: IMAGES.truckBumper,
    imageAlt: 'Custom welded steel mining haul truck bumper on fabrication trestles',
    relatedProjectSlug: 'heavy-truck-bumper-shield-fabrication',
  },
  {
    id: 'gal-3',
    title: 'High-Wall Nylon Rockfall Protection Net',
    category: 'Geotechnical',
    location: 'Sandsloot Pit · High Wall',
    caption: 'Yellow nylon rockfall protection netting draped and secured across a steep open-pit high wall to protect haul roads and personnel.',
    image: IMAGES.nylonNetWide,
    imageAlt: 'Wide view of yellow nylon rockfall protection net installed across a steep rock high wall',
    relatedProjectSlug: 'slope-stabilisation-net-ground-support',
  },
  {
    id: 'gal-3b',
    title: 'Rope-Access Nylon Net Installation',
    category: 'Geotechnical',
    location: 'Sandsloot Pit · Rope Access',
    caption: 'Rope-access technicians working on steep high-wall terrain installing and securing nylon rockfall protection netting.',
    image: IMAGES.nylonNetRopeAccess,
    imageAlt: 'Rope-access technicians installing yellow nylon rockfall protection netting on a steep high wall',
    relatedProjectSlug: 'slope-stabilisation-net-ground-support',
  },
  {
    id: 'gal-3c',
    title: 'High-Wall Reinforcement Mesh & Rock Bolting',
    category: 'Geotechnical',
    location: 'Sandsloot Pit · 2024',
    caption: 'Galvanized steel mesh netting anchored with rock bolts across fractured high-wall benches following rope-access scaling.',
    image: IMAGES.slopeStabilisation,
    imageAlt: 'Open-pit mine high-wall stabilized with galvanized steel mesh and rock bolts',
    relatedProjectSlug: 'slope-stabilisation-net-ground-support',
  },
  {
    id: 'gal-4',
    title: '1,200 m² Portal Frame Workshop & Concrete Base',
    category: 'Civil',
    location: 'Services Complex · 2025',
    caption: 'Workshop expansion featuring dark charcoal corrosion-protected steel framing, concrete slab base, and rehabilitated V-drain channel.',
    image: IMAGES.workshopPortal,
    imageAlt: '1,200 m2 dark steel portal frame workshop with concrete slab and V-drain channel',
    relatedProjectSlug: 'structural-workshop-improvements-portal-frame',
  },
  {
    id: 'gal-5',
    title: 'Process Piping Manifold & Industrial HVAC',
    category: 'Mechanical',
    location: 'Industrial Plant Facility',
    caption: 'Flanged carbon and stainless steel process piping assemblies paired with galvanized industrial ventilation ductwork.',
    image: IMAGES.mechanicalPiping,
    imageAlt: 'Process piping manifold, flanged valves, and galvanized industrial HVAC ductwork',
  },
  {
    id: 'gal-6',
    title: 'Industrial Power Distribution & Switchgear',
    category: 'Electrical',
    location: 'Heavy Industrial Facility',
    caption: 'Structured power distribution room featuring matte charcoal control enclosures and overhead galvanized cable management trays.',
    image: IMAGES.electricalSwitchgear,
    imageAlt: 'Industrial electrical switchgear room with steel enclosures and overhead cable trays',
  },
];

export const ACCREDITATIONS: AccreditationItem[] = [
  {
    id: 'bbbee',
    code: '01',
    title: 'BBBEE Level 1 Contributor',
    statusLabel: 'Active Company Credential',
    verificationPending: false,
    summary:
      'Fortech Engineering t/a Dilekedi (Pty) Ltd. maintains Broad-Based Black Economic Empowerment Level 1 status, supporting inclusive procurement across South African mining and industrial supply chains.',
    details: [
      'Retained from current Fortech Engineering company profile',
      'Supports mining and corporate transformation procurement objectives',
      'Official affidavit/certificate available on formal tender request',
    ],
    note: 'Current certificate copies are issued directly through our office during supplier onboarding and tender submissions.',
  },
  {
    id: 'sans',
    code: '02',
    title: 'SANS Compliance',
    statusLabel: 'Standards Alignment',
    verificationPending: false,
    summary:
      'Engineering calculations, structural steelwork, fabrication workflows, civil works, and electrical support are executed in alignment with applicable South African National Standards (SANS).',
    details: [
      'Structural, civil, and mechanical engineering alignment',
      'Fabrication and protective coating quality discipline',
      'Site safety and technical documentation practices',
    ],
    note: 'Specific SANS code compliance schedules are defined per project scope and engineering specification.',
  },
  {
    id: 'iso-9001',
    code: '03',
    title: 'ISO 9001:2015 Quality Management',
    statusLabel: 'Listed · Subject to Verification',
    verificationPending: true,
    summary:
      'ISO 9001:2015 certification is retained as listed on the existing Fortech Engineering website. Quality management systems guide documentation control, execution consistency, and client handover.',
    details: [
      'Listed on existing Fortech Engineering company website',
      'No unverified certificate number published on this site',
      'Verification documentation provided upon direct enquiry',
    ],
    note: 'Please request current audit status and certified documentation directly from info@fortechengineering.co.za prior to formal tender award.',
  },
  {
    id: 'saint-gobain',
    code: '04',
    title: 'Saint-Gobain Preferred Integration Partner',
    statusLabel: 'Listed · Subject to Verification',
    verificationPending: true,
    summary:
      'Listed on the existing Fortech Engineering website as a Saint-Gobain preferred integration partner covering architectural insulation, thermal and acoustic lining, Gyproc and Isover systems, dry-lining, and passive fire protection.',
    details: [
      'Retained as listed on existing Fortech Engineering profile',
      'Manufacturer guarantees displayed only where project-verified',
      'Covers Gyproc, Isover, dry-lining, and passive fire systems',
    ],
    note: 'Official partner verification letters and product-specific warranties are supplied on a per-project basis upon confirmation.',
  },
];

export const SECTORS = [
  {
    title: 'Open-Pit & Platinum Mining',
    description:
      'Fleet protection fabrication, high-wall slope stabilisation, rope-access scaling, pit dewatering support, and operational workshop infrastructure.',
  },
  {
    title: 'Heavy Industrial Facilities',
    description:
      'Structural portal frames, heavy concrete bases, industrial HVAC, process piping, corrosion protection systems, and electrical distribution.',
  },
  {
    title: 'Civil & Site Infrastructure',
    description:
      'Concrete construction, V-drain rehabilitation, industrial building expansions, drainage infrastructure, and site rehabilitation works.',
  },
  {
    title: 'Architectural Building Envelopes',
    description:
      'Integration of thermal insulation, acoustic lining, dry-lining partitions, and passive fire protection for control rooms and industrial offices.',
  },
];

export const WHY_CHOOSE = [
  {
    number: '01',
    title: 'Multidisciplinary Engineering Capability',
    description:
      'Mechanical, structural, civil, electrical, fabrication, and geotechnical capabilities unified under one accountable South African contractor.',
  },
  {
    number: '02',
    title: 'BBBEE Level 1 Contribution',
    description:
      'Supporting mining and heavy industrial procurement mandates with Level 1 Broad-Based Black Economic Empowerment status.',
  },
  {
    number: '03',
    title: 'Engineering Calculations & Technical Design',
    description:
      'Solutions grounded in P&ID schematics, 3D CAD modelling, FEA, BIM coordination, and SANS-aligned engineering practice.',
  },
  {
    number: '04',
    title: 'Safety-Focused Project Execution',
    description:
      'Disciplined work execution across active mining pits, rope-access high-walls, fabrication workshops, and heavy industrial complexes.',
  },
  {
    number: '05',
    title: 'Saint-Gobain Integration Partnership',
    description:
      'Access to Gyproc, Isover, dry-lining, thermal, acoustic, and passive fire protection lining systems for specialized facility requirements.',
  },
  {
    number: '06',
    title: 'Mining & Heavy Industrial Experience',
    description:
      'Proven delivery record supporting Valterra Platinum Mine across Sandsloot Pit and the Services Complex in Limpopo.',
  },
];

export const COMPANY_VALUES = [
  {
    title: 'Safety Without Compromise',
    description:
      'Every fabrication weld, rope-access rock scaling shift, and workshop construction task begins with hazard identification and disciplined execution.',
  },
  {
    title: 'Technical Integrity',
    description:
      'We engineer to specification using sound calculations, verifiable materials, and clear documentation rather than shortcuts.',
  },
  {
    title: 'Accountable Delivery',
    description:
      'Clients deal directly with experienced engineering leadership committed to transparent communication, realistic schedules, and durable results.',
  },
  {
    title: 'Local Capability & Growth',
    description:
      'Operating from Mokopane in Limpopo, we contribute to South Africa’s industrial capacity and mining supply chain development.',
  },
];

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Mechanical',
  'Structural',
  'Electrical',
  'Civil',
  'Geotechnical',
  'Project Management',
];
