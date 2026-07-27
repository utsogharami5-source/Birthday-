# Happy Birthday, Sis ❤️

A single-page birthday website — welcome screen, animated letter, photo
slideshow with full-screen viewer, confetti, and floating hearts.

Static site, no build step, no dependencies to install.

## Run locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000

(Or just double-click `index.html` — everything works fine opened directly
in a browser too.)

## Deploy to Vercel (via GitHub)

1. Create a new empty repository on GitHub (don't add a README/gitignore
   there — this folder already has them).
2. In this folder, push it up:

   ```
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```

3. Go to vercel.com → **Add New Project** → import that repo.
4. Framework Preset: **Other**. Leave Build Command and Output Directory
   blank — there's nothing to build.
5. Click **Deploy**.

If your repo ever has this folder nested inside another folder, set the
Vercel project's **Root Directory** to wherever `index.html` actually
lives, or the deploy will 404.

## Add your own music (optional)

Drop an MP3 named `music.mp3` in this folder and wire it up in
`script.js`/`index.html` if you'd like background audio — it was removed
from this version by request.

## Replace photos

Swap out `images/1.jpg` – `images/6.jpg` with your own photos, keeping the
same filenames, or update the `<img src="...">` paths in `index.html` to
match new filenames.
