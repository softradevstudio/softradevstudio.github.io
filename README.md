# Softra Dev Studio website

Static, dependency-free website. Serve the repository root locally with `python3 -m http.server 8000`.

## Deploy
In Settings → Pages, choose Deploy from a branch, main, / (root). Enable HTTPS when available. Custom domain is not configured yet.

## Add an app
Create apps/<slug>/index.html and add a card to index.html. Before release, publish accurate app-specific privacy policy and terms in apps/<slug>/privacy-policy/index.html and apps/<slug>/terms-of-service/index.html, and link them from the app and legal directory. Add account deletion instructions if applicable. Do not publish placeholder policies as final legal documents.

Add app-ads.txt at the root using the exact authorized seller line from AdMob when available. Do not invent publisher IDs.

The PixelPrep illustration is conceptual, not an actual screenshot.
