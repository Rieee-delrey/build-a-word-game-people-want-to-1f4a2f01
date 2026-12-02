// The rules of a guess: what makes a word playable, and what it is worth. Every
// rejection names its exact reason, so the player always knows what to fix.

import { MAX_WORD, MIN_WORD, SCORE } from './config.js';
import { isWord } from './wordbook.js';

/** The letters of `word`, lowercased, with anything that is not a letter stripped. */
export function cleanWord(word) {
  return String(word ?? '').toLowerCase().replace(/[^a-z]/g, '');
}

/** How many times `letter` appears in `word`. */
export function countLetter(word, letter) {
  let count = 0;
  for (const ch of word) if (ch === letter) count += 1;
  return count;
}

/**
 * Judge one guess against the chain so far. `previous` is the word the new word must
 * follow (the seed word, or the last word played), `keyLetter` is the round's key
 * letter in lower case, and `used` holds every word already in the chain.
 * Returns { ok, points, reason } — points is 0 when the word is refused.
 * Note the case: seed words are stored upper case, guesses are cleaned to lower
 * case, so the needed first letter is compared lower case throughout.
 */
export function judgeGuess(raw, previous, keyLetter, used) {
  const word = cleanWord(raw);
  if (word.length === 0) return { ok: false, points: 0, reason: 'Type a word first.' };
  if (word.length < MIN_WORD) return { ok: false, points: 0, reason: `"${word.toUpperCase()}" is too short — ${MIN_WORD} letters or more.` };
  if (word.length > MAX_WORD) return { ok: false, points: 0, reason: `"${word.toUpperCase()}" is too long — at most ${MAX_WORD} letters.` };
  const need = previous[previous.length - 1].toLowerCase();
  if (word[0] !== need) {
    return { ok: false, points: 0, reason: `"${word.toUpperCase()}" must start with ${need.toUpperCase()} — the last letter of ${previous.toUpperCase()}.` };
  }
  if (!word.includes(keyLetter)) {
    return { ok: false, points: 0, reason: `"${word.toUpperCase()}" must carry the key letter ${keyLetter.toUpperCase()}.` };
  }
  if (!isWord(word)) {
    return { ok: false, points: 0, reason: `"${word.toUpperCase()}" is not in the wordbook.` };
  }
  if (used.has(word)) {
    return { ok: false, points: 0, reason: `"${word.toUpperCase()}" is already in your chain.` };
  }
  return { ok: true, points: scoreWord(word, keyLetter), reason: '' };
}

/**
 * What a valid word is worth: one point a letter, +3 when the key letter appears
 * twice or more, +5 for a word of 7 letters or more. The combo bonus is added by
 * the state, which knows the streak.
 */
export function scoreWord(word, keyLetter) {
  let points = word.length * SCORE.perLetter;
  if (countLetter(word, keyLetter) >= 2) points += SCORE.keyLetterRepeat;
  if (word.length >= SCORE.longWordAt) points += SCORE.longWord;
  return points;
}

/** One line of praise for a valid word, naming what it did right. */
export function praiseFor(word, keyLetter, points) {
  const repeats = countLetter(word, keyLetter);
  const bits = [`starts with ${word[0].toUpperCase()}`, `carries ${keyLetter.toUpperCase()}`];
  if (repeats >= 2) bits.push(`carries ${keyLetter.toUpperCase()} twice`);
  if (word.length >= SCORE.longWordAt) bits.push('a long word');
  return `"${word.toUpperCase()}" +${points} — ${bits.join(', ')}.`;
}
