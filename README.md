# The B's Club B Test

Experimental Full Dopamine visual prototype for The B's Club in Interlaken.

This is not the official live website. The official website remains [thebsclub.ch](https://thebsclub.ch).

## Prototype policy

- Visual evaluation only
- No analytics or customer tracking
- No ordering, forms, cookies, or data collection
- Published only through this repository's GitHub Pages preview
- Search engines are instructed not to index the preview

## Confirmed store details

- Jungfraustrasse 46, 3800 Interlaken
- Every day: `11:00–19:00`
- Phone: `+41 76 226 27 22`

## Local preview

From the repository root:

```powershell
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Tests

```powershell
node --test
```

## GitHub Pages preview

After the Pages deployment succeeds, the visual prototype is available at:

`https://jozetaku.github.io/TheBsClub-B-Test/`

This preview is intentionally separate from `thebsclub.ch` and carries `noindex, nofollow`.
