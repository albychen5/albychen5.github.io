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
    <div className="min-h-screen bg-white overflow-x-hidden">
      <PdpSwipeController slug={sake.slug} />

      {/* Top navigation matching Sake Library & Tokyo Sake Guide placement, no bottom border */}
      <header className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-8 pb-5 leading-4">
          <PdpBackButton slug={sake.slug} />
        </div>
      </header>

      {/* Kith-structured 2-column detail view: Enlarged bottle on left, details on right */}
      <main
        id="pdp-main"
        className="mx-auto max-w-[1360px] px-5 sm:px-8 py-8 lg:py-12 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left column: Enlarged flat bottle with FLIP grow/shrink animation */}
          <div className="lg:col-span-7 lg:sticky lg:top-10 flex items-center justify-center bg-white py-4 sm:py-6">
            <AnimatedDetailBottle
              slug={sake.slug}
              src={sake.image}
              alt={sake.name}
            />
          </div>

          {/* Right column: Plain text producer + title + ordered specs + Description */}
          <div id="sake-detail-info" className="lg:col-span-5 lg:pt-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium uppercase tracking-wider text-[#B5838D]">
                {sake.producer}
              </span>
              <span className="text-[#d4d4d4]">&middot;</span>
              <span className="font-light text-[#6b7178]">
                {sake.producerJa}
              </span>
            </div>

            <h1 className="mt-2 text-2xl sm:text-[1.9rem] font-extrabold tracking-tight leading-tight text-[#26292b]">
              {sake.name}
            </h1>
            <p className="mt-1 text-sm font-light text-[#6b7178]">
              {sake.japaneseName}
            </p>

            <Separator className="my-7 bg-[#ececec]" />

            {/* Ordered details list: Classification -> Region; Rice Variety -> Polishing; Drink Date -> ABV */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  Classification
                </dt>
                <dd className="mt-1 text-[13px] font-normal text-[#26292b]">
                  {sake.sakeType}
                </dd>
              </div>

              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  Region
                </dt>
                <dd className="mt-1 text-[13px] font-normal text-[#26292b]">
                  {sake.prefecture} Prefecture, {sake.region}
                </dd>
              </div>

              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  Rice Variety
                </dt>
                <dd className="mt-1 text-[13px] font-light text-[#26292b]">
                  {sake.rice}
                </dd>
              </div>

              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  Polishing
                </dt>
                <dd className="mt-1 text-[13px] font-light text-[#26292b]">
                  {sake.polishingRatio}
                </dd>
              </div>

              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  {sake.drinkDates.length > 1 ? "Drink Dates" : "Drink Date"}
                </dt>
                <dd className="mt-1 text-[13px] font-normal text-[#26292b]">
                  {sake.drinkDates.map((d) => d.label).join(", ")}
                </dd>
              </div>

              <div>
                <dt className="font-normal uppercase tracking-wider text-[10.5px] text-[#6b7178]">
                  ABV
                </dt>
                <dd className="mt-1 text-[13px] font-light text-[#26292b]">
                  {sake.abv}
                </dd>
              </div>
            </dl>

            <Separator className="my-7 bg-[#ececec]" />

            {/* Description */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#26292b]">
                Description
              </h2>
              <p className="mt-3 text-[14.5px] font-light leading-[1.75] text-[#26292b]/90">
                {sake.description}
              </p>
              <p className="mt-3.5 text-xs font-light text-[#6b7178]">
                {sake.flavorTags.join(" · ")}
              </p>
            </div>

            <Separator className="my-7 bg-[#ececec]" />

            {/* Pairing notes */}
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#26292b]">
                Pairing Notes
              </h2>
              <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#6b7178]">
                {sake.pairings}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
