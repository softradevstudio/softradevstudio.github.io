# V3 design system

Infinite Flow anchors the studio. Pair the original mark with the sculptural ribbon on the opening spread. Use thin line studies on secondary routes. Reserve product imagery and colors for product sections. Keep conceptual work labeled. No invented screens.

## Foundations
- src/styles/tokens.css defines ink, muted text, surfaces, accents, borders and a cool atmospheric tint. Dark starts on #080910 and light on #fafaf8. Test both independently. Use foreground and background pairs with at least 4.5:1 contrast for regular text.
- Use Space Grotesk with tight tracking for one route heading, section headings and compact subheads. Inter handles body copy. Monospace is reserved for captions, indexes and status. Avoid all caps in long text.
- src/app/globals.css sets the 1280px container, fluid gutters, display sizes, full-width section rhythm, focus and pill controls. Use 44px or larger interactive targets. Keep SVG details decorative, with a text equivalent for meaning.
- src/styles/studio.css covers editorial spreads, illustration, closing panel and technology map. Switch to stacked sections and the disclosure menu at 840px. Review small-phone spacing at 500px and below. Use soft shadows only under art, fine rules between sections and rounded surfaces for interactive examples.
- src/styles/product.css scopes app accents, photo frames, device shells, facts, galleries and product sections. See [onboarding](APP-ONBOARDING.md) for variants. Use local, proportionally scaled shots. Provide a descriptive alt and keyboard access. Show approved store actions only for published products.

## Motion and interaction
Use the shared 240ms easing for controls. The hero unfolds once. Scroll timelines are decorative enhancements for the line study and closing ribbon. Preserve native links and disclosures. Keep all copy visible without animation. Reduced motion disables smooth scrolling, transitions and keyframes. Prefer finiteness over looping. Test keyboard focus, narrow touch screens and reloading after theme changes.
