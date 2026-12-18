/**
 * PureTextLab Unicode Sanitizer (Reference Implementation)
 * Detects & strips invisible / zero-width / AI watermark characters
 * while preserving legitimate Emoji ZWJ (U+200D) sequences.
 *
 * Interactive browser tool: https://puretextlab.com/tools/invisible-character-remover/
 * Unicode Inspector: https://puretextlab.com/tools/unicode-inspector/
 */

const INVISIBLE_CODEPOINTS = new Set([
  0x200B, // Zero Width Space (ZWSP)
  0x202F, // Narrow No-Break Space (NNBSP)
  0xFEFF, // Zero Width No-Break Space / BOM
  0x00AD, // Soft Hyphen (SHY)
  0x200C, // Zero Width Non-Joiner (ZWNJ)
  0x2060, // Word Joiner (WJ)
]);

function isUnicodeTag(cp) {
  return cp >= 0xE0000 && cp <= 0xE007F;
}

function isEmojiCodePoint(cp) {
  return (
    (cp >= 0x1F300 && cp <= 0x1FAFF) ||
    (cp >= 0x2600 && cp <= 0x27BF) ||
    (cp >= 0xFE00 && cp <= 0xFE0F) ||
    (cp >= 0x1F1E6 && cp <= 0x1F1FF)
  );
}

/**
 * Inspects a string and returns detected invisible characters with positions.
 * @param {string} input
 * @returns {{ count: number, matches: Array<{ index: number, codePoint: string }> }}
 */
export function detectInvisibleChars(input) {
  if (typeof input !== 'string') return { count: 0, matches: [] };
  const chars = Array.from(input);
  const matches = [];

  for (let i = 0; i < chars.length; i++) {
    const cp = chars[i].codePointAt(0);
    if (INVISIBLE_CODEPOINTS.has(cp) || isUnicodeTag(cp)) {
      matches.push({
        index: i,
        codePoint: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
      });
    }
  }
  return { count: matches.length, matches };
}

/**
 * Strips invisible/AI watermark characters while keeping Emoji U+200D ZWJ intact.
 * @param {string} input
 * @returns {string}
 */
export function sanitizeUnicode(input) {
  if (typeof input !== 'string') return '';
  const chars = Array.from(input);
  const out = [];

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cp = ch.codePointAt(0);

    // Keep U+200D (ZWJ) only when joining emoji code points
    if (cp === 0x200D) {
      const prevCp = i > 0 ? chars[i - 1].codePointAt(0) : 0;
      const nextCp = i + 1 < chars.length ? chars[i + 1].codePointAt(0) : 0;
      if (isEmojiCodePoint(prevCp) || isEmojiCodePoint(nextCp)) {
        out.push(ch);
      }
      continue;
    }

    if (INVISIBLE_CODEPOINTS.has(cp) || isUnicodeTag(cp)) {
      continue;
    }

    out.push(ch);
  }

  return out.join('');
}
