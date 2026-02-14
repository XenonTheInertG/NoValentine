

# Replace Love Letter with Digital Rose Gift

## Overview

Remove the Love Letter section and replace it with an interactive **Digital Rose Gift** -- an animated rose that starts as a bud and blooms with a beautiful petal-by-petal CSS animation when the user clicks it. After blooming, a personalized dedication message fades in below.

---

## What Changes

### Remove
- Delete `src/components/LoveLetterSection.tsx`
- Remove its import from `src/pages/Index.tsx`

### Create
- **`src/components/DigitalRoseGift.tsx`** -- new interactive section

### Modify
- **`src/pages/Index.tsx`** -- swap LoveLetterSection for DigitalRoseGift
- **`src/index.css`** -- add rose bloom keyframe animations

---

## Digital Rose Design

### Visual
- A centered section with a dark, elegant card
- The rose is built with **pure CSS** using layered `div` elements for petals, stem, and leaves
- Initial state: a closed rosebud
- On click: petals unfold one by one over ~2 seconds using staggered CSS animations
- Color: deep crimson red (`hsl(350, 80%, 45%)`) with darker shading on inner petals
- Subtle glow effect around the rose after bloom

### Interaction Flow
1. User sees a rosebud with text: **"Tap to bloom"**
2. User clicks/taps the rose
3. Petals animate open with a smooth unfold
4. Confetti bursts (using `canvas-confetti`)
5. Dedication message fades in below: **"This rose blooms for you, today and every day."** with a heart icon
6. A soft pulsing glow surrounds the bloomed rose

### Technical Approach
- Rose petals: 5-6 absolutely positioned `div` elements with `border-radius` and `transform-origin` to simulate petal shapes
- Bloom animation: CSS `@keyframes` rotating petals from closed (rotated inward) to open
- Staggered with `animation-delay` on each petal (0.2s apart)
- State managed with a single `useState<boolean>` for `hasBloomed`
- Confetti fires on bloom using the already-installed `canvas-confetti`
- Fully responsive, touch-friendly

---

## Technical Details

### New keyframes in `src/index.css`
- `petal-bloom`: rotates petal from closed position to open
- `rose-glow`: pulsing box-shadow glow after bloom
- `stem-grow`: stem height animation

### Component structure
```text
DigitalRoseGift
  section (full-width, centered)
    .rose-container (click target)
      .stem (vertical green line + leaves)
      .petal-1 through .petal-6 (layered, animated)
    p "Tap to bloom" (hidden after bloom)
    div dedication message (shown after bloom, fade-in)
```

### Files
| File | Action |
|------|--------|
| `src/components/LoveLetterSection.tsx` | Delete |
| `src/components/DigitalRoseGift.tsx` | Create |
| `src/pages/Index.tsx` | Modify (swap import) |
| `src/index.css` | Modify (add keyframes) |

