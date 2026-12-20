# Animelex

A free anime streaming front-end built with HTML, CSS and Bootstrap — no build step.
Live: https://abdellatifatm.github.io/animelix/

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Structure

- `index.html` + `style.css` — home page (hero, anime series, anime movies)
- One HTML/CSS pair per title (e.g. `dbz.html` / `dbz.css`) — detail pages
- `signin.html`, `signup.html`, `signin-step2.html` — auth screens (front-end demo)
- `videos/` — opening-video watch pages
- `fixes.css`, `app.js` — small polish layer (smooth scroll, focus states,
  back-to-top, mobile menu close) that keeps the original design
- `img/` — posters, logos and backgrounds

Created by Abdellatif Ait Mahda, Anas Farchakh and Ismail Drissi.
