# Maison de Boni - Design Specification

## Design Philosophy
Inspired by Audemars Piguet's luxury watchmaking aesthetic, adapted for a premium baby spa experience. The design embodies **minimalist luxury**—clean, sophisticated, and nurturing. We prioritize negative space and restraint, conveying exclusivity through deliberate understatement while maintaining warmth appropriate for a family-focused wellness center.

---

## Color Palette

### Primary Colors
- **Deep Navy**: `#1a1f2e` - Primary dark background, conveys trust and sophistication
- **Pure White**: `#ffffff` - Clean backgrounds, text on dark sections
- **Warm Cream**: `#f8f6f3` - Soft background alternative, nurturing feel

### Accent Colors
- **Soft Gold**: `#c9a96e` - Luxury accents, CTAs, premium highlights
- **Rose Gold**: `#d4a69a` - Secondary accent, feminine warmth
- **Sage Green**: `#8fa89a` - Spa/wellness, natural connection

### Supporting Colors
- **Light Gray**: `#e8e6e3` - Borders, dividers
- **Medium Gray**: `#6b6b6b` - Secondary text
- **Dark Gray**: `#2d2d2d` - Primary text on light backgrounds

---

## Typography

### Font Stack
- **Primary (Headings)**: `'Cormorant Garamond', Georgia, serif` - Elegant, luxury serif
- **Secondary (Body)**: `'Montserrat', 'Helvetica Neue', sans-serif` - Clean, modern sans-serif

### Type Scale
```
--font-size-hero: clamp(3rem, 8vw, 6rem);
--font-size-h1: clamp(2.5rem, 5vw, 4rem);
--font-size-h2: clamp(2rem, 4vw, 3rem);
--font-size-h3: clamp(1.5rem, 3vw, 2rem);
--font-size-h4: clamp(1.25rem, 2vw, 1.5rem);
--font-size-body: clamp(1rem, 1.5vw, 1.125rem);
--font-size-small: clamp(0.875rem, 1.25vw, 1rem);
--font-size-caption: 0.75rem;
```

### Font Weights
- **100-200**: Hero headlines (ultra-light, dramatic)
- **300**: Subheadings, light emphasis
- **400**: Body text
- **500**: Labels, navigation
- **600-700**: CTAs, strong emphasis

### Letter Spacing
- Headlines: `0.05em - 0.15em` (expanded for elegance)
- Body: `0.02em` (subtle refinement)
- Labels/Navigation: `0.1em` (uppercase elements)

---

## Spacing System

```css
--spacing-xs: 0.5rem;    /* 8px */
--spacing-sm: 1rem;      /* 16px */
--spacing-md: 2rem;      /* 32px */
--spacing-lg: 4rem;      /* 64px */
--spacing-xl: 6rem;      /* 96px */
--spacing-2xl: 8rem;     /* 128px */
--spacing-section: clamp(4rem, 10vh, 8rem);
```

---

## Layout Patterns

### Grid System
- **Container Max Width**: 1400px
- **Content Max Width**: 1200px
- **Narrow Content**: 800px (for text-heavy sections)
- **Side Padding**: clamp(1.5rem, 5vw, 6rem)

### Breakpoints
```css
--breakpoint-sm: 576px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

---

## Component Styles

### Navigation
- Fixed header with transparent-to-solid transition on scroll
- Logo centered or left-aligned
- Minimal navigation items with elegant hover states
- Hamburger menu on mobile with full-screen overlay
- Language toggle (AL/EN)

### Buttons
```css
/* Primary Button */
.btn-primary {
  background: transparent;
  border: 1px solid var(--gold);
  color: var(--gold);
  padding: 1rem 2.5rem;
  font-size: 0.875rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  transition: all 0.4s ease;
}

.btn-primary:hover {
  background: var(--gold);
  color: var(--dark);
}
```

### Cards (Services)
- Clean white or cream background
- Subtle shadow or border
- Large imagery with overlay text
- Hover: subtle lift and shadow increase
- Generous padding (2-3rem)

---

## Animation Guidelines

### Timing
- **Fast**: 0.2s (micro-interactions)
- **Normal**: 0.4s (state changes)
- **Slow**: 0.8s (page transitions, reveals)
- **Very Slow**: 1.2s (hero animations)

### Easing
- **Default**: `cubic-bezier(0.4, 0, 0.2, 1)`
- **Enter**: `cubic-bezier(0, 0, 0.2, 1)`
- **Exit**: `cubic-bezier(0.4, 0, 1, 1)`
- **Elegant**: `cubic-bezier(0.25, 0.1, 0.25, 1)`

### Scroll Animations
- Elements fade in and slide up on scroll
- Parallax on hero section (subtle, 0.5 ratio)
- Staggered animations for card grids

---

## Image Treatment

### Hero Images
- Full viewport height (100vh)
- Object-fit: cover
- Subtle dark overlay for text legibility (rgba(0,0,0,0.3))
- Optional: soft blur or parallax effect

### Gallery/Service Images
- Consistent aspect ratios (16:9, 4:3, or 1:1)
- Soft rounded corners (optional, 4-8px)
- Hover: subtle zoom (scale 1.05)
- Lazy loading with fade-in

### Color Treatment
- Warm, soft tones
- High-quality, professional photography
- Consistent lighting and mood across all images

---

## Section Structure

1. **Hero** - Full viewport, video/image background, centered text, scroll indicator
2. **Introduction** - Brief welcome text, brand essence
3. **Services** - Grid/carousel of 8 services with elegant cards
4. **About/Mission** - Split layout with image and text
5. **Vision** - Full-width statement with background image
6. **Values** - Three-column layout with icons
7. **Gallery** - Masonry or grid of spa imagery
8. **Contact** - Form with map integration
9. **Footer** - Navigation, social links, legal

---

## Accessibility Considerations

- Minimum contrast ratio: 4.5:1 for body text
- Focus states clearly visible
- Reduced motion preference respected
- Semantic HTML structure
- Alt text for all images
- Keyboard navigation support

---

## Special Features

### Bilingual Support
- Language toggle in navigation
- Smooth text transition between Albanian and English
- LocalStorage for preference persistence

### Luxury Touches
- Subtle gold line accents
- Elegant dividers between sections
- Refined micro-interactions
- Premium loading animations
