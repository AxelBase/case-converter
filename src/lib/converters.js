// src/lib/converters.js
// Optimized universal naming convention converter

export const conventions = [
  { value: 'camel', label: 'camelCase' },
  { value: 'pascal', label: 'PascalCase' },
  { value: 'snake', label: 'snake_case' },
  { value: 'screaming_snake', label: 'SCREAMING_SNAKE_CASE' },
  { value: 'kebab', label: 'kebab-case' },
  { value: 'screaming_kebab', label: 'SCREAMING-KEBAB-CASE' },
  { value: 'dot', label: 'dot.case' },
  { value: 'title', label: 'Title Case' },
  { value: 'flat', label: 'flatcase' },
  { value: 'upper', label: 'UPPERCASE' },
  { value: 'sentence', label: 'sentence case' }
];

/* ----------------------------- */
/* Helpers */
/* ----------------------------- */

const capitalize = (w) =>
  w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : '';

/* ----------------------------- */
/* Core Normalization */
/* ----------------------------- */

function normalizeInput(str) {
  return str
    // split camelCase / PascalCase
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')

    // split acronym boundaries: HTTPResponse → HTTP Response
    .replace(/([A-Z]+)([A-Z][a-z0-9])/g, '$1 $2')

    // unify separators
    .replace(/[_\-.]+/g, ' ')

    // remove junk
    .replace(/[^a-zA-Z0-9\s]/g, ' ')

    // collapse spaces
    .replace(/\s+/g, ' ')
    .trim();
}

function splitToWords(str) {
  if (!str) return [];
  return normalizeInput(str)
    .split(' ')
    .filter(Boolean)
    .map(w => w.toLowerCase());
}

/* ----------------------------- */
/* Formatting */
/* ----------------------------- */

function wordsToString(words, type) {
  if (!words.length) return '';

  switch (type) {
    case 'camel':
      return words[0] + words.slice(1).map(capitalize).join('');

    case 'pascal':
      return words.map(capitalize).join('');

    case 'snake':
      return words.join('_');

    case 'screaming_snake':
      return words.map(w => w.toUpperCase()).join('_');

    case 'kebab':
      return words.join('-');

    case 'screaming_kebab':
      return words.map(w => w.toUpperCase()).join('-');

    case 'dot':
      return words.join('.');

    case 'title':
      return words.map(capitalize).join(' ');

    case 'flat':
      return words.join('');

    case 'upper':
      return words.map(w => w.toUpperCase()).join('');

    case 'sentence':
      return capitalize(words[0]) +
        (words.length > 1 ? ' ' + words.slice(1).join(' ') : '');

    default:
      return words.join(' ');
  }
}

/* ----------------------------- */
/* Public API */
/* ----------------------------- */

export function convert(input, fromType) {
  if (!input || !input.trim()) return {};

  const words = splitToWords(input);
  const results = {};

  for (const conv of conventions) {
    if (conv.value !== fromType) {
      results[conv.value] = wordsToString(words, conv.value);
    }
  }

  return results;
}