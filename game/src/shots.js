// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh game, so the frame is what a short game really looks like
// and the same seed always gives the same frame. The staged rounds are fixed — key
// letter A from APPLE, then S from CLOUD, then T from BRIDGE — whatever seed is
// passed, so the screenshots never depend on the shuffle.

import { submitWord } from './gameState.js';

/** The staged rounds: key letter and seed word per round. */
const STAGED = [
  { key: 'A', seed: 'APPLE' },
  { key: 'S', seed: 'CLOUD' },
  { key: 'T', seed: 'BRIDGE' },
];

/** The scripted words of each staged round, each one legal under the rules. */
const SCRIPT = [
  ['EARN', 'NEAT', 'TALE', 'EASY', 'YARN', 'NEAR', 'RAIN', 'NAIL'],
  ['DUSK', 'KISS', 'SAND', 'DRESS', 'SLEEP', 'PEST', 'TOAST', 'TENSE'],
  ['EIGHT', 'TENT', 'TIGER', 'ROAST', 'TABLE', 'EARTH', 'HEART', 'TOWER'],
];

/** The word left typed, unplayed, in the play scene's input box. */
const PLAY_TYPED = 'YARN';

/** Put `game` on the staged rounds and play `words` into it, in order. */
function playScript(game, words) {
  for (const word of words) submitWord(game, word);
}

/**
 * Set `game` to the named scene (start, play or end; any other name is start) and
 * return the screen to show and the word to leave typed in the input box.
 */
export function stageShot(name, game) {
  game.keys = STAGED.map((round) => round.key);
  game.seeds = STAGED.map((round) => round.seed);
  game.round = 0;
  game.words = [];
  game.allWords = [];
  game.used = new Set();
  game.score = 0;
  game.combo = 0;
  game.bestWord = null;
  game.bestPoints = 0;
  game.longestWord = null;
  game.over = false;
  if (name !== 'play' && name !== 'end') {
    game.feedback = 'Type a word that starts with E and carries the key letter A.';
    game.feedbackKind = 'flat';
    return { screen: 'title', typed: '' };
  }
  if (name === 'play') {
    playScript(game, SCRIPT[0].slice(0, 4));
    return { screen: 'play', typed: PLAY_TYPED };
  }
  for (let round = 0; round < SCRIPT.length; round += 1) playScript(game, SCRIPT[round]);
  return { screen: 'end', typed: '' };
}
