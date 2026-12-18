# Congolese Catholic Community of Washington State — website

A static website built with React and Vite. Each page is a separate HTML file
(`about.html`, `mass-prayer.html`, …), so it can be hosted on any static host,
including GitHub Pages, at a domain root or in a subfolder.

## Commands

```bash
npm install        # once
npm run dev        # local editing with live reload
npm run lint       # code checks
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

**Deploy the contents of `dist/`**, not the project root. The root `.html`
files are build inputs; serving them directly gives a blank page.

GitHub Pages deploys automatically through `.github/workflows/deploy-pages.yml`
on every push to `main`. One-time setup: in the repository's
**Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
The site is then published at https://belgonynsimba.github.io/cccwa-website/.

## Where to edit

| What | File |
| --- | --- |
| Text, Mass schedule, ministries, events, announcements, gallery | `src/data/site.js` |
| Choir information and the dated choir schedule (homepage card, choir page, events and calendar links all read it) | `src/data/choir.js` |
| Form endpoints, registration link, Facebook/WhatsApp links | `src/config.js` |
| Page titles and search descriptions | the `<title>` and `<meta name="description">` in each root `.html` file |
| Colours, fonts, layout | `src/styles/main.css` |

Only publish confirmed information. Features turn on automatically when their
details are filled in:

- **Directions and calendar links** appear once an event, or Sunday Mass, has a
  confirmed street `address` (and, for calendar links, a `startTime`).
- **Past events** move to the archive page automatically after their date.
- **Contact and Join forms** stay switched off until `contactEndpoint` and
  `joinEndpoint` are set to a form service URL that returns a 2xx status when
  it accepts a submission (Formspree's free plan works this way). The forms
  include a hidden spam field (`_gotcha`) and a 3-second minimum fill time.
  They show success only after the service accepts the submission.
- **Gallery**: put files in `public/media/` and list them in `galleryAlbums`
  with their real `width`/`height` and descriptive `alt` text. Photos are
  never cropped. Videos always show controls and never autoplay.

The old one-page links (`/#about`, `/#ministries`, `/#events`, `/#contact`)
redirect to the matching new pages.
