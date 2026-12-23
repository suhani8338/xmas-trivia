# X'mas trivia

Open [index.html](./index.html) in a browser to host the game locally. No installation or build is needed.

The game bundles Homemade Apple, a handwritten font chosen to match the invite's lettering. Keep the font file and its [Apache 2.0 license](./homemade-apple-LICENSE.txt) with the site files.

Pick a clue, then click **Show answer** to flip the card. **Back to board** (or Escape) returns to the grid. A revealed clue loses its point value and is marked with a star. Closing a clue before revealing its answer leaves it playable. Each visit opens on Board 1; where browser storage is available, both boards retain their progress in the same browser and site. Click **New game** to restore every question on both boards (do this after any rehearsal).

## Edit the questions

Both boards have four categories with five clues each. In [questions.js](./questions.js), edit a category's `name` or its `[question, answer]` pairs (ordered from 10 to 50 points). For example:

```js
{ name: "Geography", clues: [["What is the capital of Japan?", "Tokyo"]] }
```

Missing clues stay disabled. After editing, click **New game**, because saved progress is keyed to clue position.

## Host on GitHub Pages

1. Create a GitHub repository, then upload the contents of this folder to the root of its `main` branch so `index.html` is at the top level.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
3. When deployment finishes, open the link shown in **Settings → Pages**.

This is a static game: anyone with access to the site can inspect the JavaScript and read the answers. Share the game screen, not the URL, if you want to avoid spoilers.
