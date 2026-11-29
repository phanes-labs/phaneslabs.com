# phaneslabs.com

The public website for [Phanes Labs](https://phaneslabs.com) — a static,
dependency-free site deployed on Vercel.

## Pages

- `/` — landing page (links to the app at [app.phaneslabs.com](https://app.phaneslabs.com))
- `/privacy` — privacy policy
- `/terms` — terms of service
- `/imprint` — Impressum (legal notice)
- `/support` — support & contact
- `/kratos` — Kratos product page
- `/kratos/privacy` — Kratos privacy policy
- `/kratos/terms` — Kratos terms of service
- `/kratos/support` — Kratos support (support form with Kratos preselected)
- `/kratos/delete-account` — how to delete a Kratos account and its data

The Kratos app links to the `/kratos/*` URLs, so they must not move.

The support page uses `support.js` to prepare an email draft in the visitor's
mail app. It does not send mail or save form data. A copy-text button supports
webmail, with a selectable-text fallback if clipboard access is unavailable.
Product links can preselect a product using `?product=Kratos` or `?product=Deskwork`;
a page can set a default with `data-product` on the form, as `/kratos/support` does.

`/kratos` shows screenshots from `kratos/screenshots/` (`today.png`,
`workout.png`, `library.png`, `progress.png`, `coach.png`), portrait
1290×2796. Each phone frame shows an empty placeholder until its file exists.

## Development

Plain HTML + CSS, no build step. Open `index.html` in a browser, or:

```bash
npx serve .
```

`vercel.json` enables `cleanUrls`, so `/privacy` serves `privacy.html` and
`/kratos` serves `kratos/index.html` in production. Pages reference assets
with root-relative paths (`/styles.css`), so they work from subfolders.

## Deployment

Pushes to `master` deploy automatically via Vercel.
