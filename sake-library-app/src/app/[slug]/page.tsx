import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SAKES } from "@/data/sakes";
import { Separator } from "@/components/ui/separator";
import {
  AnimatedDetailBottle,
  PdpBackButton,
  PdpSwipeController,
} from "@/components/animated-detail-bottle";

export function generateStaticParams() {
  return SAKES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sake = SAKES.find((s) => s.slug === slug);
  if (!sake) {
    return { title: "abc sake library" };
  }
  return {
    title: `${sake.name} — abc sake library`,
    description: sake.description,
  };
}

export default async function SakeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sake = SAKES.find((s) => s.slug === slug);
  if (!sake) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <PdpSwipeController slug={sake.slug} />

      {/* Top navigation matching Sake Library & Tokyo Sake Guide placement, no bottom border */}
      <header className="bg-background">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-6 pb-4 leading-4">
          <PdpBackButton slug={sake.slug} />
        </div>
      </header>

      {/* Kith-structured 2-column detail view: Enlarged bottle on left, Mist-styled details on right */}
      <main
        id="pdp-main"
        className="mx-auto max-w-[1320px] px-5 sm:px-8 py-6 lg:py-10 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left column: Enlarged flat bottle with FLIP grow/shrink animation */}
          <div className="lg:col-span-7 lg:sticky lg:top-8 flex items-center justify-center bg-background py-2 sm:py-4">
            <AnimatedDetailBottle
              slug={sake.slug}
              src={sake.image}
              alt={sake.name}
            />
          </div>

          {/* Right column: Plain text producer + title + ordered specs + Description */}
          <div id="sake-detail-info" className="lg:col-span-5 lg:pt-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.06em] text-[var(--brand)]">
                {sake.producer}
              </span>
              <span className="text-border">&middot;</span>
              <span className="font-normal text-muted-foreground">
                {sake.producerJa}
              </span>
            </div>

            <h1 className="mt-1.5 text-[1.5rem] sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-tight text-foreground">
              {sake.name}
            </h1>
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              {sake.japaneseName}
            </p>

            <Separator className="my-6 bg-border" />

            {/* Ordered details list: Classification -> Region; Rice Variety -> Polishing; Drink Date -> ABV */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  Classification
                </dt>
                <dd className="mt-1 text-[13px] font-medium text-foreground">
                  {sake.sakeType}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  Region
                </dt>
                <dd className="mt-1 text-[13px] font-medium text-foreground">
                  {sake.prefecture} Prefecture, {sake.region}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  Rice Variety
                </dt>
                <dd className="mt-1 text-[13px] font-normal text-foreground">
                  {sake.rice}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  Polishing
                </dt>
                <dd className="mt-1 text-[13px] font-normal tabular-nums text-foreground">
                  {sake.polishingRatio}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  {sake.drinkDates.length > 1 ? "Drink Dates" : "Drink Date"}
                </dt>
                <dd className="mt-1 text-[13px] font-medium tabular-nums text-foreground">
                  {sake.drinkDates
                    .map((d) => (d.location ? `${d.label} · ${d.location}` : d.label))
                    .join(", ")}
                </dd>
              </div>

              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                  ABV
                </dt>
                <dd className="mt-1 text-[13px] font-normal tabular-nums text-foreground">
                  {sake.abv}
                </dd>
              </div>
            </dl>

            <Separator className="my-6 bg-border" />

            {/* Description */}
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground">
                Description
              </h2>
              <p className="mt-2.5 text-sm font-normal leading-[1.7] text-foreground/90">
                {sake.description}
              </p>
              <p className="mt-3 text-xs font-medium text-muted-foreground">
                {sake.flavorTags.join(" · ")}
              </p>
            </div>

            <Separator className="my-6 bg-border" />

            {/* Pairing notes */}
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground">
                Pairing Notes
              </h2>
              <p className="mt-2 text-[13.5px] font-normal leading-relaxed text-muted-foreground">
                {sake.pairings}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
