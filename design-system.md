# Romantic UI Design System

## Visual direction
- **Style:** warm premium restaurant website with classic-elegant accents
- **Mood:** intimate, atmospheric, celebratory
- **Brand fit:** supports casual dinners, romantic evenings, family gatherings, and hosted events

## Brand positioning
**Romantic** should feel like a destination for memorable evenings in Plovdiv — a place for good food, warm hospitality, and special occasions.

---

## Foundations

### Color system
#### Core
- `--bg`: `#171313`
- `--surface`: `#221b1b`
- `--surface-2`: `#2b2222`
- `--card`: `rgba(255,255,255,0.04)`
- `--text`: `#f7f1ea`
- `--muted`: `#d6c6b8`
- `--line`: `rgba(255,255,255,0.12)`

#### Brand accents
- `--wine`: `#6e2132`
- `--wine-2`: `#8f3046`
- `--gold`: `#c8a46a`
- `--gold-soft`: `#e7d2ab`
- `--olive`: `#6e7653`
- `--rose`: `#d9c2b5`

#### Usage
- Use **wine** for primary actions and major accents
- Use **gold** for premium highlights, dividers, and subtle decorative moments
- Keep backgrounds mostly dark and warm for atmosphere

---

## Typography
### Families
- **Display:** `Cormorant Garamond`, serif
- **UI/Body:** `Inter`, system-ui, sans-serif

### Scale
- Hero H1: `clamp(3rem, 7vw, 6.5rem)`
- Section H2: `clamp(2rem, 4vw, 3.25rem)`
- H3: `1.4rem – 1.75rem`
- Body: `1rem – 1.05rem`
- Small/meta: `0.875rem`

### Rules
- Use serif only for major headings and premium moments
- Use sans-serif for all UI, paragraphs, navigation, and menus
- Maintain strong line-height and spacious letterforms

---

## Spacing
- `--space-1: 4px`
- `--space-2: 8px`
- `--space-3: 12px`
- `--space-4: 16px`
- `--space-5: 24px`
- `--space-6: 32px`
- `--space-7: 48px`
- `--space-8: 64px`
- `--space-9: 96px`

### Layout rhythm
- Tight inside cards
- Spacious between major sections
- Large vertical breathing room on desktop

---

## Radius and elevation
- Card radius: `20px`
- Button radius: `999px`
- Image radius: `24px`
- Soft shadow only; avoid harsh modern SaaS shadows

---

## Component system

### Header
- Transparent over hero
- Becomes darker and slightly blurred on scroll
- Compact, elegant, high-contrast nav

### Buttons
#### Primary
- Wine background
- Ivory text
- Hover lifts brightness and shadow slightly

#### Secondary
- Transparent/dark background
- Gold outline
- Gold text

#### Tertiary
- Text link with underline or arrow accent

### Info chips
- Soft dark capsule background
- Small icon + label/value pairing
- Scrollable on mobile

### Dish cards
- Image optional
- Name, description, weight/label, price
- Price aligned strongly for scanability
- Tags: `Популярно`, `Вегетарианско`, `Препоръчано`

### Category cards
- Large simple cards with category name + short descriptor
- Strong hover state for desktop

### Testimonial cards
- Quote-first layout
- Warm background contrast
- Minimal chrome

### Event cards
- Editorial feel, not generic service boxes
- Pair with stat or atmosphere imagery

---

## Responsive behavior

### Mobile
- Single-column narrative layout
- Sticky bottom CTA bar
- Horizontal scroll for chips and category pills
- Hero content max 2–3 lines per block

### Tablet
- Intro sections move to 2-column layouts
- Menu cards can display in 2 columns

### Desktop
- Large editorial compositions
- Image-led storytelling
- Full menu visible in structured cards/grids

---

## Accessibility
- Keep text contrast high over photography
- Never place gold text on light surfaces
- Minimum 44px tap targets for mobile actions
- Visible keyboard focus with gold outline/glow
- Price and menu category structure must remain readable without color alone

---

## Motion
- Keep motion subtle and luxurious
- Soft hover lift, fade-in sections, gentle image zoom
- No flashy parallax or heavy animated effects

---

## Handoff notes
- The design quality depends heavily on photography
- If real photos are weak, use darker overlays and tighter crops to maintain perceived quality
- Prefer real HTML menu data over a PDF menu for UX and SEO
- Reservation CTA should stay visible often, but not aggressively intrusive

## Risks / edge cases
- Overuse of gold can make the brand feel cheap; use sparingly
- Too much dark UI without image warmth can feel heavy
- If menu becomes large, add category filters + anchored navigation
