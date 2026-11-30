import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Layers, SprayCan } from "lucide-react";
import { Reveal, heroStack } from "@/engine/motion";
import { WhatsAppCta } from "@/components/funnel/channel-ctas";
import { Button } from "@/components/ui/button";
import { BrandRail } from "@/components/sections/brand-rail";
import { home } from "@/config/home";

type IconProps = SVGProps<SVGSVGElement>;

/* Two glyphs the icon library has no equivalent for, drawn on Lucide's 24px grid
   (round caps/joins, currentColor) so all four category icons read as one set. */
function RollerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <g transform="rotate(-45 12 12)">
        <rect x="5.25" y="7.75" width="13.5" height="8.5" rx="2" />
        <path d="M2.25 12h3M18.75 12h3M8.5 10.75h7" />
      </g>
    </svg>
  );
}

function VacuumIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="10.5" width="12" height="7.5" rx="2.25" />
      <circle cx="5.25" cy="20.25" r="1.1" />
      <circle cx="10.75" cy="20.25" r="1.1" />
      <path d="M10 10.5V7.25A3.25 3.25 0 0 1 13.25 4h2.5A3.25 3.25 0 0 1 19 7.25V20.5M16 20.5h6M5 14.25h3" />
    </svg>
  );
}

/* Hero artwork: pre-encoded responsive files (see scripts/build-hero-art.py). The
   largest is the client's original at native resolution, so nothing is ever upscaled
   or recompressed on the way to the browser. */
const ART_SIZES = "(min-width: 1024px) 60vw, 100vw";
const artSrcSet = (ext: "avif" | "webp") =>
  home.hero.art.widths.map((w) => `${home.hero.art.base}-${w}.${ext} ${w}w`).join(", ");

const CATEGORY_ICON: Record<(typeof home.hero.categories)[number]["key"], ComponentType<IconProps>> = {
  roller: RollerIcon,
  parts: Layers,
  vacuum: VacuumIcon,
  cleaning: SprayCan,
};

/**
 * Hero — client-approved "Complete print solutions" direction.
 *
 * Desktop (lg+): two columns. Copy on the left; the supplied product artwork is
 * anchored bottom-right, flush to the viewport edge. Type, spacing and the artwork
 * all scale off the viewport width so the approved proportions hold from laptop to
 * large desktop, and the stage height is capped against the viewport height so the
 * brand rail stays visible directly beneath it.
 *
 * Mobile / tablet: one column — headline and description, then the full artwork
 * (never cropped), then categories (2 × 2), slogan and CTAs.
 *
 * Artwork: /images/hero/imatec-print-solutions-*.{avif,webp} are built from the
 * client's original 1536 × 1024 artwork (assets/hero-art/original.png) by
 * scripts/build-hero-art.py: original pixels kept, 640px of extra canvas ABOVE that
 * simply continues the diagonal bands — so the bands run up to the header at any
 * hero height — and the floor feathered into the white page at the very bottom.
 * No blur, overlay or filter sits on top of the products.
 *
 * LCP: the H1 and the high-priority artwork paint immediately (never animated).
 */
export function Hero() {
  const hero = heroStack({ character: "precise" });
  const h = home.hero;
  const [reuse, recoat, recycle] = h.slogan;

  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="relative isolate lg:flex lg:items-center lg:min-h-[clamp(30rem,min(44.4vw,calc(100svh-12.6rem)),53.75rem)]">
        <div className="w-full px-6 pt-9 pb-10 sm:px-8 sm:pt-12 sm:pb-12 lg:pr-0 lg:pt-[2.8vw] lg:pb-[3.6vw] xl:pb-[6.2vw] xl:[@media(max-height:800px)]:pb-[3.6vw] lg:pl-[max(2rem,6.55vw,calc((100vw-120rem)/2+7.875rem))]">
          <p className="label text-brand-cta lg:text-[clamp(0.72rem,0.86vw,0.95rem)]">{h.eyebrow}</p>

          <h1
            {...hero.lcp}
            className="mt-3 lg:mt-[1vw] font-bold tracking-[-0.025em] text-ink text-[clamp(1.75rem,8.4vw,2.5rem)] leading-[1.12] md:text-[2.85rem] lg:text-[clamp(2.25rem,3.65vw,4.125rem)] lg:leading-[1.1] lg:whitespace-nowrap"
          >
            <span className="block">{h.h1.lead}</span>{" "}
            <span className="block text-brand-cta">{h.h1.accent}</span>
          </h1>

          <Reveal {...hero.step(0)}>
            <p data-speakable className="mt-4 lg:mt-[1.25vw] max-w-[38rem] text-base md:text-lg leading-relaxed text-ink-2 lg:max-w-[min(40vw,48rem)] lg:text-[clamp(0.95rem,1.27vw,1.45rem)] lg:leading-[1.55]">
              {h.sub}
            </p>
          </Reveal>

          {/* Product artwork. In flow (full-bleed) below lg; pinned bottom-right of the
              stage from lg. Sits behind the copy and never under it. */}
          <div className="hero-art relative -mx-6 mt-6 aspect-[1536/1190] sm:-mx-8 sm:mt-8 lg:absolute lg:bottom-[1.4vw] lg:right-0 lg:-z-10 lg:m-0 lg:aspect-[1536/1664] lg:h-[min(63.55vw,156%)]">
            <picture>
              <source type="image/avif" srcSet={artSrcSet("avif")} sizes={ART_SIZES} />
              {/* eslint-disable-next-line @next/next/no-img-element -- pre-encoded at
                  4:4:4 chroma; the image optimiser would re-encode at 4:2:0 and soften
                  the coloured product labels. */}
              <img
                {...hero.lcp}
                src={`${h.art.base}-${h.art.widths[h.art.widths.length - 1]}.webp`}
                srcSet={artSrcSet("webp")}
                sizes={ART_SIZES}
                alt={h.art.alt}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="absolute inset-0 size-full object-cover object-bottom"
              />
            </picture>
          </div>

          <Reveal {...hero.step(1)}>
            <ul className="mt-6 lg:mt-[2.3vw] grid grid-cols-2 gap-x-5 gap-y-4 list-none p-0 sm:flex sm:flex-wrap sm:gap-x-7 lg:max-xl:grid lg:max-xl:grid-cols-[auto_auto] lg:max-xl:justify-start lg:max-xl:gap-x-8 xl:flex-nowrap xl:gap-x-[clamp(1rem,1.5vw,2.1rem)]">
              {h.categories.map((c) => {
                const Icon = CATEGORY_ICON[c.key];
                return (
                  <li key={c.key}>
                    <Link
                      href={c.href}
                      data-cta={`hero-category-${c.key}`}
                      className="group flex min-h-[44px] items-center gap-2.5 xl:gap-[0.62vw] focus-visible:outline-offset-4"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-brand-cta text-brand-cta transition-colors duration-200 ease-bench group-hover:bg-brand-cta group-hover:text-white xl:size-[clamp(2.25rem,2.9vw,3.4rem)]">
                        <Icon className="size-[56%]" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="text-[0.72rem] font-bold uppercase leading-[1.3] tracking-[0.08em] text-ink transition-colors duration-200 group-hover:text-brand-ink xl:text-[clamp(0.62rem,0.8vw,0.9rem)]">
                        <span className="block">{c.label[0]}</span>
                        <span className="block">{c.label[1]}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* REUSE · RECOAT · RECYCLE — brand statement */}
          <Reveal {...hero.step(2)}>
            <p className="mt-7 lg:mt-[2.5vw] flex flex-wrap items-center gap-x-[0.9em] gap-y-1 text-lg font-bold uppercase tracking-[0.1em] text-ink lg:text-[clamp(1.05rem,1.42vw,1.625rem)]">
              <span>{reuse}</span>
              <span className="text-[1.25em] leading-none text-ink-muted" aria-hidden="true">·</span>
              <span className="text-brand-cta">{recoat}</span>
              <span className="text-[1.25em] leading-none text-ink-muted" aria-hidden="true">·</span>
              <span>{recycle}</span>
            </p>
          </Reveal>

          <Reveal {...hero.step(3)}>
            <div className="mt-6 lg:mt-[2.1vw] flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:max-xl:flex-col lg:max-xl:items-start lg:max-xl:gap-3 xl:gap-[1.3vw]">
              <WhatsAppCta
                label={h.primaryCta.label}
                message={h.primaryCta.waMessage}
                size="lg"
                dataCta="hero-recoating"
                className="xl:min-h-[clamp(3rem,3.45vw,3.9rem)] xl:px-[clamp(1.1rem,1.6vw,2rem)] xl:text-[clamp(0.9375rem,1.08vw,1.2rem)]"
              />
              <Button
                href={h.secondaryCta.href}
                variant="ghost"
                size="lg"
                dataCta="hero-products"
                className="!border-hair !bg-paper shadow-card xl:min-h-[clamp(3rem,3.45vw,3.9rem)] xl:px-[clamp(1.1rem,1.6vw,2rem)] xl:text-[clamp(0.9375rem,1.08vw,1.2rem)]"
              >
                {h.secondaryCta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-width moving brand rail — directly beneath the hero */}
      <div className="relative z-10 bg-paper/85 backdrop-blur-sm">
        <BrandRail />
      </div>
    </section>
  );
}
