// Info pages shown in the menu. Text is a starting draft for the owner to edit: no figures or claims beyond what the site already says.
export type Section = { heading: string; body?: string[]; points?: string[] };
export type InfoPage = { group: string; slug: string; title: string; subtitle: string; sections: Section[]; cta?: { label: string; href: string } };

export const INFO_PAGES: InfoPage[] = [
  {
    group: "leadership", slug: "sustainability", title: "Sustainability",
    subtitle: "Our work is about nature: cleaner water and a lighter footprint.",
    sections: [
      { heading: "Our approach", body: ["Every plant we build exists to return cleaner water to the environment. We design for compliance first, then for low energy use and easy upkeep."],
        points: ["Treat wastewater at the source", "Reuse treated water where possible", "Choose long-lasting equipment", "Support clients in meeting environmental norms"] },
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
];

export const findPage = (group: string, slug: string) => INFO_PAGES.find((p) => p.group === group && p.slug === slug);
