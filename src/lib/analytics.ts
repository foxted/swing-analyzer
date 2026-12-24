import posthog from "posthog-js";
import { CameraView } from "@/lib/types";
import { ClubType } from "@/lib/clubs";
import { ModelSize } from "@/lib/pose";
import { RoundrCampaign, RoundrPlacement } from "@/lib/roundr";
import { safeCapture } from "@/lib/capture";

/**
 * Product events. Everything the analyzer does happens on-device, so these are the only signal
 * of what people actually do with it. No file names, no frames, no PII: shapes and numbers only.
 *
 * Funnel names (`video_uploaded`, `analysis_completed`, `export_created`, `roundr_cta_clicked`)
 * are the ones to chart. Older names are still sent so existing insights keep working.
 */

export type UploadEvent = { size_bytes: number; mime: string; fps: number; model: ModelSize; club: ClubType };
export type AnalysisEvent = UploadEvent & { view: CameraView; score: number; frames: number; duration_ms: number };
export type FailureEvent = { reason: string; stage: "loading-model" | "processing"; duration_ms: number };
export type ExportEvent = { view: CameraView; rate: number; ext: string; size_bytes: number; duration_ms: number; end_card: boolean };
export type CtaEvent = { placement: RoundrPlacement; campaign?: RoundrCampaign };

function capture(event: string, properties?: object): void {
  safeCapture(
    typeof posthog?.capture === "function" ? (e, p) => posthog.capture(e, p) : undefined,
    event,
    properties,
  );
}

export const track = {
  uploaded: (p: UploadEvent) => {
    capture("video_uploaded", p);
    capture("swing_video_uploaded", p);
  },
  completed: (p: AnalysisEvent) => {
    capture("analysis_completed", p);
    capture("swing_analysis_completed", p);
  },
  failed: (p: FailureEvent) => capture("swing_analysis_failed", p),
  exported: (p: ExportEvent) => {
    capture("export_created", p);
    capture("ball_tracer_exported", p);
  },
  ctaClicked: (p: CtaEvent) => capture("roundr_cta_clicked", p),
};
