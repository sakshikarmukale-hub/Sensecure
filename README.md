# Sensecure React Website

A React + Vite conversion of the supplied Sensecure homepage and local assets, using Material UI components and React Router.

## Tech stack

- React 18
- Vite 6
- Material UI 6 (`@mui/material`, `@mui/icons-material`)
- Emotion styling engine
- React Router DOM 6
- Custom CSS based on the supplied Sensecure stylesheet

## Run locally

1. Install Node.js (Node 18.18+ recommended).
2. Open this project directory in VS Code / terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL shown by Vite (default: http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home
- `/about` — About Sensecure
- `/services` — Services and capabilities
- `/projects` — Project portfolio with category filters
- `/products` — Product catalogue and enquiry links
- `/contact` — Contact details, location map and enquiry form

## Notes

- The supplied images and logo are stored in `public/assets/`.
- The original HTML, Bootstrap runtime and Bootstrap styles are not used as the application runtime. The interface is rebuilt with React components and MUI; the supplied custom stylesheet is retained as a styling reference/base.
- The contact form opens the visitor's configured email application using a `mailto:` link. A backend/API or CRM connection is needed to collect enquiries directly from the website.
- Product imagery beyond the six supplied images is represented using the closest available supplied image. Replace those files with product-specific photography when available.
