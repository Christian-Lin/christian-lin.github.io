# Welcome to my portfolio!

This is the source of my online portfolio: https://christian-lin.github.io/

Plain HTML + modern CSS + vanilla JS (no jQuery, Bootstrap or Font Awesome).

## Editing styles

Styles live in `scss/styles.scss` (design tokens at the top). After changing them:

```
npm install
npm run build    # compiles scss/styles.scss -> css/styles.css
npm run watch    # rebuilds on save
```

## Updating the resume

The "Download Resume" button points at a Google Drive file. To swap the file, replace only the ID after `id=` in `index.html`. The Drive file must be shared as "Anyone with the link".

## Analytics and consent

Google Tag Manager (GTM-N2DTN4B7) only loads after a visitor accepts analytics in the cookie banner (Google Consent Mode v2, everything denied by default). The `summaryClick` dataLayer event still fires when a `<details>` section is opened.

Credit to Ryan Fitzgerald for the original template: https://github.com/RyanFitzgerald/devportfolio

## License

Completely free (MIT)! See [LICENSE.md](LICENSE.md) for more.
