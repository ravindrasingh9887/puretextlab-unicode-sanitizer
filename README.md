# puretextlab-unicode-sanitizer

Lightweight ES6+ zero-width & AI Unicode character sanitizer reference (`sanitize.js`) using surrogate-safe `Array.from()` iteration.

## ✨ What It Detects & Removes
- `U+200B` — Zero Width Space (ZWSP)
- `U+202F` — Narrow No-Break Space (NNBSP)
- `U+FEFF` — Zero Width No-Break Space / BOM
- `U+00AD` — Soft Hyphen (SHY)
- `U+200C` / `U+2060` — Zero Width Non-Joiner & Word Joiner
- `U+E0000–U+E007F` — Unicode Tag block characters

All while **preserving legitimate Emoji `U+200D` (ZWJ) sequences** (such as compound family/profession emojis).

## 📦 Usage

```js
import { detectInvisibleChars, sanitizeUnicode } from './sanitize.js';

const dirty = 'Hello\u200B World\u202F! 👨‍👩‍👧';
console.log(detectInvisibleChars(dirty));
// { count: 2, matches: [{ index: 5, codePoint: 'U+200B' }, { index: 12, codePoint: 'U+202F' }] }

console.log(sanitizeUnicode(dirty));
// 'Hello World! 👨‍👩‍👧'
```

## 🌐 Interactive Browser Tools
Prefer an instant, zero-install browser UI? Try these free client-side tools from **PureTextLab**:
- [PureTextLab Invisible Character Remover](https://puretextlab.com/tools/invisible-character-remover/) — Strip hidden zero-width and AI watermark characters in one click.
- [Unicode Inspector](https://puretextlab.com/tools/unicode-inspector/) — Inspect every character's exact `U+XXXX` code point, UTF-16 sequence, and category.

## 📄 License
MIT License — see [LICENSE](./LICENSE).
