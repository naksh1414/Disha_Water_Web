// Built-in content: shown when there is no database, and the source for `npm run seed`.
import type { CertificateInput, ProductInput, ProjectInput, SettingsInput } from "./schemas";

export const defaultProducts: ProductInput[] = [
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
    image: "/images/deionizer.webp",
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
].map((p, i) => ({ ...p, order: i, published: true }));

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
