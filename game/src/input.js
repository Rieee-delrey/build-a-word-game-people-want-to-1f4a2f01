// Input: the keyboard and the mouse. Typing goes to the word box; Enter plays the
// word; the buttons do the same things, so a mouse-only player can finish a game.

/**
 * Wire the input to a game. `hooks` is { onPlay, onGiveUp, onStart, onAgain }:
 * each one runs when its control is used, and this module never touches the state.
 */
export function createInput(hooks) {
  const input = document.getElementById('word-input');
  const playButton = document.getElementById('play-button');
  const giveUpButton = document.getElementById('giveup-button');
  const startButton = document.getElementById('start-button');
  const againButton = document.getElementById('again-button');

  function play() {
    const word = input.value;
    input.value = '';
    hooks.onPlay(word);
    input.focus();
  }

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      play();
    }
  });
  playButton.addEventListener('click', play);
  giveUpButton.addEventListener('click', () => {
    input.value = '';
    hooks.onGiveUp();
    input.focus();
  });
  startButton.addEventListener('click', () => hooks.onStart());
  againButton.addEventListener('click', () => hooks.onAgain());

  // Enter on the title and end screens starts the game, even when the word box
  // has no focus; the word box takes the keys while the game is being played.
  // A focused button already fires its own click on Enter, so skip the button
  // here or one press would start the game twice.
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    if (event.target && event.target.tagName === 'BUTTON') return;
    if (!document.getElementById('screen-title').hidden) hooks.onStart();
    else if (!document.getElementById('screen-end').hidden) hooks.onAgain();
  });

  return {
    focus() {
      input.focus();
    },
    clear() {
      input.value = '';
    },
  };
}
