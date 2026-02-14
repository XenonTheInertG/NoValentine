

# Major Upgrade: Darker Theme, Bigger Fonts, Music, Shayari, and More Features

---

## 1. Darker Deep Pink Color Palette

Update `src/index.css` CSS variables to a richer, darker pink theme:
- **Primary**: `330 85% 40%` (deeper rose)
- **Accent**: `340 95% 42%` (deep magenta)
- **Background**: `330 25% 94%` (warmer cream-pink)
- **Card backgrounds**: Slightly darker tinted cards
- **Muted text**: Darker for better contrast
- All valentine variables shifted darker

---

## 2. Change Letter Font to "Dancing Script"

- Add **Dancing Script** (cursive, romantic) via Google Fonts import in `index.css`
- Use it for the love letter text and shayari via a `.font-script` utility class
- Keep DM Serif Display for headings and Inter for body

---

## 3. Make Everything Biggest (Responsive)

Scale up all typography while keeping responsiveness:
- Hero headline: `text-7xl sm:text-8xl md:text-9xl`
- Section headings: `text-4xl sm:text-5xl`
- Body text: `text-xl sm:text-2xl`
- Icons scaled proportionally (w-8/h-8 to w-10/h-10)
- All using Tailwind responsive prefixes for mobile compatibility

---

## 4. Background Music Toggle

Create a new component `src/components/MusicToggle.tsx`:
- Fixed floating button (bottom-right corner)
- Uses an HTML `<audio>` element with a free royalty-free romantic music URL
- Toggle icon: `Volume2` / `VolumeX` from Lucide
- Starts muted, user clicks to play
- Soft rounded button matching the theme
- Add to `Index.tsx`

---

## 5. Hindi Shayari Section (in English Letters)

Create `src/components/ShayariSection.tsx`:
- A beautiful carousel/card section with 5-6 Hindi shayaris written in English transliteration
- Examples:
  - "Tere bina zindagi se koi shikwa toh nahi, teri aankhon mein hi meri duniya basi hai"
  - "Mohabbat bhi zaroori thi nibhana bhi zaroori tha, magar tere bina jeena sikhna bhi zaroori tha"
  - "Dil mein teri yaadein hain, hothon pe tera naam hai, jab se tune mujhe chaha hai, har din mera ek jashna hai"
- Auto-rotate every 5 seconds with fade transition
- Manual prev/next with arrow icons
- Dancing Script font for the shayari text
- Heart icon accents
- Place between Love Letter and Catch My Love game sections

---

## 6. Deeper Link Colors

- All interactive text links use `text-primary` (the new darker pink)
- Buttons get deeper backgrounds
- Hover states get even darker (`hover:bg-primary/80`)

---

## 7. Additional New Features

### a) Valentine's Day Countdown Timer
Create `src/components/CountdownSection.tsx`:
- Live countdown to Feb 14 (or shows "Happy Valentine's Day!" if it's today/past)
- Displays days, hours, minutes, seconds in elegant cards
- Pulsing heart animation
- Place right after Hero section

### b) Love Quotes Carousel
Create `src/components/LoveQuotesSection.tsx`:
- Auto-rotating romantic quotes (6-8 quotes)
- Fade transition between quotes
- Attribution text below each quote
- Place after Love Meter section

### c) Compatibility Quiz
Create `src/components/CompatibilityQuiz.tsx`:
- 5 fun multiple-choice questions about love preferences
- Shows a "compatibility percentage" at the end with confetti if high
- Cute animated result card
- Place before Secret Message section

---

## Files to Create
1. `src/components/MusicToggle.tsx` -- floating music toggle button
2. `src/components/ShayariSection.tsx` -- Hindi shayari carousel
3. `src/components/CountdownSection.tsx` -- Valentine's countdown timer
4. `src/components/LoveQuotesSection.tsx` -- rotating love quotes
5. `src/components/CompatibilityQuiz.tsx` -- fun love quiz

## Files to Modify
1. `src/index.css` -- darker palette, Dancing Script font import, new animation keyframes
2. `tailwind.config.ts` -- add font-script utility
3. `src/pages/Index.tsx` -- add all new sections + music toggle, reorder layout
4. `src/components/HeroSection.tsx` -- bigger fonts
5. `src/components/LoveLetterSection.tsx` -- bigger fonts, Dancing Script for letter text
6. `src/components/CatchMyLoveGame.tsx` -- bigger fonts and icons
7. `src/components/LoveMeterSection.tsx` -- bigger fonts
8. `src/components/SecretMessageSection.tsx` -- bigger fonts, deeper button colors
9. `src/components/FloatingHearts.tsx` -- deeper pink SVG fills

## Section Order (top to bottom)
1. Hero (Will You Be My Valentine?)
2. Countdown Timer
3. Love Letter
4. Hindi Shayari
5. Catch My Love Game
6. Love Meter
7. Love Quotes
8. Compatibility Quiz
9. Secret Message
10. Footer + Music Toggle (fixed)

