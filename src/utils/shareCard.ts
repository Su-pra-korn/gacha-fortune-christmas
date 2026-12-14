import { formatFortuneLines, type FortuneItem } from './fortune';

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 1920;

/**
 * Formats a clean, share-ready Thai message without exposing total fortune count.
 */
export function buildShareText(fortune: FortuneItem): string {
  const body = formatFortuneLines(fortune.text).join('\n');
  return `คำทำนายคริสต์มาส · ${fortune.theme}\n\n"${body}"\n\nสุขสันต์เทศกาลคริสต์มาส ขอให้เป็นวันที่อบอุ่น`;
}

/**
 * Segments a string into Thai word units using Intl.Segmenter when available.
 */
export function segmentThaiWords(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locale: string,
      options?: { granularity: 'grapheme' | 'word' | 'sentence' },
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };

  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter('th', { granularity: 'word' });
    return Array.from(segmenter.segment(text), (entry) => entry.segment);
  }

  return Array.from(text);
}

/**
 * Wraps Thai (and mixed) paragraphs cleanly within `maxWidth` using a custom
 * width measurer (e.g. CanvasRenderingContext2D.measureText).
 */
export function wrapThaiParagraphs(
  text: string,
  maxWidth: number,
  measureWidth: (str: string) => number,
): string[][] {
  const paragraphs = formatFortuneLines(text);

  return paragraphs.map((paragraph) => {
    const words = segmentThaiWords(paragraph);
    const lines: string[] = [];
    let currentLine = '';

    for (const token of words) {
      if (currentLine.length === 0 && /^\s+$/.test(token)) {
        continue;
      }

      const candidate = currentLine + token;
      if (measureWidth(candidate.trimEnd()) <= maxWidth) {
        currentLine = candidate;
      } else if (currentLine.trim().length > 0) {
        lines.push(currentLine.trimEnd());
        currentLine = token.trimStart();
      } else {
        // Single token exceeds maxWidth; split by character safely
        let chunk = '';
        for (const ch of Array.from(token)) {
          if (measureWidth(chunk + ch) <= maxWidth || chunk.length === 0) {
            chunk += ch;
          } else {
            lines.push(chunk);
            chunk = ch;
          }
        }
        currentLine = chunk;
      }
    }

    if (currentLine.trim().length > 0) {
      lines.push(currentLine.trimEnd());
    }

    return lines;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string,
  stroke?: string,
) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

function drawPineBranch(ctx: CanvasRenderingContext2D, mirrored: boolean) {
  ctx.save();
  if (mirrored) {
    ctx.translate(SHARE_CARD_WIDTH, 0);
    ctx.scale(-1, 1);
  }

  // Main stem
  ctx.beginPath();
  ctx.moveTo(-20, 46);
  ctx.bezierCurveTo(110, 74, 240, 148, 390, 265);
  ctx.strokeStyle = '#6F9579';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Needles
  ctx.strokeStyle = '#8FB798';
  ctx.lineWidth = 5;
  const needles: Array<[number, number, number, number]> = [
    [54, 65, 118, 22],
    [58, 70, 40, 152],
    [120, 92, 198, 48],
    [126, 98, 100, 188],
    [194, 130, 282, 92],
    [200, 136, 166, 226],
    [264, 174, 356, 148],
    [270, 180, 242, 272],
    [330, 220, 418, 204],
    [336, 226, 316, 306],
  ];
  for (const [x1, y1, x2, y2] of needles) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Secondary sage twig
  ctx.beginPath();
  ctx.moveTo(10, 160);
  ctx.bezierCurveTo(85, 195, 145, 250, 206, 326);
  ctx.strokeStyle = '#A8C7AF';
  ctx.lineWidth = 4.5;
  ctx.stroke();

  // Pastel red holly berries
  const berries: Array<[number, number, number, string]> = [
    [142, 108, 12, '#DF6E6E'],
    [164, 122, 11, '#C84B4B'],
    [146, 134, 9.5, '#E89191'],
    [296, 196, 10, '#DF6E6E'],
    [314, 210, 8.5, '#C84B4B'],
  ];
  for (const [bx, by, br, color] of berries) {
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // Hanging ornament
  if (!mirrored) {
    ctx.beginPath();
    ctx.moveTo(368, 252);
    ctx.lineTo(368, 344);
    ctx.strokeStyle = '#DFC384';
    ctx.lineWidth = 3;
    ctx.stroke();
    drawFourPointStar(ctx, 368, 368, 28, 8, '#EAC56A');
  } else {
    ctx.beginPath();
    ctx.moveTo(324, 228);
    ctx.lineTo(324, 332);
    ctx.strokeStyle = '#D5C7B2';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(324, 352, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#F7DFDC';
    ctx.fill();
    ctx.strokeStyle = '#DF6E6E';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(324, 352, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#EAC56A';
    ctx.fill();
  }

  ctx.restore();
}

function drawMotif(ctx: CanvasRenderingContext2D, motif: FortuneItem['motif'], cx: number, cy: number) {
  ctx.save();
  if (motif === 'star') {
    drawFourPointStar(ctx, cx, cy, 42, 12, '#F3D078', '#CFA445');
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
  } else if (motif === 'pine') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 38);
    ctx.lineTo(cx + 28, cy - 2);
    ctx.lineTo(cx + 12, cy - 2);
    ctx.lineTo(cx + 34, cy + 26);
    ctx.lineTo(cx - 34, cy + 26);
    ctx.lineTo(cx - 12, cy - 2);
    ctx.lineTo(cx - 28, cy - 2);
    ctx.closePath();
    ctx.fillStyle = '#96B99E';
    ctx.fill();
    ctx.strokeStyle = '#5D8468';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    drawRoundedRect(ctx, cx - 6, cy + 26, 12, 15, 3);
    ctx.fillStyle = '#C49A6C';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy - 38, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#EAC56A';
    ctx.fill();
  } else if (motif === 'heart') {
    ctx.beginPath();
    ctx.moveTo(cx, cy + 34);
    ctx.bezierCurveTo(cx - 42, cy + 8, cx - 44, cy - 30, cx - 18, cy - 34);
    ctx.bezierCurveTo(cx - 6, cy - 36, cx, cy - 24, cx, cy - 20);
    ctx.bezierCurveTo(cx, cy - 24, cx + 6, cy - 36, cx + 18, cy - 34);
    ctx.bezierCurveTo(cx + 44, cy - 30, cx + 42, cy + 8, cx, cy + 34);
    ctx.closePath();
    ctx.fillStyle = '#E78B8B';
    ctx.fill();
    ctx.strokeStyle = '#C84B4B';
    ctx.lineWidth = 3.5;
    ctx.stroke();
  } else {
    // Crescent moon + tiny pastel red star
    ctx.beginPath();
    ctx.arc(cx - 4, cy + 4, 30, 0.35 * Math.PI, 1.72 * Math.PI, false);
    ctx.arc(cx + 12, cy - 8, 25, 1.48 * Math.PI, 0.56 * Math.PI, true);
    ctx.closePath();
    ctx.fillStyle = '#F3D078';
    ctx.fill();
    ctx.strokeStyle = '#CFA445';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    drawFourPointStar(ctx, cx + 22, cy - 16, 13, 4, '#DF6E6E');
  }
  ctx.restore();
}

function drawMiniBootEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx - 38, cy - 42);
  ctx.scale(0.32, 0.32);

  // Boot body
  ctx.beginPath();
  ctx.moveTo(90, 76);
  ctx.lineTo(194, 76);
  ctx.lineTo(194, 186);
  ctx.bezierCurveTo(194, 214, 180, 232, 162, 246);
  ctx.lineTo(112, 272);
  ctx.bezierCurveTo(76, 289, 34, 274, 30, 238);
  ctx.bezierCurveTo(26, 204, 52, 184, 82, 178);
  ctx.lineTo(90, 174);
  ctx.closePath();
  ctx.fillStyle = '#D35656';
  ctx.fill();
  ctx.strokeStyle = '#A93838';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Simple sage stripe
  ctx.fillStyle = '#8FB798';
  ctx.fillRect(92, 120, 100, 14);

  // Cream cuff
  drawRoundedRect(ctx, 78, 40, 128, 44, 18);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.strokeStyle = '#DED3C1';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Golden bell accent
  ctx.beginPath();
  ctx.arc(98, 74, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#F2CF72';
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a crisp 1080x1920 (9:16 vertical) pastel Christmas fortune card onto the given canvas.
 */
export async function renderShareCardCanvas(
  canvas: HTMLCanvasElement,
  fortune: FortuneItem,
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  canvas.width = SHARE_CARD_WIDTH;
  canvas.height = SHARE_CARD_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Warm pastel snow-cream background
  ctx.fillStyle = '#FCF8F1';
  ctx.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT);

  const radial = ctx.createRadialGradient(
    SHARE_CARD_WIDTH * 0.5,
    SHARE_CARD_HEIGHT * 0.45,
    60,
    SHARE_CARD_WIDTH * 0.5,
    SHARE_CARD_HEIGHT * 0.5,
    1080,
  );
  radial.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  radial.addColorStop(0.58, 'rgba(252, 248, 241, 0.4)');
  radial.addColorStop(1, 'rgba(245, 237, 224, 0.72)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, SHARE_CARD_WIDTH, SHARE_CARD_HEIGHT);

  // 2. Soft snow dots scattered subtly
  const snowDots: Array<[number, number, number, string]> = [
    [130, 440, 9, '#FFFFFF'],
    [940, 500, 10, '#F9ECC8'],
    [180, 1460, 8, '#DFECE1'],
    [910, 1400, 9, '#FFFFFF'],
    [250, 350, 7, '#F9ECC8'],
    [830, 380, 7, '#FFFFFF'],
    [110, 960, 7, '#FFFFFF'],
    [970, 920, 8, '#DFECE1'],
  ];
  for (const [sx, sy, sr, color] of snowDots) {
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // 3. Top pastel pine branches
  drawPineBranch(ctx, false);
  drawPineBranch(ctx, true);

  // 4. Bottom snowy pastel horizon hills
  ctx.beginPath();
  ctx.moveTo(0, 1730);
  ctx.bezierCurveTo(260, 1650, 540, 1790, 820, 1710);
  ctx.bezierCurveTo(960, 1670, 1030, 1715, 1080, 1695);
  ctx.lineTo(1080, 1920);
  ctx.lineTo(0, 1920);
  ctx.closePath();
  ctx.fillStyle = 'rgba(223, 236, 225, 0.65)';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 1785);
  ctx.bezierCurveTo(310, 1720, 680, 1835, 1080, 1755);
  ctx.lineTo(1080, 1920);
  ctx.lineTo(0, 1920);
  ctx.closePath();
  ctx.fillStyle = 'rgba(245, 237, 224, 0.92)';
  ctx.fill();

  // 5. Top brand header
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#567363';
  ctx.font = '500 32px "IBM Plex Sans Thai", system-ui, sans-serif';
  ctx.fillText('คำทำนายคริสต์มาส', SHARE_CARD_WIDTH / 2, 315);

  // 6. Central minimalist white stationery card
  const cardX = 96;
  const cardW = SHARE_CARD_WIDTH - cardX * 2; // 888px
  const cardY = 420;
  const cardH = 1040;

  ctx.save();
  ctx.shadowColor = 'rgba(43, 71, 57, 0.08)';
  ctx.shadowBlur = 52;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.strokeStyle = '#E5DDD0';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Corner pastel dots inside card
  const cornerDots: Array<[number, number, string]> = [
    [cardX + 42, cardY + 42, '#DFECE1'],
    [cardX + cardW - 42, cardY + 42, '#F7DFDC'],
    [cardX + 42, cardY + cardH - 42, '#F9ECC8'],
    [cardX + cardW - 42, cardY + cardH - 42, '#DFECE1'],
  ];
  for (const [dx, dy, color] of cornerDots) {
    ctx.beginPath();
    ctx.arc(dx, dy, 8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  // 7. Motif & Theme title (NO "คำทำนายที่ X จาก 4")
  drawMotif(ctx, fortune.motif, SHARE_CARD_WIDTH / 2, cardY + 135);

  ctx.fillStyle = '#567363';
  ctx.font = '500 34px "IBM Plex Sans Thai", system-ui, sans-serif';
  ctx.fillText(fortune.theme, SHARE_CARD_WIDTH / 2, cardY + 235);

  // Hairline festive divider with tiny pastel yellow diamond
  const divY = cardY + 298;
  ctx.beginPath();
  ctx.moveTo(SHARE_CARD_WIDTH / 2 - 140, divY);
  ctx.lineTo(SHARE_CARD_WIDTH / 2 - 22, divY);
  ctx.moveTo(SHARE_CARD_WIDTH / 2 + 22, divY);
  ctx.lineTo(SHARE_CARD_WIDTH / 2 + 140, divY);
  ctx.strokeStyle = '#E7DFD1';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.save();
  ctx.translate(SHARE_CARD_WIDTH / 2, divY);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#EAC56A';
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();

  // 8. Wrapped Thai fortune prose vertically centered inside card body
  const textAreaTop = cardY + 350;
  const textAreaBottom = cardY + cardH - 180;
  const textMaxW = cardW - 144; // 744px generous margins

  const fontSize = fortune.text.length > 120 ? 44 : 48;
  const lineHeight = Math.round(fontSize * 1.88);
  const paragraphGap = 36;

  ctx.font = `500 ${fontSize}px "Noto Serif Thai", Georgia, serif`;
  ctx.fillStyle = '#2B4739';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const wrappedParagraphs = wrapThaiParagraphs(fortune.text, textMaxW, (s) => ctx.measureText(s).width);
  const totalLines = wrappedParagraphs.reduce((sum, p) => sum + p.length, 0);
  const totalTextHeight =
    totalLines * lineHeight + Math.max(0, wrappedParagraphs.length - 1) * paragraphGap;

  let cursorY = textAreaTop + (textAreaBottom - textAreaTop - totalTextHeight) / 2 + lineHeight / 2;

  wrappedParagraphs.forEach((lines, pIndex) => {
    for (const line of lines) {
      ctx.fillText(line, SHARE_CARD_WIDTH / 2, cursorY);
      cursorY += lineHeight;
    }
    if (pIndex < wrappedParagraphs.length - 1) {
      cursorY += paragraphGap;
    }
  });

  // 9. Card footer signature
  ctx.beginPath();
  ctx.moveTo(cardX + 96, cardY + cardH - 134);
  ctx.lineTo(cardX + cardW - 96, cardY + cardH - 134);
  ctx.strokeStyle = '#F0E9DC';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = '#6B8576';
  ctx.font = '400 28px "IBM Plex Sans Thai", system-ui, sans-serif';
  ctx.fillText('สุขสันต์เทศกาลคริสต์มาส  ·  ขอให้เป็นวันที่อบอุ่น', SHARE_CARD_WIDTH / 2, cardY + cardH - 76);

  // 10. Mini Christmas boot emblem + quiet seasonal footer below the card
  drawMiniBootEmblem(ctx, SHARE_CARD_WIDTH / 2, 1618);

  ctx.fillStyle = '#7B9082';
  ctx.font = '400 28px "IBM Plex Sans Thai", system-ui, sans-serif';
  ctx.fillText('เทศกาลแห่งความอบอุ่นและความหวัง', SHARE_CARD_WIDTH / 2, 1790);
}

/**
 * Generates a PNG data URL of the 9:16 share card for live preview and download.
 */
export async function generateShareCardDataUrl(fortune: FortuneItem): Promise<string> {
  const canvas = document.createElement('canvas');
  await renderShareCardCanvas(canvas, fortune);
  return canvas.toDataURL('image/png');
}

/**
 * Triggers a clean browser download of a 1080x1920 PNG image.
 */
export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Copies text to clipboard with an iframe-safe fallback.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe permissions
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
