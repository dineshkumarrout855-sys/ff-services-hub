# Design Brief

## Direction

**Inferno Gaming** — A bold, dark gaming marketplace with fire-inspired accents for Free Fire services.

## Tone

Energetic and aggressive gaming aesthetic with dark charcoal backgrounds, high-contrast fire orange accents, and gold highlights for premium energy.

## Differentiation

Glowing fire orange CTAs, vibrant service cards with accent borders, and gold glow effects on interactive elements create an unforgettable gaming marketplace identity.

## Color Palette

| Token      | OKLCH         | Role                   |
| ---------- | ------------- | ---------------------- |
| background | 0.12 0.02 260 | Deep charcoal, primary |
| foreground | 0.94 0.01 260 | Light gray text        |
| card       | 0.16 0.02 260 | Elevated service cards |
| primary    | 0.62 0.3 42   | Fire orange CTA        |
| accent     | 0.78 0.28 70  | Bright gold highlight  |
| muted      | 0.22 0.02 260 | Subtle dividers        |

## Typography

- Display: Space Grotesk — bold, tech-forward headings and hero text
- Body: Bricolage Grotesque — approachable, energetic UI labels and body copy
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Cards elevated above background with subtle cool shadows; fire orange glows on active/hover states create visual depth and gaming interactivity.

## Structural Zones

| Zone    | Background       | Border                      | Notes                      |
| ------- | ---------------- | --------------------------- | -------------------------- |
| Header  | `bg-card`        | `border-b border-border`    | Navigation, credits badge  |
| Content | `bg-background`  | —                           | Alternating card sections  |
| Cards   | `bg-card`        | `border-2 border-primary`   | Service offerings featured |
| Footer  | `bg-card`        | `border-t border-border`    | Links and branding         |

## Spacing & Rhythm

Balanced 4–6 unit gaps between major sections; cards use 1.5rem internal padding; hero section has elevated top margin for breathing room.

## Component Patterns

- Buttons: Orange gradient background, white text, rounded-lg, glow shadow on hover, scale transition
- Cards: rounded-lg, 2px orange border, dark background, accent text for pricing, shadow-glow on interaction
- Badges: Rounded-full, accent background, primary text for credits display

## Motion

- Entrance: Cards slide up with fade-in on page load (0.4s ease-out, staggered)
- Hover: Scale 1.05 and activate glow shadow, primary color text brightens
- Decorative: Pulse-glow on featured services (2s infinite), smooth color transitions throughout

## Constraints

- Always use OKLCH tokens, never hex or RGB colors in components
- No shadow defaults; use only `shadow-glow` or `shadow-glow-accent`
- Orange primary color reserved for CTAs and service badges; use sparingly
- Dark mode only (gaming marketplace standard)

## Signature Detail

Fire orange gradient CTAs with glowing shadows and interactive gold highlights create a distinctive gaming energy that differentiates the marketplace from generic SaaS platforms.
