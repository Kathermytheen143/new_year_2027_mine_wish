# A Little Surprise, Just For You — Magical New Year 2027 Gift

A luxury, cinematic, static digital gift website built with HTML5, CSS3, ES6+ JavaScript, Canvas 2D particles/fireworks, CSS 3D transforms, and optional Web Audio API sound synthesis. Designed to be shared easily (such as via WhatsApp) and hosted for free on **GitHub Pages** with zero backend dependencies.

---

## Features

- **Five-Touch Gift Unlock System**: A realistic 3D CSS gift box that responds to each tap (1 through 5) with unique animations, messages, particles, magical rings, heartbeat pulse, and 5 glowing progress dots—opening only on the 5th touch.
- **Grand Reveal & Fireworks**: Untying bow, opening lid, golden inner light burst, screen flash, confetti, and colourful Canvas fireworks.
- **New Year Celebration Screen**: Animated `HAPPY NEW YEAR 2027!`, personalised greeting, and smooth typing wish message.
- **Memory Gallery ("Some Moments Are Forever")**: Polaroid, tilted, and floating photo cards with handwritten captions and a full-screen lightbox viewer.
- **Secret Letter ("A Letter From My Heart")**: Animated wax-seal envelope with falling rose petals, typing animation, and an instant "Read full letter" option.
- **Five Surprise Wishes**: Five mini interactive gift boxes (*Happiness*, *Success*, *Peace*, *Love*, *Beautiful Memories*) with unique opening animations.
- **Make a Wish**: Interactive glowing star that launches a shooting star and golden particle trail.
- **Emotional Ending, Replay & Share**: Full reset via Replay and native Web Share API with copy-link fallback.
- **Audio & Accessibility**: Discreet top-right sound toggle, automatic Web Audio API chime fallback when MP3s are absent, keyboard navigation (`Enter`/`Space`/`Escape`), and `prefers-reduced-motion` support.

---

## Folder Structure

```text
magical-new-year-gift/
│
├── index.html
├── config.js
├── README.md
├── .nojekyll
├── .gitignore
├── favicon.svg
│
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── gift-box.js
│   ├── fireworks.js
│   ├── particles.js
│   ├── gallery.js
│   └── audio.js
│
└── assets/
    ├── images/
    ├── audio/
    ├── fonts/
    └── icons/
```

---

## Local Execution Instructions

Because this is a pure static site with no build step, you can run it locally in seconds:

1. **Using VS Code Live Server**: Right-click `index.html` and choose **Open with Live Server**.
2. **Using Python**:
   ```bash
   python -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser.
3. **Using Node.js**:
   ```bash
   npx serve .
   ```

---

## Personalisation Instructions

All personalised text is centralised in **`config.js`**. Open `config.js` and edit:

- `recipientName` — The recipient's name (automatically fills the celebration greeting, secret letter, and final signature).
- `senderName` — Your name or sign-off at the end of the secret letter.
- `welcome` — Heading, subtitle, and tap instruction.
- `touchMessages` — The four messages shown on touches 1–4.
- `celebration` — Banner text, greeting template, and New Year wish message.
- `letter.body` — Full personal letter (supports `{recipient}` and `{sender}` placeholders).
- `surpriseGifts` — Titles, messages, and colours of the five mini gift boxes.
- `makeAWish` and `ending` — Wish-granted message, closing lines, and share text.

---

## Photo Replacement Instructions

1. Place your personal photos (`.jpg`, `.jpeg`, `.png`, or `.webp`) inside `assets/images/`.
2. For fast mobile loading over WhatsApp, compress photos to ~1200px wide (under 300 KB each).
3. Update `GIFT_CONFIG.gallery.photos` in `config.js` using **relative paths**:
   ```js
   {
     src: "assets/images/our-photo-1.jpg",
     alt: "Smiling together by the beach",
     caption: "Unforgettable sunset",
     style: "polaroid" // "polaroid" | "tilted-left" | "tilted-right" | "floating"
   }
   ```
4. Optionally replace `assets/images/og-preview.svg` if you want a custom social preview image (update `<meta property="og:image">` in `index.html` if you change the filename).

---

## Audio Replacement Instructions

The site works out of the box with **zero audio files** using its built-in Web Audio API synthesizer. To use your own licensed or original audio:

1. Place your compressed `.mp3` files in `assets/audio/`:
   - `background-music.mp3`
   - `tap.mp3`
   - `open.mp3`
   - `celebration.mp3`
   - `envelope.mp3`
2. Verify the filenames match `GIFT_CONFIG.audio` in `config.js`.
3. Music only starts after the visitor clicks the top-right **Sound** button, respecting browser autoplay rules.

---

## GitHub Deployment Instructions

### 1. Initialise Git Locally
```bash
git init
git add .
git commit -m "Initial commit: Magical New Year 2027 Gift"
```

### 2. Create a GitHub Repository
1. Go to [GitHub](https://github.com/new) and create a new repository (e.g., `new-year-2027-gift`).
2. Do **not** add a README or `.gitignore` on GitHub since they already exist locally.
3. Link and push your local code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/new-year-2027-gift.git
   git push -u origin main
   ```

### 3. Enable GitHub Pages
1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait 1–2 minutes for GitHub Pages to build. Your gift link will be:
   `https://<your-username>.github.io/new-year-2027-gift/`

### 4. Updating the Website Later
After editing `config.js` or adding photos:
```bash
git add .
git commit -m "Personalise New Year gift"
git push
```
GitHub Pages will automatically redeploy within 1–2 minutes.

---

## Privacy & Public Repository Considerations

- **Public GitHub Pages**: Free GitHub Pages sites on personal accounts are publicly accessible to anyone with the URL.
- **Keep Metadata Generic**: `index.html` intentionally uses generic Open Graph titles (`"A Little Surprise, Just For You 🎁"`) so private names or messages do not appear in search engine results or link previews.
- **Personal Photos**: Only upload photos you are comfortable hosting on a static web URL. If privacy is critical, use a private repository with GitHub Pro/Pages access control or share locally/over private hosting.

---

## Backups & Long-Term Preservation

- Keep a zipped copy of the entire project folder (including `assets/images/` and `assets/audio/`) on an external drive or cloud storage.
- Because the site uses pure static HTML/CSS/JS with relative paths and zero external CDN dependencies, it will continue to open offline in any modern browser for years to come.

---

## Troubleshooting

- **Images or audio not loading on GitHub Pages**: Ensure all paths in `config.js` and `index.html` are relative (e.g. `assets/images/photo.jpg`, **not** `/assets/images/photo.jpg`) and match exact file casing (Linux servers are case-sensitive).
- **Audio doesn't play automatically**: Browsers block autoplay with sound until a user gesture. Tap the **Sound Off** button in the top-right corner to enable audio.
- **Link preview shows old image/title on WhatsApp**: WhatsApp caches Open Graph tags aggressively. Append `?v=2` to your URL when sharing if you updated metadata.
