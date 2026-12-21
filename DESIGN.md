# Design System — Warm Editorial Engineering Studio

Guided by the **Impeccable** anti-AI-slop methodology and component craft inspired by 21st.dev, React Bits, Magic UI, Uiverse, and Mobbin.

## Anti-Patterns Explicitly Eliminated
- No purple-to-blue or indigo-to-cyan gradients.
- No default Inter/Roboto typography everywhere.
- No centered heading + short colored underline bar on every section.
- No nested "cards inside cards" or generic icon tiles above every heading.
- No broken dark-mode sections; every surface, hairline, and ink token is themed.

## Color Tokens

### Light Mode (Archival Paper)
- `--bg-canvas`: `#F6F4EF`
- `--bg-surface`: `#FFFFFF`
- `--bg-subtle`: `#ECE8DF`
- `--border-hairline`: `#DDD7CA`
- `--ink-primary`: `#141413`
- `--ink-secondary`: `#57534E`
- `--ink-muted`: `#78716C`
- `--accent`: `#D94E28` (Signal Vermilion)
- `--accent-hover`: `#BF3E1B`

### Dark Mode (Obsidian Studio)
- `--bg-canvas`: `#0D0D0C`
- `--bg-surface`: `#151513`
- `--bg-subtle`: `#1E1D1A`
- `--border-hairline`: `#2A2824`
- `--ink-primary`: `#F4F1EA`
- `--ink-secondary`: `#A8A29E`
- `--ink-muted`: `#78716C`
- `--accent`: `#F0643E` (Luminous Vermilion)
- `--accent-hover`: `#FF7A56`

## Typography
- **Display / Headings**: `Bricolage Grotesque` (tight tracking `-0.03em`)
- **Editorial Accent**: `Instrument Serif` (italic emphasis in headlines & monogram)
- **Technical Metadata / Code**: `JetBrains Mono` (section indices `01 / 04`, timestamps, stack tags)

## Motion & Micro-Interactions
- **SpotlightCard**: Subtle cursor-tracked radial highlight on surface and hairline border.
- **MagneticButton**: Restrained cursor pull (`max 6px`) with crisp spring return.
- **Reveal**: Scroll-triggered vertical + blur reveal with staggered timing, respecting `prefers-reduced-motion`.
- **Marquee**: Seamless infinite capability ticker with pause-on-hover and edge fade mask.
