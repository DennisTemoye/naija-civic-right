# Traffic Analysis Setup for Vercel

You have two powerful analytics tools integrated into your project:

1. **Vercel Analytics**: For visitor stats (page views, visitors, top pages, etc.)
2. **Vercel Speed Insights**: For performance metrics (loading speed, Core Web Vitals)

## 1. Enabling Vercel Analytics

After deploying your project to Vercel:

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Select your project (**naija-civic-right**).
3. Click on the **Analytics** tab at the top.
4. Click **Enable** (it might ask to add the package, which we've already done).
5. Redeploy your project if asked (usually not necessary if you just pushed the code).

**What you'll see:**
- Real-time visitor count
- Total visitors and page views
- Top referrers (where traffic comes from)
- Top countries (should be mostly Nigeria 🇳🇬)
- Device types (Mobile vs Desktop)

## 2. Enabling Speed Insights

1. Go to your project in Vercel.
2. Click on the **Speed Insights** tab.
3. Click **Enable**.

**What you'll see:**
- Real user performance scores
- Core Web Vitals (LCP, FID, CLS)
- Performance by route (which pages are slow)

## 3. Alternative: Google Analytics 4 (GA4)

If you prefer Google Analytics, we have already prepared the structure in `app/layout.tsx`.

1. Create a [Google Analytics 4 property](https://analytics.google.com/).
2. Get your **Measurement ID** (starts with `G-`).
3. Create a new component `components/GoogleAnalytics.tsx`:

```tsx
'use client';

import Script from 'next/script';

export default function GoogleAnalytics({ GA_MEASUREMENT_ID }: { GA_MEASUREMENT_ID: string }) {
  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
```

4. Add it to `app/layout.tsx`:

```tsx
import GoogleAnalytics from '@/components/GoogleAnalytics';

// Inside RootLayout return:
<GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />
```

## Recommendation

Stick with **Vercel Analytics** for now. It is:
- Privacy-friendly (GDPR compliant)
- No cookie banners required
- Zero configuration needed
- Built specifically for Next.js
