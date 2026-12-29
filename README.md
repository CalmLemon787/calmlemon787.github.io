# calmlemon · A Small Club of Unnecessary Things

**Seriously unserious little things.**

calmlemon is a small digital place made of three branches. None of them are useful.

## The Hub

`index.html` is now the front door — a small club with a directory board and three doors:

| Branch | Page | What it is |
| --- | --- | --- |
| **Magazine** | `issue-04.html` | The original Issue 04 homepage: cover story, three reads, six experiments, the fake newsletter and the Experience Ticket. |
| **Lost & Found** | `lost-attention.html` | The new prank branch. “One piece of your attention was found wandering near the internet.” A four-step claim desk, a fake scan, a claim certificate and an optional ten-second “do nothing” treatment. |
| **Experience Ticket** | `invite.html` | The tear-open ticket landing page. “Preview” and “enter” now open the magazine branch. |

The hub also has a working directory board, a “How this place works” section, a **pick a random door** button (`hub.js`), a language switcher and a mobile menu. Every branch links back to the hub.

## Lost & Found (the prank branch)

- Lost-property tag illustration and case number, built in plain HTML/CSS.
- Claim desk: what were you supposed to be doing → describe your attention → promise to use it irresponsibly → fake scan → approved certificate with a verdict.
- Optional ten-second “do nothing” treatment after the certificate.
- Fully localized and reset when the language changes; timers are cleared on reset.

## Magazine (Issue 04)

- **Cover Story** — *How to Waste Three Minutes Beautifully*
- **Tiny Survey** — *A Thoroughly Unscientific Daydreaming Report*
- **Column** — *The Self-Cultivation of a Tomato*
- **Playground — six harmless experiments**
  1. **The Red Button** — says “Do not press,” counts presses anyway, hands out a downloadable honorary certificate
  2. **Three-Minute Breathing Exercise** — actually 42 seconds; ends with a mild roast
  3. **Emergency Busy Mode** — a fake, impressive-looking document with a regenerable weekly report
  4. **High-EQ Mouthpiece** — six social situations, copy-friendly replies
  5. **Today's Character Test** — connects to cosmic Wi-Fi and deducts points for opening it
  6. **The Minor-Things Wheel** — eight zero-pressure challenges
- **The Idle Letter** — an honest fake newsletter form (nothing is sent or stored)

## Languages

The site supports **English (default)**, **简体中文**, **日本語**, and **Español**.

- First visit defaults to English.
- Switch languages from the selector in the header of the hub, the magazine branch or the Lost & Found desk.
- The choice is remembered in `localStorage` across all branches.
- Override with `?lang=en`, `?lang=zh`, `?lang=ja`, or `?lang=es`.

Examples:

- `https://calmlemon787.github.io/` — English hub
- `https://calmlemon787.github.io/?lang=zh` — 中文主站
- `https://calmlemon787.github.io/lost-attention.html?lang=en` — Lost & Found desk
- `https://calmlemon787.github.io/issue-04.html?lang=zh` — magazine branch
- `https://calmlemon787.github.io/invite.html?lang=en` — Experience Ticket

All visible copy is localized, including articles, claim-desk steps, dynamic results, the downloadable certificate and the ticket page.

## Tech & Privacy

- Pure static site: HTML, CSS, and vanilla JavaScript. No framework, no runtime build step, no external fonts, no third-party scripts.
- No registration, no login, no email collection, no analytics, and no network requests for user data.
- Only `localStorage` is used, for the language preference (`calmlemon_lang`) and total red-button presses (`mac_button_count`).
- Every “test,” “score,” “certificate” and “claim” is for entertainment only and has no real-world validity.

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
node tests/hub.mjs   http://127.0.0.1:8765
```

- `smoke.mjs` checks the Chinese magazine branch on desktop and 390px mobile: three articles, all six experiments, certificate PNG download, footer info panels, the fake newsletter, and the invitation page.
- `i18n.mjs` checks all four languages across the magazine branch and the invitation page, including language switching, `?lang=` overrides and localized certificate downloads.
- `hub.mjs` checks the hub and Lost & Found branch in all four languages on desktop and mobile: layout, the full claim flow, the ten-second treatment, random-door navigation, language persistence from hub to branch, and verifies no external requests, console errors or uncaught exceptions.

## Project Structure

```text
.
├── index.html          # Hub homepage — the three doors
├── hub.js              # Hub navigation, random door, shared header helpers
├── issue-04.html       # Magazine branch (former homepage)
├── lost-attention.html # Lost & Found prank branch
├── found.js            # Claim desk flow, scan, certificate, treatment
├── styles.css          # All hub, branch and magazine styling
├── app.js              # Magazine experiments and modal system
├── i18n.js             # Language detection, fallback, URL and localStorage
├── locales.js          # Merged runtime locale bundle (English default)
├── locales/            # Source files for zh / en / ja / es
├── build_locales.py    # Merges locales/*.js into locales.js
├── invite.html         # Experience Ticket landing page
├── invite.js           # “Tear open the invitation” interaction
├── favicon.svg
├── og-cover.png
├── previews/           # Desktop and mobile screenshots, including hub-* and found-*
└── tests/
    ├── smoke.mjs
    ├── i18n.mjs
    └── hub.mjs
```

## Design

Warm paper, tomato red, butter yellow, dark green, and a touch of cobalt; serif headlines, monospaced labels, hard shadows, and editorial collage. The hub extends this into a club directory board with three miniature doors; the Lost & Found branch uses the same paper palette with a lost-property tag and rubber-stamp accents. All illustrations are hand-written inline SVG/CSS — no external assets.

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
