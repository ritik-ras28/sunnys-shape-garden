# Sunny’s Shape Garden

A gentle, child-centered shape matching browser game designed for children aged 3–5.

## Features
- **No reading required:** Large visual target shape, expressive character (Sunny), and optional spoken cues.
- **Calm, encouraging feedback:** Gentle celebration chimes and blooming flowers on matches; soft wobble and kind "Try again" cue without red X marks or point deductions.
- **Child-safe & offline-ready:** Zero ads, tracking, network requests, or external assets.
- **Accessible:** Keyboard support, screen-reader labels, mute toggle, and `prefers-reduced-motion` support.

## How to Run
### Option 1: Open directly
Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a local server
From the project folder:
```sh
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Controls
- **Mouse / Touch:** Tap **Play** to start, tap the matching shape card, tap Sunny or the target sign to hear the shape name again, and use the top-left **Home** or top-right **Sound** buttons anytime.
- **Keyboard:**
  - `Tab` + `Enter` / `Space`: Navigate and activate buttons
  - `1`, `2`, `3`: Select the left, middle, or right shape card
  - `R`: Repeat the spoken shape cue
  - `M`: Mute or unmute sound
  - `Esc`: Return to the start screen
