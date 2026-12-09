# Train Route Finder

A single-page app that queries live Deutsche Bahn data (via the free public API https://v6.db.transport.rest)
and shows **all** routes, including those through extra hubs (Hannover, Göttingen, Halle…) that bahn.de doesn't suggest.

- Green "Deutschlandticket ✓" = only regional trains/buses (no price shown)
- Red "ICE/IC" = long-distance, shows the price when DB returns one
- Sort by departure, fastest, fewest transfers, cheapest, earliest arrival
- "Open in DB" opens the search on bahn.de; via-hub routes also get "Part 1 / Part 2" links so you can book or save them as 2 separate trips
- Live refresh every 60 s (delays & cancellations)

## Publish free on GitHub Pages
1. Create a new public repo on github.com (e.g. `train-finder`).
2. Upload `index.html` (and this README).
3. Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/root` → Save.
4. After ~1 minute it's live at `https://<your-username>.github.io/train-finder/`.

(Alternatives: drag the folder onto https://app.netlify.com/drop.)

Note: the public API is rate-limited (100 requests/min) and occasionally slow; just retry.
