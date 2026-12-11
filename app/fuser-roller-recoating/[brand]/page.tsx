import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { Reveal } from "@/engine/motion";
import { SectionMark } from "@/components/ui/section-mark";
import { PageHero } from "@/components/sections/page-hero";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { BrandRailBand } from "@/components/sections/brand-rail";
import { FinalCta } from "@/components/sections/final-cta";
import { WhatsAppCta } from "@/components/funnel/channel-ctas";
import { site } from "@/config/site";
import { brands, brandBySlug, brandSlugs } from "@/config/brands";

export function generateStaticParams() {
  return brandSlugs.map((brand) => ({ brand }));
}

export function generateMetadata({ params }: { params: { brand: string } }): Metadata {
  const b = brandBySlug(params.brand);
  if (!b) return {};
  return buildMetadata({
    title: b.title,
    description: b.description,
    path: `/fuser-roller-recoating/${b.slug}`,
    // Topical share image for coating pages (matches the main service page).
    ogImage: "/images/recoated-roller-bench.jpg",
  });
}

export default function BrandCoatingPage({ params }: { params: { brand: string } }) {
  const b = brandBySlug(params.brand);
  if (!b) notFound();

  const waMessage = `Hi IMATEC, I need a ${b.name} fuser / hot roller recoated. Model: `;
  const breadcrumb = [
    { name: "Home", path: "/" },
    { name: "Fuser / Hot Roller Coating", path: "/fuser-roller-recoating" },
    { name: b.name, path: `/fuser-roller-recoating/${b.slug}` },
  ];

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${b.name} Fuser / Hot Roller Coating`,
    serviceType: "Fuser / hot roller recoating",
    description: b.description,
    provider: { "@id": `${site.url}/#business` },
    areaServed: { "@type": "Country", name: site.serviceArea },
    url: `${site.url}/fuser-roller-recoating/${b.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }} />

      <PageHero
        eyebrow={b.eyebrow}
        title={b.h1}
        sub={b.sub}
        breadcrumb={breadcrumb}
        actions={<WhatsAppCta label={`Ask About Your ${b.name} Roller`} message={waMessage} size="lg" dataCta={`brand-hero-${b.slug}`} />}
        image={{ src: "/images/recoated-roller-bench.jpg", alt: `A fuser roller being recoated on the lathe in the IMATEC workshop, the specialist service behind ${b.name} roller coating`, label: "In the IMATEC workshop", position: "40% center" }}
      />

      {/* 01 — Why recoat a <brand> roller */}
      <section className="section bg-ground" aria-labelledby="why-heading">
        <div className="container">
          <SectionMark index="01" label={`Why recoat a ${b.name} roller`} spec="The alternative to a new part" />
          <div className="mt-9 grid gap-x-14 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="why-heading" className="text-[1.7rem] sm:text-4xl font-semibold tracking-tight text-ink text-balance">Renew the roller you already have</h2>
                {b.why.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-4 text-ink-2 text-base md:text-lg leading-relaxed measure">{para}</p>
                ))}
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal preset="fadeUpItem">
                <p className="label text-ink-muted">What we recoat</p>
                <p className="mt-3 text-sm text-ink-2 leading-relaxed measure">{b.rangeNote}</p>
                <div className="mt-6 border-t border-hair-strong pt-5">
                  <p className="label text-ink-muted">Independent specialist</p>
                  <p className="mt-3 text-sm text-ink-2 leading-relaxed measure">{b.independence}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Get a quote */}
      <section className="section bg-paper" aria-labelledby="quote-heading">
        <div className="container">
          <SectionMark index="02" label="Get a quote" spec="Brand · model · photo" />
          <div className="mt-8 grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="quote-heading" className="text-[1.7rem] sm:text-4xl font-semibold tracking-tight text-ink text-balance">Send us your {b.name} roller details</h2>
                <p className="mt-4 text-ink-2 leading-relaxed measure">Tell us what you have and what it is doing, and we will tell you whether recoating is a candidate and quote the work. WhatsApp is fastest.</p>
                <ul className="mt-6 space-y-2.5">
                  {[`${b.name} printer / copier model`, "What the roller is doing (marking, poor fusing, a worn surface)", "A photo of the roller if you have one"].map((it) => (
                    <li key={it} className="flex items-start gap-3 text-sm text-ink-2"><Check className="w-4 h-4 mt-0.5 text-brand shrink-0" aria-hidden="true" />{it}</li>
                  ))}
                </ul>
                <div className="mt-7"><WhatsAppCta label={`Send Your ${b.name} Roller Details`} message={waMessage} size="lg" dataCta={`brand-quote-${b.slug}`} /></div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal preset="fadeUpItem">
                <div className="rounded-panel border border-hair bg-steel-soft p-6">
                  <p className="label text-brand-ink">Before you decide</p>
                  <p className="mt-3 text-sm text-ink-2 leading-relaxed measure">Not sure whether to recoat or replace? Read the honest breakdown, or see the full recoating service.</p>
                  <div className="mt-5 flex flex-col gap-3">
                    <Link href="/guides/recoat-vs-replace-fuser-roller" className="group inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                      Recoat vs replace: how to decide
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                    </Link>
                    <Link href="/fuser-roller-recoating" className="group inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                      The full fuser / hot roller coating service
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                    </Link>
                    <Link href="/printer-copier-parts" className="group inline-flex items-center gap-1.5 text-brand-ink font-semibold text-sm">
                      Prefer to replace? Printer &amp; copier parts
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-bench group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Common questions */}
      <FaqAccordion mark={{ index: "03", label: `${b.name} roller coating`, spec: "Common questions" }} heading={`${b.name} fuser roller coating, answered`} items={b.faq} bg="ground" />

      <BrandRailBand label="Recoating &amp; parts across the major office-automation brands" />

      <FinalCta index="04" />
    </>
  );
}
