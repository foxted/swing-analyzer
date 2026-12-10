/**
 * Short Roundr card burnt onto the end of an exported clip. Dark wash, logo, wordmark and
 * roundr.golf. Sized from the frame so it reads on both 9:16 phone clips and 16:9.
 */

export const END_CARD_SECONDS = 1.6;
/** Fraction of the card duration spent fading in from the last video frame. */
export const END_CARD_FADE = 0.28;

export type EndCardAssets = {
  logo?: CanvasImageSource | null;
};

/** 0..1 opacity of the card wash at progress `t` (0 at start, 1 when fully on). */
export function endCardAlpha(t: number): number {
  const p = Math.min(1, Math.max(0, t));
  if (p >= END_CARD_FADE) return 1;
  return p / END_CARD_FADE;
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
  const logoSize = short * 0.13;
  const titleSize = Math.max(14, short * 0.048);
  const urlSize = Math.max(11, short * 0.026);
  const gap = short * 0.028;
  const logo = assets.logo;
  const hasLogo = !!logo;
  const blockH = (hasLogo ? logoSize + gap : 0) + titleSize + gap * 0.6 + urlSize;
  let y = (height - blockH) / 2;

  ctx.globalAlpha = a;

  if (hasLogo && logo) {
    ctx.drawImage(logo, (width - logoSize) / 2, y, logoSize, logoSize);
    y += logoSize + gap;
  }

  ctx.fillStyle = "#edeae4";
  ctx.font = `500 ${titleSize}px "Public Sans", ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("Roundr", width / 2, y);
  y += titleSize + gap * 0.6;

  ctx.fillStyle = "#9c968c";
  ctx.font = `400 ${urlSize}px "Public Sans", ui-sans-serif, system-ui, sans-serif`;
  ctx.fillText("roundr.golf", width / 2, y);

  ctx.restore();
}

/** Load the Roundr mark for canvas drawing. Returns null if the file cannot be decoded. */
export async function loadEndCardLogo(): Promise<HTMLImageElement | null> {
  if (typeof Image === "undefined") return null;
  try {
    const img = new Image();
    img.src = "/logo.svg";
    await img.decode();
    return img;
  } catch {
    return null;
  }
}
