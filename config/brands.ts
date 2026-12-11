/**
 * Brand-specific fuser / hot roller coating pages (long-tail, high-intent).
 *
 * TRUTH GATE:
 *  - Compatibility / independent-specialist framing ONLY. Every page states that
 *    IMATEC is NOT an authorised dealer of, affiliated with or endorsed by the brand.
 *  - Brand product-line names used below are publicly established facts (e.g. Canon
 *    imageRUNNER, Konica Minolta bizhub). No invented model/part numbers, prices,
 *    turnaround, warranties or success rates.
 *  - "recoating" is kept as the supporting search term in body copy; the approved
 *    service name "Fuser / Hot Roller Coating" leads the headings.
 */

export interface Brand {
  slug: string;
  name: string;
  /** Unique SEO <title>. */
  title: string;
  /** Unique meta description. */
  description: string;
  h1: string;
  eyebrow: string;
  /** Brand-specific hero intro (truthful). */
  sub: string;
  /** "Why recoat a <brand> roller" — 2 paragraphs. */
  why: [string, string];
  /** Scope line: which rollers / equipment, brand-slotted. */
  rangeNote: string;
  /** Independence / compatibility disclaimer (truth gate). */
  independence: string;
  faq: { q: string; a: string }[];
}

export const brands: Brand[] = [
  {
    slug: "ricoh",
    name: "Ricoh",
    title: "Ricoh Fuser / Hot Roller Coating — Recoat vs Replace",
    description:
      "Specialist recoating of worn Ricoh (and Nashua-branded Ricoh) fuser, hot and pressure rollers. Renew the surface instead of importing a new part. IMATEC, Centurion — nationwide.",
    h1: "Ricoh Fuser / Hot Roller Coating",
    eyebrow: "Coating by brand · Ricoh",
    sub: "Worn fuser or hot roller in a Ricoh office machine? Before you import a new part, talk to IMATEC about recoating the roller you already have. In South Africa, Ricoh equipment is also sold under the Nashua brand, and we work across both.",
    why: [
      "Ricoh office systems are built for high page volumes, and their fuser and pressure rollers wear with use — marking pages, fusing unevenly or glazing over. A new fuser roller is frequently imported, which adds both cost and lead time before the machine runs again.",
      "Recoating renews the worn surface of the roller you already have, so the machined core keeps working. It is a specialist, cost-effective alternative to buying the whole component. We assess each roller first and quote honestly on what makes sense.",
    ],
    rangeNote:
      "We recoat fuser, hot and pressure rollers from Ricoh printers, copiers and MFPs, including Nashua-branded Ricoh equipment.",
    independence:
      "IMATEC is an independent roller-recoating and parts specialist. We are not an authorised dealer for, affiliated with or endorsed by Ricoh or Nashua — we work on the rollers regardless of where the machine was bought.",
    faq: [
      {
        q: "Can you recoat a Ricoh fuser roller?",
        a: "We recoat fuser, hot and pressure rollers across the major office-automation brands, including Ricoh and Nashua-branded Ricoh machines. Whether a specific roller can be recoated depends on its condition, so send us the model and a photo and we will tell you honestly.",
      },
      {
        q: "Is IMATEC a Ricoh or Nashua dealer?",
        a: "No. IMATEC is an independent specialist. We are not affiliated with, endorsed by or an authorised dealer for Ricoh or Nashua. We recoat and supply rollers for the trade regardless of brand.",
      },
      {
        q: "Should I recoat or replace my Ricoh roller?",
        a: "It depends on the roller. If the wear is limited to the surface, recoating is usually the cost-effective route and you keep the original core. If a roller is damaged beneath the surface, replacing may be the better call. We assess yours and advise.",
      },
    ],
  },
  {
    slug: "canon",
    name: "Canon",
    title: "Canon Fuser / Hot Roller Coating — Recoat vs Replace",
    description:
      "Specialist recoating of worn Canon fuser, hot and pressure rollers (including imageRUNNER office systems). A cost-effective alternative to a new part. IMATEC, Centurion — nationwide.",
    h1: "Canon Fuser / Hot Roller Coating",
    eyebrow: "Coating by brand · Canon",
    sub: "Worn fuser or hot roller in a Canon copier or MFP? Before you buy and import a new part, talk to IMATEC about recoating the one you already have. We work across Canon office systems, including the imageRUNNER range.",
    why: [
      "Canon office MFPs, including the imageRUNNER family, run high duty cycles. Over time the fuser and pressure rollers wear — you see marking, patchy fusing or a glazed, worn surface. A replacement OEM roller is often imported, which adds cost and downtime.",
      "Recoating re-surfaces the roller you already have, keeping the original core in service. It is a specialist alternative to replacing the whole part. We assess the roller, tell you whether it is a candidate, and quote the work before anything happens.",
    ],
    rangeNote:
      "We recoat fuser, hot and pressure rollers from Canon printers, copiers and MFPs, including imageRUNNER office systems.",
    independence:
      "IMATEC is an independent roller-recoating and parts specialist. We are not an authorised Canon dealer, nor affiliated with or endorsed by Canon — we work on the rollers on their own merits.",
    faq: [
      {
        q: "Can you recoat a Canon fuser roller?",
        a: "We recoat fuser, hot and pressure rollers across the major brands, including Canon imageRUNNER office systems. Whether a specific roller can be recoated depends on its condition, so send us the model and a photo for an honest answer.",
      },
      {
        q: "Is IMATEC a Canon dealer?",
        a: "No. IMATEC is an independent specialist and is not affiliated with, endorsed by or an authorised dealer for Canon. We recoat and supply rollers for the trade across brands.",
      },
      {
        q: "Is recoating cheaper than a new Canon roller?",
        a: "Recoating is a cost-effective alternative to a new part, and you keep your existing core instead of importing a replacement. Exact cost depends on the roller, and we quote yours on enquiry.",
      },
    ],
  },
  {
    slug: "konica-minolta",
    name: "Konica Minolta",
    title: "Konica Minolta Fuser / Hot Roller Coating — Recoat vs Replace",
    description:
      "Specialist recoating of worn Konica Minolta fuser, hot and pressure rollers (including bizhub MFPs). Renew the surface instead of replacing the part. IMATEC, Centurion — nationwide.",
    h1: "Konica Minolta Fuser / Hot Roller Coating",
    eyebrow: "Coating by brand · Konica Minolta",
    sub: "Worn fuser or hot roller in a Konica Minolta copier or MFP? Before you replace the whole component, talk to IMATEC about recoating the roller you already have. We work across the bizhub office range and beyond.",
    why: [
      "Konica Minolta office MFPs, including the bizhub range, are high-volume machines, and their fuser and pressure rollers wear with heavy use — marking pages, fusing poorly or glazing over. A new OEM roller usually means cost and a wait while the part is sourced.",
      "Recoating renews the worn surface of the roller you already have, keeping the machined core in service. It is a specialist, cost-effective alternative to buying a new part. We assess each roller honestly and quote before any work is done.",
    ],
    rangeNote:
      "We recoat fuser, hot and pressure rollers from Konica Minolta printers, copiers and MFPs, including the bizhub office range.",
    independence:
      "IMATEC is an independent roller-recoating and parts specialist. We are not an authorised Konica Minolta dealer, nor affiliated with or endorsed by Konica Minolta — we work on the rollers independently.",
    faq: [
      {
        q: "Can you recoat a Konica Minolta fuser roller?",
        a: "We recoat fuser, hot and pressure rollers across the major brands, including Konica Minolta bizhub office systems. Whether a specific roller can be recoated depends on its condition, so send us the model and a photo and we will advise honestly.",
      },
      {
        q: "Is IMATEC a Konica Minolta dealer?",
        a: "No. IMATEC is an independent specialist and is not affiliated with, endorsed by or an authorised dealer for Konica Minolta. We recoat and supply rollers for the trade across brands.",
      },
      {
        q: "Recoat or replace my Konica Minolta roller?",
        a: "If the wear is on the surface, recoating is usually the cost-effective route and keeps your original core. If the roller is damaged beneath the surface, replacing may be better. Send us the details and we will tell you straight.",
      },
    ],
  },
];

export const brandSlugs = brands.map((b) => b.slug);
export const brandBySlug = (slug: string) => brands.find((b) => b.slug === slug);
