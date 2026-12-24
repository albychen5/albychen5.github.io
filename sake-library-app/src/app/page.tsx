import { Suspense } from "react";
import { SakeGrid } from "@/components/sake-grid";

export default function SakeLibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white mx-auto max-w-[1440px] px-8 pt-12">
          <p className="text-xs text-[#6b7178]">Loading abc sake library...</p>
        </div>
      }
    >
      <SakeGrid />
    </Suspense>
  );
}
