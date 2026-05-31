# 🕹️ PIXEL ARCADE v2 — Visual Novel CS Escape Room

Open `index.html` in any modern browser. No install. No server. No build step.

---

## Project Structure

```
pixel-arcade-v2/
│
├── index.html            ← HTML shell only — no logic here
│
├── css/
│   └── style.css         ← All visual styles, animations, layout
│
├── data/
│   └── tracks.js         ← ⭐ ALL GAME CONTENT LIVES HERE
│                            Tracks, rooms, questions, clues, character lines
│
├── sprites/
│   └── sprites.js        ← Character pixel-art drawing functions
│                            One function per character
│
└── js/
    ├── bg-painters.js    ← Room background canvas drawing
    └── game.js           ← Core engine (state, VN, timers, rendering)
```

---

## For the Team: How to Add Content

### ➕ Add a new question to an existing room
Open `data/tracks.js`. Find the room's `objects` array. Add a new object:
```js
{
  id: 'unique_id',          // must be unique across all tracks
  label: 'OBJECT LABEL',
  icon: '🖥️',
  hs: [0.04, 0.14, 0.24, 0.60],  // [left%, top%, width%, height%] — hotspot position
  clueTitle: 'TITLE OF THE CLUE POPUP',
  clueText: 'The clue text the player reads before answering...',
  clueNote: 'Short hint shown below clue text.',
  charMood: 'neutral',      // 'neutral' | 'happy' | 'worried' | 'stern' | 'excited'
  charLine: "What the character says when the player finds this clue.",
  diff: 'mid',              // 'easy' | 'mid' | 'hard'
  pts: 200,                 // points for correct answer
  qCtx: 'One-sentence clue summary shown above the question.',
  question: 'The full question text?',
  opts: ['Option A', 'Option B', 'Option C', 'Option D'],
  correct: 1,               // 0-indexed — which option is correct
  exp: 'Explanation shown after answering (correct or wrong).',
}
```

### ➕ Add a new room to an existing track
Find the track in `data/tracks.js`. Add to its `rooms` array:
```js
{
  id: 'track_r3',
  name: 'ROOM NAME',
  bgPainter: 'paintServerRoom',   // 'paintServerRoom' | 'paintLibrary' | 'paintVault'
  story: 'Side panel description of the room.',
  objects: [ /* ...3 objects... */ ]
}
```

### ➕ Add a new track
Copy an existing track object in `data/tracks.js`, change the `id`, `name`, `character`, and `rooms`.
Then add a button in `index.html`:
```html
<button class="track-btn cs" onclick="startTrack('your-track-id')">
  <div class="track-icon">🔬</div>
  <div class="track-name">YOUR TRACK</div>
  <div class="track-sub">Description</div>
</button>
```

### ➕ Add a new character
Open `sprites/sprites.js`. Add a new `drawYourChar(canvas, mood)` function.
Register it: `SPRITE_DRAWERS.yourcharid = drawYourChar;`
Then set `character: 'yourcharid'` on your track in `data/tracks.js`.

### ➕ Add a new background room type
Open `js/bg-painters.js`. Add a new function:
```js
BG_PAINTERS.paintYourRoom = function(ctx, W, H, solved, found) {
  // Draw on ctx — canvas is W x H pixels
  // solved = Set of solved object ids
  // found  = Set of clue-found object ids
};
```
Then reference it as `bgPainter: 'paintYourRoom'` in a room.

---

## Tracks Included

| Track | Character | Rooms | Topics |
|-------|-----------|-------|--------|
| CS Fundamentals | Zara (CS Mentor) | Server Room, Library, Vault | RAM, OS, Compiled/Interpreted, Threads, Hash Tables, CAP, Networking, Cache Coherence, Raft |
| Software Dev | Koda (Senior Dev) | Code Lab, Pattern Library, Deployment Vault | Git, DRY, Testing Pyramid, Singleton, Observer, SOLID, CI/CD, Docker, Horizontal vs Vertical Scale |
| Security Expert | Nova (Security Analyst) | Recon Lab, Exploit Library, Vault | SQL Injection, XSS, Encryption, Hashing, OWASP Top 10, MitM, Zero-Trust, CSRF, Defence-in-Depth |
| Full Stack | Atlas (Full-Stack Lead) | CS Core, Dev Patterns, Security Vault | Big O, REST APIs, SQL vs NoSQL, Microservices, Caching, Message Queues, JWT, CORS, Observability |

---

## Mechanics

- **Visual Novel intro**: character dialogue plays before each track — click to advance
- **Two-phase objects**: cyan (find clue) → yellow (answer question)  
- **Per-question timer**: Normal=20s, Hard=10s — time out = lose a life
- **3 lives**: wrong answer or timeout costs a life; 0 lives = game over
- **Combo system**: consecutive correct answers multiply bonus points
- **Difficulty multiplier**: Easy=1×, Normal=1.5×, Hard=2× all point values
- **Score grades**: S/A/B/C based on % of max score achieved
- **Local high score**: saved to localStorage, shown on home screen

---

## Tech Stack
- Pure HTML5 / CSS3 / Vanilla JS — zero dependencies, zero build
- Canvas API for pixel-art rooms and character sprites
- Google Fonts: Press Start 2P + VT323
- localStorage for high score persistence
