# Raunaq Club website

Static site for Raunaq Club, a daily morning activity club for people over 50, run inside housing societies. Pilot: Santur Aspira, Palam Vihar, Gurugram.

| Page | Audience |
| --- | --- |
| `index.html` | Members and their families (the main site) |
| `calendar.html` | The daily plan: free trial week and January, with a version for each batch |
| `franchise.html` | People who want to run a club in their society |
| `business-model.html` | Business model analysis with draft-vs-market costs (set to `noindex`) |

No build step and no backend. Open `index.html`, or serve the folder:

    python3 -m http.server 8000

## Host on GitHub Pages

1. Push this folder to the repository's `main` branch.
2. In the repository: **Settings > Pages > Build and deployment > Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. The site appears at `https://infroid.github.io/<repo-name>/` within a minute or two. All links are relative, so it works there and on a custom domain without changes.

Pages on a private repository needs a paid GitHub plan. On the free plan, make the repository public.

### Custom domain (raunaq.infroid.in or raunaq.infroid.com)

1. At the DNS provider for the chosen domain, add a record: type `CNAME`, name `raunaq`, value `infroid.github.io`.
2. In **Settings > Pages > Custom domain**, enter `raunaq.infroid.in` (or `.com`) and save. GitHub adds a `CNAME` file to the repository.
3. When the DNS check passes, tick **Enforce HTTPS**.

`.nojekyll` is included so GitHub serves the files as they are. `404.html` handles mistyped links.

## Shared header and footer

The navigation bar and footer live once, in `assets/layout.js`. Every page contains only `<site-header></site-header>` and `<site-footer></site-footer>`; edit the `NAV`, `CTA` and `FOOTER` lists in that file and all pages change together. The current page is highlighted automatically, and on phones the links fold into a Menu button.

Other shared pieces: all styles in `assets/site.css`, the WhatsApp hand-over form logic and the cost model in `assets/site.js`. `404.html` is deliberately standalone, because GitHub serves it at any path and relative asset links would break.

To add a page: copy the `<head>` of an existing page, add the two tags above around a `<main id="main">`, and add the page to `NAV` or `FOOTER`.

## Updating the daily plan

- `assets/plan.js` holds everything: the batches and their start times, the team names, every game (with its contest rules and a version for each batch), warm-ups, cool-downs and the day-by-day schedule.
- To add or retime a batch, edit the `batches` list at the top of that file. Each batch has a `level` (`active` or `gentle`) that decides which version of each game it plays.
- To plan the next month, add lines to `days` with their dates and update `phases` and `weeks`.
- `assets/figures.js` draws the exercise pictures. Each game version points to a picture by key.
- After editing the plan, rebuild the calendar files (one per batch): `node scripts/make-ics.js`.

## Changing the numbers

Every cost, the list price, the batch size, the royalty rate and the collection rate live at the top of `assets/site.js` (`SITE` and `COST_LINES`). The franchise calculator and all tables on the business-model page are computed from them.

## Before going live

1. "Raunaq Club" is a working name. Check trademark and domain availability.
2. Batch start times in `assets/plan.js` (8:30 and 10:30) are provisional.
3. Franchise terms and the royalty rate are proposals.
4. The safety section states commitments (physiotherapist, three CPR-trained staff, screening). Have them in place before the trial week.
5. Have a physiotherapist review `assets/plan.js` before the first session.
6. Add a privacy policy before collecting health information.
