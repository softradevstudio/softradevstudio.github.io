# Application onboarding
Create src/content/apps/<slug>/config.ts based on src/content/apps/pixelprep/config.ts. Export a default object satisfying ApplicationConfig from src/lib/application-schema.ts. Slug must match directory, lowercase hyphen-separated. Required fields include name, tagline, shortDescription, description, category, status, platforms, featured, branding, screenshots, features, useCases, faq, stores, support, legal and seo.
Use in-development or coming-soon until published. Platforms android/ios; published requires at least one HTTPS store link and approved privacy policy, validated at build. Unpublished apps must not have store links. Use unique SEO titles. Keep unknown optional content empty. Use real assets in public/assets/apps/<slug>/, referenced as /assets/apps/<slug>/... with descriptive screenshot alt text. Accent/onAccent are six-digit hex colors.
Run npm run generate:registry and commit generated registry with config. No manual route registration. Featured apps appear on home, all on /apps/, individual routes at /apps/<slug>/. Optional landing sections appear only when populated. Follow [legal guide](LEGAL-CONTENT.md) and [development checks](DEVELOPMENT.md). Never use synthetic CI fixtures as real apps.

Product artwork is conceptual until real approved assets are supplied. Studio identity and application identity remain separate.

## V3 example
This is a documentation-only template for an approved product. Replace every example value before registration. Put the config in src/content/apps/<slug>/config.ts. Place cleared artwork in public/assets/apps/<slug>/ with the exact filenames referenced below. Remove absent asset fields and keep screenshots empty until genuine images are available.

```ts
import type { ApplicationConfig } from '@/lib/application-schema';
export default {
  slug: 'example', name: 'Example', category: 'Utilities',
  tagline: 'Approved short tagline', shortDescription: 'Verified summary',
  description: 'Approved description of the audience and problem.',
  status: 'in-development', platforms: ['android'], featured: false,
  branding: { accent: '#243588', secondary: '#82bddd', onAccent: '#ffffff',
    icon: '/assets/apps/example/icon.png', logo: '/assets/apps/example/logo.svg' },
  presentation: { hero: 'poster', backdrop: 'grid', type: 'editorial',
    gallery: 'focus', artwork: 'symbol', action: 'Explore features',
    order: ['screenshots','features','workflow','useCases','privacy','faq'] },
  screenshots: [{src:'/assets/apps/example/first.png',alt:'Describe the visible screen and its state'}],
  features: [{title:'Confirmed tool name',description:'Describe the verified behavior.'}],
  workflow: ['Verified first step','Verified next step'],
  useCases: ['Confirmed use case'], privacy: 'Reviewed product statement.',
  faq: [{question:'Verified question?',answer:'Reviewed answer.'}],
  stores: {}, legal: {}, support: 'softradevstudio.support@gmail.com',
  seo: {title:'Example | Softra Dev Studio',description:'Unique, approved search summary.'}
} satisfies ApplicationConfig;
```

Choose split or poster, wash or grid, display or editorial, strip or focus. The optional action links to features or overview. A genuine first screenshot takes priority over concept artwork. The landscape variant enables an image composition example and adjustable frame. Use symbol for unrelated products. Reorder by unique keys. Remaining populated sections follow in schema order. Omit unknown workflow and privacy values entirely. Privacy copy never replaces approved legal documents.

Run npm run generate:registry, review the generated diff, then follow [development checks](DEVELOPMENT.md). Verify the directory, featured selection, footer, canonical URL, sitemap, both gallery controls and keyboard behavior. Never register the example.

## PixelPrep evidence
The Android project status and image engine documentation support size targeting, geometry and output verification. The app is in development. The example frame and landscape illustrate constraints. They do not process a visitor’s photo. Before adding a walkthrough, obtain the verified end-user steps, genuine redacted screenshots with alt text and cleared app icon/wordmark. Require final store URLs, confirmed release platforms and approved versioned legal documents before publication. No release date is supplied.
