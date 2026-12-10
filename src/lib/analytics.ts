import posthog from "posthog-js";
import { CameraView } from "@/lib/types";
import { ClubType } from "@/lib/clubs";
import { ModelSize } from "@/lib/pose";
import { RoundrCampaign } from "@/lib/roundr";

/**
 * Product events. Everything the analyzer does happens on-device, so these are the only signal
 * of what people actually do with it. No file names, no frames, no PII: shapes and numbers only.
 * posthog.capture is a no-op when PostHog was never initialised (local dev without a key).
 *
 * Funnel names (`video_uploaded`, `analysis_completed`, `export_created`, `roundr_cta_clicked`)
 * are the ones to chart. Older names are still sent so existing insights keep working.
 */

export type UploadEvent = { size_bytes: number; mime: string; fps: number; model: ModelSize; club: ClubType };
export type AnalysisEvent = UploadEvent & { view: CameraView; score: number; frames: number; duration_ms: number };
export type FailureEvent = { reason: string; stage: "loading-model" | "processing"; duration_ms: number };
export type ExportEvent = { view: CameraView; rate: number; ext: string; size_bytes: number; duration_ms: number; end_card: boolean };
export type CtaEvent = { campaign: RoundrCampaign };

export const track = {
  uploaded: (p: UploadEvent) => {
    posthog.capture("video_uploaded", p);
    posthog.capture("swing_video_uploaded", p);
  },
  completed: (p: AnalysisEvent) => {
    posthog.capture("analysis_completed", p);
    posthog.capture("swing_analysis_completed", p);
  },
  failed: (p: FailureEvent) => posthog.capture("swing_analysis_failed", p),
  exported: (p: ExportEvent) => {
    posthog.capture("export_created", p);
    posthog.capture("ball_tracer_exported", p);
  },
  ctaClicked: (p: CtaEvent) => posthog.capture("roundr_cta_clicked", p),
};
