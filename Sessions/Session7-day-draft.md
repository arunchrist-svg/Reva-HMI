# Session 7 · Ship It — Day after the recap (0:30–6:00) · DRAFT

Recap (0:00–0:30) is approved: see Session7-recap-draft.md.
Rule for the day: **No BUILD, no finish.** Teams are the existing groups. Each team finishes its own project.

| Time | Block | Output |
|---|---|---|
| 0:30–2:00 | Pixel-perfect polish | Frozen Figma file |
| 2:00–2:20 | Setup | A live "hello" URL |
| 2:20–5:00 | Vibe-code build loop | Working happy path |
| 5:00–5:30 | Fidelity pass and deploy | Final URL submitted |
| 5:30–6:00 | Launch showcase | Peer scores, close |

---

## Block 1 · Pixel-perfect polish (0:30–2:00)

### 0:30–0:40 · What "pixel-perfect" means (10 min)
One before/after of a real screen. Pixel-perfect = nothing on the screen is an accident. Every value is on a grid, a scale or a rule, and the next person can build it without guessing.

### 0:40–1:10 · The audit (30 min) — 10 checks, run on your own frames
Each check names its rule from the ten rules. Mark each ✓ or ✕ for every screen.

| # | Check | Pass when | Rule |
|---|---|---|---|
| 1 | Grid | All spacing is a multiple of 8 (4 for small gaps) | Consistency |
| 2 | Type | Max 3 sizes, 2 weights, one font | Hierarchy |
| 3 | Alignment | Left edges line up; same side padding on every screen (e.g. 24) | Consistency |
| 4 | Proximity | Label sits on its field; gaps between groups bigger than gaps inside | Clarity |
| 5 | Contrast | Text readable at arm's length; body text at least 4.5:1 | Access |
| 6 | Touch | Every tap target is at least 44 px; primary button in the thumb zone | Fit |
| 7 | States | Empty, loading, error, success exist where the user can hit them | Recover |
| 8 | Copy | Real words, no lorem ipsum; one verb on each button | Clarity |
| 9 | Components | Repeated parts are instances; colours and text styles are variables or styles | Consistency |
| 10 | Names | Frames named `01-welcome`; layers named; auto layout on | Handoff |

Output: audit sheet with the three worst fixes marked.

### 1:10–1:40 · Fix sprint (30 min)
Fix the three worst items on every screen. Two people at the keyboard.

### 1:40–1:55 · Peer swap (15 min)
Swap files with another team. Find three flaws, each citing one of the ten rules. Return and fix.

### 1:55–2:00 · Design freeze (5 min)
No design changes after this point. Duplicate the page as `FROZEN`. Anything that needs changing is fixed in code.

---

## Block 2 · Setup (2:00–2:20)

20 minutes, each team on its own laptop.
1. GitHub repo for the team (`team-name-app`), one owner and one collaborator.
2. Vercel linked to the repo, auto-deploy on push.
3. Push one empty page that says the app name. **The first URL is live.**
4. Open it on a phone.

Checkpoint at 2:20: every team shows a live URL on a phone. If a team is stuck, a facilitator fixes the setup so the team doesn't stay behind.

*Option:* provide a starter repo (one HTML page, mobile viewport meta, Vercel-ready) so setup takes 5 minutes.

---

## Block 3 · Vibe-code build loop (2:20–5:00)

### The loop (repeat for each screen in your S6 happy path)
1. **Look.** Open your frozen frame. Name every part (bar, heading, card, button…).
2. **Prompt.** Use the S3 frame, with the screenshot attached and the part names written out.
3. **Compare.** Put the phone next to Figma. List the differences.
4. **Fix round.** Paste only the bad lines. One change per prompt.
5. **Push.** Commit, see it on the live URL.

### Build prompt (screen)
```
Act as a front-end developer building a mobile web app.
Context: [app, user, the one task]. This is screen [n] of [N] in the happy path: [step from my flow].
Task: Build this screen from the attached screenshot.
Parts, top to bottom: [part list with exact copy].
Format: One HTML, CSS and JS file. Mobile first, 390 px wide, centred on desktop.
Constraints: Spacing multiples of 8. Fonts [x]. Colours [hex list]. Tap targets at least 44 px.
Do not add screens, features or copy I did not list.
```

### Wire-up prompt (after 2 screens)
```
Connect the screens so that tapping [button] on screen 1 opens screen 2.
Keep the back button working. Add a short transition. Do not change any layout.
```

### Fix-round prompt
```
Only change this: [the bad lines or the exact difference, e.g. "heading is 24 px, should be 32 px; gap to the card is 16, should be 24"].
Leave everything else as it is.
```

### Stuck kit (printed card)
- Output wrong: paste the exact difference, not "make it nicer".
- Page blank: open the console, paste the error to the AI.
- Everything broke: revert to the last working commit and re-ask in a smaller step.
- AI invented something: add "Do not add anything I did not list."
- Out of time: ship the happy path; cut branches first.
- Code stuck for 20+ minutes: **fallback to Figma Make.** Paste your frozen design brief, publish the Make prototype, and submit that URL. A live link beats an unfinished build.

### Checkpoints
| Time | Checkpoint |
|---|---|
| 3:30 | Two screens match Figma, connected, live |
| 4:30 | Whole happy path clickable on the live URL |
| 5:00 | Stop building |

---

## Block 4 · Fidelity pass and deploy (5:00–5:30)

- **5:00–5:20 Side by side.** Phone next to Figma. Fix the three biggest differences using the audit checks.
- **5:20–5:25 Stranger test.** Hand your phone to someone from another team. They do the task without help. Note where they stall.
- **5:25–5:30 Submit.** Final push, then add the URL to the class sheet / gallery.

---

## Block 5 · Launch showcase (5:30–6:00)

- 5:30–5:50 Each team has 90 seconds: name the user and the task, then someone from the room opens the URL on their phone and does it live. 8 teams × about 2.5 minutes.
- 5:50–5:55 Peer vote on three scores: **Matches the design · The flow works · Polish.**
- 5:55–6:00 Close: what you could not do in September, and now can.

---

## Supporting pieces (after approval)
- Remember sheet (`session-7-remember.html`), Studio sheet with audit, prompts and stuck kit.
- Class home entry, notes section and gallery page.
- Assignment 07: case-study page for your app (problem, research, flow, before/after, live link).

## Decisions (locked)
1. Audit: all 10 checks.
2. Polish split: 10 intro / 30 audit / 30 fix / 15 swap / 5 freeze.
3. Starter repo: provided (one mobile-ready, Vercel-ready HTML page); setup about 5 min, so Block 2 can shrink and the build gains time.
4. Scoring: peer vote only (matches design, flow works, polish).
5. Assignment 07: case-study page (problem, research, flow, before/after, live link).
6. Figma Make is the fallback if code is stuck 20+ minutes.
