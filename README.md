# Birthday Surprise Website 🎂

A responsive, interactive birthday mini-site inspired by the video you shared. It has:
- A starry purple birthday landing screen
- A balloon-tapping surprise
- An envelope that opens into a personal letter
- A final birthday message and replay button

## 1. Personalize it

Open `script.js` and edit:

```js
const CONFIG = {
  name: "Bestie",
  letterOpening: "Happy Birthday! I hope your day is filled with laughter, little surprises and all the things that make you smile."
};
```

Change `Bestie` to your friend's name and replace the letter with your own message. You can also edit the rest of the letter in `index.html`.

## 2. Test it

Open `index.html` in your browser. No installation is needed.

## 3. Deploy on GitHub Pages

1. Sign in to GitHub and create a **new public repository** (for example, `birthday-surprise`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait a minute or two. GitHub will show your website URL in the Pages section.

Your site will be available at `https://YOUR-USERNAME.github.io/birthday-surprise/`.

## Notes

- This is a static website: no server, database, API key, or paid hosting is required.
- Google Fonts is used for typography; the browser needs an internet connection to load those fonts. The rest of the site works without it.
