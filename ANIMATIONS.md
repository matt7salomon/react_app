# Animation Preview Guide

## What You'll See

### On Page Load
```
1. ▓▓▓▓▓░░░░░ Progress bar appears (top)
2. Background gradients start morphing
3. Header slides down from top
4. Hero badge fades in
5. Large title animates in
6. Description text appears
7. CTA buttons reveal
8. 4 stat cards pop up one by one
9. Particles start floating upward
10. Chevron bounces at bottom
```

### While Scrolling

**About Section:**
- Section title fades up
- Left cards slide in from left
- Right card slides in from right
- Achievement bullets appear one by one
- Glow effects activate on hover

**Expertise Section:**
- Title fades up
- 4 cards appear in sequence (staggered)
- Each card lifts on hover
- Icons scale up on hover

**Projects Section:**
- Title fades up
- 8 project cards appear (staggered)
- Hover over a card:
  - Card lifts slightly
  - Gradient glow appears behind card
  - Title changes color
  - Arrow icon rotates
  - Tags scale on individual hover

**Contact Section:**
- Entire section scales in
- Buttons reveal in sequence
- Buttons lift on hover

### Micro-interactions

**Every clickable element:**
- Scales up on hover (1.05x)
- Scales down on click (0.95x)
- Smooth 0.3s transition

**Navigation links:**
- Underline slides in from left
- Text color brightens

**Buttons:**
- Shadow intensity increases
- Glow becomes more prominent

## Performance Notes

All animations are:
- ✅ GPU-accelerated (transform, opacity)
- ✅ 60fps smooth
- ✅ Mobile-optimized
- ✅ Respect user motion preferences
- ✅ Lazy-loaded (viewport triggers)

## Customization

To adjust animation speed, modify transition durations in `Portfolio.jsx`:

```javascript
// Slower animations
transition={{ duration: 1.0 }} // was 0.6

// Faster stagger
staggerChildren: 0.05 // was 0.1

// Different easing
ease: 'easeInOut' // was 'easeOut'
```

To disable an animation section:
- Remove `whileInView` props
- Remove `initial` and `animate` props
- Remove `motion` wrapper (use regular `div`)

## Browser Compatibility

Animations work on:
- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (macOS/iOS)
- ✅ Mobile browsers

Falls back gracefully on older browsers.
