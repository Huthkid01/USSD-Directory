## USSD Directory Africa

USSD Directory Africa is a React + Vite web app that lets users quickly find, search and filter USSD codes for mobile networks and banks across multiple African countries.

It focuses on real-world use cases like checking airtime balance, buying data, mobile money, and bank USSD banking codes.

## Tech Stack

- React 18
- Vite
- React Router
- Tailwind CSS
- Axios (for loading local JSON data)
- react-helmet-async (SEO metadata)
- lucide-react (icons)

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm (comes with Node)

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

### Build for production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

You can preview the production build locally with:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – build the app for production
- `npm run preview` – preview the built app
- `npm run lint` – run ESLint (requires an ESLint config if you add one)

## Project Structure

- `src/`
  - `pages/`
    - `HomePage.jsx` – landing page, search, popular and recent codes, submit-code popup
    - `CountryPage.jsx` – codes filtered by country, with copy and dial actions
    - `NetworkPage.jsx` – codes filtered by provider, grouped by category
    - `AboutPage.jsx`, `PrivacyPage.jsx`, `TermsPage.jsx`, `DisclaimerPage.jsx` – static info and legal pages
  - `components/`
    - `layout/Header.jsx` – top navigation, submit-code button
    - `layout/Footer.jsx` – footer, disclaimer, LinkedIn credit link
    - `USSDCard.jsx` – card used in code grids
    - `SEO.jsx` – reusable SEO/meta component
    - `ScrollToTop.jsx` – scroll to top on route change
  - `hooks/useUSSDData.js` – loads and prepares USSD data
  - `utils/countryUtils.js` – helpers for mapping country names to flag codes
- `public/ussd_data.json` – main data source of USSD codes

## Data Source

All USSD codes are stored in `public/ussd_data.json`.

The `useUSSDData` hook loads this file via:

- `GET /ussd_data.json` (served statically by Vite/your host)

To add or update codes, edit `public/ussd_data.json` and rebuild/redeploy.

## Submit a Code

Users can suggest new codes or updates directly from the UI:

- **Header “Submit Code” button** – opens a popup on the home page.
- **“Submit a Code” CTA button** – also opens the same popup.

The popup contains a small form (name, code, message) that posts to Formspree:

- Form action: `https://formspree.io/f/xjgeeeyn`
- You receive submissions at the email linked to that Formspree form.

## SEO

The app uses `react-helmet-async` via the `SEO` component to set:

- Page title (e.g. `MTN USSD Codes | USSD Directory Africa`)
- Meta description and keywords
- Open Graph and Twitter metadata

Country and network pages generate dynamic titles/descriptions/keywords based on the current route.

## Deployment

This is a static SPA built with Vite. After running:

```bash
npm run build
```

you can deploy the `dist` folder to any static host, for example:

- Netlify
- Vercel
- Cloudflare Pages
- GitHub Pages (with SPA fallback)

Make sure your host is configured to serve `index.html` for all routes (SPA routing), so deep links like `/country/Nigeria` and `/network/MTN` work after refresh.

## Future Improvements

Some ideas you can add:

- User favourites (save codes in localStorage)
- More filters and sorting (by category, country, last updated)
- PWA/offline support for accessing codes without internet
- Analytics to see popular searches and most-used codes

