# Nordic Tug Retirement

A private, browser-based questionnaire and projection tool for estimating an inflation-adjusted retirement income target, required nest egg, and monthly savings amount.

## Privacy

All calculations happen in the browser. One scenario is stored in `sessionStorage` so it can move between the questionnaire and results pages. There are no accounts, analytics, cookies, server APIs, or financial values in URLs.

## Development

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Calculation model

Desired and other income are entered in today's dollars and translated to retirement with inflation. The target is an inflation-adjusted annuity due, with the first withdrawal on the retirement date. Current savings and end-of-month contributions compound monthly. Retirement withdrawals rise with inflation.

## Deployment

Pushes to `main` run CI and deploy `dist/` through GitHub's official Pages actions. `public/CNAME` sets `retire.nordictug.me`. Cloudflare uses a DNS-only CNAME from `retire` to `ukaia.github.io` until GitHub validates HTTPS.

## Limitations

This deterministic educational estimate excludes taxes, fees, healthcare costs, benefit-specific rules, sequence-of-returns risk, Monte Carlo probabilities, and longevity beyond the selected period. It is not financial advice.
