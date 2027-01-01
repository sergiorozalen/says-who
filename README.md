# Says Who? / ¿Quién lo dice?

A quiz for one, in English (default) and Spanish. Pick one topic or several and answer ten questions. Every answer comes with the reason and a link to its source.

Static site: no build step, server or cookies. Progress stays in the player's browser, so that answered questions don't come back until the rest of the topic is done.

- **Add questions:** `questions.js`, three lines each: source, English, Spanish. Check the answer and its explanation against the source first.
- **Add a topic:** a `#block` in `questions.js` and a line in `TOPICS`, in `index.html`.
- **Words of the page:** `T`, in `index.html`. `?lang=es` opens it in Spanish.
- **Look:** `ink.css` and `ink.js`, the same two files in every Iramala Games game.
- **List of games and visit counter:** from `games.js` in [iramala](https://github.com/sergiorozalen/iramala).
- **Publish:** every push to `main` goes live through GitHub Pages.
