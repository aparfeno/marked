import { _BlockTokenizer } from './BlockTokenizer.ts';
import { _InlineTokenizer } from './InlineTokenizer.ts';

/**
 * Tokenizer — composite class combining block and inline tokenization.
 *
 * Extends _BlockTokenizer for all block-level methods
 * (space, code, fences, heading, hr, blockquote, list, html, def, table, lheading, paragraph, text).
 *
 * Merges _InlineTokenizer methods at the prototype level for all inline methods
 * (escape, tag, link, reflink, emStrong, codespan, br, del, autolink, url, inlineText).
 */
// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging
export class _Tokenizer<ParserOutput = string, RendererOutput = string> extends _BlockTokenizer<ParserOutput, RendererOutput> {
}

// Declare that _Tokenizer also implements all _InlineTokenizer methods via prototype mixin.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface _Tokenizer<ParserOutput = string, RendererOutput = string> extends _InlineTokenizer<ParserOutput, RendererOutput> {}

// Copy all inline tokenizer methods from _InlineTokenizer.prototype to _Tokenizer.prototype
const inlineProto = _InlineTokenizer.prototype as Record<string, unknown>;
const tokenizerProto = _Tokenizer.prototype as Record<string, unknown>;
for (const key of Object.getOwnPropertyNames(inlineProto)) {
  if (key !== 'constructor') {
    tokenizerProto[key] = inlineProto[key];
  }
}

// Re-export the split tokenizers for consumers that want them individually
export { _BlockTokenizer } from './BlockTokenizer.ts';
export { _InlineTokenizer } from './InlineTokenizer.ts';
