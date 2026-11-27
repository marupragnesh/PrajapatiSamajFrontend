/**
 * textHelper.js — Text normalization helpers for clean biodata & profile formatting.
 */

/** Capitalizes the first letter of each word while preserving acronyms (e.g. MCA, B.Tech). */
export const capitalizeWords = (value) => {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.replace(/(^|[\s,./(-])([a-z])/g, (_, sep, ch) => `${sep}${ch.toUpperCase()}`);
};

/** Capitalizes the first letter of a sentence/paragraph (e.g. About Me description). */
export const capitalizeSentence = (value) => {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
};

/** Applies a formatter to a trimmed string, returning null when empty. */
export const formatOptionalText = (value, formatter = capitalizeWords) => {
  if (typeof value !== 'string') return null;
  const formatted = formatter(value);
  return formatted || null;
};
