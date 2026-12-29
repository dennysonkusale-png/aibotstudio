# AI Bot Studio

Create a bot, give it knowledge, train it from real questions, put it on a website.

**Live app:** https://dennysonkusale-png.github.io/aibotstudio/
**Android APK:** https://github.com/dennysonkusale-png/aibotstudio/releases/latest
**Tutorial:** [tutorial.html](tutorial.html) · [tutorial.pdf](tutorial.pdf)
**Training guide:** [training.html](training.html) — how to train a bot, with 55 sample answers

Everything runs in one HTML file — no server, no account, no network. Bots,
knowledge sources, conversations and learned answers are stored in the browser
(or in the Android app's WebView storage) with `localStorage`.

## What it does

- **Create a bot** from a sentence or one of 9 templates; every field stays editable.
- **Live editor** — Content, Appearance, Model, Knowledge, Learning, Deploy and
  Versions tabs beside a live preview that streams real replies.
- **Knowledge base** — add text, files, links and image text. Files: TXT, MD,
  CSV, JSON, HTML, **PDF** (text PDFs), **DOCX** and **EPUB** books — all read
  in the browser. Links are fetched (through a public reader when a site blocks
  the browser) — only the article is kept: menus, headers, footers, ads, cookie
  bars and share buttons are dropped, and you see the text before it is added.
  Text from an image is read with the device TextDetector where available,
  otherwise you type it. Everything is chunked, and answers cite the source
  they came from.
- **Continuous learning** — every input is logged: a matched question becomes an
  alias for its source, a missed question goes to the unanswered queue, a
  thumbs-up or a taught answer becomes a learned answer used before the sources,
  and a question asked twice becomes a suggestion chip.
- **Sample training answers** — 55 ready-made answers in 11 categories, one click
  each (Learning → Sample training answers); the demo bot ships with three.
- **Training Guide** — a built-in seven-step guide in the sidebar, plus
  [training.html](training.html) on the web.
- **Appearance studio** — theme presets, colours, font size, radius, component
  switches and sanitised custom CSS.
- **Deploy** — download a widget `.js`, a standalone chat page, a demo page, or
  drag a bookmarklet onto any website.
- **Listen** — a Listen button on every bot reply reads it aloud (speech
  synthesis). Turn on *Read replies aloud* in the bot's Content tab to speak
  every reply automatically. The same button ships in the widget, the chat
  page and the bookmarklet.
- **Voice & video** — microphone input and spoken replies with the browser's
  speech APIs; camera preview with permission.
- **Dashboard, conversations, analytics, workflows, team, billing counters,
  templates, JSON backup export/import.**

The reply engine is an offline demo engine: keyword retrieval over your sources
plus a few intent rules. It is labelled as such in the app — no model provider
is connected. (A full Next.js + PostgreSQL version with real Gemini /
OpenAI-compatible streaming is a separate project.)

## Files

| File | What it is |
|---|---|
| `index.html` | The app — one self-contained file |
| `tutorial.html` | Animated tutorial: the training loop, with examples |
| `tutorial.pdf` | The same tutorial as an 11-page PDF |
| `capacitor.config.json` | Android wrapper settings |
| `scripts/build-web.js` | Copies the web files into `www/` for Capacitor |
| `scripts/patch-android.js` | Adds the release signing config and version to the Gradle project |
| `signing/aibotstudio.p12` | Android release key (see `signing/README.md`) |
| `.github/workflows/android.yml` | Builds and signs the APK on every push to `main`, attaches it to the `v1.0.0` release |

## Run it

Open `index.html` in a browser, or visit the GitHub Pages link above.

## Build the APK

Push to `main` (or run the **Build Android APK** workflow by hand). GitHub
Actions installs Capacitor, builds `www/`, generates the Android project, signs
it with `signing/aibotstudio.p12`, verifies the signature and uploads
`aibotstudio.apk` to the release.

To build locally you need Node 20+, JDK 21 and the Android SDK:

```bash
npm install
npm run build
npx cap add android
npx cap sync android
VERSION_CODE=1 node scripts/patch-android.js
cd android && ./gradlew assembleRelease
```

## Licence

MIT
