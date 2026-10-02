# phaneslabs.com

The public website for [Phanes Labs](https://phaneslabs.com) — a static,
dependency-free site deployed on Vercel.

## Pages

- `/` — landing page (links to the app at [app.phaneslabs.com](https://app.phaneslabs.com))
- `/privacy` — privacy policy
- `/terms` — terms of service
- `/imprint` — Impressum (legal notice)
- `/support` — support & contact

The support page uses `support.js` to prepare an email draft in the visitor's
mail app. It does not send mail or save form data. A copy-text button supports
webmail, with a selectable-text fallback if clipboard access is unavailable.
Product links can preselect a product using `?product=Kratos` or `?product=Deskwork`.

## Development

Plain HTML + CSS, no build step. Open `index.html` in a browser, or:

```bash
npx serve .
```

`vercel.json` enables `cleanUrls`, so `/privacy` serves `privacy.html` in
production.

## Deployment

Pushes to `master` deploy automatically via Vercel.
