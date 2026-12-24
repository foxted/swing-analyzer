/**
 * Short Roundr card burnt onto the end of an exported clip. Dark wash, official
 * wordmark, a one-line invite, and roundr.golf. Sized from the frame so it reads
 * on both 9:16 phone clips and 16:9. Not drawn over swing frames.
 */

export const END_CARD_SECONDS = 1.6;
/** Fraction of the card duration spent fading in from the last video frame. */
export const END_CARD_FADE = 0.28;

/** Native aspect of the official Roundr wordmark (viewBox 338×89). */
export const WORDMARK_ASPECT = 338 / 89;

export const END_CARD_TAGLINE = "Bring it to the course.";
export const END_CARD_URL_TEXT = "roundr.golf";

const WORDMARK_ON_DARK = "#edeae4";

export type EndCardAssets = {
  logo?: CanvasImageSource | null;
};

/** 0..1 opacity of the card wash at progress `t` (0 at start, 1 when fully on). */
export function endCardAlpha(t: number): number {
  const p = Math.min(1, Math.max(0, t));
  if (p >= END_CARD_FADE) return 1;
  return p / END_CARD_FADE;
}

function wordmarkSize(source: CanvasImageSource, width: number, height: number): { w: number; h: number } {
  const short = Math.min(width, height);
  const naturalW = "naturalWidth" in source ? Number(source.naturalWidth) : 0;
  const naturalH = "naturalHeight" in source ? Number(source.naturalHeight) : 0;
  const aspect = naturalW > 0 && naturalH > 0 ? naturalW / naturalH : WORDMARK_ASPECT;
  const w = Math.min(width * 0.62, short * 0.78);
  return { w, h: w / aspect };
}

/**
 * Draw the card over whatever is already on `ctx` (typically the last video frame).
 * `t` is 0 at the start of the card and 1 when it should hold at full opacity.
 */
export function drawEndCard(ctx: CanvasRenderingContext2D, width: number, height: number, t: number, assets: EndCardAssets = {}): void {
  const a = endCardAlpha(t);
  if (a <= 0) return;

  ctx.save();
  ctx.fillStyle = `rgba(18, 17, 15, ${0.88 * a})`;
  ctx.fillRect(0, 0, width, height);

  const short = Math.min(width, height);
  const urlSize = Math.max(11, short * 0.026);
  const taglineSize = Math.max(12, short * 0.028);
  const gap = short * 0.032;
  const logo = assets.logo;
  const mark = logo ? wordmarkSize(logo, width, height) : null;
  const titleSize = Math.max(14, short * 0.048);
  const blockH = (mark ? mark.h : titleSize) + gap * 0.55 + taglineSize + gap * 0.4 + urlSize;
  let y = (height - blockH) / 2;

  ctx.globalAlpha = a;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  if (mark && logo) {
    ctx.drawImage(logo, (width - mark.w) / 2, y, mark.w, mark.h);
    y += mark.h + gap * 0.55;
  } else {
    ctx.fillStyle = WORDMARK_ON_DARK;
    ctx.font = `500 ${titleSize}px "Public Sans", ui-sans-serif, system-ui, sans-serif`;
    ctx.fillText("Roundr", width / 2, y);
    y += titleSize + gap * 0.55;
  }

  ctx.fillStyle = WORDMARK_ON_DARK;
  ctx.font = `400 ${taglineSize}px "Public Sans", ui-sans-serif, system-ui, sans-serif`;
  ctx.fillText(END_CARD_TAGLINE, width / 2, y);
  y += taglineSize + gap * 0.4;

  ctx.fillStyle = "#9c968c";
  ctx.font = `400 ${urlSize}px "Public Sans", ui-sans-serif, system-ui, sans-serif`;
  ctx.fillText(END_CARD_URL_TEXT, width / 2, y);

  ctx.restore();
}

async function svgToImage(svg: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  return img;
}

/** Load the official Roundr wordmark for canvas drawing. Letters are filled for a dark card. */
export async function loadEndCardLogo(): Promise<HTMLImageElement | null> {
  if (typeof Image === "undefined" || typeof fetch === "undefined") return null;
  try {
    const res = await fetch("/roundr-wordmark.svg");
    if (!res.ok) return null;
    const svg = (await res.text()).replaceAll("currentColor", WORDMARK_ON_DARK);
    return await svgToImage(svg);
  } catch {
    return null;
  }
}
