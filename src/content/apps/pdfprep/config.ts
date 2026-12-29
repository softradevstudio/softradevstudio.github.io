import type { ApplicationConfig } from '@/lib/application-schema';
export default {
  slug: 'pdfprep',
  name: 'PDFPrep',
  tagline: 'Your documents. Your control.',
  shortDescription:
    'Scan, edit, sign and protect PDFs right on your Android phone.',
  description:
    'A PDF often needs one more thing before you can send it: a missing page, a signature, a smaller file. PDFPrep is being built to handle those jobs in one app. Its tools work on your device, and the files you start with stay as they are.',
  category: 'Productivity',
  status: 'in-development',
  platforms: ['android'],
  featured: true,
  branding: {
    accent: '#b82f46',
    secondary: '#f07889',
    onAccent: '#ffffff',
    icon: '/assets/apps/pdfprep/icon.svg',
    logo: '/assets/apps/pdfprep/logo.svg',
  },
  presentation: {
    artwork: 'symbol',
    action: 'See the tools',
    order: ['features', 'useCases', 'privacy', 'faq'],
  },
  screenshots: [],
  features: [
    {
      title: 'Scan and create',
      description:
        'Capture paper pages with the camera, or turn photos into a PDF. PDF pages can also become JPG or PNG images.',
    },
    {
      title: 'Arrange pages',
      description:
        'Merge files, split them, and reorder, rotate or remove pages.',
    },
    {
      title: 'Annotate, sign and fill',
      description:
        'Mark up a page, draw your signature, complete interactive form fields, and add page numbers or a text watermark.',
    },
    {
      title: 'Compress',
      description:
        'Make a PDF smaller and compare it with the original. Some files are already compact and can’t be reduced much.',
    },
    {
      title: 'Recognize text',
      description:
        'Extract text from scans without an internet connection. Accuracy depends on the scan, so check the result.',
    },
    {
      title: 'Protect and redact',
      description:
        'Add or remove a password, or permanently cover private details. Redacted pages are saved as images, so their text can’t be selected.',
    },
  ],
  useCases: [
    'Put scans, photos and PDFs into one file for an application.',
    'Copy both sides of an ID card onto one A4 page.',
    'Redact and lock a statement before sharing it.',
  ],
  privacy:
    'Your documents are processed on your device. No account or document uploads required.',
  faq: [
    {
      question: 'Can I download PDFPrep yet?',
      answer:
        'PDFPrep is in development for Android. There is no public download or confirmed launch date.',
    },
    {
      question: 'Does PDFPrep change my original file?',
      answer:
        'No. PDFPrep works on its own copy and saves each result as a separate file.',
    },
    {
      question: 'Will it work with every PDF?',
      answer:
        'Not every one. Very large files and some features, such as existing digital signatures, limit which tools can be used. PDFPrep explains why when a tool isn’t available.',
    },
  ],
  stores: {},
  support: 'softradevstudio.support@gmail.com',
  legal: {
    privacyPolicy: { approved: true, file: 'privacy-policy.md' },
    termsOfService: { approved: true, file: 'terms-of-service.md' },
  },
  seo: {
    title: 'PDFPrep | Softra Dev Studio',
    description:
      'Explore PDFPrep, an Android app in development for scanning, editing, signing and protecting PDFs on your device.',
  },
} satisfies ApplicationConfig;
