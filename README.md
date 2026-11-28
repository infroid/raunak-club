# Raunaq Club website

Static site for Raunaq Club, a daily morning activity club for people over 50, run inside housing societies. Pilot: Santur Aspira, Palam Vihar, Gurugram.

| Page | Audience |
| --- | --- |
| `index.html` | Members and their families (the main site) |
| `franchise.html` | People who want to run a club in their society |
| `business-model.html` | Detailed business model analysis (set to `noindex`) |

No build step. Open `index.html`, or serve the folder:

    python3 -m http.server 8000

## Before going live

1. Set `whatsappNumber` in `assets/site.js` (digits with country code). Until then, forms open WhatsApp without a recipient.
2. "Raunaq Club" is a working name. Check trademark and domain availability.
3. Prices, franchise terms and the royalty rate are proposals. Change them in the HTML and in `SITE.royaltyRate`.
4. The safety section states commitments (physiotherapist, CPR-trained staff, screening). Have them in place before publishing.
5. Add a privacy policy before collecting health information.

## Deploy

GitHub Pages: Settings > Pages > deploy from branch `main`, folder `/`.
