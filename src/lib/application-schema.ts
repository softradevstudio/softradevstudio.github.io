import { z } from 'zod';
const text = z.string().trim().min(1);
const asset = z
  .string()
  .regex(/^\/assets\/apps\/[a-z0-9-]+\/[a-zA-Z0-9_./-]+$/)
  .refine((x) => !x.split('/').includes('..'));
const https = z.url().refine((x) => x.startsWith('https://'));
const legal = z.object({ approved: z.boolean(), file: text }).strict();
export const sections = [
  'features',
  'screenshots',
  'workflow',
  'useCases',
  'privacy',
  'faq',
] as const;
const presentation = z
  .object({
    hero: z.enum(['split', 'poster']).optional(),
    backdrop: z.enum(['grid', 'wash']).optional(),
    type: z.enum(['display', 'editorial']).optional(),
    gallery: z.enum(['strip', 'focus']).optional(),
    artwork: z.enum(['landscape', 'symbol']).optional(),
    action: text.optional(),
    order: z
      .array(z.enum(sections))
      .refine((a) => new Set(a).size === a.length)
      .optional(),
  })
  .strict();
export const applicationSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: text,
    tagline: text,
    shortDescription: text,
    description: text,
    category: text,
    status: z.enum(['in-development', 'coming-soon', 'published']),
    platforms: z.array(z.enum(['android', 'ios'])).min(1),
    featured: z.boolean(),
    presentation: presentation.optional(),
    workflow: z.array(text).optional(),
    privacy: text.optional(),
    branding: z
      .object({
        secondary: z
          .string()
          .regex(/^#[0-9a-fA-F]{6}$/)
          .optional(),
        accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
        onAccent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
        icon: asset.optional(),
        logo: asset.optional(),
      })
      .strict(),
    screenshots: z.array(z.object({ src: asset, alt: text })),
    features: z.array(z.object({ title: text, description: text })),
    useCases: z.array(text),
    faq: z.array(z.object({ question: text, answer: text })),
    stores: z
      .object({ googlePlay: https.optional(), appStore: https.optional() })
      .strict(),
    support: z.email(),
    legal: z
      .object({
        privacyPolicy: legal.optional(),
        termsOfService: legal.optional(),
      })
      .strict(),
    seo: z.object({ title: text, description: text }).strict(),
  })
  .strict()
  .superRefine((a, ctx) => {
    if (
      a.status === 'published' &&
      ((!a.stores.googlePlay && !a.stores.appStore) ||
        !a.legal.privacyPolicy?.approved)
    )
      ctx.addIssue({
        code: 'custom',
        message:
          'Published apps require a store link and approved privacy policy',
      });
    if (a.status !== 'published' && (a.stores.googlePlay || a.stores.appStore))
      ctx.addIssue({
        code: 'custom',
        message: 'Store links require published status',
      });
  });
export type ApplicationConfig = z.infer<typeof applicationSchema>;
