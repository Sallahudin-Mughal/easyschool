# EasySchool local publicity website

A responsive static marketing site based on the school ERP and parent app. Uses the mobile app's background, text, border, and green palette together with the ERP's forest-green primary treatment. All product previews are explicitly labelled sample data.

## Preview

Run `node server.mjs` and open the printed localhost address. The website files are in `dist/`; no install or build is required. Host that directory with any static web host.

## Content

Edit `dist/index.html` for page copy, `dist/styles.css` for styles, and `dist/app.js` for the role explorer. Google Fonts is optional; system sans-serif fallbacks are provided. No analytics, backend, contact collection, or real school data is included.

The page follows the supplied SchoolDost screenshot's section order: hero, audience strip, metrics, three feature panels, 24 modules, six roles, setup steps, testimonials, five pricing cards, FAQs, final call to action, coverage, and footer. The existing ERP/mobile app green theme is retained.

Pricing and testimonials are clearly labelled examples. Unconfirmed integrations are marked planned. Trial, login, and sales buttons open an explanation until actual destinations are provided. No accounts or payments are created. The theme toggle, FAQs, and mobile menu work locally.

Keep development local. An earlier hosting registration exists, but no site was published. Hosting is not required to run this project. Use `node server.mjs` or `npm run dev` and open http://127.0.0.1:4173.
