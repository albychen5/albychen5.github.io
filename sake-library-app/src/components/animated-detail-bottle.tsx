"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SAKES } from "@/data/sakes";
import {
  consumeBottleOpenTransition,
  consumeSwipeTransition,
  setBottleReturnTransition,
  setSwipeTransition,
  getGridState,
} from "@/lib/bottle-transition";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function PdpBackButton({ slug }: { slug: string }) {
  const router = useRouter();

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const frame = document.getElementById("pdp-bottle-frame");
    if (frame) {
      const rect = frame.getBoundingClientRect();
      setBottleReturnTransition({
        slug,
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        timestamp: Date.now(),
      });
    }
    const saved = getGridState();
    const target = saved?.search ? `/${saved.search}` : "/";
    router.push(target, { scroll: false });
  };

  return (
    <a
      href="/sake-library/"
      onClick={handleBack}
      className="inline-block text-xs leading-4 font-[450] text-[var(--brand)] hover:text-[var(--brand-hover)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
    >
      &larr; Back
    </a>
  );
}

export function PdpSwipeController({ slug }: { slug: string }) {
  const router = useRouter();
  const isSwipingRef = React.useRef(false);

  const getNeighbors = React.useCallback(() => {
    const saved = getGridState();
    const list =
      saved?.filteredSlugs && saved.filteredSlugs.includes(slug)
        ? saved.filteredSlugs
        : SAKES.map((s) => s.slug);
    const idx = list.indexOf(slug);
    const prevSlug = list[(idx - 1 + list.length) % list.length];
    const nextSlug = list[(idx + 1) % list.length];
    return { prevSlug, nextSlug, count: list.length };
  }, [slug]);

  // Prefetch neighbors so arrow-key swipes feel immediate
  React.useEffect(() => {
    const { prevSlug, nextSlug, count } = getNeighbors();
    if (count > 1) {
      router.prefetch(`/${prevSlug}/`);
      router.prefetch(`/${nextSlug}/`);
    }
  }, [getNeighbors, router]);

  // Incoming swipe animation when arriving via ArrowLeft / ArrowRight
  React.useLayoutEffect(() => {
    const swipe = consumeSwipeTransition(slug);
    if (!swipe || prefersReducedMotion()) return;

    const main = document.getElementById("pdp-main");
    if (!main) return;

    const startX = swipe.direction === "next" ? 56 : -56;
    main.animate(
      [
        { opacity: 0, transform: `translateX(${startX}px)` },
        { opacity: 1, transform: "translateX(0px)" },
      ],
      {
        duration: 240,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );
  }, [slug]);

  // Keyboard ArrowLeft / ArrowRight listener with outgoing swipe animation
  React.useEffect(() => {
    isSwipingRef.current = false;

    const onKeyDown = (e: KeyboardEvent) => {
      if (isSwipingRef.current) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

      const { prevSlug, nextSlug, count } = getNeighbors();
      if (count <= 1) return;

      e.preventDefault();
      isSwipingRef.current = true;
      const direction: "next" | "prev" =
        e.key === "ArrowRight" ? "next" : "prev";
      const targetSlug = direction === "next" ? nextSlug : prevSlug;

      if (prefersReducedMotion()) {
        router.push(`/${targetSlug}/`, { scroll: false });
        return;
      }

      const exitX = direction === "next" ? -48 : 48;
      setSwipeTransition({ direction, targetSlug });

      const main = document.getElementById("pdp-main");
      if (main) {
        const anim = main.animate(
          [
            { opacity: 1, transform: "translateX(0px)" },
            { opacity: 0, transform: `translateX(${exitX}px)` },
          ],
          {
            duration: 130,
            easing: "cubic-bezier(0.4, 0, 1, 1)",
            fill: "forwards",
          }
        );
        anim.onfinish = () => {
          router.push(`/${targetSlug}/`, { scroll: false });
        };
      } else {
        router.push(`/${targetSlug}/`, { scroll: false });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [getNeighbors, router]);

  return null;
}

export function AnimatedDetailBottle({
  slug,
  src,
  alt,
}: {
  slug: string;
  src: string;
  alt: string;
}) {
  const frameRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    const from = consumeBottleOpenTransition(slug);
    const el = frameRef.current;
    if (!from || !el || prefersReducedMotion()) return;

    const to = el.getBoundingClientRect();
    if (to.width === 0 || to.height === 0) return;

    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const sx = from.width / to.width;
    const sy = from.height / to.height;

    el.animate(
      [
        {
          transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
        },
        {
          transform: "translate(0px, 0px) scale(1, 1)",
        },
      ],
      {
        duration: 360,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      }
    );

    const detailsCol = document.getElementById("sake-detail-info");
    if (detailsCol) {
      detailsCol.animate(
        [
          { opacity: 0, transform: "translateY(6px)" },
          { opacity: 1, transform: "translateY(0px)" },
        ],
        {
          duration: 280,
          delay: 60,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        }
      );
    }
  }, [slug]);

  return (
    <div
      id="pdp-bottle-frame"
      ref={frameRef}
      className="relative z-30 w-full max-w-[460px] aspect-[3/4] bg-background flex items-center justify-center will-change-transform origin-center"
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain object-center"
      />
    </div>
  );
}
