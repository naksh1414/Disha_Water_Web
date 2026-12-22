// Built-in content: shown when there is no database, and the source for `npm run seed`.
import { FOUNDER_NOTE } from "./schemas";
import type { CertificateInput, GalleryPhotoInput, IndustryInput, SolutionInput, ProductInput, ServiceInput, ProjectInput, SettingsInput } from "./schemas";

export const defaultProducts: Omit<ProductInput, "details" | "order" | "published">[] = [
  {
    category: "BAR SCREEN",
    description:
      "Screens designed to filter out large solids from raw wastewater at the initial treatment stage.",
    image: "/images/Speco-Wastemaster-Screw-Screen.webp",
    items: ["Step Screen", "Hole Screen", "Screw Screen"],
  },
  {
    category: "CLARIFIERS",
    description:
      "Used for sedimentation of solids, separating them from water by gravity in water treatment processes.",
    image: "/images/Lamella.webp",
    items: [
      "Clarifloculator",
      "Lamella",
      "Reactivator",
      "High rate Solid Contact",
      "Precipitators",
      "Multidirectional Flow Clarifier",
    ],
  },
  {
    category: "FILTERS",
    description:
      "Various filters for removing fine particles, turbidity, and organic contaminants from water.",
    image: "/images/different-carbon-filters.webp",
    items: [
      "Gravity",
      "Pressure Sand",
      "Upflow",
      "Activated Carbon",
      "Continuous cleaning filter",
      "Monovalve",
      "Auto Valveless Gravity Filter",
    ],
  },
  {
    category: "MEMBRANE SEPARATION SYSTEMS",
    description:
      "Advanced membrane technologies for fine filtration and purification of water.",
    image: "/images/membrane.webp",
    items: ["Micron", "Ultra filtration", "Reverse Osmosis"],
  },
  {
    category: "DESALINATION SYSTEMS",
    description:
      "Systems designed to remove salt and other minerals from brackish and sea water.",
    image: "/images/distillation.webp",
    items: ["Brackish & Sea Water"],
  },
  {
    category: "WATER SOFTENERS",
    description:
      "Treat hard water by removing calcium and magnesium using chemical and ion exchange methods.",
    image: "/images/softner.webp",
    items: ["Cold Lime", "Hot Lime/ Soda", "Base Exchanger"],
  },
  {
    category: "DEIONISERS",
    description:
      "Used to remove ionic impurities from water through ion exchange for ultra-pure applications.",
    image: "/gallery/03.webp",
    items: [
      "Down Flow",
      "Up Flow",
      "Counter flow",
      "Split flow",
      "Two Bed",
      "Three Bed",
      "Four Bed",
      "Mixed Bed",
    ],
  },
].map((p, i) => ({ ...p, details: "", order: i, published: true })) as ProductInput[];

export const defaultProjects: ProjectInput[] = [
  {
    title: 'STP - Irrigation & Public Health',
    category: 'municipal',
    image: '/images/stock/19281034.webp',
    description: 'Sewage Treatment Plant for public health and sanitation improvement.',
    client: 'Irrigation & Public Health',
    location: 'Dharamshala',
    status: 'Ongoing',
    capacity: '2.5 MLD',
    features: ['Sewage treatment', 'Public sector', 'Municipal utility']
  },
  {
    title: 'STP - Irrigation & Public Health',
    category: 'municipal',
    image: '/images/stock/19517566.webp',
    description: 'Medium capacity STP project in Himachal Pradesh.',
    client: 'Irrigation & Public Health',
    location: 'Hamirpur (HP)',
    status: 'Ongoing',
    capacity: '600 KLD',
    features: ['Municipal STP', 'Medium scale', 'Public health']
  },
  {
    title: 'STP - Cantonment Board',
    category: 'municipal',
    image: '/images/stock/19281034.webp',
    description: 'Sewage treatment plant for defense residential area.',
    client: 'Cantonment Board',
    location: 'Meerut',
    status: 'Ongoing',
    capacity: '700 KLD',
    features: ['Defense housing', 'Sewage purification', 'Effluent processing']
  },
  {
    title: 'ETP - Nagar Nigam',
    category: 'municipal',
    image: '/images/stock/19517566.webp',
    description: 'Effluent treatment plant handling large capacity waste.',
    client: 'Nagar Nigam',
    location: 'Aligarh',
    status: 'Completed',
    capacity: '800 KLD',
    features: ['Effluent treatment', 'Urban waste', 'High capacity']
  },
  {
    title: 'WTP - DAV Public School',
    category: 'educational',
    image: '/images/stock/416528.webp',
    description: 'Water treatment system installed for school campuses.',
    client: 'DAV Public School',
    location: 'Noida',
    status: 'Completed',
    capacity: 'N/A',
    features: ['Safe drinking water', 'Educational institute', 'Water purification']
  },
  {
    title: 'WTP - Sahara India Financial Corporation',
    category: 'corporate',
    image: '/images/membrane.webp',
    description: 'Water treatment project for large financial corporation.',
    client: 'Sahara India Financial Corporation',
    location: 'Noida',
    status: 'Completed',
    capacity: 'N/A',
    features: ['Corporate utility', 'Clean water supply', 'Office water needs']
  },
  {
    title: 'WTP - Shanti Gopal Hospital',
    category: 'commercial',
    image: '/images/stock/35627363.webp',
    description: 'Purification system for medical-grade water usage.',
    client: 'Shanti Gopal Hospital',
    location: 'Indirapuram, Ghaziabad',
    status: 'Completed',
    capacity: 'N/A',
    features: ['Medical standards', 'Ultra-pure water', 'Hospital compliance']
  },
  {
    title: 'WTP - Ashok Memorial Public School',
    category: 'educational',
    image: '/images/stock/416528.webp',
    description: 'Water treatment plant installed for academic safety.',
    client: 'Ashok Memorial Public School',
    location: 'Faridabad',
    status: 'Completed',
    capacity: 'N/A',
    features: ['School safety', 'Clean water', 'Drinking water solution']
  },
  {
    title: 'Water Distribution - UP Irrigation Department',
    category: 'municipal',
    image: '/images/stock/19517566.webp',
    description: '5km pumping and water distribution network for irrigation.',
    client: 'UP Irrigation Department',
    location: 'Mahoba',
    status: 'Completed',
    capacity: 'N/A',
    features: ['Water network', 'Agriculture support', 'State infrastructure']
  }
].map((p, i) => ({ ...p, order: i, published: true })) as ProjectInput[];

export const defaultSettings: SettingsInput = {
  homeStats: [
    { number: "500+", label: "Projects Delivered" },
    { number: "15+", label: "Years Excellence" },
    { number: "50+", label: "Expert Team" },
    { number: "24/7", label: "Support Promise" },
  ],
  worksStats: [
    { number: "500+", label: "Projects Completed" },
    { number: "50M+", label: "Gallons Processed Daily" },
    { number: "15+", label: "Years Experience" },
    { number: "100%", label: "Client Satisfaction" },
  ],
  youtubeChannel: "https://www.youtube.com/@mrgarg7285",
  founderName: "",
  founderRole: "Founder",
  founderPhoto: "",
  founderNote: FOUNDER_NOTE,
  mapLink: "https://www.google.com/maps/dir//Disha+water+Treatments+Pvt+Ltd,+Block-A-4%2F5,+Sector+80+Rd,+Phase-2,+Noida,+Uttar+Pradesh+201305/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x390cefe3676fd6f7:0x627139d87f312b62",
  phones: ["+91 9899170571", "+91 9873355052"],
  email: "rahulgarg365@yahoo.co.in",
  address: "A 4/5, Sector 80, Phase II Noida 201305 U.P. INDIA",
  hours: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 9:00 AM - 5:00 PM"],
};

export const defaultCertificates: CertificateInput[] = [
  { title: "Sewerage Scheme, Baijnath & Paprola", client: "Jal Shakti Division Baijnath, Himachal Pradesh", detail: "1.46 MLD STP, Zone-II, with 1 year O&M", file: "/experience/baijnath-146-mld.pdf", image: "/experience/baijnath-146-mld.jpg", order: 0, published: true },
  { title: "600 KLD Sewage Treatment Plant, Hamirpur", client: "IPH Department, Himachal Pradesh", detail: "Revised experience certificate", file: "/experience/hamirpur-600-kld.pdf", image: "/experience/hamirpur-600-kld.jpg", order: 1, published: true },
  { title: "Tender experience certificate 1", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/01.pdf", image: "/experience/tender/01.jpg", order: 3, published: true },
  { title: "Tender experience certificate 2", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/02.pdf", image: "/experience/tender/02.jpg", order: 4, published: true },
  { title: "Tender experience certificate 3", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/03.pdf", image: "/experience/tender/03.jpg", order: 5, published: true },
  { title: "Tender experience certificate 4", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/04.pdf", image: "/experience/tender/04.jpg", order: 6, published: true },
  { title: "Tender experience certificate 5", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/05.pdf", image: "/experience/tender/05.jpg", order: 7, published: true },
  { title: "Tender experience certificate 6", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/06.pdf", image: "/experience/tender/06.jpg", order: 8, published: true },
  { title: "Tender experience certificate 7", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/07.pdf", image: "/experience/tender/07.jpg", order: 9, published: true },
  { title: "Tender experience certificate 8", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/08.pdf", image: "/experience/tender/08.jpg", order: 10, published: true },
  { title: "Tender experience certificate 9", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/09.pdf", image: "/experience/tender/09.jpg", order: 11, published: true },
  { title: "Tender experience certificate 10", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/10.pdf", image: "/experience/tender/10.jpg", order: 12, published: true },
  { title: "Tender experience certificate 11", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/11.pdf", image: "/experience/tender/11.jpg", order: 13, published: true },
  { title: "Tender experience certificate 12", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/12.pdf", image: "/experience/tender/12.jpg", order: 14, published: true },
  { title: "Tender experience certificate 13", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/13.pdf", image: "/experience/tender/13.jpg", order: 15, published: true },
  { title: "Tender experience certificate 14", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/14.pdf", image: "/experience/tender/14.jpg", order: 16, published: true },
  { title: "Tender experience certificate 15", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/15.pdf", image: "/experience/tender/15.jpg", order: 17, published: true },
  { title: "Tender experience certificate 16", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/16.pdf", image: "/experience/tender/16.jpg", order: 18, published: true },
  { title: "Tender experience certificate 17", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/17.pdf", image: "/experience/tender/17.jpg", order: 19, published: true },
  { title: "Tender experience certificate 18", client: "", detail: "Similar-work certificate submitted with tenders", file: "/experience/tender/18.pdf", image: "/experience/tender/18.jpg", order: 20, published: true },
  { title: "Dehradun Work Experience", client: "Uttarakhand", detail: "Work experience record", file: "/experience/dehradun.pdf", image: "/experience/dehradun.jpg", order: 21, published: true },
];

export const defaultServices: ServiceInput[] = [
  { title: "Mechanical Design", description: "Custom mechanical solutions for treatment plants, ensuring durability and ease of maintenance.", section: "core", group: "Engineering & Design", icon: "Wrench" },
  { title: "Electricity & Instrumentation Design", description: "Complete electrical layout and automation system design tailored for efficient plant operations.", section: "core", group: "Engineering & Design", icon: "Activity" },
  { title: "Basic / Detailed Engineering", description: "From initial concept to full-scale execution with accurate drawings and technical specs.", section: "core", group: "Engineering & Design", icon: "FileCode" },
  { title: "Procurement", description: "Reliable sourcing of quality components and equipment from trusted manufacturers.", section: "core", group: "Supply & Construction", icon: "ShoppingCart" },
  { title: "BOT (O) Projects", description: "Build-Operate-Transfer projects for infrastructure development and management.", section: "core", group: "Projects, Studies & Consultancy", icon: "Building2" },
  { title: "Equipment Supply", description: "Manufacture and supply of reliable water treatment components.", section: "core", group: "Supply & Construction", icon: "PackageCheck" },
  { title: "Site Supervision", description: "Professional monitoring for installation and commissioning of treatment plants.", section: "core", group: "Supply & Construction", icon: "Eye" },
  { title: "General Contracting", description: "Comprehensive turnkey solutions for civil, mechanical, and electrical works.", section: "core", group: "Supply & Construction", icon: "Briefcase" },
  { title: "Construction & Erection", description: "Execution of infrastructure and system erection as per project specifications.", section: "core", group: "Supply & Construction", icon: "Hammer" },
  { title: "Electricity, Instrumentation & Control", description: "Automation systems using PLC/SCADA with real-time data monitoring.", section: "core", group: "Operation & Support", icon: "Cpu" },
  { title: "Start-up & Commissioning", description: "Testing and fine-tuning of water systems for optimal performance.", section: "core", group: "Operation & Support", icon: "Rocket" },
  { title: "Operation & Maintenance", description: "Long-term system operation contracts ensuring performance and compliance.", section: "core", group: "Operation & Support", icon: "LifeBuoy" },
  { title: "Project Development", description: "Feasibility studies and technical planning from design to deployment.", section: "core", group: "Engineering & Design", icon: "FileText" },
  { title: "Water Management Surveys", description: "Comprehensive analysis of water sources, usage, and conservation strategies.", section: "core", group: "Projects, Studies & Consultancy", icon: "SearchCheck" },
  { title: "R&D, Treatability & Pilot Plant Studies", description: "Pilot-scale testing to validate and optimize treatment processes.", section: "core", group: "Projects, Studies & Consultancy", icon: "FlaskConical" },
  { title: "Design & Engineering", description: "Precise system layout considering site constraints and requirements.", section: "core", group: "Engineering & Design", icon: "PenTool" },
  { title: "Plant & Process Audits", description: "Detailed inspections to assess system efficiency and compliance.", section: "core", group: "Projects, Studies & Consultancy", icon: "ScanSearch" },
  { title: "Project Management", description: "Coordinated delivery of engineering projects on-time and within budget.", section: "core", group: "Supply & Construction", icon: "LayoutDashboard" },
  { title: "Inspection", description: "Thorough examination and testing for quality and safety standards.", section: "core", group: "Operation & Support", icon: "ShieldCheck" },
  { title: "Erection & Commissioning", description: "Installation, integration, and commissioning of treatment equipment.", section: "core", group: "Supply & Construction", icon: "Construction" },
  { title: "Upgradation & Automation of Plant", description: "Modernizing systems with automation and energy-efficient technologies.", section: "core", group: "Operation & Support", icon: "RefreshCw" },
  { title: "O&M Contracts", description: "Maintenance and service-level agreements for plant performance.", section: "core", group: "Operation & Support", icon: "FileCog" },
  { title: "Build-Own-Operate-Maintain/Transfer (BOO/T) Projects", description: "Sustainable infrastructure models under long-term private management.", section: "core", group: "Projects, Studies & Consultancy", icon: "Settings" },
  { title: "Operator Training", description: "Skill development programs for plant operators and staff.", section: "core", group: "Operation & Support", icon: "Users" },
  { title: "Supply of Fabricated Components", description: "Manufacture and delivery of custom-built mechanical components.", section: "core", group: "Supply & Construction", icon: "ArchiveRestore" },
  { title: "Environmental Management Systems & ISO 14000 Consultancy", description: "Support for achieving ISO 14000 certification and EMS best practices.", section: "core", group: "Projects, Studies & Consultancy", icon: "Leaf" },
  { title: "System Design & Engineering", description: "Custom water treatment system design tailored to your specific requirements and site conditions.", section: "additional", group: "", icon: "Settings" },
  { title: "Installation & Commissioning", description: "Professional installation and commissioning services ensuring optimal system performance.", section: "additional", group: "", icon: "Wrench" },
  { title: "Maintenance & Support", description: "24/7 maintenance support and regular servicing to keep your systems running at peak efficiency.", section: "additional", group: "", icon: "Shield" },
  { title: "System Upgrades", description: "Modernization and upgrade services to improve efficiency and extend system lifespan.", section: "additional", group: "", icon: "Zap" },
].map((r) => ({ order: 0, published: true, ...r })) as ServiceInput[];

export const defaultSolutions = [
  {
    "title": "Sewage Treatment Plant",
    "short": "Biological treatment of sewage so it can be safely discharged or reused.",
    "icon": "Waves",
    "image": "/images/stock/19517566.webp",
    "intro": "A sewage treatment plant (STP) removes solids, organic load and pathogens from domestic sewage. We design and build plants for towns and cities and for industrial townships, campuses and commercial complexes.",
    "industrial": [
      "Plants for factory townships, campuses and hotels",
      "Treated water reused for gardening, flushing and cooling",
      "Compact designs where space is limited"
    ],
    "municipal": [
      "Town and city sewerage schemes, sized in MLD",
      "Plants that meet pollution control board discharge norms",
      "Operation and maintenance support after commissioning"
    ],
    "stages": [
      "Screening and grit removal",
      "Equalisation",
      "Biological treatment (ASP, MBBR, SBR or MBR)",
      "Clarification",
      "Disinfection",
      "Sludge handling"
    ],
    "order": 0,
    "details": "<h2>How a sewage treatment plant works</h2><p>Sewage from homes, offices and industrial canteens carries organic matter, suspended solids and bacteria. A sewage treatment plant (STP) removes these in stages, so the treated water can be discharged safely or reused for flushing, gardening and cooling.</p><h3>Key advantages</h3><ul><li><strong>Safe discharge:</strong> treated water that meets the norms set for your site.</li><li><strong>Water reuse:</strong> recycle treated water for flushing, landscaping and cooling, and cut fresh-water demand.</li><li><strong>Compact options:</strong> MBBR, SBR and MBR designs fit where space is limited.</li><li><strong>Low odour:</strong> enclosed, aerated process units keep the plant clean around it.</li><li><strong>Automation:</strong> panel-based control reduces day-to-day operator effort.</li></ul><h3>Where it is used</h3><ul><li>Housing societies and apartment complexes</li><li>Hotels, hospitals and institutions</li><li>Industrial campuses and factories</li><li>Towns and municipal sewage schemes</li></ul><h3>What we do for you</h3><p>We study your sewage load and available space, then design, supply and install the plant. After commissioning we stay available for operation, servicing and spare parts. Send us your details to get a quotation matched to your site.</p>",
    "published": true
  },
  {
    "title": "Effluent Treatment Plant",
    "short": "Treatment of industrial process wastewater to meet discharge norms or enable reuse.",
    "icon": "FlaskConical",
    "image": "/images/stock/2280571.webp",
    "intro": "An effluent treatment plant (ETP) treats wastewater from industrial processes, which differs in each industry. We study the effluent first, then design the stages it needs.",
    "industrial": [
      "Process-specific design for each industry",
      "Neutralisation, chemical and biological treatment",
      "Recovery of treated water for process reuse"
    ],
    "municipal": [
      "Common effluent treatment plants (CETP) for industrial clusters",
      "Shared treatment for groups of small units",
      "Compliance support with the pollution control board"
    ],
    "stages": [
      "Screening and equalisation",
      "Neutralisation",
      "Coagulation and flocculation",
      "Primary clarification",
      "Biological treatment",
      "Polishing and sludge dewatering"
    ],
    "order": 1,
    "details": "",
    "published": true
  },
  {
    "title": "Water Treatment Plant",
    "short": "Clarification and filtration of raw water into safe process or drinking water.",
    "icon": "Droplets",
    "image": "/gallery/11.webp",
    "intro": "A water treatment plant (WTP) turns river, canal, bore or tank water into water fit for drinking or for plant use. The stages depend on what is in your raw water, so we begin with a water analysis.",
    "industrial": [
      "Pre-treatment for boilers, cooling towers and process lines",
      "Iron and manganese removal, softening, demineralisation",
      "Pressure filters and activated carbon filters"
    ],
    "municipal": [
      "Drinking water supply schemes for towns and villages",
      "Clarifiers, rapid gravity filters and disinfection",
      "Treated water storage and distribution support"
    ],
    "stages": [
      "Aeration and pre-chlorination",
      "Coagulation and flocculation",
      "Clarification",
      "Filtration",
      "Disinfection",
      "Treated water storage"
    ],
    "order": 2,
    "details": "",
    "published": true
  },
  {
    "title": "Reverse Osmosis Systems",
    "short": "Membrane desalination and high-purity water for industry and communities.",
    "icon": "Filter",
    "image": "/images/stock/416528.webp",
    "intro": "Reverse osmosis (RO) pushes water through a membrane that holds back dissolved salts and fine contaminants. It is used where water must be much cleaner than filtration alone can make it.",
    "industrial": [
      "High-purity water for process, boiler feed and pharma-grade needs",
      "Reject water reduction and recovery",
      "Skid-mounted systems for quick installation"
    ],
    "municipal": [
      "Brackish water treatment for drinking supply",
      "Community RO plants",
      "Fluoride, nitrate and high-TDS problem waters"
    ],
    "stages": [
      "Pre-treatment (filtration and softening)",
      "Antiscalant and cartridge filtration",
      "High-pressure pumping",
      "RO membrane stage",
      "Post-treatment and storage",
      "Membrane cleaning cycle"
    ],
    "order": 3,
    "details": "",
    "published": true
  },
  {
    "title": "Ultrafiltration Plant",
    "short": "Fine membrane filtration that removes turbidity, bacteria and suspended particles.",
    "icon": "ListFilter",
    "image": "/images/membrane.webp",
    "intro": "Ultrafiltration (UF) uses hollow-fibre membranes with very small pores. It removes suspended solids, bacteria and many viruses without adding chemicals to the water.",
    "industrial": [
      "Protecting RO membranes as pre-treatment",
      "Polishing treated wastewater for reuse",
      "Process water that needs low turbidity"
    ],
    "municipal": [
      "Drinking water filtration from surface sources",
      "Polishing treated sewage for reuse",
      "Compact alternative to conventional clarification"
    ],
    "stages": [
      "Strainer or screen filtration",
      "UF membrane filtration",
      "Backwash and air scour",
      "Chemical enhanced cleaning",
      "Treated water tank",
      "Automation and monitoring"
    ],
    "order": 4,
    "details": "",
    "published": true
  },
  {
    "title": "Membrane Systems",
    "short": "MBR, nanofiltration, microfiltration and other membrane-based treatment.",
    "icon": "Layers",
    "image": "/images/stock/35627363.webp",
    "intro": "Membrane systems cover the wider family of membrane treatment: microfiltration, ultrafiltration, nanofiltration and reverse osmosis, and membrane bioreactors (MBR) that combine biological treatment with membrane separation.",
    "industrial": [
      "Membrane bioreactors for compact effluent treatment",
      "Water recovery and reuse in plants",
      "Selecting the right membrane for the duty"
    ],
    "municipal": [
      "MBR sewage plants where land is scarce",
      "High-quality treated water for reuse",
      "Upgrading older plants with membrane stages"
    ],
    "stages": [
      "Feed analysis and membrane selection",
      "Pre-treatment",
      "Membrane stage",
      "Cleaning and maintenance cycle",
      "Instrumentation and control",
      "Operator training"
    ],
    "order": 5,
    "published": true
  }
] as SolutionInput[];

export const defaultIndustries: IndustryInput[] = [
  { title: "Pharma", text: "Effluent and process-water treatment for pharmaceutical units, from purified water systems to effluent plants designed for environmental compliance.", image: "/images/deionizer.webp" },
  { title: "Dairy", text: "Effluent treatment plants for milk processing and dairy units, handling wash water and process waste, with treated water ready for reuse.", image: "/gallery/09.webp" },
  { title: "Dyeing", text: "Treatment of dyeing and textile effluent, plus softening and RO systems for the process water these units depend on.", image: "/gallery/05.webp" },
  { title: "Sugar", text: "Effluent and water treatment plants for sugar mills, sized for seasonal, high-volume flows and built for continuous operation.", image: "/gallery/07.webp" },
].map((r) => ({ order: 0, published: true, ...r })) as IndustryInput[];

export const defaultGallery: GalleryPhotoInput[] = [
  { image: "/gallery/01.webp", alt: "Treatment plant settling tanks" },
  { image: "/gallery/02.webp", alt: "Tank with inclined screen" },
  { image: "/gallery/03.webp", alt: "Aeration tank with dosing pipework" },
  { image: "/gallery/04.webp", alt: "Covered treatment tank" },
  { image: "/gallery/05.webp", alt: "Pumps and pipework at the plant" },
  { image: "/gallery/06.webp", alt: "Treatment tank with green walkway" },
  { image: "/gallery/07.webp", alt: "Plant units on the hillside" },
  { image: "/gallery/08.webp", alt: "Concrete chamber with outlet pipe" },
  { image: "/gallery/09.webp", alt: "Clarifier tank" },
  { image: "/gallery/10.webp", alt: "Tank with control panel" },
  { image: "/gallery/11.webp", alt: "Blue pressure filters" },
].map((r) => ({ order: 0, published: true, ...r })) as GalleryPhotoInput[];
