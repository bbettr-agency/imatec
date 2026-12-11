import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Minus, ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { JsonLd, webPageJsonLd } from "@/lib/jsonld";
import { Reveal } from "@/engine/motion";
import { PageHero } from "@/components/sections/page-hero";
import { BrandRailBand } from "@/components/sections/brand-rail";
import { FinalCta } from "@/components/sections/final-cta";
import { WhatsAppCta } from "@/components/funnel/channel-ctas";
import { guideBySlug } from "@/config/guides";
import { RECOATING_WA } from "@/config/pages";

const g = guideBySlug("recoat-vs-replace-fuser-roller");

export const metadata = g
  ? buildMetadata({ title: g.title, description: g.description, path: `/guides/${g.slug}` })
  : {};

export default function RecoatVsReplaceGuide() {
  if (!g) notFound();

  const breadcrumb = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Recoat vs replace", path: `/guides/${g.slug}` },
  ];

  return (
    <>
      <JsonLd data={webPageJsonLd({ path: `/guides/${g.slug}`, name: g.title, description: g.description })} />

      <PageHero
        eyebrow={g.eyebrow}
        title={g.h1}
        sub="A worn fuser or hot roller does not automatically mean buying a new part. Here is what recoating and replacing each involve, and an honest way to decide between them."
        breadcrumb={breadcrumb}
        actions={<WhatsAppCta label="Ask About Your Roller" message={RECOATING_WA} size="lg" dataCta="guide-hero-recoat-replace" />}
      />

      <article className="section bg-paper">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="label text-ink-muted">{g.readTime} · Updated {new Date(g.updated).toLocaleDateString("en-ZA", { year: "numeric", month: "long" })}</p>

              <h2 className="mt-8 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">What a fuser (hot) roller does</h2>
              <p data-speakable className="mt-4 text-ink-2 leading-relaxed">In a laser printer, copier or MFP, the fuser is where loose toner is bonded to the page with heat and pressure. The heated roller, often called the fuser or hot roller, presses against a pressure roller, and the sheet passes between them. The roller surface has to be smooth and even for toner to fuse cleanly across the whole page.</p>

              <h2 className="mt-10 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">How a roller wears</h2>
              <p className="mt-4 text-ink-2 leading-relaxed">Rollers wear with use. As the working surface degrades you tend to see one or more of these:</p>
              <ul className="mt-5 space-y-2.5">
                {["Marking or streaking repeating down the page", "Poor, patchy or incomplete fusing (toner that rubs off)", "A glazed, scored or visibly worn roller surface", "Print-quality faults that trace back to the fuser"].map((s) => (
                  <li key={s} className="flex items-start gap-3 text-ink-2"><span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />{s}</li>
                ))}
              </ul>
              <p className="mt-5 text-ink-2 leading-relaxed">Underneath that working surface, the roller is a machined shaft with bearings and seals. When only the surface is worn, the expensive engineered core is often still sound, which is the whole reason recoating exists.</p>

              <h2 className="mt-10 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">The two options</h2>
              <div className="mt-6 grid md:grid-cols-2 md:divide-x md:divide-hair-strong border-t border-hair-strong">
                <div className="pt-6 pb-6 md:pb-0 md:pr-10 border-b md:border-b-0 border-hair">
                  <p className="label text-ink-muted">Replace the part</p>
                  <h3 className="mt-2.5 text-lg font-bold text-ink-2">Buy a new roller</h3>
                  <ul className="mt-5 space-y-3">
                    {["Fit a new fuser or hot roller, frequently imported", "Wait for the part to arrive before the machine runs", "The original machined core is scrapped", "Often the more expensive route"].map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-ink-2"><Minus className="w-4 h-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 md:pt-6 md:pl-10">
                  <p className="label text-brand-ink">Recoat the roller</p>
                  <h3 className="mt-2.5 text-lg font-bold text-ink">Renew the surface</h3>
                  <ul className="mt-5 space-y-3">
                    {["Re-surface the roller you already have", "Keep the existing machined core", "A cost-effective alternative to a new part", "Handled by a specialist workshop"].map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-ink"><Check className="w-4 h-4 mt-0.5 text-brand shrink-0" aria-hidden="true" />{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <h2 className="mt-10 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">How to decide</h2>
              <p className="mt-4 text-ink-2 leading-relaxed">There is no single right answer for every machine. As a practical guide, recoating tends to make sense when:</p>
              <ul className="mt-5 space-y-2.5">
                {["The problem is a worn, glazed or damaged surface, not damage beneath it", "A new OEM roller is costly, slow to source, or has to be imported", "The machine is otherwise in good order and worth keeping in service"].map((s) => (
                  <li key={s} className="flex items-start gap-3 text-ink"><Check className="w-4 h-4 mt-1 text-brand shrink-0" aria-hidden="true" />{s}</li>
                ))}
              </ul>
              <p className="mt-6 text-ink-2 leading-relaxed">Replacing can be the better call when a roller is damaged beneath the surface, or where a machine uses a replaceable film or sleeve rather than a recoatable roller. The honest answer depends on the specific roller, which is why it is worth having it assessed rather than guessing. Exact cost and turnaround are confirmed on enquiry.</p>

              <h2 className="mt-10 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">Get your roller assessed</h2>
              <p className="mt-4 text-ink-2 leading-relaxed">Send IMATEC the printer or copier brand, the model, and what the roller is doing (a photo helps). We will tell you whether recoating is a candidate for your roller and quote the work, or point you to a replacement part if that is the better option.</p>
              <div className="mt-6"><WhatsAppCta label="Send Your Roller Details" message={RECOATING_WA} size="lg" dataCta="guide-cta-recoat-replace" /></div>

              <div className="mt-10 border-t border-hair pt-6 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/fuser-roller-recoating" className="group inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                  The full fuser / hot roller coating service
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                </Link>
                <Link href="/printer-copier-parts" className="group inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                  Prefer to replace? Printer &amp; copier parts
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </article>

      <BrandRailBand label="Recoating &amp; parts across the major office-automation brands" />

      <FinalCta
        index="02"
        heading="Not sure which way to go?"
        sub="Send us the brand, model and what the roller is doing. We'll tell you whether recoating is an option and quote it honestly."
      />
    </>
  );
}
