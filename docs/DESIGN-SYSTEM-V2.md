> Historical V2 reference. Follow [V3 guidance](DESIGN-SYSTEM.md) for current work.

# V2 design system — milestone 2
Approved hybrid direction: futuristic atmosphere, SaaS bento composition and editorial product presentation. Dark-first, explicit light preference persists. Space Grotesk display and Inter body use existing Next font pipeline. No new npm dependencies in this milestone; CSS motion and SVG suffice for the foundation. Later motion libraries require compatibility and budget review.
Tokens in src/styles/tokens.css define semantic surfaces, contrast, gradient, shadow, radius, spacing and timing. Shared classes in src/app/globals.css include studio-glass, studio-bento, studio-featured and studio-float. Keep decorative motion optional, disable with reduced motion, avoid hiding essential content. Buttons retain 44px minimum targets. Product colors must remain accessible. Infinite Flow is the owner-approved M6 identity. Page-specific compositions, actual product imagery and final brand assets are later milestones. No fictional products or metrics. CI retains mandatory browser checks and advisory Lighthouse through M7 and adds dark default, persistence and reduced-motion checks. One atomic commit per milestone; do not deploy from the feature branch.

## Homepage composition (milestone 3)
HomeV2 uses scoped CSS, original inline SVG conceptual device artwork, an asymmetrical registry-driven product grid, editorial studio story, principles and contact. No actual app screenshots are implied. Decorative artwork is hidden from assistive technology, and motion respects reduced-motion preferences. No new dependencies or external assets. Shared navigation and other routes remain for later milestones.

Milestone 3 refinement: original layered SVG ribbon and conceptual device, compact editorial rhythm, elevated navigation and footer, explicit header/main stacking isolation. Existing mobile navigation click tests remain unchanged. Artwork is vector illustration, not a photorealistic render.

M5: shared editorial inner-page heroes, original studio vector artwork, contact panels, approved-document directory and 404 recovery composition. Compact icon controls preserve accessible names and native details navigation; footer uses a compact mobile grid. Browser suite captures 32 additional inner-page layouts. Final brand assets remain M6.

M6: see [brand guidelines](BRAND-GUIDELINES.md) for approved identity and asset rules.

M7: active navigation uses an underline and aria-current (page for exact routes, location for nested application routes). Compact editorial spacing and footer baseline; conceptual artwork captions remain accessible to assistive technology.
