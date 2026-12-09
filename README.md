# Mahmoud Mazrou portfolio

Static site for https://mahmoudmazrou.github.io (GitHub Pages). No build step.

## Edit content
All text is in `assets/js/data.js` (`en` and `ar` keys; shared facts under `common`).
Search for `TODO(mahmoud)` and fill the placeholders. Empty fields are hidden on the page.
Add articles to `writing.items` and the Writing section appears automatically.

## Assets
- Replace `assets/img/avatar.svg` with a photo (update the `src` in `assets/js/main.js` if the file name changes).
- Export `assets/img/og.svg` to a 1200x630 `assets/img/og.png` (used for link previews).

## Preview
```
python3 -m http.server 8000
```
Then open http://localhost:8000
