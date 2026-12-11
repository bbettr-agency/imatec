/**
 * Guides hub — top-of-funnel, genuinely useful content that supports the service
 * pages. TRUTH GATE: no invented prices, turnaround, warranties, percentages or
 * process specifics. Article bodies live in their page component; this holds
 * metadata for the hub index, the sitemap and llms.txt.
 */

export interface Guide {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  /** One-line summary for the hub card + llms.txt. */
  excerpt: string;
  /** ISO date — display + sitemap lastmod. */
  updated: string;
  readTime: string;
}

export const guides: Guide[] = [
  {
    slug: "recoat-vs-replace-fuser-roller",
    title: "Recoat vs Replace a Fuser Roller: How to Decide",
    description:
      "A plain guide to recoating vs replacing a worn fuser or hot roller: what each means, how rollers wear, and how to decide which makes sense for your machine.",
    h1: "Recoat vs replace: should you recoat your fuser roller?",
    eyebrow: "Guide · Fuser rollers",
    excerpt:
      "What recoating and replacing each mean, how fuser and hot rollers wear, and an honest way to decide between them.",
    updated: "2026-12-11",
    readTime: "5 min read",
  },
];

export const guideSlugs = guides.map((g) => g.slug);
export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
