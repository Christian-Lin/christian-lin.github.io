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

## Content Security Policy

`index.html` sets a Content-Security-Policy in a `<meta>` tag (GitHub Pages can't send security headers). It allows only this site, Google Tag Manager / GA4 and Formspree. Two things to know:

- The inline Consent Mode script is allowed by its SHA-256 hash. If you edit that script, recompute the hash and update the policy, or the browser will block it:
  ```
  python -c "import re,hashlib,base64;h=open('index.html',encoding='utf-8').read();s=re.search(r'<script>(.*?)</script>',h,re.S).group(1);print('sha256-'+base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
  ```
- A tag added in GTM that loads a script from another domain (or a "Custom HTML" tag) will be blocked until its domain is added to `script-src`.

Credit to Ryan Fitzgerald for the original template: https://github.com/RyanFitzgerald/devportfolio

## License

Completely free (MIT)! See [LICENSE.md](LICENSE.md) for more.
