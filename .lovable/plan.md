# Dark Red Theme Overhaul + Section Cleanup

## What's Changing

### Remove 3 Sections

- **Shayari Section** -- remove from `Index.tsx` (delete `ShayariSection` import and component)
- **Compatibility Quiz** -- remove from `Index.tsx` (delete `CompatibilityQuiz` import and component)
- **Countdown Timer** -- remove from `Index.tsx` (delete `CountdownSection` import and component)

### Remaining Sections (in order)

1. Hero ("Will You Be My Valentine?")
2. Love Letter (typewriter animation)
3. Catch My Love Game (heart-clicking mini game)
4. Love Meter (progress bar to 100%)
5. Love Quotes (rotating quotes carousel)
6. Secret Message (password-protected reveal)
7. Footer + Music Toggle

### Dark Red Theme

Shift the entire color palette from deep pink to a rich, dark red/crimson:

- **Primary**: `0 75% 30%` (deep crimson red)
- **Accent**: `350 85% 35%` (dark rose-red)
- **Background**: `0 15% 8%` (near-black with warm red tint)
- **Card**: `0 15% 12%` (dark warm card)
- **Foreground text**: `0 10% 90%` (warm off-white)
- **Muted text**: `0 10% 55%`
- **Border**: `0 15% 18%`
- Valentine variables all shifted to dark red tones
- SVG hearts in `FloatingHearts.tsx` updated to dark red fill
- Heart pattern background updated to dark red
- Gradient ribbon updated to crimson tones
- All buttons, links, and interactive elements use the new dark red palette

This creates a moody, dramatic Valentine's aesthetic -- dark background with glowing red accents.

---

## Technical Details

### Files to modify

1. `**src/index.css**` -- Replace all CSS custom property values with dark red palette (both light and dark themes will be dark red)
2. `**src/components/FloatingHearts.tsx**` -- Update SVG heart fill colors to dark red
3. `**src/pages/Index.tsx**` -- Remove ShayariSection, CountdownSection, CompatibilityQuiz imports and usage

### Files unchanged

- All remaining section components keep their structure; they inherit the new colors automatically via CSS variables

---

## Feature Ideas for Next Steps

Here are some ideas to enhance the site further:

1. &nbsp;
2. **Love Timeline** -- A vertical timeline showing relationship milestones (first date, first trip, etc.) with icons and dates
3. **Wish Wall / Message Board** -- Let visitors leave anonymous love notes or wishes on a virtual sticky-note board
4. &nbsp;
5. **Digital Rose Gift** -- An animated 3D-style rose that "blooms" when you click it, with a personalized dedication message