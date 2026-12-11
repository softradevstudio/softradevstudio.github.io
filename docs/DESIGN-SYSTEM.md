# Design system
Light-first editorial studio identity. Studio Ink #101828, Electric Blue #3455F5, Cloud White #F8FAFC, Midnight #0B1120. Source of truth: src/styles/tokens.css and src/app/globals.css. Reuse Container, Card, Badge, ActionLink and ProductTheme from src/components/ui/primitives.tsx. Scope app accent and foreground together; test contrast in both themes.
Manrope and Inter use next/font build-time self-hosting, Latin subsets and swap; network needed at build time, no runtime Google Fonts requests. Theme preference stored locally. Use semantic landmarks, visible focus, native controls, reduced motion and 44px action targets. Target WCAG 2.2 AA; automated checks are not certification.
Keep provisional studio SVG branding consistent across brand, hero, favicon and social card. No fake app imagery. Test 320, 390, 768, 1440 and 1920 widths as applicable; inspect light/dark screenshots. No new UI library without approval.

## V2 foundation
See [Design system V2](DESIGN-SYSTEM-V2.md) for the active V2 tokens and motion strategy. V2 supersedes V1 visual defaults on the V2 branch.
