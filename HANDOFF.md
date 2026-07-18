# EYP Touchscreen TV Board — Handoff

**Date:** 2026-07-06 (last updated)
**Location:** `/touchscreen/` directory
**URL:** `http://10.80.20.65:8899/`
**Server Command:** `cd touchscreen && ./start-touchscreen-server.sh` (or `python3 server.py`)

## Directory & Split File Structure

The project has been refactored from a single large file into a modular subfolder to improve code organization, load time, and cache management:
*   `index.html`: Core HTML skeleton, views, and control panels.
*   `style.css`: Layout, animations, and EtonHouse red/gray/black/white branding.
*   `app.js`: Shared SoundFX engine, tab navigation router, and the 4 main team race games.
*   `mini-games.js`: Entire interactive logic for the 4 new whole-class mini-games.
*   `server.py`: Custom HTTP server that disables browser-caching and configures exact MIME types.
*   `start-touchscreen-server.sh`: Shell utility wrapper to launch the Python server.
*   `eh_final_logo.png`: EtonHouse branding graphic.
*   `assets/sounds/`: Local directory housing real animal sound recordings.

---

## Active Tabs (13)

### 16. 🎲 Action Dice
*   **Status:** New whole-class music-and-movement prompt generator.
*   **Mechanics:** Roll for actions including clap, stomp, sing, hop, spin, and freeze prompts; `AGAIN` repeats the related sound cue.

### 15. 🎚️ Beat Builder
*   **Status:** New four-beat band loop maker.
*   **Mechanics:** Children choose Drum, Bell, Shaker, or Trumpet, place them into four beat slots, then play the loop at three tempos.

### 14. 🎮 Music Games
*   **Status:** New three-in-one whole-class music activity suite; all sounds are generated locally, so it does not depend on an internet connection.
*   **Freeze Dance:** Children dance to a pulsing beat and freeze when the beat stops. The dance/freeze timing changes each round.
*   **Echo Beat:** The board plays a 3–5 sound instrument pattern; children copy it by tapping large Drum, Bell, Shaker, and Trumpet cards.
*   **Sound Detective:** The board plays one instrument sound; children identify it from the large picture-and-label choices and earn stars.

### 13. 🎤 Sing & Play
*   **Status:** New whole-class music session.
*   **Format:** Guided sing-alongs with familiar public-domain songs: *Twinkle, Twinkle, Little Star*, *Row, Row, Row Your Boat*, and *Mary Had a Little Lamb*.
*   **Mechanics:** The app plays a simple built-in melody, highlights each lyric line, pulses a four-beat guide, and lets children join at any time using large Drum, Bell, Shaker, and Trumpet pads.
*   **Teacher controls:** Choose a song, start/stop instantly, or cycle through slow (80), normal (100), and lively (120) BPM.
*   **Vocal Video option:** The `VOCAL VIDEO` button plays a locally stored version with real vocals; `GUIDE` restores the offline lyrics, melody, characters, and instruments; `STOP` and `CLOSE VIDEO` both return cleanly to the Song Stage. The local catalogue includes Twinkle, Row Boat, Mary, If You're Happy, Wheels on the Bus, Old MacDonald, Five Little Ducks, and Head, Shoulders, Knees and Toes. Sources are recorded in `assets/videos/SOURCES.md`.

### 1. 🤖 Robot Race
*   **Status:** Archived from the live board at teacher request; retained in the project for restoration if needed.
*   **Format:** Two-team coding maze race.
*   **Mechanics:** Kids tap commands (Forward, Turn Left, Turn Right) to program a route.
*   **Direction Badge:** Shows a dominant white-and-red badge: `GO ↑` or `GO →` in text + symbol formats to make next movements clear.
*   **Levels:** Cycles through 8 solvable levels (from `2×2 · Warm-up` to `6×6 · Challenge`) without blocking the start cell.

### 2. 🐱 Animals
*   **Status:** Whole-Class Soundboard.
*   **Format:** Kids tap animal emojis.
*   **Mechanics:** Plays local recordings for Dog, Cat, Frog, Bird, Monkey, and Cow, plus built-in Sheep, Lion, Elephant, and Duck calls with matching movement prompts.

### 3. 🧩 Patterns
*   **Status:** Two-Team Pattern Completion.
*   **Format:** Interactive pattern copier.
*   **Mechanics:** Teams have independent locking states. Plays unique C4, E4, G4, C5 color tones. 
*   **Fix:** Review mode plays the sequence the children actually entered, not the target sequence.

### 4. 📋 Card Order
*   **Status:** Two-Team Sequencing.
*   **Format:** Children reorder process steps.
*   **Mechanics:** Tap targets are positioned inside the bottom Control panels (within child-reach). Top cards are visual-only.
*   **Tasks:** 11 tasks ramped: *Growing a Flower, Get Dressed, Morning Routine, Bake a Cake, Wash Hands, Build a Tower, Make a Sandwich, Brush Your Teeth, Cross the Road, Feed the Cat, Plant a Seed*. Tasks pick randomly without back-to-back repeats.

### 5. 🎨 Color Lab
*   **Status:** New Tab (Whole-Class Activity).
*   **Format:** Predict what colors merge into.
*   **Mechanics:** Tap two paint options (from Red, Yellow, Blue, White, Black, Gray) and hit MIX! Displays paint pots equations (`RED + WHITE = PINK`) and rings a chime sound.

### 6. ⭐ Stars
*   **Status:** New Tab (Whole-Class Counting).
*   **Format:** Tap to count stars.
*   **Mechanics:** Tap `✨ ADD STAR` to add stars randomly to a night sky. Counting triggers sequential pulses with tick sounds so kids can count aloud.
*   **Milestones:** 5 and 15 stars flash banners and play a chime. 10 and 20 stars trigger a full-screen victory overlay with confetti.

### 7. 🌦️ Weather Maker
*   **Status:** Archived from the live board at teacher request; retained in the project for restoration if needed.
*   **Format:** Sunny, Cloudy, Rainy, Snowy options.
*   **Mechanics:** Swaps backgrounds dynamically. Spawns particle animation streams (rain drops or snow flakes) or floating clouds/spinning suns. Plays synthetic weather sounds (thunder/wind noise and crystalline bell tinkle).

### 8. 🎵 Band
*   **Status:** New Tab (Virtual Instrument Band).
*   **Format:** Kids tap Drum, Bell, Shaker, Trumpet, Piano, Guitar, Violin, Flute.
*   **Mechanics:** Displays large instrument animations (bounce, wiggle, shake) and triggers realistic synthetic sounds.

### 9. 🚗 Vehicles
*   **Status:** Archived from the live board at teacher request; retained in the project for restoration if needed.
*   **Format:** Kids tap vehicle buttons.
*   **Mechanics:** Plays high-quality synthetic transport sounds (Train whistle, Car horn, Ambulance/Fire siren, Helicopter blades, Rocket launch, Boat foghorn) alongside action prompts for the whole class.

### 10. 🎈 Balloons
*   **Status:** New Tab (Whole-Class Balloon Popper).
*   **Format:** Kids add and pop colorful balloons.
*   **Mechanics:** Tap `🎈 ADD BALLOON` to add floating balloons with randomized sizes, drift timing, and positions. Kids tap balloons to pop them with squash/stretch animation, 12–17 physics-style particles, star/sparkle fragments, and automated counter tracking.
*   **Special Balloons:** Rare golden balloons can spawn with a radial gold shine, glowing shadow, special banner text, gold star/sparkle burst particles, and a magical arpeggio pop.
*   **Sound Design:** Normal pops use Web Audio API noise + sine snap with size-based pitch modulation, slight randomized envelope variation, and a short echo/double-pop. Smaller balloons pop higher; larger balloons pop deeper. Milestone overlays use a multi-note celebratory chord.
*   **Milestones:** 5 and 15 balloons trigger wiggling banners. 10 and 20 balloons trigger full-screen victory overlays, confetti, and the celebratory chord.
---

## Sound Assets & Attributions

All sound files reside in `touchscreen/assets/sounds/` with volume-normalized levels:
1.  `dog.wav` — Mixkit Dog barking twice (Free SFX License).
2.  `cat.wav` — Mixkit Sweet kitty meow (Free SFX License).
3.  `frog.oga` — Wikimedia Commons "Single Frog Croak" (CC BY-SA 4.0).
    *   *Attribution requirement:* "Single Frog Croak" by MichaeltheFox8621, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Single_Frog_Croak.oga.
4.  `bird.wav` — Mixkit Little bird calling chirp (Free SFX License).
5.  `monkey.ogg` — Wikimedia Commons "Pant-hoot call made by a male chimpanzee" (CC BY 4.0).
    *   *Attribution requirement:* "Pant-hoot call made by a male chimpanzee" by Pawel Fedurek et al., CC BY 4.0, https://commons.wikimedia.org/wiki/File:Pant-hoot_call_made_by_a_male_chimpanzee.ogg.
6.  `cow.wav` — Mixkit Cow moo in the barn (Free SFX License).

---

## Classroom Web Server Config

To launch the app at the school, run the local Python server:
```sh
cd touchscreen
./start-touchscreen-server.sh
```
This serves the project folder on port `8899` binding to `0.0.0.0`. It forces a `Cache-Control: no-store` header so updates display immediately on the BenQ TV browser without caching issues.

---

## Pending Smoke Tests

1.  **Physical BenQ TV Verification:** A final physical smoke test is required on the classroom BenQ TV board. The developer must verify:
    *   That the two-row tab bar matches the bottom "Low Reach Zone" on the TV screen.
    *   Touch gestures correctly register on the bottom-row control buttons.
    *   The browser successfully requests full screen via the bottom-left `⛶ FULL SCREEN` toggle button.
