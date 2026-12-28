# calmlemon · A Small Magazine

**Seriously unserious little things.**

calmlemon is a small digital magazine with no practical purpose — except making your next three minutes a little more enjoyable. It collects unserious essays, harmlessly silly experiments, and a generous amount of perfectly straight-faced nonsense.

## What's Inside

- **Cover Story** — *How to Waste Three Minutes Beautifully*
- **Tiny Survey** — *A Thoroughly Unscientific Daydreaming Report*
- **Column** — *The Self-Cultivation of a Tomato*
- **Playground — six harmless experiments**
  1. **The Red Button** — says “Do not press,” counts how many times you press it anyway, and hands out a downloadable honorary certificate on the fifth press
  2. **Three-Minute Breathing Exercise** — actually 42 seconds; ends with a mild roast
  3. **Emergency Busy Mode** — a fake, impressive-looking document with a regenerable weekly report
  4. **High-EQ Mouthpiece** — six social situations, two energy levels, copy-friendly replies
  5. **Today's Character Test** — connects to cosmic Wi-Fi and deducts points because you opened the test
  6. **The Minor-Things Wheel** — eight zero-pressure challenges; let fate handle your indecision
- **The Idle Letter** — a completely honest fake newsletter form (nothing is sent or stored)
- **Invitation Landing Page** — `invite.html`, a tear-open calmlemon Experience Ticket

## Languages

The site supports **English (default)**, **简体中文**, **日本語**, and **Español**.

- First visit defaults to English.
- Switch languages from the selector in the header (or at the top of the invitation page).
- The choice is remembered in `localStorage` across the homepage and invitation page.
- Override with `?lang=en`, `?lang=zh`, `?lang=ja`, or `?lang=es`.

Examples:

- `https://calmlemon787.github.io/` — English
- `https://calmlemon787.github.io/?lang=zh` — 简体中文
- `https://calmlemon787.github.io/invite.html?lang=en` — English invitation

All visible copy is localized, including articles, dynamic experiment results, the downloadable certificate, footer notes, and the invitation landing page.

## Tech & Privacy

- Pure static site: HTML, CSS, and vanilla JavaScript. No framework, no runtime build step, no external fonts, no third-party scripts.
- No registration, no login, no email collection, no analytics, and no network requests for user data.
- Only `localStorage` is used, for the language preference (`calmlemon_lang`) and total red-button presses (`mac_button_count`). Game records can be cleared from the Club Notes or Privacy panel.
- Every “test,” “score,” and “certificate” is for entertainment only and has no real-world validity.

## Local Preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# Open http://127.0.0.1:8765/
```

## Tests

The test suite uses headless Chrome and the native DevTools Protocol; no dependencies are required.

```bash
python3 -m http.server 8765 --bind 127.0.0.1 &
node tests/smoke.mjs http://127.0.0.1:8765
node tests/i18n.mjs http://127.0.0.1:8765
```

- `smoke.mjs` checks the Chinese version across desktop and 390px mobile layouts, three articles, all six experiments, certificate PNG download, footer info panels, the fake newsletter form, the invitation page, and verifies there are no external requests or console errors.
- `i18n.mjs` checks all four languages: homepage, every experiment and mobile modal, invitation page, language switching and persistence, `?lang=` overrides, and localized certificate downloads.

## Project Structure

```text
.
├── index.html          # Homepage
├── styles.css          # All visual and responsive styling
├── app.js              # Experiments and modal system
├── i18n.js             # Language detection, fallback, URL and localStorage
├── locales.js          # Merged runtime locale bundle (English default)
├── locales/            # Source files for zh / en / ja / es
├── build_locales.py    # Merges locales/*.js into locales.js
├── invite.html         # Email invitation landing page
├── invite.js           # “Tear open the invitation” interaction
├── favicon.svg
├── og-cover.png
├── previews/           # Desktop and mobile screenshots
└── tests/
    ├── smoke.mjs
    └── i18n.mjs
```

## Design

Warm paper, tomato red, butter yellow, dark green, and a touch of cobalt; serif headlines, monospaced labels, hard shadows, and editorial collage. All illustrations are hand-written inline SVG/CSS — no external assets.
