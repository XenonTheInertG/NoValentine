

# 💖 Valentine's Day Interactive Website

A minimal, elegant, and playful Valentine-themed single-page website with interactive elements and smooth animations.

---

## Design System
- **Palette**: Blush pink, cream, soft red, and white with pastel accents
- **Typography**: Clean, modern with a soft romantic feel
- **Layout**: Mobile-first, lots of white space, rounded corners, soft shadows
- **Animations**: Fade-ins, floating hearts background throughout, smooth scroll between sections

---

## Sections

### 1. 💕 Hero Section
- Large romantic headline: "Will You Be My Valentine?"
- Soft subtext with emoji
- Two buttons:
  - **"Yes"** → triggers confetti explosion + heart burst + sweet popup message
  - **"No"** → button playfully dodges the cursor on hover, making it impossible to click
- Floating hearts animated softly in the background

### 2. 💌 Love Letter Section
- Elegant card with a romantic message
- Typewriter animation that types out the letter character by character
- "Replay" button to restart the animation
- Small animated pulsing heart icon accent

### 3. 🎮 "Catch My Love" Mini Game
- 15-second countdown timer
- Hearts float around randomly with smooth motion
- Click hearts to increase your "Love Score" with a pop animation
- Cute rounded scoreboard card showing timer + score
- End screen with personalized message based on score:
  - < 5: "Hmm… I need more love 😜"
  - 5–10: "Okayyy you're trying 💕"
  - 10+: "Certified Love Champion 💘🔥"
- Big animated heart celebration at the end

### 4. 💗 Love Meter Section
- Animated progress bar counting from 0% to 100%
- Text: "Measuring how much I adore you…"
- At 100%: glitch/overflow effect with "Error: Love overflow detected 💘"
- Triggers automatically when scrolled into view

### 5. 🔐 Secret Message Section
- Elegant password input field
- Entering the correct password reveals a hidden romantic message
- Background blur effect + soft glow animation on reveal
- Subtle hint text to guide the user

---

## Technical Highlights
- Confetti effect using canvas-confetti library
- All animations via CSS + Tailwind keyframes
- Smooth scroll navigation
- Fully responsive, mobile-first design
- Lightweight and fast-loading single-page app

