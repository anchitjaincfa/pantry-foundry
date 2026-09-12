"use client";

import { useState } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearAllOverrides } from "@/lib/demo-storage";

export function DemoBanner() {
  const [resetting, setResetting] = useState(false);

  function handleReset() {
    setResetting(true);
    clearAllOverrides();
    // Force a full reload so every component re-hydrates from seed data.
    window.location.reload();
  }

  return (
    <div className="w-full border-b border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            <strong className="font-semibold">Demo data — not a real company.</strong> All brands, manufacturers,
            terms, and figures on this site are fictional and for illustration only.
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-fit shrink-0 border-amber-500/40 bg-transparent hover:bg-amber-500/20"
          onClick={handleReset}
          disabled={resetting}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset demo data
        </Button>
      </div>
    </div>
  );
}
