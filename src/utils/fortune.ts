export interface FortuneItem {
  readonly id: number;
  readonly theme: string;
  readonly text: string;
  readonly motif: 'star' | 'pine' | 'heart' | 'moon';
}

export type DrawPhase = 'idle' | 'shaking' | 'revealed';

export const SHAKE_DURATION_MS = 820;

export const FORTUNES: readonly FortuneItem[] = [
  {
    id: 1,
    theme: 'เส้นทางแห่งความฝัน',
    text: 'คุณคือผู้โชคดีที่ได้รับโอกาสครั้งสำคัญ ให้ก้าวสู่เส้นทางแห่งความฝัน\nเส้นทางที่มีเพียงคุณเท่านั้นที่สร้างได้ทุกลมหายใจคือบทใหม่ที่รอให้คุณเติมเต็มด้วยความกล้าหาญและความมุ่งมั่น',
    motif: 'star',
  },
  {
    id: 2,
    theme: 'การพักผ่อนและรักตัวเอง',
    text: 'โลกอยากเห็นเธอมีความสุขไม่ใช่แค่เป็นที่พึ่ง โลกอยากเห็นเธอได้หยุดพักบ้างเพื่อจะได้มีพลังและเวลากลับมารักตัวเองกลับมาเข้าใจตัวเอง',
    motif: 'pine',
  },
  {
    id: 3,
    theme: 'ความรักที่ผลิบาน',
    text: 'ความรักกำลังผลิบาน จะมีคนเอาใจใส่ ดูแลความรู้สึกคุณเป็นพิเศษ',
    motif: 'heart',
  },
  {
    id: 4,
    theme: 'แสงสว่างในหัวใจ',
    text: 'แม้ในคืนที่มืดมน หัวใจของเรายังคงมีพลังที่จะบานสะพรั่ง ขอให้ทุกความฝันของคุณกลายเป็นความจริงและทุกน้ำตากลายเป็นแสงสว่างที่งดงามกว่าดาวใดในฟากฟ้า',
    motif: 'moon',
  },
] as const;

/**
 * Picks a random fortune from the list.
 * When `previousId` is provided and the list has more than 1 item,
 * avoids immediately repeating the same fortune so "สุ่มอีกครั้ง" always feels fresh.
 */
export function pickRandomFortune(
  fortunes: readonly FortuneItem[] = FORTUNES,
  previousId: number | null = null,
  rng: () => number = Math.random,
): FortuneItem {
  if (fortunes.length === 0) {
    throw new Error('Fortune list cannot be empty');
  }

  const candidates =
    previousId !== null && fortunes.length > 1
      ? fortunes.filter((item) => item.id !== previousId)
      : fortunes;

  const raw = rng();
  const clamped = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 0.9999999) : 0;
  const index = Math.floor(clamped * candidates.length);
  return candidates[index];
}

/**
 * Splits a fortune message into clean paragraphs while preserving intentional line breaks.
 */
export function formatFortuneLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}
