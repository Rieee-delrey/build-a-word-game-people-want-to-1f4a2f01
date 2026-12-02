// Every tuning number in one place. The play area is a fixed 1280x720 logical frame in
// the screenshots; the layout scales to the window, so no rule below depends on screen size.

/** Words a player must place to finish a round, and rounds in a full game. */
export const WORDS_PER_ROUND = 8;
export const ROUNDS = 3;

/** A guess must be at least this many letters, and the input takes at most this many. */
export const MIN_WORD = 3;
export const MAX_WORD = 15;

/** Points: one per letter, plus these bonuses on a valid word. */
export const SCORE = {
  perLetter: 1,
  keyLetterRepeat: 3,
  longWord: 5,
  longWordAt: 7,
  comboPerStreak: 1,
};

/** The key letters the rounds draw from, in the order seed 1 deals them. */
export const KEY_LETTERS = ['A', 'S', 'T', 'R', 'N', 'L', 'E', 'O'];

/** The word each round's chain starts from, in the order seed 1 deals them. */
export const SEED_WORDS = ['APPLE', 'CLOUD', 'BRIDGE'];

/** The key letter each round plays with when the seed is 1. */
export const ROUND_KEYS_SEED_1 = ['A', 'S', 'T'];

export const PALETTE = {
  paper: '#f7f3e8',
  ink: '#23211c',
  muted: '#6b675c',
  amber: '#d97706',
  green: '#15803d',
  red: '#b91c1c',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best total is kept between visits (this browser only). */
export const BEST_KEY = 'keychain.best';
