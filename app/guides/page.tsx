import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { Reveal } from "@/engine/motion";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCta } from "@/components/sections/final-cta";
import { guides } from "@/config/guides";

const TITLE = "Guides: Fuser Rollers, Recoating & Printer Parts";
const DESCRIPTION =
  "Plain, practical guides from IMATEC on fuser and hot roller recoating, printer and copier parts, and getting more life out of your office equipment.";

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/guides", name: TITLE, description: DESCRIPTION })} />

      <PageHero
        eyebrow="IMATEC guides"
        title="Guides & practical answers"
        sub="Straight answers on fuser and hot roller coating, parts and keeping office machines running, from a workshop that does this every day."
        breadcrumb={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]}
      />

      <section className="section bg-ground" aria-label="Guides">
        <div className="container">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <Reveal as="li" key={g.slug} preset="fadeUpItem">
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col rounded-panel border border-hair bg-paper p-6 shadow-card transition-colors hover:border-brand/40"
                >
                  <p className="label text-brand-ink">{g.eyebrow}</p>
                  <h2 className="mt-3 text-xl font-bold text-ink text-balance">{g.h1}</h2>
                  <p className="mt-2.5 text-sm text-ink-2 leading-relaxed measure flex-1">{g.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                    Read the guide
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta
        index="02"
        heading="A worn roller doesn't always mean a new part"
        sub="Send us the brand, model and what the roller is doing. We'll tell you whether recoating is an option and quote it."
      />
    </>
  );
}
