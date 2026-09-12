"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useDemoOverride } from "@/lib/demo-storage";
import type { ReadinessItem } from "@/lib/types";

export function ReadinessChecklist({
  opportunityId,
  items,
}: {
  opportunityId: string;
  items: ReadinessItem[];
}) {
  const [overrides, setOverrides] = useDemoOverride<Record<string, boolean>>(
    `readiness:${opportunityId}`,
    {}
  );

  function toggle(id: string, seedDone: boolean) {
    const current = id in overrides ? overrides[id] : seedDone;
    setOverrides({ ...overrides, [id]: !current });
  }

  const completedCount = items.filter((item) => (item.id in overrides ? overrides[item.id] : item.done)).length;

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">
        {completedCount} of {items.length} gates complete. These are illustrative gates for this demo, not real
        regulatory or compliance sign-off.
      </p>
      <ul className="space-y-3">
        {items.map((item) => {
          const done = item.id in overrides ? overrides[item.id] : item.done;
          return (
            <li key={item.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
              <Checkbox
                checked={done}
                onCheckedChange={() => toggle(item.id, item.done)}
                className="mt-0.5"
                aria-label={item.label}
              />
              <div>
                <p className={`text-sm font-medium ${done ? "text-foreground" : "text-foreground"}`}>
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
