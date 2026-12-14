import test from 'node:test';
import assert from 'node:assert/strict';
import { FORTUNES } from './fortune';
import {
  SHARE_CARD_HEIGHT,
  SHARE_CARD_WIDTH,
  buildShareText,
  wrapThaiParagraphs,
} from './shareCard';

test('share card canvas dimensions are exact 9:16 vertical full-screen ratio', () => {
  assert.equal(SHARE_CARD_WIDTH, 1080);
  assert.equal(SHARE_CARD_HEIGHT, 1920);
  assert.equal(SHARE_CARD_WIDTH / SHARE_CARD_HEIGHT, 9 / 16);
});

test('buildShareText includes exact fortune text and omits numbering ("คำทำนายที่ ... จาก 4")', () => {
  for (const fortune of FORTUNES) {
    const shared = buildShareText(fortune);
    assert.ok(shared.includes(fortune.theme));
    assert.ok(shared.includes(fortune.text.split('\n')[0]));
    assert.equal(shared.includes('คำทำนายที่'), false);
    assert.equal(shared.includes('จาก 4'), false);
  }
});

test('wrapThaiParagraphs wraps continuous Thai text cleanly within maxWidth', () => {
  // Simple deterministic width model: 10px per character
  const measure = (s: string) => s.length * 10;
  const maxWidth = 220; // ~22 chars max per line

  const wrapped = wrapThaiParagraphs(FORTUNES[0].text, maxWidth, measure);
  assert.equal(wrapped.length, 2); // preserves 2 paragraphs

  for (const paragraphLines of wrapped) {
    assert.ok(paragraphLines.length >= 2);
    for (const line of paragraphLines) {
      assert.ok(measure(line) <= maxWidth, `Line exceeded maxWidth: "${line}"`);
    }
  }
});
