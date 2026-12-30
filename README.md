<div align="center">

<img src="public/og.png" alt="Tessera" width="720">

# Tessera

**640 tools in one tab. Offline. No uploads, no ads, no account.**

Images, PDFs, video, audio, text, data and code tools, all running in your browser.

[**Open Tessera →**](https://tesserakit.pages.dev) &nbsp;·&nbsp; [All tools](https://tesserakit.pages.dev/all/) &nbsp;·&nbsp; [Buy me a coffee](https://buymeacoffee.com/anikeshop)

[![MIT licence](https://img.shields.io/badge/licence-MIT-1f6feb)](LICENSE)
![640 tools](https://img.shields.io/badge/tools-640-e85d3a)
![No server](https://img.shields.io/badge/server-none-2e8b57)
![Works offline](https://img.shields.io/badge/offline-yes-7b5cd6)

<img src="docs/demo.gif" alt="Searching, compressing an image, making a QR code and browsing all tools in Tessera" width="860">

</div>

## Why

Most "free online tools" sites upload your file to their server, cover the page in ads, and ask you to sign up after the third use. Tessera does the work **on your own device**: open a file, and it never leaves your computer. It keeps working with Wi-Fi turned off, and the whole site is static files you can host anywhere.

## What's inside

| Group | Tools | Some examples |
|---|---:|---|
| Developer | 117 | JSON/YAML/CSV converters, regex tester, JWT decoder, diff, HTTP client, cron explainer |
| Images | 109 | Photo editor, compressor, background remover (AI), HEIC to JPG, resize, crop, watermark |
| Utilities | 91 | Calculators, unit converters, timers, QR codes, colour tools |
| PDF | 63 | PDF editor, merge, split, compress, sign, OCR, PDF to images, redact |
| Text | 57 | Word counter, case converter, Markdown, text diff, lorem ipsum |
| Data | 45 | CSV viewer, SQL on CSV (SQLite in the browser), charts, spreadsheets |
| Audio & video | 41 | Trim, convert, video to GIF, extract frames, spectrogram, screen recorder |
| Business | 30 | Invoices, receipts, GST/VAT, loan and salary calculators |
| Design | 23 | Palettes, gradients, mockups, favicon and app icon generators |
| Social | 16 | Resize for every platform, story frames, avatars |
| Files | 14 | Zip/unzip, hashes, file type detection |
| Study | 13 | LaTeX editor (full TeX Live, offline), flashcards, citation tools |
| Security | 11 | Password generator, encryption, hash checker |
| Plan | 10 | Calendars, planners, habit tracker |

The search box also answers simple questions directly: try `20% of 450`, `5 ft in cm` or `#ff8800`.

## Privacy, in plain words

- Files you open are read by JavaScript in your tab. There is no upload endpoint, because there is no server.
- No analytics, no cookies, no ads, no account.
- The only tool that talks to the network is the **HTTP Client**, and only to the address you type.
- Heavy parts (OCR, AI models, TeX packages) download once on first use and are cached for offline use.

## Run it yourself

Needs Node 22 or newer.

```sh
git clone https://github.com/Anikesh0001/tessera.git
cd tessera
npm install
npm run dev        # http://localhost:5199, for working on it
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ on http://localhost:4180
```

### Host it

Upload `dist/` to any static host: Cloudflare Pages, Netlify, GitHub Pages, S3 or your own nginx. It is about 4,600 files and 290 MB, with no file above 17 MB. Most of that is the LaTeX editor's TeX packages, which visitors only download when their document needs them.

```sh
SITE=https://example.com npm run build              # adds a sitemap, canonical links and share images
BASE=/kit/ SITE=https://example.com npm run build   # when the site lives in a sub-folder
```

Serve it over HTTPS (or from localhost), because the camera, clipboard and offline mode need it.

## How it is built

No framework. Plain JavaScript modules built with Vite, so each tool page stays small and fast.

```
src/tools/     one line per tool: id, name, description, settings
src/engines/   shared screens those lines run on (image, files, audio, video, text, calculator…)
src/custom/    larger workspaces: photo editor, PDF editor, LaTeX editor, whiteboard…
src/core/      search, routing, UI parts
public/        fonts, WASM engines, AI models, TeX packages
scripts/       catalogue, build steps, icons, TeX packing
```

Adding a simple tool is usually one line in `src/tools/`. After changing a tool's name, description or id, run `node scripts/catalog.mjs`.

## Tests

The tests drive a real browser with Playwright. Start a server (`npm run dev`, or set `BASE_URL` to another address), then:

```sh
npm test    # makes sample media, opens all 640 tools, then uses the interactive workspaces
```

You need `ffmpeg` on your PATH for the sample media. Options: `ENGINE=firefox` or `ENGINE=webkit` for another browser, `VW=375` for a phone width, `CHROME_PATH=...` to use a specific Chrome. `node tests/offline.mjs` checks offline mode against the built site. The deeper suites (`images`, `files`, `av`, `more`, `life`) push real files through every tool and need `SMP=<folder of your own sample files>`.

## Contributing

Bug reports and tool ideas are welcome in [Issues](https://github.com/Anikesh0001/tessera/issues). For a pull request, keep to the rules that make Tessera what it is: everything runs on the device, nothing is uploaded, and no trackers are added.

## Licence and credits

Tessera's own code is [MIT](LICENSE). It bundles open-source engines that keep their own licences, listed in [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt): TeX Live (via busytex), Tesseract, MediaPipe, sql.js, qpdf, LAME, libheif and others. Thanks to all of them.

Some tool ideas came from Fantassi Tools and JellyKit. All of Tessera's code was written from scratch.

If Tessera saves you time, you can [buy me a coffee](https://buymeacoffee.com/anikeshop) ☕
