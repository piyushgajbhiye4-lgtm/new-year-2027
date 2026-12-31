# New Year 2027 – A Golden Beginning

A responsive, single-page New Year greeting website made with HTML, CSS and vanilla JavaScript. Designed for free GitHub Pages hosting.

## Features
- Black and gold cinematic theme
- Animated canvas fireworks and particle bursts
- Countdown to January 1, 2027 (visitor's local time)
- Name-based personalized wishes (runs locally in the browser)
- Music toggle with an original browser-generated celebratory synth melody
- Mobile responsive layout and reduced-motion support

## Run locally
Open `index.html` in a modern browser. For best results, use VS Code Live Server or any simple local static server.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `new-year-2027`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's root (not inside another folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish. Your website URL will be:
   `https://YOUR-USERNAME.github.io/new-year-2027/`
7. Open the URL on your phone and test the name form, fireworks, and music button.

## Notes
- Music starts only after the visitor taps the Music button. This is required by modern browser autoplay rules.
- The countdown uses the visitor's local timezone. After January 1, 2027, it displays zero and the welcome line changes.
- No names are uploaded, saved, or sent to a server.
- The Google Fonts import requires internet access. If unavailable, the page falls back to system fonts.
