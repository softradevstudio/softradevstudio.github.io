import type { ApplicationConfig } from '@/lib/application-schema';
export default {
  slug: 'pixelprep',
  name: 'PixelPrep',
  tagline: 'A better fit for upload forms.',
  shortDescription:
    'Resize, compress and convert images to the size, pixels and format a form asks for.',
  description:
    'A form might ask for a JPG under 50 KB and exactly 200 × 230 pixels. Enter those rules, and PixelPrep fits the image to them, then reads the finished file to check each one. It also has tools for ID photos, signatures, private details and everyday edits. Your original image stays as it is.',
  category: 'Photography',
  status: 'in-development',
  platforms: ['android'],
  featured: true,
  branding: {
    accent: '#c46d43',
    onAccent: '#1c1b19',
    icon: '/assets/apps/pixelprep/icon.svg',
    logo: '/assets/apps/pixelprep/logo.svg',
  },
  presentation: {
    artwork: 'symbol',
    action: 'See the tools',
    order: ['features', 'useCases', 'privacy', 'faq'],
  },
  screenshots: [],
  features: [
    {
      title: 'Meet requirements',
      description:
        'Set a file size range, pixel dimensions and format together. The result shows which rules the finished file passed. If a target can’t be reached, you see the closest result.',
    },
    {
      title: 'Compress, resize and convert',
      description:
        'Compress to a target such as 200 KB, or resize by pixels or percent. Open JPG, PNG, WebP and HEIC images, and save as JPG, PNG or WebP.',
    },
    {
      title: 'Crop, rotate and flip',
      description:
        'Crop freely or to a set ratio, then turn or mirror the image.',
    },
    {
      title: 'ID photos and signatures',
      description:
        'Frame a portrait to a print size such as 35 × 45 mm, and lay out copies on 4 × 6 in, A4 or Letter paper. Turn a photo of a signature into a clean image with a transparent background.',
    },
    {
      title: 'Hide private details',
      description:
        'Cover an account number or address with a solid block, and remove location and camera details. Pixelate and blur are there for looks, not for privacy.',
    },
    {
      title: 'Watermark, stitch and split',
      description:
        'Add a text or logo watermark, join screenshots into one image, or cut one image into equal pieces.',
    },
  ],
  useCases: [
    'Fit a portrait to a form’s pixel dimensions and file size limit.',
    'Cover the address on a booking before sharing a screenshot.',
    'Resize up to 20 photos at once, and save the settings as a preset.',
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
      question: 'Does PixelPrep change my original image?',
      answer:
        'No. PixelPrep works on its own copy and saves each result as a separate file.',
    },
    {
      question: 'Will every image meet every limit?',
      answer:
        'Not every one. Some file sizes are too small for the dimensions you need. PixelPrep checks the rules you enter, but the site receiving the file may apply others.',
    },
    {
      question: 'Are ID photos guaranteed to be accepted?',
      answer:
        'No. PixelPrep helps with the size and framing. It doesn’t confirm that a photo meets passport, visa or other official rules, so check those for your document.',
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
      'Explore PixelPrep, an Android app in development for resizing, compressing, cropping and converting images to meet upload requirements.',
  },
} satisfies ApplicationConfig;
