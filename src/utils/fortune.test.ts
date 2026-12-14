import test from 'node:test';
import assert from 'node:assert/strict';
import { FORTUNES, pickRandomFortune, formatFortuneLines } from './fortune';

test('contains all 4 exact user-specified Thai fortunes', () => {
  assert.equal(FORTUNES.length, 4);

  assert.equal(
    FORTUNES[0].text,
    'คุณคือผู้โชคดีที่ได้รับโอกาสครั้งสำคัญ ให้ก้าวสู่เส้นทางแห่งความฝัน\nเส้นทางที่มีเพียงคุณเท่านั้นที่สร้างได้ทุกลมหายใจคือบทใหม่ที่รอให้คุณเติมเต็มด้วยความกล้าหาญและความมุ่งมั่น',
  );
  assert.equal(
    FORTUNES[1].text,
    'โลกอยากเห็นเธอมีความสุขไม่ใช่แค่เป็นที่พึ่ง โลกอยากเห็นเธอได้หยุดพักบ้างเพื่อจะได้มีพลังและเวลากลับมารักตัวเองกลับมาเข้าใจตัวเอง',
  );
  assert.equal(
    FORTUNES[2].text,
    'ความรักกำลังผลิบาน จะมีคนเอาใจใส่ ดูแลความรู้สึกคุณเป็นพิเศษ',
  );
  assert.equal(
    FORTUNES[3].text,
    'แม้ในคืนที่มืดมน หัวใจของเรายังคงมีพลังที่จะบานสะพรั่ง ขอให้ทุกความฝันของคุณกลายเป็นความจริงและทุกน้ำตากลายเป็นแสงสว่างที่งดงามกว่าดาวใดในฟากฟ้า',
  );
});

test('pickRandomFortune selects across all 4 fortunes on initial draw', () => {
  const first = pickRandomFortune(FORTUNES, null, () => 0.0);
  const second = pickRandomFortune(FORTUNES, null, () => 0.25);
  const third = pickRandomFortune(FORTUNES, null, () => 0.5);
  const fourth = pickRandomFortune(FORTUNES, null, () => 0.99);

  assert.equal(first.id, 1);
  assert.equal(second.id, 2);
  assert.equal(third.id, 3);
  assert.equal(fourth.id, 4);
});

test('pickRandomFortune avoids immediate repeat when re-rolling', () => {
  for (const prev of FORTUNES) {
    for (const sample of [0, 0.33, 0.66, 0.999]) {
      const next = pickRandomFortune(FORTUNES, prev.id, () => sample);
      assert.notEqual(next.id, prev.id);
    }
  }
});

test('pickRandomFortune handles boundary RNG values safely', () => {
  assert.equal(pickRandomFortune(FORTUNES, null, () => 1).id, 4);
  assert.equal(pickRandomFortune(FORTUNES, null, () => -0.5).id, 1);
  assert.equal(pickRandomFortune(FORTUNES, null, () => Number.NaN).id, 1);
});

test('formatFortuneLines preserves intentional two-line break on fortune 1', () => {
  assert.equal(formatFortuneLines(FORTUNES[0].text).length, 2);
  assert.equal(formatFortuneLines(FORTUNES[2].text).length, 1);
});
