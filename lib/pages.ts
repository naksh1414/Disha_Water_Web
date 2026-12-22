// Info pages shown in the menu. Text is a starting draft for the owner to edit: no figures or claims beyond what the site already says.
export type Section = { heading: string; body?: string[]; points?: string[] };
export type InfoPage = { group: string; slug: string; title: string; subtitle: string; sections: Section[]; cta?: { label: string; href: string } };

export const INFO_PAGES: InfoPage[] = [
  {
    group: "solutions", slug: "solid-waste-and-land", title: "Cleaner Land: Solid Waste & Land",
    subtitle: "Treatment and management of waste so land and soil stay clean for the next generation.",
    sections: [
      { heading: "What we do", body: ["Beyond water, Disha works on keeping land clean: handling solid waste responsibly and reducing what reaches the ground and the water below it."],
        points: ["Solid waste handling and segregation systems", "Recycling and resource recovery", "Sludge handling from treatment plants", "Land and soil clean-up support"] },
      { heading: "How we work", body: ["Every site is different. We assess the waste, the space and the local rules first, then design a system you can run and maintain."],
        points: ["Site assessment", "Design and supply", "Installation and commissioning", "Operation support and maintenance"] },
    ],
    cta: { label: "Discuss your site", href: "/quote" },
  },
  {
    group: "leadership", slug: "sustainability", title: "Sustainability",
    subtitle: "Our work is about nature: cleaner water, cleaner land and a lighter footprint.",
    sections: [
      { heading: "Our approach", body: ["Every plant we build exists to return cleaner water and land to the environment. We design for compliance first, then for low energy use and easy upkeep."],
        points: ["Treat waste at the source", "Reuse treated water where possible", "Choose long-lasting equipment", "Support clients in meeting environmental norms"] },
      { heading: "Water reuse", body: ["Treated water can serve gardens, cooling and cleaning instead of fresh supply. We help clients plan reuse into their treatment design."] },
    ],
    cta: { label: "Plan a greener plant", href: "/quote" },
  },
  {
    group: "leadership", slug: "innovation", title: "Innovation",
    subtitle: "Better treatment through careful engineering and steady improvement.",
    sections: [
      { heading: "Engineering focus", body: ["We keep improving how our plants are designed, built and maintained so they use less energy and need less attention."],
        points: ["Compact and modular plant designs", "Membrane and advanced filtration", "Monitoring and simple automation", "Lessons from past projects"] },
    ],
    cta: { label: "See our previous works", href: "/previous-works" },
  },
  {
    group: "company", slug: "news", title: "News & Updates",
    subtitle: "Announcements and project updates from Disha.",
    sections: [{ heading: "Latest", body: ["No announcements are published yet. Follow our videos for recent plant work, or contact us for project news."] }],
    cta: { label: "Watch our videos", href: "/videos" },
  },
  {
    group: "company", slug: "downloads", title: "Downloads & Certificates",
    subtitle: "Documents that show the work we have delivered.",
    sections: [{ heading: "Experience certificates", body: ["Client certificates for completed work are listed on our Achievements page, and each one can be opened as a PDF."] }],
    cta: { label: "Open achievements", href: "/achievements" },
  },
  {
    group: "company", slug: "career", title: "Career",
    subtitle: "Join a team that works for cleaner water, land and air.",
    sections: [
      { heading: "Job vacancies", body: ["There are no open positions listed right now. We still like to hear from engineers, technicians and site supervisors."] },
      { heading: "Life at Disha", body: ["You work on real treatment plants, learn from experienced engineers, and see the result of your work in the environment around you."] },
      { heading: "How to apply", body: ["Send your CV and the role you are interested in through our contact page."] },
    ],
    cta: { label: "Send your CV", href: "/contact" },
  },
];

export const findPage = (group: string, slug: string) => INFO_PAGES.find((p) => p.group === group && p.slug === slug);
