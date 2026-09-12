import { Badge } from "@/components/ui/badge";
import { STAGE_LABELS, type PipelineStage } from "@/lib/types";

const STAGE_VARIANT: Record<PipelineStage, "secondary" | "warning" | "default" | "success"> = {
  submitted: "secondary",
  co_packer_matched: "warning",
  economics_modeled: "default",
  launched: "success",
};

export function StageBadge({ stage }: { stage: PipelineStage }) {
  return <Badge variant={STAGE_VARIANT[stage]}>{STAGE_LABELS[stage]}</Badge>;
}
