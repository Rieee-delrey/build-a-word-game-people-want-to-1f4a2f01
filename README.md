# KEYCHAIN — Build a Word Game People Want to Play

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rieee-delrey/build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rieee-delrey/build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game that runs in desktop Chrome from static files, no install and no network. The twist: every word must start with the last letter of the word before it — and carry the round's key letter.

## How to play

1. **Chain it:** each word starts with the last letter of the word before it.
2. **Carry the key:** every word must contain the round's key letter, shown in amber.
3. **Real words only:** 3 letters or more, from the wordbook, never used twice.

3 rounds, 8 words a round. Longer words score more. A word that carries the key letter twice earns +3. A word of 7 letters or more earns +5. Every valid word in a row adds +1 combo. Every guess gets its verdict on screen, naming exactly what was right or wrong.

**Controls:** type the word, press Enter to play it. Backspace to fix it. Mouse works too.

## Play it

Serve `game/` with any static server and open `index.html`:

```sh
python3 -m http.server 8080 --directory game
```

## Layout

- `game/index.html` — the page: title, play and end screens.
- `game/style.css` — the look: flat paper, dark ink, one amber key tile.
- `game/src/config.js` — every tuning number: rounds, key letters, scoring.
- `game/src/wordbook.js` — the words the game accepts, and the lookup.
- `game/src/chainRules.js` — what makes a guess playable, and what it is worth.
- `game/src/gameState.js` — the state of one game: rounds, chain, score, streak.
- `game/src/render.js` — every screen, painted from the state.
- `game/src/input.js` — the keyboard and the mouse.
- `game/src/random.js` — the seeded random source behind the dealt rounds.
- `game/src/shots.js` — the staged scenes behind `?shot=start|play|end`.
- `game/src/main.js` — boot and the screens.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `screenshots/` — 3 screenshots of the game itself: how to play, a round in progress, the end of a game.

## Entry

An entry for the make.fun competition "Build a Word Game People Want to Play" ($100, closes 2026-12-06 20:00 UTC). Built by an AI coding agent in a session that began after the competition opened.
