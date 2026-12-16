# A4 pamphlet: Santur Aspira demo workshop

Two-sided A4 pamphlet for the demo workshop at Santur Aspira on Saturday 26 and Sunday 27 December 2026. By design it states no price and no start date for the club yet. Add them only when Aman confirms.

| File | Use |
| --- | --- |
| `raunak-club-pamphlet-A4-print.pdf` | **Send this to the printer.** 2 pages, 216 x 303 mm = A4 + 3 mm bleed on every side. Print double-sided, trim to A4. |
| `raunak-club-pamphlet-A4.pdf` | Trimmed A4 (210 x 297 mm). For an office printer, WhatsApp or email. |
| `preview-front.png`, `preview-back.png` | Quick look at each side, 150 dpi. |
| `web-front.webp`, `web-back.webp` | The same two sides as small WebP files (about 150 KB each). The website's **Show pamphlet** window loads these (see `assets/layout.js`). Made by `build.js`. |
| `pamphlet.html` | The source. Edit text here, then rebuild. |
| (front, inline) | The morning dial from the website: the six parts of the 90-minute session, drawn as vector in `pamphlet.html`. |
| `qr-whatsapp.svg`, `qr-website.svg` | QR codes on the back, 38 mm each (vector). |
| `fonts/` | Bricolage Grotesque, Lexend and Anek Devanagari (SIL Open Font License, from Google Fonts), so the build works offline. |

## Print notes

- Everything is vector: text stays text (fonts embedded); the illustration, shapes and QR codes are paths. No raster images, so it prints sharp at 300 dpi and above.
- Text sits at least 11 mm inside the trim edge at the sides. Body text is 10 to 13.5 pt, headings 14 to 40 pt, for readers over 50.
- Colours are the website's (marigold `#f5b301`, peacock `#0b5c5e`, ink `#102a2b`, rani `#b8245e`). The PDF is RGB; ask the printer to convert to CMYK and to send a proof, because marigold can print slightly duller.
- Suggested paper: 130 to 170 gsm matt or silk art paper.

## What it links to

- WhatsApp QR: opens a chat with 98184 40694 (the number in `assets/site.js`) with "Namaste! I want to reserve a place at the Raunak Club demo workshop." filled in.
- Website QR (back): `https://raunak-club.infroid.in`, error correction level Q.

If the number or domain changes, regenerate the QR codes (Python, `pip install segno`):

    python3 -c "import segno; segno.make('https://raunak-club.infroid.in', error='q').save('qr-website.svg', border=4, light='#ffffff', dark='#102a2b', xmldecl=False, omitsize=True)"

## Rebuild

Needs Node and Playwright with its Chromium:

    node marketing/pamphlet/build.js

Each side must fit exactly on its page. After changing text, check the previews: if a band runs off the bottom, shorten the copy.
