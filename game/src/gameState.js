// The state of one game: which round, which key letter, the chain so far, the score
// and the streak. It holds no DOM and no input; the renderer reads it, the input
// writes through it, and the shots stage it.

import { KEY_LETTERS, ROUNDS, SCORE, SEED_WORDS, WORDS_PER_ROUND } from './config.js';
import { judgeGuess, praiseFor } from './chainRules.js';

/** Deal the rounds for a seed: key letters and seed words, shuffled the same way every time. */
export function dealRounds(next) {
  const keys = [];
  const seeds = [];
  const keyPool = KEY_LETTERS.slice();
  const seedPool = SEED_WORDS.slice();
  for (let round = 0; round < ROUNDS; round += 1) {
    keys.push(keyPool.splice(Math.floor(next() * keyPool.length), 1)[0]);
    seeds.push(seedPool.splice(Math.floor(next() * seedPool.length), 1)[0]);
  }
  return { keys, seeds };
}

/** A fresh game for `seed`: round 1, an empty chain, no score. */
export function newGame(seed, next) {
  const { keys, seeds } = dealRounds(next);
  return {
    seed,
    keys,
    seeds,
    round: 0,
    words: [],
    allWords: [],
    used: new Set(),
    score: 0,
    combo: 0,
    bestWord: null,
    bestPoints: 0,
    longestWord: null,
    // The first thing the player reads: what the first word must do. The
    // seed word is upper case, so its last letter reads as the player sees it.
    feedback: `Type a word that starts with ${seeds[0][seeds[0].length - 1]} and carries the key letter ${keys[0]}.`,
    feedbackKind: 'flat',
    over: false,
  };
}

/** The key letter of the round being played, lower case. */
export function keyLetterOf(game) {
  return game.keys[game.round].toLowerCase();
}

/** The seed word of the round being played. */
export function seedWordOf(game) {
  return game.seeds[game.round];
}

/** The word the next guess must follow: the last word played, or the round's seed word. */
export function previousWordOf(game) {
  return game.words.length === 0 ? seedWordOf(game) : game.words[game.words.length - 1].word;
}

/** Words still to place before this round ends. */
export function wordsLeft(game) {
  return WORDS_PER_ROUND - game.words.length;
}

/**
 * Play one guess. On a valid word the chain grows, the score grows, and the round
 * ends when the round's words are placed; on a refused word only the feedback
 * changes, and the combo resets. Returns true when the word was played.
 */
export function submitWord(game, raw) {
  const keyLetter = keyLetterOf(game);
  const verdict = judgeGuess(raw, previousWordOf(game), keyLetter, game.used);
  if (!verdict.ok) {
    game.feedback = verdict.reason;
    game.feedbackKind = 'bad';
    game.combo = 0;
    return false;
  }
  const word = raw.toLowerCase().replace(/[^a-z]/g, '');
  const comboBonus = game.combo * SCORE.comboPerStreak;
  const points = verdict.points + comboBonus;
  const entry = { word, points, round: game.round };
  game.words.push(entry);
  game.allWords.push(entry);
  game.used.add(word);
  game.score += points;
  game.combo += 1;
  if (points > game.bestPoints) {
    game.bestPoints = points;
    game.bestWord = word;
  }
  if (game.longestWord === null || word.length > game.longestWord.length) game.longestWord = word;
  game.feedback = praiseFor(word, keyLetter, points) + (comboBonus > 0 ? ` Combo +${comboBonus}.` : '');
  game.feedbackKind = 'good';
  if (game.words.length >= WORDS_PER_ROUND) endRound(game);
  return true;
}

/** Close the round: start the next round, or end the game. The used words stay used. */
export function endRound(game) {
  game.combo = 0;
  if (game.round + 1 >= ROUNDS) {
    game.over = true;
    return;
  }
  game.round += 1;
  game.words = [];
  const keyLetter = keyLetterOf(game);
  const seedWord = seedWordOf(game);
  game.feedback = `Round ${game.round + 1}: key letter ${keyLetter.toUpperCase()}, starting from ${seedWord}.`;
  game.feedbackKind = 'flat';
}

/** Give up the round: the round's chain is lost, the score stands, the next round begins. */
export function giveUpRound(game) {
  game.feedback = `Round ${game.round + 1} given up — the chain is lost.`;
  game.feedbackKind = 'flat';
  endRound(game);
}
