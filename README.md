# Shortlist AI

Shortlist AI is a full-stack SaaS resume analysis app for job seekers. It uses
Next.js, Tailwind CSS, and Firebase-ready client persistence.

## Features

- Premium dark SaaS homepage
- Resume upload and target-role form
- Server-side weighted resume scoring rubric
- Score results dashboard with evidence, metrics, and rewrite examples
- Responsive pricing page
- Stripe Checkout-ready subscription flow
- Privacy policy and trust center pages
- SEO metadata, sitemap, robots, and structured data
- Privacy-friendly Plausible or Google Analytics tracking hooks
- Firebase Storage and Firestore integration hooks
- Vercel deployment config

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Firebase Setup

Copy `.env.example` to `.env.local` and fill in your Firebase web app values:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
STRIPE_SECRET_KEY=
STRIPE_PRICE_PRO=
STRIPE_PRICE_COACH=
```

When these values are present, uploads are sent to Firebase Storage and analysis
records are written to the `resumeAnalyses` Firestore collection. Without them,
the app still works locally and stores the latest analysis in browser storage.

## Deployment

The app is configured for Vercel with `vercel.json`.

```bash
npm run build
npx vercel deploy --prod
```

Add the Firebase environment variables in Vercel Project Settings before using
production Firebase persistence.

Add Stripe variables before enabling paid plans:

- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_PRO`
- `STRIPE_PRICE_COACH`

Add `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` for cookie-light Plausible analytics, or
`NEXT_PUBLIC_GA_MEASUREMENT_ID` for GA tracking with anonymized IP, disabled ad
signals, and no resume content or user-entered text in event payloads.

Tracked events:

- `homepage_cta_click`
- `upload_started`
- `upload_completed`
- `pricing_visit`
- `pricing_plan_click`
- `checkout_click`
- `checkout_redirect`
