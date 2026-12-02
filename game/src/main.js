// Boot and the screens: the game moves between title, play and end. Input is read
// through the word box and the buttons, and the renderer paints what is there.
//
// ?seed=N fixes the dealt rounds. ?shot=start|play|end (with &seed=N) stages that
// scene instead of running the game, paints it once, and sets window.__shotReady
// for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { giveUpRound, newGame, submitWord } from './gameState.js';
import { createInput } from './input.js';
import { renderEnd, renderPlay, renderTitle, showScreen } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const status = document.getElementById('status');

let game = newGame(seed, createRandom(seed));

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

/** Screen readers (and anyone watching the page's text) hear the screen changes. */
function announce(message) {
  status.textContent = message;
}

function startGame() {
  game = newGame(seed, createRandom(seed));
  showScreen('play');
  renderPlay(game);
  announce('Playing. Round 1, key letter ' + game.keys[0] + '.');
}

function endGame() {
  showScreen('end');
  renderEnd(game);
  if (game.score > readBest()) saveBest(game.score);
  announce(`Game over. Total score ${game.score}.`);
}

function runShot(name) {
  const scene = stageShot(name, game);
  if (scene.screen === 'title') {
    renderTitle(game);
  } else if (scene.screen === 'play') {
    showScreen('play');
    renderPlay(game);
    document.getElementById('word-input').value = scene.typed;
  } else {
    showScreen('end');
    renderEnd(game);
  }
  window.__shotReady = true;
}

function runGame() {
  const input = createInput({
    onPlay(word) {
      const wasOver = game.over;
      submitWord(game, word);
      if (game.over && !wasOver) endGame();
      else {
        renderPlay(game);
        announce(game.feedback);
      }
      input.clear();
    },
    onGiveUp() {
      giveUpRound(game);
      if (game.over) endGame();
      else {
        renderPlay(game);
        announce(game.feedback);
      }
    },
    onStart() {
      startGame();
      input.focus();
    },
    onAgain() {
      startGame();
      input.focus();
    },
  });
  renderTitle(game);
  announce('KEYCHAIN. Press Enter or click Play to start.');
}

if (shot) runShot(shot);
else runGame();
