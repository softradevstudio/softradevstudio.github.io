import type { ApplicationConfig } from '@/lib/application-schema';
export default {
  slug: 'pixelprep',
  name: 'PixelPrep',
  tagline: 'A better fit for upload forms.',
  shortDescription:
    'Prepare a photo for the file size and dimensions a form asks for, right on Android.',
  description:
    'A form might ask for a JPEG under 50 KB and exactly 200 × 230 pixels. PixelPrep is being built to handle those constraints together. Its image engine checks the file it produces, so a target and the actual result can be compared.',
  category: 'Utilities',
  status: 'in-development',
  platforms: ['android'],
  featured: true,
  branding: { accent: '#0b6e99', secondary: '#7cc4e3', onAccent: '#ffffff' },
  presentation: {
    artwork: 'landscape',
    action: 'Explore the engine',
    order: ['features', 'useCases', 'privacy', 'faq'],
  },
  screenshots: [],
  features: [
    {
      title: 'File size',
      description:
        'The engine tests different quality settings against a size limit. Some limits are too tight for the image, so a match is never guaranteed.',
    },
    {
      title: 'Dimensions',
      description:
        'The engine calculates how to crop and resize a photo to the requested width and height.',
    },
    {
      title: 'Output check',
      description:
        'A separate check reads the resulting file and compares its format, size and dimensions with the requirements.',
    },
  ],
  useCases: [
    'Prepare a portrait for a form with fixed pixel dimensions.',
    'Work within an attachment size limit.',
  ],
  privacy:
    'Your images are processed on your device. No account or image uploads required.',
  faq: [
    {
      question: 'Can I download PixelPrep yet?',
      answer:
        'PixelPrep is in development for Android. There is no public download or confirmed launch date.',
    },
    {
      question: 'Will every photo meet every limit?',
      answer:
        'Some combinations of size and image dimensions are impractical. The engine checks the output against the target. The site receiving the file may also apply its own rules.',
    },
  ],
  stores: {},
  support: 'softradevstudio.support@gmail.com',
  legal: {
    privacyPolicy: { approved: true, file: 'privacy-policy.md' },
    termsOfService: { approved: true, file: 'terms-of-service.md' },
  },
  seo: {
    title: 'PixelPrep | Softra Dev Studio',
    description:
      'Explore PixelPrep, an Android utility in development for preparing photos to meet upload size and dimension requirements.',
  },
} satisfies ApplicationConfig;
