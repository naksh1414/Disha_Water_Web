// Built-in content: shown when there is no database, and the source for `npm run seed`.
import { FOUNDER_NOTE } from "./schemas";
import type { CertificateInput, GalleryPhotoInput, IndustryInput, SolutionInput, ProductInput, ServiceInput, ProjectInput, SettingsInput } from "./schemas";

export const defaultProducts: Omit<ProductInput, "details" | "order" | "published">[] = [
  {
    category: "BAR SCREEN",
    description:
      "Screens that take rags, plastics and other large solids out of raw sewage or effluent at the inlet, protecting the pumps and process units that follow.",
    image: "/images/illustrations/product-screen.webp",
    details:
      "<h2>Protection at the plant inlet</h2><p>Screening is the first stage of almost every sewage or effluent treatment plant. Solids that pass the inlet can choke pumps, block pipelines and settle in tanks, so the choice of screen affects the whole plant.</p><h3>What we check before selecting a screen</h3><ul><li>Peak and average flow</li><li>Channel width, depth and water level</li><li>Type and size of solids expected</li><li>Manual or mechanical cleaning</li><li>How screenings will be collected and removed</li></ul><p>We supply screens as part of a complete plant or as separate equipment for an existing inlet channel.</p><p>Used in <a href=\"/solutions/sewage-treatment-plant\">sewage treatment plants</a> and <a href=\"/solutions/effluent-treatment-plant\">effluent treatment plants</a>.</p>",
    items: ["Step Screen", "Hole Screen", "Screw Screen"],
  },
  {
    category: "CLARIFIERS",
    description:
      "Clarifiers separate suspended solids from water by gravity settling. Used for raw water, primary treatment and settling after biological treatment.",
    image: "/images/illustrations/product-clarifier.webp",
    details:
      "<h2>Settling solids out of water</h2><p>In a clarifier, water slows down so that suspended solids can settle. Clear water leaves from the top and sludge is drawn from the bottom. Lamella designs add inclined plates, which give more settling area in a smaller footprint.</p><h3>What decides the type</h3><ul><li>Flow rate and variation in flow</li><li>Suspended solids and how readily they settle</li><li>Need for coagulant or flocculant dosing</li><li>Land available</li><li>Sludge handling arrangement</li></ul><p>Our scope can cover design, supply, erection and commissioning, along with the related civil and electrical works.</p><p>Used in <a href=\"/solutions/water-treatment-plant\">water</a>, <a href=\"/solutions/sewage-treatment-plant\">sewage</a> and <a href=\"/solutions/effluent-treatment-plant\">effluent treatment plants</a>.</p>",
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
      "Gravity and pressure filters that remove fine particles and turbidity. Activated carbon filters also reduce odour, colour and organic matter.",
    image: "/images/illustrations/product-filters.webp",
    details:
      "<h2>Filtration for raw and treated water</h2><p>Filters polish water after settling, protect softeners and membranes, and improve treated water before reuse. Sand media holds back fine particles. Activated carbon adsorbs organic matter, colour and odour.</p><h3>What we need to size a filter</h3><ul><li>Flow rate and hours of operation</li><li>Inlet turbidity and suspended solids</li><li>Outlet quality required</li><li>Available pressure</li><li>Water available for backwashing</li></ul><p>Filters can be supplied as single units or built into a complete water, sewage or effluent treatment plant.</p><p>Used in <a href=\"/solutions/water-treatment-plant\">water treatment plants</a> and ahead of <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis systems</a>.</p>",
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
      "Micron filtration, ultrafiltration and reverse osmosis systems for water that needs finer treatment than conventional filters can give.",
    image: "/images/illustrations/product-membrane.webp",
    details:
      "<h2>Fine separation, chosen by pore size</h2><p>Each membrane process removes a different range of contaminants. Micron filtration removes fine particles. Ultrafiltration also holds back bacteria and colloids. Reverse osmosis removes most dissolved salts.</p><h3>Getting the pre-treatment right</h3><p>Membranes foul quickly when the feed water is not prepared properly. We review the feed water analysis first, then select the pre-treatment, membrane and cleaning arrangement together.</p><ul><li>Feed water analysis and temperature</li><li>Treated water quality and quantity required</li><li>Reject water disposal or reuse</li><li>Cleaning chemicals and operator skill</li></ul><p>Read more about <a href=\"/solutions/ultrafiltration-plant\">ultrafiltration</a>, <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis</a> and <a href=\"/solutions/membrane-systems\">MBR systems</a>.</p>",
    items: ["Micron", "Ultra filtration", "Reverse Osmosis"],
  },
  {
    category: "DESALINATION SYSTEMS",
    description:
      "Systems that remove dissolved salts from brackish water and sea water to make it suitable for process or drinking use.",
    image: "/images/illustrations/product-desalination.webp",
    details:
      "<h2>Fresh water from saline sources</h2><p>Where ground water is brackish or sea water is the only source, desalination reduces dissolved salts to the level the application needs. Reverse osmosis pushes water through a membrane at high pressure and leaves a concentrated reject stream.</p><h3>Planning points</h3><ul><li>Salinity of the source water</li><li>Pre-treatment for solids, hardness and organic matter</li><li>Treated water quality for drinking or process use</li><li>Power supply and pumping pressure</li><li>Disposal of the concentrated reject</li></ul><p>A water analysis is the starting point for any desalination design.</p><p>Read more about <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis systems</a>.</p>",
    items: ["Brackish & Sea Water"],
  },
  {
    category: "WATER SOFTENERS",
    description:
      "Softeners that remove calcium and magnesium hardness by lime treatment or ion exchange, reducing scale in boilers, cooling systems and pipelines.",
    image: "/images/illustrations/product-softener.webp",
    details:
      "<h2>Control hardness before it forms scale</h2><p>Hard water leaves scale on heat transfer surfaces and inside pipes. Base exchange softeners swap calcium and magnesium for sodium using a resin bed that is regenerated with salt. Lime and lime-soda processes precipitate hardness and suit larger flows.</p><h3>Information that helps us size a softener</h3><ul><li>Total hardness and flow rate</li><li>Hours of operation each day</li><li>Outlet hardness required</li><li>Space for the vessel and brine tank</li><li>Preferred level of automation</li></ul><p>Often used in <a href=\"/solutions/water-treatment-plant\">water treatment plants</a> for boilers and cooling systems. For demineralised water, see <a href=\"/products/deionisers\">deionisers</a>.</p>",
    items: ["Cold Lime", "Hot Lime/ Soda", "Base Exchanger"],
  },
  {
    category: "DEIONISERS",
    description:
      "Ion exchange systems that remove dissolved salts to produce demineralised water for boilers, laboratories and process use.",
    image: "/images/illustrations/product-deioniser.webp",
    details:
      "<h2>Demineralised water by ion exchange</h2><p>A deioniser passes water through cation and anion exchange resins, which remove dissolved salts. Two-bed units suit general demineralisation. Mixed bed units polish the water further where higher purity is needed.</p><h3>Choosing the arrangement</h3><ul><li>Dissolved salts in the feed water</li><li>Conductivity and silica limits at the outlet</li><li>Flow rate and time between regenerations</li><li>Handling and neutralising regeneration waste</li><li>Storage and distribution of treated water</li></ul><p>We can also review an existing deioniser as part of a plant and process audit.</p><p>Often placed after <a href=\"/products/filters\">filters</a> in a <a href=\"/solutions/water-treatment-plant\">water treatment plant</a>. For hardness alone, see <a href=\"/products/water-softeners\">water softeners</a>.</p>",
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
].map((p, i) => ({ ...p, order: i, published: true })) as ProductInput[];

export const defaultProjects: ProjectInput[] = [
  {
    title: "2.5 MLD STP, Dharamshala",
    category: 'municipal',
    image: "/images/illustrations/stp-hills.webp",
    description: "Sewage treatment plant of 2.5 MLD capacity at Dharamshala for the Irrigation & Public Health Department, Himachal Pradesh.",
    client: "Irrigation & Public Health Department, Himachal Pradesh",
    location: 'Dharamshala',
    status: 'Ongoing',
    capacity: '2.5 MLD',
    features: ["Sewage treatment", "2.5 MLD", "Government department"]
  },
  {
    title: "600 KLD STP, Hamirpur",
    category: 'municipal',
    image: "/images/illustrations/stp-hills.webp",
    description: "Sewage treatment plant of 600 KLD capacity at Hamirpur for the Irrigation & Public Health Department, Himachal Pradesh.",
    client: "Irrigation & Public Health Department, Himachal Pradesh",
    location: 'Hamirpur (HP)',
    status: 'Ongoing',
    capacity: '600 KLD',
    features: ["Sewage treatment", "600 KLD", "Government department"]
  },
  {
    title: "700 KLD STP, Cantonment Board",
    category: 'municipal',
    image: "/images/illustrations/stp-town.webp",
    description: "Sewage treatment plant of 700 KLD capacity for a Cantonment Board.",
    client: 'Cantonment Board',
    location: 'Meerut',
    status: 'Ongoing',
    capacity: '700 KLD',
    features: ["Sewage treatment", "700 KLD", "Cantonment area"]
  },
  {
    title: "800 KLD ETP, Nagar Nigam",
    category: 'municipal',
    image: "/images/illustrations/etp-plant.webp",
    description: "Effluent treatment plant of 800 KLD capacity for a Nagar Nigam (municipal corporation).",
    client: 'Nagar Nigam',
    location: 'Aligarh',
    status: 'Completed',
    capacity: '800 KLD',
    features: ["Effluent treatment", "800 KLD", "Municipal body"]
  },
  {
    title: "WTP, DAV Public School",
    category: 'educational',
    image: "/images/illustrations/wtp-school.webp",
    description: "Water treatment plant for the school campus.",
    client: 'DAV Public School',
    location: 'Noida',
    status: 'Completed',
    capacity: "",
    features: ["Water treatment", "Educational institution"]
  },
  {
    title: "WTP, Sahara India Financial Corporation",
    category: 'corporate',
    image: "/images/illustrations/wtp-office.webp",
    description: "Water treatment plant for a corporate facility.",
    client: 'Sahara India Financial Corporation',
    location: 'Noida',
    status: 'Completed',
    capacity: "",
    features: ["Water treatment", "Corporate facility"]
  },
  {
    title: "WTP, Shanti Gopal Hospital",
    category: 'commercial',
    image: "/images/illustrations/wtp-hospital.webp",
    description: "Water treatment plant for the hospital.",
    client: 'Shanti Gopal Hospital',
    location: 'Indirapuram, Ghaziabad',
    status: 'Completed',
    capacity: "",
    features: ["Water treatment", "Healthcare facility"]
  },
  {
    title: "WTP, Ashok Memorial Public School",
    category: 'educational',
    image: "/images/illustrations/wtp-school.webp",
    description: "Water treatment plant for the school campus.",
    client: 'Ashok Memorial Public School',
    location: 'Faridabad',
    status: 'Completed',
    capacity: "",
    features: ["Water treatment", "Educational institution"]
  },
  {
    title: "Water Distribution, UP Irrigation Department",
    category: 'municipal',
    image: "/images/illustrations/water-distribution.webp",
    description: "Water distribution work for the Uttar Pradesh Irrigation Department.",
    client: 'UP Irrigation Department',
    location: 'Mahoba',
    status: 'Completed',
    capacity: "",
    features: ["Water distribution", "Government department"]
  }
].map((p, i) => ({ ...p, order: i, published: true })) as ProjectInput[];

export const defaultSettings: SettingsInput = {
  homeStats: [
    { number: "500+", label: "Projects Delivered" },
    { number: "20+", label: "Years of Experience" },
    { number: "50+", label: "Team Members" },
    { number: "24/7", label: "Maintenance Support" },
  ],
  worksStats: [
    { number: "500+", label: "Projects Completed" },
    { number: "50M+", label: "Gallons Treated Daily" },
    { number: "20+", label: "Years of Experience" },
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
  { title: "1.46 MLD STP, Baijnath & Paprola Sewerage Scheme", client: "Jal Shakti Division Baijnath, Himachal Pradesh", detail: "1.46 MLD STP, Zone-II, with 1 year O&M", file: "/experience/baijnath-146-mld.pdf", image: "/experience/baijnath-146-mld.jpg", order: 0, published: true },
  { title: "600 KLD Sewage Treatment Plant, Hamirpur", client: "Irrigation & Public Health Department, Himachal Pradesh", detail: "Experience certificate for the 600 KLD STP at Hamirpur", file: "/experience/hamirpur-600-kld.pdf", image: "/experience/hamirpur-600-kld.jpg", order: 1, published: true },
  { title: "600 KLD STP, Hamirpur (2023 certificate)", client: "Irrigation & Public Health Department, Himachal Pradesh", detail: "Performance certificate issued in November 2023", file: "/experience/tender/01.pdf", image: "/experience/tender/01.jpg", order: 3, published: true },
  { title: "350 KLD STP/ETP, Girdhari Lal Hospital (2023)", client: "Municipal Corporation of Delhi", detail: "Performance certificate with five years of O&M", file: "/experience/tender/03.pdf", image: "/experience/tender/03.jpg", order: 5, published: true },
  { title: "350 KLD ETP, Girdhari Lal Hospital (2018)", client: "North Delhi Municipal Corporation", detail: "Performance certificate for installation and commissioning", file: "/experience/tender/04.pdf", image: "/experience/tender/04.jpg", order: 6, published: true },
  { title: "350 KLD STP/ETP, Kasturba Hospital (2023)", client: "Municipal Corporation of Delhi", detail: "Performance certificate with five years of O&M", file: "/experience/tender/06.pdf", image: "/experience/tender/06.jpg", order: 8, published: true },
  { title: "350 KLD ETP, Kasturba Hospital (2018)", client: "North Delhi Municipal Corporation", detail: "Performance certificate for installation and commissioning", file: "/experience/tender/07.pdf", image: "/experience/tender/07.jpg", order: 9, published: true },
  { title: "2.5 MLD STP Retrofit, Dharamshala", client: "Irrigation & Public Health Division, Dharamshala, Himachal Pradesh", detail: "Performance certificate for the 2.5 MLD MBBR retrofit", file: "/experience/tender/09.pdf", image: "/experience/tender/09.jpg", order: 11, published: true },
  { title: "Work Experience, Dehradun", client: "Uttarakhand", detail: "Work experience certificate, Dehradun", file: "/experience/dehradun.pdf", image: "/experience/dehradun.jpg", order: 21, published: true },
];

export const defaultServices: ServiceInput[] = [
  { title: "Mechanical Design", description: "Sizing and layout of tanks, pumps, piping and process equipment, with access planned for inspection and maintenance.", section: "core", group: "Engineering & Design", icon: "Wrench" },
  { title: "Electrical & Instrumentation Design", description: "Power distribution, motor control, cabling and field instruments designed around the way the plant will be operated.", section: "core", group: "Engineering & Design", icon: "Activity" },
  { title: "Basic & Detailed Engineering", description: "Process calculations, flow diagrams, general arrangement drawings and equipment specifications, from concept through to execution.", section: "core", group: "Engineering & Design", icon: "FileCode" },
  { title: "Procurement", description: "Purchase of equipment and materials against the approved project specification, coordinated with the site schedule.", section: "core", group: "Supply & Construction", icon: "ShoppingCart" },
  { title: "BOT & BOOT Projects", description: "Build-Operate-Transfer and Build-Own-Operate-Transfer projects, where we build and run the plant for an agreed period before handover.", section: "core", group: "Projects, Studies & Consultancy", icon: "Building2" },
  { title: "Equipment Supply", description: "Supply of screens, clarifiers, filters, softeners, membranes and related equipment for new and existing plants.", section: "core", group: "Supply & Construction", icon: "PackageCheck" },
  { title: "Site Supervision", description: "Supervision of civil, mechanical and electrical work at site, checked against approved drawings and specifications.", section: "core", group: "Supply & Construction", icon: "Eye" },
  { title: "General Contracting", description: "One contract covering the civil, mechanical and electrical works for a treatment plant.", section: "core", group: "Supply & Construction", icon: "Briefcase" },
  { title: "Construction & Erection", description: "Construction of plant structures and erection of equipment, piping and supports to project specifications.", section: "core", group: "Supply & Construction", icon: "Hammer" },
  { title: "Electrical, Instrumentation & Control", description: "Installation of control panels, instruments and PLC/SCADA systems for monitoring and controlling the plant.", section: "core", group: "Operation & Support", icon: "Cpu" },
  { title: "Start-up & Commissioning", description: "Equipment checks, trial runs and process adjustment to bring the plant into regular operation.", section: "core", group: "Operation & Support", icon: "Rocket" },
  { title: "Operation & Maintenance", description: "Day-to-day running of the plant, including process checks, routine servicing and upkeep of equipment.", section: "core", group: "Operation & Support", icon: "LifeBuoy" },
  { title: "Project Development", description: "Early-stage planning: capacity, treatment process, site constraints and scope, before detailed design begins.", section: "core", group: "Engineering & Design", icon: "FileText" },
  { title: "Water Management Surveys", description: "Study of water sources, consumption, losses and wastewater on your site, with options for conservation and reuse.", section: "core", group: "Projects, Studies & Consultancy", icon: "SearchCheck" },
  { title: "R&D, Treatability & Pilot Plant Studies", description: "Laboratory and pilot-scale trials on your water or effluent to confirm the treatment process before full-scale design.", section: "core", group: "Projects, Studies & Consultancy", icon: "FlaskConical" },
  { title: "Design & Engineering", description: "Plant layout and hydraulic design worked out around the land, levels and utilities available at your site.", section: "core", group: "Engineering & Design", icon: "PenTool" },
  { title: "Plant & Process Audits", description: "Review of an existing plant to find process, equipment and operating problems, with recommendations for correction.", section: "core", group: "Projects, Studies & Consultancy", icon: "ScanSearch" },
  { title: "Project Management", description: "Planning and coordination of design, procurement, construction and commissioning through a single project team.", section: "core", group: "Supply & Construction", icon: "LayoutDashboard" },
  { title: "Inspection", description: "Inspection of equipment, fabrication and site work against drawings and specifications.", section: "core", group: "Operation & Support", icon: "ShieldCheck" },
  { title: "Erection & Commissioning", description: "Installation and integration of treatment equipment, followed by testing and commissioning.", section: "core", group: "Supply & Construction", icon: "Construction" },
  { title: "Plant Upgrades & Automation", description: "Upgrades for ageing or overloaded plants, including PLC/SCADA automation and replacement of worn equipment.", section: "core", group: "Operation & Support", icon: "RefreshCw" },
  { title: "O&M Contracts", description: "Operation and maintenance contracts with an agreed scope, staffing and reporting.", section: "core", group: "Operation & Support", icon: "FileCog" },
  { title: "BOO Projects", description: "Build-Own-Operate projects, where we own and run the plant and you receive the treatment service.", section: "core", group: "Projects, Studies & Consultancy", icon: "Settings" },
  { title: "Operator Training", description: "Training for plant operators on daily operation, routine checks, dosing, record keeping and safety.", section: "core", group: "Operation & Support", icon: "Users" },
  { title: "Supply of Fabricated Components", description: "Fabricated tanks, vessels, skids, supports and other components made to project drawings.", section: "core", group: "Supply & Construction", icon: "ArchiveRestore" },
  { title: "Environmental Management Systems & ISO 14000 Consultancy", description: "Consultancy to set up an environmental management system and prepare your organisation for ISO 14000 requirements.", section: "core", group: "Projects, Studies & Consultancy", icon: "Leaf" },
  { title: "System Design & Engineering", description: "Treatment systems designed around your water analysis, flow and site conditions.", section: "additional", group: "", icon: "Settings" },
  { title: "Installation & Commissioning", description: "Equipment installation, testing and commissioning by our site team.", section: "additional", group: "", icon: "Wrench" },
  { title: "Maintenance & Support", description: "24/7 maintenance support, with scheduled servicing to keep your plant in working order.", section: "additional", group: "", icon: "Shield" },
  { title: "System Upgrades", description: "Changes to existing systems to raise capacity, improve treated water quality or add automation.", section: "additional", group: "", icon: "Zap" },
].map((r) => ({ order: 0, published: true, ...r })) as ServiceInput[];

export const defaultSolutions = [
  {
    "title": "Sewage Treatment Plant",
    "short": "Plants that treat domestic sewage in stages, so that the water can be discharged or reused.",
    "icon": "Waves",
    "image": "/images/stock/19517566.webp",
    "intro": "A sewage treatment plant (STP) removes solids, organic matter and harmful bacteria from domestic sewage. We design, build, commission and maintain STPs for government departments, municipal bodies, institutions and industrial sites. Our work includes a 2.5 MLD STP at Dharamshala and a 1.46 MLD STP under the Baijnath and Paprola sewerage scheme in Himachal Pradesh.",
    "industrial": ["Sewage from factories, campuses and staff housing", "Treated water planned for gardening, flushing or cooling", "Layouts worked out around the space available"],
    "municipal": ["Sewerage schemes for towns and public institutions", "Designed to the discharge standards that apply to the site", "Operation and maintenance contracts after commissioning"],
    "stages": [
      "Screening and grit removal",
      "Equalisation",
      "Biological treatment (ASP, MBBR, SBR or MBR)",
      "Clarification",
      "Disinfection",
      "Sludge handling"
    ],
    "order": 0,
    "details": "<h2>How a sewage treatment plant works</h2><p>Raw sewage first passes through screens and grit removal, which take out rags, plastics and sand. An equalisation tank evens out the flow. In the biological stage, microorganisms break down organic matter while air is supplied to the tank. The solids then settle in a clarifier, and the clear water is disinfected before discharge or reuse.</p><h3>Choosing the biological process</h3><ul><li><strong>ASP:</strong> activated sludge process, a well-established method that needs larger tanks.</li><li><strong>MBBR:</strong> biofilm grows on moving plastic media, which allows a smaller tank.</li><li><strong>SBR:</strong> aeration and settling take place in the same tank, in timed cycles.</li><li><strong>MBR:</strong> membranes replace the clarifier and give a very clear treated water.</li></ul><h3>What we need for a proposal</h3><ul><li>Expected sewage flow in KLD or MLD</li><li>Sewage analysis, if available</li><li>Discharge or reuse standard to be met</li><li>Site plan and levels</li><li>Tender document, where applicable</li></ul><h3>Our scope</h3><p>We can take up design, supply, construction, erection, commissioning, operator training and operation and maintenance, under one contract or as separate packages.</p><p>Related equipment: <a href=\"/products/bar-screen\">bar screens</a>, <a href=\"/products/clarifiers\">clarifiers</a> and <a href=\"/products/filters\">filters</a>. For sites with little space, see <a href=\"/solutions/membrane-systems\">MBR and membrane systems</a>. You can also view our <a href=\"/previous-works\">STP projects</a> and <a href=\"/achievements\">experience certificates</a>.</p>",
    "published": true
  },
  {
    "title": "Effluent Treatment Plant",
    "short": "Plants for industrial wastewater, designed around the effluent each process produces.",
    "icon": "FlaskConical",
    "image": "/images/stock/2280571.webp",
    "intro": "An effluent treatment plant (ETP) treats wastewater from industrial processes before discharge or reuse. Effluent from a dairy is very different from effluent from a dye house, so we start with an analysis and, where needed, a treatability study. Our work includes an 800 KLD ETP for a Nagar Nigam.",
    "industrial": ["Pharma, dairy, dyeing and textile, and sugar units", "Physical, chemical and biological stages selected from the effluent analysis", "Treated water reuse considered at the design stage"],
    "municipal": ["Effluent treatment for municipal bodies", "Designed to the discharge standards that apply to the site", "Operator training and maintenance after commissioning"],
    "stages": [
      "Screening and equalisation",
      "Neutralisation",
      "Coagulation and flocculation",
      "Primary clarification",
      "Biological treatment",
      "Polishing and sludge dewatering"
    ],
    "order": 1,
    "details": "<h2>Start with the effluent</h2><p>Flow, pH, organic load, oil, colour and dissolved salts decide which treatment stages are needed. Where the effluent is difficult or variable, laboratory and pilot plant trials reduce the risk of choosing the wrong process.</p><h3>Typical stages</h3><ul><li><strong>Equalisation:</strong> evens out changes in flow and strength.</li><li><strong>Neutralisation:</strong> brings pH into the range the next stages need.</li><li><strong>Coagulation and flocculation:</strong> gathers fine solids so that they can settle.</li><li><strong>Biological treatment:</strong> reduces the organic load.</li><li><strong>Polishing:</strong> filtration or adsorption before discharge or reuse.</li><li><strong>Sludge dewatering:</strong> reduces the volume of sludge for disposal.</li></ul><h3>Existing plants</h3><p>If your ETP is overloaded or not meeting its outlet limits, we can carry out a plant and process audit and propose upgrades or automation.</p><p>See how effluent differs by sector on our <a href=\"/industries\">industries page</a>. Related equipment: <a href=\"/products/clarifiers\">clarifiers</a>, <a href=\"/products/filters\">filters</a> and <a href=\"/products/membrane-separation-systems\">membrane separation systems</a>. For existing plants, see our <a href=\"/services\">audit, upgrade and O&amp;M services</a>.</p>",
    "published": true
  },
  {
    "title": "Water Treatment Plant",
    "short": "Clarification, filtration and disinfection of raw water for drinking, process or institutional use.",
    "icon": "Droplets",
    "image": "/gallery/11.webp",
    "intro": "A water treatment plant (WTP) makes river, canal, borewell or tank water suitable for drinking or for plant use. The treatment depends on the raw water, so we begin with a water analysis. We have delivered WTP projects for schools, a hospital and a corporate client.",
    "industrial": ["Pre-treatment for boilers, cooling towers and process lines", "Softening, iron removal and demineralisation", "Pressure sand and activated carbon filters"],
    "municipal": ["Drinking water treatment for public bodies and institutions", "Clarifiers, gravity filters and disinfection", "Treated water storage and distribution"],
    "stages": [
      "Aeration and pre-chlorination",
      "Coagulation and flocculation",
      "Clarification",
      "Filtration",
      "Disinfection",
      "Treated water storage"
    ],
    "order": 2,
    "details": "<h2>Treatment matched to the raw water</h2><p>Surface water usually carries suspended solids and needs coagulation, clarification and filtration. Ground water is often clear but may contain iron, hardness, fluoride or dissolved salts, which need different treatment. A full analysis shows which stages are required.</p><h3>Main treatment stages</h3><ul><li><strong>Aeration:</strong> helps oxidise iron and remove dissolved gases.</li><li><strong>Clarification:</strong> settles suspended solids after coagulant dosing.</li><li><strong>Filtration:</strong> removes the fine particles that remain.</li><li><strong>Softening or demineralisation:</strong> added where hardness or dissolved salts must be reduced.</li><li><strong>Disinfection:</strong> controls bacteria in stored and distributed water.</li></ul><h3>Where we have worked</h3><ul><li>DAV Public School</li><li>Ashok Memorial Public School</li><li>Shanti Gopal Hospital</li><li>Sahara India Financial Corporation</li></ul><p>Related equipment: <a href=\"/products/filters\">sand and carbon filters</a>, <a href=\"/products/water-softeners\">water softeners</a> and <a href=\"/products/deionisers\">deionisers</a>. Where dissolved salts are high, see <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis systems</a>.</p>",
    "published": true
  },
  {
    "title": "Reverse Osmosis Systems",
    "short": "Membrane systems that reduce dissolved salts for drinking, process and boiler feed water.",
    "icon": "Filter",
    "image": "/images/illustrations/reverse-osmosis.webp",
    "intro": "Reverse osmosis (RO) pushes water through a membrane that holds back most dissolved salts. It is used when the total dissolved solids are too high for filtration or softening alone. Good pre-treatment and a clear plan for the reject water are as important as the membrane itself.",
    "industrial": ["Process water and boiler feed water", "Reject water recovery considered in the design", "Skid-mounted layouts where space is limited"],
    "municipal": ["Brackish ground water treated for drinking supply", "Water with high fluoride, nitrate or dissolved solids", "Drinking water for schools, hospitals and offices"],
    "stages": [
      "Pre-treatment (filtration and softening)",
      "Antiscalant and cartridge filtration",
      "High-pressure pumping",
      "RO membrane stage",
      "Post-treatment and storage",
      "Membrane cleaning cycle"
    ],
    "order": 3,
    "details": "<h2>When reverse osmosis is the right choice</h2><p>RO is suited to water with high dissolved salts, fluoride or nitrate. If the only problem is turbidity or hardness, a filter or softener is simpler and uses less power. We check the water analysis before recommending RO.</p><h3>Points to settle at the design stage</h3><ul><li>Feed water analysis, including silica and hardness</li><li>Treated water quantity and quality</li><li>Recovery, meaning the share of feed water that becomes treated water</li><li>Use or disposal of the reject water</li><li>Membrane cleaning and replacement plan</li></ul><p>RO usually needs pre-treatment by <a href=\"/products/filters\">filters</a>, <a href=\"/products/water-softeners\">softeners</a> or <a href=\"/solutions/ultrafiltration-plant\">ultrafiltration</a>. For saline sources, see <a href=\"/products/desalination-systems\">desalination systems</a>.</p>",
    "published": true
  },
  {
    "title": "Ultrafiltration Plant",
    "short": "Hollow-fibre membrane filtration that removes suspended solids, turbidity and bacteria.",
    "icon": "ListFilter",
    "image": "/images/illustrations/ultrafiltration.webp",
    "intro": "Ultrafiltration (UF) passes water through hollow-fibre membranes with very fine pores. It removes suspended solids, colloids and bacteria, but not dissolved salts. It is often used ahead of reverse osmosis or to polish treated wastewater for reuse.",
    "industrial": ["Pre-treatment that protects RO membranes", "Polishing of treated effluent before reuse", "Process water that needs low turbidity"],
    "municipal": ["Filtration of surface water for drinking supply", "Polishing of treated sewage before reuse", "An option where land for conventional clarification is limited"],
    "stages": [
      "Strainer or screen filtration",
      "UF membrane filtration",
      "Backwash and air scour",
      "Chemical enhanced cleaning",
      "Treated water tank",
      "Automation and monitoring"
    ],
    "order": 4,
    "details": "<h2>How ultrafiltration works</h2><p>Water flows through the walls of thousands of hollow fibres. Particles and bacteria stay on the membrane surface and are removed by regular backwashing. Chemical cleaning at longer intervals restores the flow.</p><h3>Where it fits in a plant</h3><ul><li>After screening or coarse filtration on surface water</li><li>After biological treatment, to polish water for reuse</li><li>Before RO, to reduce membrane fouling</li></ul><p>Backwashing and valve operation can be automated with a PLC, which reduces manual work for the operator.</p><p>Ultrafiltration is often paired with <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis</a> or placed after a <a href=\"/solutions/sewage-treatment-plant\">sewage treatment plant</a> to polish water for reuse.</p>",
    "published": true
  },
  {
    "title": "Membrane Systems",
    "short": "Microfiltration, nanofiltration and membrane bioreactors for sites that need finer treatment.",
    "icon": "Layers",
    "image": "/images/illustrations/membrane-bioreactor.webp",
    "intro": "Membrane systems include microfiltration, ultrafiltration, nanofiltration, reverse osmosis and membrane bioreactors (MBR). An MBR combines biological treatment with membrane separation in one process. We help you compare the options against the water quality you need, the space available and the running cost.",
    "industrial": ["Membrane bioreactors for effluent treatment", "Water recovery and reuse within the plant", "Membrane selection based on feed water analysis"],
    "municipal": ["MBR sewage treatment where land is limited", "Treated water suitable for reuse applications", "Membrane stages added to existing plants"],
    "stages": [
      "Feed analysis and membrane selection",
      "Pre-treatment",
      "Membrane stage",
      "Cleaning and maintenance cycle",
      "Instrumentation and control",
      "Operator training"
    ],
    "details": "<h2>Choosing the right membrane process</h2><ul><li><strong>Microfiltration:</strong> fine suspended solids.</li><li><strong>Ultrafiltration:</strong> suspended solids, colloids and bacteria.</li><li><strong>Nanofiltration:</strong> hardness, colour and some dissolved salts.</li><li><strong>Reverse osmosis:</strong> most dissolved salts.</li><li><strong>MBR:</strong> biological treatment and membrane separation together.</li></ul><p>A finer membrane is not always better. It needs more pressure, better pre-treatment and more careful operation. We recommend the simplest process that meets your outlet requirement.</p><h3>Upgrading an existing plant</h3><p>Where a plant is short of capacity or treated water quality, a membrane stage can sometimes be added without building new clarifiers. A plant and process audit shows whether this is practical.</p><p>Compare with <a href=\"/solutions/ultrafiltration-plant\">ultrafiltration</a> and <a href=\"/solutions/reverse-osmosis-systems\">reverse osmosis</a>, or read how a <a href=\"/solutions/sewage-treatment-plant\">sewage treatment plant</a> works.</p>",
    "order": 5,
    "published": true
  }
] as SolutionInput[];

export const defaultIndustries: IndustryInput[] = [
  { title: "Pharma", text: "Pharmaceutical units need treated water for process use and separate treatment for effluent that can change from batch to batch. We begin with a water and effluent analysis, then design the plant around it. Treatability and pilot studies are available for difficult effluent.", image: "/images/illustrations/industry-pharma.webp" },
  { title: "Dairy", text: "Dairy wastewater carries milk solids, fats and cleaning chemicals, and its strength changes through the day. We design effluent plants with equalisation and biological treatment to handle this variation, along with water treatment for process and utility use.", image: "/images/illustrations/industry-dairy.webp" },
  { title: "Dyeing & Textile", text: "Dyeing and textile units discharge coloured effluent with varying pH and dissolved salts. We design treatment for colour, solids and organic load, and supply softening and membrane systems for the process water that dye houses depend on.", image: "/images/illustrations/industry-textile.webp" },
  { title: "Sugar", text: "Sugar mills run seasonally and produce effluent with a high organic load. We design effluent and water treatment plants around the crushing season, and support start-up, operation and maintenance through operator training and O&M contracts.", image: "/images/illustrations/industry-sugar.webp" },
].map((r) => ({ order: 0, published: true, ...r })) as IndustryInput[];

export const defaultGallery: GalleryPhotoInput[] = [
  { image: "/gallery/01.webp", alt: "Two-compartment settling tank filled with water" },
  { image: "/gallery/02.webp", alt: "Treatment tank with inclined tube settler media" },
  { image: "/gallery/03.webp", alt: "Aeration tank with yellow air pipework" },
  { image: "/gallery/04.webp", alt: "Treatment tank with yellow pipework and green walkway" },
  { image: "/gallery/05.webp", alt: "Pumps, valves and pipework beside a treatment tank" },
  { image: "/gallery/06.webp", alt: "Treatment tank with green walkway in front" },
  { image: "/gallery/07.webp", alt: "Treatment units on a wooded hillside" },
  { image: "/gallery/08.webp", alt: "Concrete chamber with outlet pipe" },
  { image: "/gallery/09.webp", alt: "Rectangular treatment tank with yellow pipework" },
  { image: "/gallery/10.webp", alt: "Open concrete tank with electrical box" },
  { image: "/gallery/11.webp", alt: "Two blue pressure filter vessels" },
].map((r) => ({ order: 0, published: true, ...r })) as GalleryPhotoInput[];
