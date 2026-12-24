"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  SAKES,
  PRODUCERS,
  REGIONS,
  SAKE_TYPES,
  type SakeEntry,
} from "@/data/sakes";
import {
  setBottleOpenTransition,
  consumeBottleReturnTransition,
  saveGridState,
  getGridState,
} from "@/lib/bottle-transition";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SakeGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [producer, setProducer] = React.useState<string>(
    () => searchParams.get("producer") || "all"
  );
  const [region, setRegion] = React.useState<string>(
    () => searchParams.get("region") || "all"
  );
  const [sakeType, setSakeType] = React.useState<string>(
    () => searchParams.get("type") || "all"
  );
  const [query, setQuery] = React.useState<string>(
    () => searchParams.get("q") || ""
  );

  React.useEffect(() => {
    setProducer(searchParams.get("producer") || "all");
    setRegion(searchParams.get("region") || "all");
    setSakeType(searchParams.get("type") || "all");
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Restore scroll location & animate bottle shrinking back into grid when returning from PDP
  React.useLayoutEffect(() => {
    const returnRect = consumeBottleReturnTransition();
    const saved = getGridState();

    if (returnRect && saved) {
      window.scrollTo({ top: saved.scrollY, behavior: "instant" });

      const targetEl = document.querySelector<HTMLElement>(
        `[data-bottle-frame="${returnRect.slug}"]`
      );
      if (targetEl) {
        const to = targetEl.getBoundingClientRect();
        if (to.width > 0 && to.height > 0) {
          const dx =
            returnRect.left + returnRect.width / 2 - (to.left + to.width / 2);
          const dy =
            returnRect.top + returnRect.height / 2 - (to.top + to.height / 2);
          const sx = returnRect.width / to.width;
          const sy = returnRect.height / to.height;

          targetEl.style.position = "relative";
          targetEl.style.zIndex = "50";
          const anim = targetEl.animate(
            [
              { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
              { transform: "translate(0px, 0px) scale(1, 1)" },
            ],
            {
              duration: 480,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            }
          );
          anim.onfinish = () => {
            targetEl.style.zIndex = "";
          };
        }
      }
    }
  }, []);

  const updateUrl = React.useCallback(
    (next: {
      producer?: string;
      region?: string;
      type?: string;
      q?: string;
    }) => {
      const p = next.producer ?? producer;
      const r = next.region ?? region;
      const t = next.type ?? sakeType;
      const q = next.q ?? query;
      const params = new URLSearchParams();
      if (p !== "all") params.set("producer", p);
      if (r !== "all") params.set("region", r);
      if (t !== "all") params.set("type", t);
      if (q.trim()) params.set("q", q.trim());
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [producer, region, sakeType, query, pathname, router]
  );

  const producerCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of SAKES) counts[s.producer] = (counts[s.producer] || 0) + 1;
    return counts;
  }, []);

  const regionCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of SAKES) counts[s.region] = (counts[s.region] || 0) + 1;
    return counts;
  }, []);

  const typeCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of SAKES) counts[s.sakeType] = (counts[s.sakeType] || 0) + 1;
    return counts;
  }, []);

  const filtered = React.useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return SAKES.filter((s) => {
      if (producer !== "all" && s.producer !== producer) return false;
      if (region !== "all" && s.region !== region) return false;
      if (sakeType !== "all" && s.sakeType !== sakeType) return false;
      if (qLower) {
        const hay = [
          s.name,
          s.japaneseName,
          s.producer,
          s.producerJa,
          s.prefecture,
          s.region,
          s.sakeType,
          ...s.drinkDates.map((d) => d.label),
          s.rice,
          ...s.flavorTags,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [producer, region, sakeType, query]);

  const filteredSlugs = React.useMemo(
    () => filtered.map((s) => s.slug),
    [filtered]
  );

  const hasActiveFilters =
    producer !== "all" ||
    region !== "all" ||
    sakeType !== "all" ||
    query.trim().length > 0;

  const clearAll = () => {
    setProducer("all");
    setRegion("all");
    setSakeType("all");
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top navigation matching Tokyo Sake Guide exact placement & size */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 pt-8 leading-4">
        <a
          href="/"
          className="inline-block text-xs leading-4 font-normal text-[#B5838D] hover:opacity-75 transition-opacity"
        >
          &larr; Back
        </a>
      </div>

      {/* Centered header + single-row non-wrapping filters */}
      <header className="border-b border-[#ececec] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-3 pb-7">
          <h1 className="text-center text-[2rem] sm:text-[2.35rem] font-extrabold tracking-tight leading-none text-[#26292b]">
            abc sake library
          </h1>

          <div className="mt-7 flex flex-nowrap items-center justify-start md:justify-center gap-2.5 overflow-x-auto pb-1">
            <div className="relative w-44 sm:w-52 shrink-0">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6b7178]/70" />
              <Input
                type="search"
                placeholder="Search bottle, rice..."
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  updateUrl({ q: val });
                }}
                className="pl-8"
                aria-label="Search sakes"
              />
            </div>

            <div className="w-44 sm:w-48 shrink-0">
              <Select
                value={producer}
                onValueChange={(val) => {
                  setProducer(val);
                  updateUrl({ producer: val });
                }}
              >
                <SelectTrigger aria-label="Filter by producer">
                  <SelectValue placeholder="Producer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    All Producers ({SAKES.length})
                  </SelectItem>
                  {PRODUCERS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p} ({producerCounts[p]})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-36 sm:w-40 shrink-0">
              <Select
                value={region}
                onValueChange={(val) => {
                  setRegion(val);
                  updateUrl({ region: val });
                }}
              >
                <SelectTrigger aria-label="Filter by region">
                  <SelectValue placeholder="Region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    All Regions ({SAKES.length})
                  </SelectItem>
                  {REGIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r} ({regionCounts[r]})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-40 sm:w-44 shrink-0">
              <Select
                value={sakeType}
                onValueChange={(val) => {
                  setSakeType(val);
                  updateUrl({ type: val });
                }}
              >
                <SelectTrigger aria-label="Filter by sake type">
                  <SelectValue placeholder="Sake Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    All Types ({SAKES.length})
                  </SelectItem>
                  {SAKE_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t} ({typeCounts[t] || 0})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="shrink-0 text-xs text-[#B5838D] hover:text-[#8d5d67] hover:bg-[#B5838D]/10 px-2.5 h-9"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Flat white bottle collection grid */}
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 pt-10 pb-10">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <p className="text-sm font-light text-[#6b7178]">
              No bottles match the current filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="mt-4 text-xs"
            >
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {filtered.map((sake) => (
              <BottleCard
                key={sake.slug}
                sake={sake}
                filteredSlugs={filteredSlugs}
              />
            ))}
          </div>
        )}
      </main>

      {/* Bottom center bottle count */}
      <footer className="pb-14 pt-4 text-center">
        <p className="text-xs font-light tabular-nums text-[#6b7178]">
          {filtered.length === SAKES.length
            ? `${SAKES.length} bottles`
            : `${filtered.length} of ${SAKES.length} bottles`}
        </p>
      </footer>
    </div>
  );
}

function BottleCard({
  sake,
  filteredSlugs,
}: {
  sake: SakeEntry;
  filteredSlugs: string[];
}) {
  const boxRef = React.useRef<HTMLDivElement | null>(null);

  const handleClick = () => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    saveGridState({
      scrollY: window.scrollY,
      search: window.location.search,
      filteredSlugs,
    });
    setBottleOpenTransition({
      slug: sake.slug,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      timestamp: Date.now(),
    });
  };

  return (
    <Link
      href={`/${sake.slug}/`}
      onClick={handleClick}
      className="group relative block bg-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B5838D] rounded-sm"
    >
      <div
        ref={boxRef}
        data-bottle-frame={sake.slug}
        className="relative aspect-[3/4] w-full overflow-hidden bg-white will-change-transform origin-center"
      >
        <img
          src={sake.image}
          alt={sake.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.035]"
        />

        {/* Desktop hover reveal: full-image translucent black veil with softly faded edges + white caption */}
        <div className="pointer-events-none hidden md:flex flex-col justify-end absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
          {/* Slightly transparent black cover across entire tile with faded outer edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 sake-hover-veil"
          />
          <div className="relative z-10 px-4 pb-4 pt-6 translate-y-1 transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <p className="text-[13px] font-semibold leading-snug text-white line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              {sake.name}
            </p>
            <div className="mt-0.5 flex items-baseline justify-between gap-2 text-[11.5px] text-white/85 font-light drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              <span className="truncate">{sake.producer}</span>
              <span className="shrink-0">{sake.drinkDates[sake.drinkDates.length - 1].label}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 px-1 md:hidden">
        <p className="text-xs font-medium leading-snug text-[#26292b] line-clamp-1">
          {sake.name}
        </p>
        <div className="mt-0.5 flex items-baseline justify-between gap-1 text-[11px] font-light text-[#6b7178]">
          <span className="truncate">{sake.producer}</span>
          <span className="shrink-0">{sake.drinkDates[sake.drinkDates.length - 1].label}</span>
        </div>
      </div>
    </Link>
  );
}
