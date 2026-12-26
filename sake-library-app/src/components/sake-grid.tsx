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

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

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
              duration: 340,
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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top navigation matching Tokyo Sake Guide exact placement & 12px size */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 leading-4">
        <a
          href="/"
          className="inline-block text-xs leading-4 font-[450] text-[var(--brand)] hover:text-[var(--brand-hover)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          &larr; Back
        </a>
      </div>

      {/* Compact centered header + Lyra square-corner single-row filters (2x2 on narrow mobile, single row >= 640px) */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 pt-2 pb-5">
          <h1 className="text-center text-[1.75rem] sm:text-[2rem] font-bold tracking-[-0.025em] leading-tight text-foreground">
            abc sake library
          </h1>

          <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-nowrap sm:items-center sm:justify-center sm:gap-2">
            <div className="relative w-full sm:w-40 md:w-48 shrink-0">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search sakes..."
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

            <div className="w-full sm:w-40 md:w-44 shrink-0">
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

            <div className="w-full sm:w-32 md:w-36 shrink-0">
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

            <div className="w-full sm:w-36 md:w-40 shrink-0">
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
                size="default"
                onClick={clearAll}
                className="col-span-2 sm:col-span-1 shrink-0 text-xs text-[var(--brand)] hover:text-[var(--brand-hover)] hover:bg-muted px-2.5"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Flat white bottle collection grid */}
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 pt-8 pb-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-sm text-muted-foreground">
              No bottles match the current filters.
            </p>
            <Button
              variant="outline"
              size="default"
              onClick={clearAll}
              className="mt-4"
            >
              Clear all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-9">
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
      <footer className="pb-12 pt-3 text-center">
        <p className="text-xs font-normal tabular-nums text-muted-foreground">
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
  const latestDate = sake.drinkDates[sake.drinkDates.length - 1].label;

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
      className="group relative block bg-background focus:outline-none focus-visible:ring-1 focus-visible:ring-ring"
    >
      <div
        ref={boxRef}
        data-bottle-frame={sake.slug}
        className="relative aspect-[3/4] w-full overflow-hidden bg-background will-change-transform origin-center"
      >
        <img
          src={sake.image}
          alt={sake.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain object-center transition-transform duration-200 ease-out motion-reduce:transition-none group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />

        {/* Desktop hover reveal: full-tile translucent black veil with 6px faded edges */}
        <div className="pointer-events-none hidden md:flex flex-col justify-end absolute inset-0 opacity-0 transition-opacity duration-150 ease-out motion-reduce:transition-none group-hover:opacity-100 group-focus-visible:opacity-100">
          <div aria-hidden="true" className="absolute inset-0 sake-hover-veil" />
          <div className="relative z-10 px-3.5 pb-3.5 pt-6 translate-y-0.5 transition-transform duration-150 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 group-hover:translate-y-0 group-focus-visible:translate-y-0">
            <p className="text-[13px] font-semibold leading-snug text-white line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              {sake.name}
            </p>
            <div className="mt-0.5 flex items-baseline justify-between gap-2 text-[11.5px] text-white/85 font-normal tabular-nums drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
              <span className="truncate">{sake.producer}</span>
              <span className="shrink-0">{latestDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact mobile caption */}
      <div className="mt-1.5 px-0.5 md:hidden">
        <p className="text-xs font-medium leading-snug text-foreground line-clamp-1">
          {sake.name}
        </p>
        <div className="mt-0.5 flex items-baseline justify-between gap-1 text-[11px] font-normal tabular-nums text-muted-foreground">
          <span className="truncate">{sake.producer}</span>
          <span className="shrink-0">{latestDate}</span>
        </div>
      </div>
    </Link>
  );
}
