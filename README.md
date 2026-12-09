# Train Route Finder

Finds **all** DB routes (incl. via extra hubs like Hannover, Göttingen, Halle) with live delays,
sorting by departure / fastest / fewest transfers / cheapest ICE, and Deutschlandticket tagging.
Has its own tiny backend (`/api`, using the open-source `db-vendo-client`) so it doesn't depend on any third-party server.

## Deploy free on Vercel (needed – GitHub Pages can't run the backend)
1. Go to https://vercel.com → sign up with GitHub.
2. "Add New → Project" → import `db-ticket-tracking` → Deploy (no settings needed).
3. Open the URL Vercel gives you (e.g. `https://db-ticket-tracking.vercel.app`).

Every `git push` redeploys automatically.
