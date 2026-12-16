# A5 pamphlet: Santur Aspira demo workshop (26 and 27 December)

A two-sided A5 handout with a lighter front than the A4 pamphlet (`../pamphlet/`). The front makes clear that the club runs inside Santur Aspira, and says why it is worth joining: fun, friendship, health, and no travel. The back has the workshop games, how to join, what to bring and the booking QR codes. It states no price and no start date for the club yet.

| File | Use |
| --- | --- |
| `raunak-club-pamphlet-A5-print.pdf` | **Send this to the printer.** 2 pages, 154 x 216 mm (A5 plus 3 mm bleed on every side). Print double-sided, then trim to A5. |
| `raunak-club-pamphlet-A5.pdf` | Trimmed A5 (148 x 210 mm), for an office printer, WhatsApp or email. |
| `preview-front.png`, `preview-back.png` | Quick look at each side, at 150 dpi. |
| `pamphlet-a5.html` | The source. Edit text here, then rebuild. |
| `hero-photo.jpg` | Front photo (AI-generated image supplied by Aman), cropped to the hero strip at about 420 dpi, with the generator watermark cropped out. |
| `hero-group.svg`, `make-hero.js` | Spare vector illustration of neighbours in front of the towers. To use it, set the `src` of `.hero-img` to `hero-group.svg`. |
| `qr-whatsapp.svg`, `qr-website.svg` | Copies of the A4 pamphlet's QR codes (the WhatsApp one pre-fills a demo workshop message). |

Fonts are loaded from `../pamphlet/fonts/`.

## Changing the photo

Save the new photo next to `pamphlet-a5.html`, cropped to about 2.3:1 and at least 1900 px wide. Then point the `src` of `.hero-img` at it and rebuild. Use only photos you have the rights to, and get consent from anyone shown.

## Print notes

- Text sits at least 8 mm inside the trim edge at the sides, and at least 5 mm at the top and bottom. The smallest text is 7.5 pt; body text is 8.5 to 10.5 pt.
- The PDF is RGB. Ask the printer to convert it to CMYK and send a proof.
- Suggested paper: 130 to 170 gsm matt art paper.

## Rebuild

    node marketing/pamphlet-a5/make-hero.js   # only if you change the illustration
    node marketing/pamphlet-a5/build.js
