// The renderer: every screen is plain DOM, painted from the game state, so the words
// stay crisp when the screenshots shrink. It writes text only; it never reads input.

import { keyLetterOf, previousWordOf, seedWordOf } from './gameState.js';

const $ = (id) => document.getElementById(id);

const SCREENS = {
  title: 'screen-title',
  play: 'screen-play',
  end: 'screen-end',
};

/** Show one screen and hide the other two. */
export function showScreen(name) {
  for (const [key, id] of Object.entries(SCREENS)) $(id).hidden = key !== name;
}

/** The chain list: the seed word first, then every word played, each with its points. */
export function renderChain(game) {
  const list = $('chain');
  list.innerHTML = '';
  const seedRow = document.createElement('li');
  seedRow.className = 'seed-row';
  seedRow.innerHTML = `<span>${seedWordOf(game)}</span><span class="word-note">seed word</span>`;
  list.appendChild(seedRow);
  for (const entry of game.words) {
    const row = document.createElement('li');
    const note = entry.word.includes(keyLetterOf(game)) ? `carries ${keyLetterOf(game).toUpperCase()}` : '';
    row.innerHTML = `<span>${entry.word.toUpperCase()}</span><span class="word-note">${note}</span><span class="word-points">+${entry.points}</span>`;
    list.appendChild(row);
  }
}

/** The play screen's numbers: round, score, key letter, words left, combo, best word. */
export function renderPlay(game) {
  $('round-now').textContent = String(game.round + 1);
  $('score-now').textContent = String(game.score);
  $('key-letter').textContent = keyLetterOf(game).toUpperCase();
  $('words-now').textContent = String(game.words.length);
  $('seed-word').textContent = seedWordOf(game);
  $('seed-last').textContent = previousWordOf(game).slice(-1).toUpperCase();
  $('seed-hint-word').textContent = game.words.length === 0 ? 'Your first word' : 'Your next word';
  $('combo-now').textContent = String(game.combo);
  $('best-now').textContent = game.bestWord === null ? '—' : `${game.bestWord.toUpperCase()} (+${game.bestPoints})`;
  renderChain(game);
  renderFeedback(game);
}

/** The feedback line under the input, with its colour. */
export function renderFeedback(game) {
  const line = $('feedback');
  line.textContent = game.feedback;
  line.className = `feedback ${game.feedbackKind}`;
}

/** The end screen: total score, longest and best words, the whole chain. */
export function renderEnd(game) {
  $('final-score').textContent = String(game.score);
  $('final-longest').textContent = game.longestWord === null ? '—' : game.longestWord.toUpperCase();
  $('final-best').textContent = game.bestWord === null ? '—' : `${game.bestWord.toUpperCase()} (+${game.bestPoints})`;
  $('final-count').textContent = String(game.allWords.length);
  const list = $('final-chain');
  list.innerHTML = '';
  for (const entry of game.allWords) {
    const row = document.createElement('li');
    row.innerHTML = `<span>${entry.word.toUpperCase()}</span><span class="word-note">round ${entry.round + 1}</span><span class="word-points">+${entry.points}</span>`;
    list.appendChild(row);
  }
}

/** The title screen: its one seed note names this game's own first round. */
export function renderTitle(game) {
  const note = document.querySelector('.seed-note');
  if (note && game) note.textContent = `Round 1 starts from ${game.seeds[0]}, key letter ${game.keys[0]}.`;
  showScreen('title');
}
