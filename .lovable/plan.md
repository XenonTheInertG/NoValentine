

# Redesign: Deep Pink Theme, Solid Icons, Better Fonts, Background Overhaul

## Overview
Transform the site from a pastel/emoji-heavy look into a bold deep pink theme with solid Lucide icons, larger fonts, and a rich background filled with solid heart shapes and banners.

---

## 1. Color Palette -- Deep Pink

Update CSS custom properties in `src/index.css`:
- **Primary**: Deep pink (`330 80% 50%` -- vivid deep pink)
- **Accent**: Hot pink / magenta (`340 90% 55%`)
- **Background**: Soft pink-white (`330 30% 97%`)
- **Valentine variables**: Shift all to deeper pink tones
- **Gradient**: Deep pink to hot magenta

---

## 2. Replace All Emoji with Solid Lucide Icons

Every section currently uses emoji (💖, 💗, 🎮, 🔐, ⏰, etc.). Replace them all with proper Lucide React icons:

| Current Emoji | Replacement Icon |
|---|---|
| 💖 / 💗 / 💕 | `Heart` (filled via `fill="currentColor"`) |
| 🎉 | `PartyPopper` |
| 🎮 | `Gamepad2` |
| 🔐 | `Lock` |
| ⏰ | `Clock` |
| 💌 | `Mail` |
| ⚠️ | `AlertTriangle` |
| 🏆 | `Trophy` |
| 💔 | `HeartCrack` |
| ✨ | `Sparkles` |
| 🔄 | `RotateCcw` |

**Files to update**: `HeroSection.tsx`, `LoveLetterSection.tsx`, `CatchMyLoveGame.tsx`, `LoveMeterSection.tsx`, `SecretMessageSection.tsx`, `Index.tsx` (footer)

---

## 3. Better, Bigger Fonts

- Swap **Playfair Display** for **"DM Serif Display"** (elegant, bolder serif)
- Swap **Nunito** for **"Inter"** (clean, modern sans-serif)
- Increase font sizes across the board:
  - Hero headline: `text-6xl sm:text-8xl` (up from 5xl/7xl)
  - Section headings: `text-3xl sm:text-4xl` (up from 2xl/3xl)
  - Body text: `text-lg sm:text-xl` baseline
- Update the Google Fonts import in `index.css` and font-family references in both `index.css` and `tailwind.config.ts`

---

## 4. Solid Background with Hearts, Banners, Love Elements

Replace the current `FloatingHearts` emoji-based background with a richer SVG-based background:

- **Large faded solid heart SVGs** scattered across the page at various sizes and rotations (using CSS `background-image` or absolutely positioned SVG elements)
- **Banner/ribbon decorative elements** across the top using CSS shapes or SVG
- **Subtle pattern overlay** of tiny hearts repeating
- All in deep pink tones with low opacity (0.03-0.08) so they don't overpower content
- Keep the floating animation but use solid SVG heart shapes instead of emoji

**Implementation**: Rewrite `FloatingHearts.tsx` to render inline SVG hearts instead of emoji text, and add a repeating heart pattern via CSS `background-image` on the main container. Add a decorative banner/ribbon SVG element at the top of the page.

---

## Technical Details

### Files to modify:
1. **`src/index.css`** -- New color palette, new Google Fonts import, updated keyframes
2. **`tailwind.config.ts`** -- Updated font families
3. **`src/components/FloatingHearts.tsx`** -- SVG hearts + pattern background instead of emoji
4. **`src/components/HeroSection.tsx`** -- Lucide icons, bigger fonts
5. **`src/components/LoveLetterSection.tsx`** -- Lucide icons, bigger fonts
6. **`src/components/CatchMyLoveGame.tsx`** -- Lucide icons for hearts/game UI, bigger fonts
7. **`src/components/LoveMeterSection.tsx`** -- Lucide icons, bigger fonts
8. **`src/components/SecretMessageSection.tsx`** -- Lucide icons, bigger fonts
9. **`src/pages/Index.tsx`** -- Banner element, updated footer with icon, background pattern class

