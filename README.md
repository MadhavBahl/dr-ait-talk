# The Last Generation to Copy-Paste Code
**Dr. AIT 2026 — Madhav Bahl · the one-hour cut**

A 73-slide HTML presentation. No build step, no dependencies, no network needed.
This is the one-hour version of the 3-hour HackGrid'26 (VIT) talk: the buzzword
decoder is cut to 11 terms, the 16 timeless rules are gone, and the placement
act is rebuilt on data from October–November 2026.

---

## Before you present — checklist

1. **Question board.** `meta.questionBoardUrl` and `assets/img/qr-menti.png`
   are still the VIT Menti board. Make a fresh board, then regenerate the QR:
   ```bash
   ./tools/qr.sh "https://your-question-board" "https://your-links"
   ```
2. **Homework link.** Slide 41 shows `meta.homeworkUrl`
   (`madhavbahl.github.io/dr-ait-talk/homework.html`). It works once GitHub
   Pages is turned on for the `MadhavBahl/dr-ait-talk` repo
   (Settings → Pages → deploy from the `master` branch, root folder).
3. **Song vote answer.** Slide 42's notes say "WRITE THE ANSWER HERE".
4. **Re-check Act 3 if the talk is much later than December 2026.** Every number
   has its source on the slide or in the notes (and in the table below).

---

## Run it

```bash
open index.html
```

Double-click works too. Fonts, images and QR codes are bundled locally, so it
runs on venue wifi — or no wifi at all.

### While editing

```bash
./tools/serve.py          # or: python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/index.html>. Served this way the deck
**auto-reloads** whenever you save `slides.js`, `render.js`, `deck.js`,
`deck.css` or `index.html`.

**Before you present:** press <kbd>F</kbd> for fullscreen, then <kbd>P</kbd> to
open the presenter window and drag it to your laptop screen.

---

## The hour

| Act | | Slides | Budget |
|---|---|---|---|
| 0 | A story of two boys (+ agenda) | 1–15 | ~6 min |
| 1 | My journey: VIT till now | 16–24 | ~3 min |
| 2 | The AI buzzword decoder — 11 terms, 3 tiers | 25–42 | ~10 min |
| 3 | The placement scene in the AI era | 43–56 | ~13 min |
| 4 | The IT industry in the AI world | 57–62 | ~4 min |
| 5 | How to grow in the AI era (incl. a 3-minute build) | 63–71 | ~10 min |
| 6 | Close + AMA | 72–73 | the rest |

The timer target defaults to 60 minutes (<kbd>[</kbd> <kbd>]</kbd> adjust it).

### What changed from the VIT version
- **Act 2** keeps AI, ML, the dabba family tree (which now also carries deep
  learning and GenAI), the AGI ladder, LLM, prompts, hallucination, RAG, agents,
  MCP and vibe coding. The other **21 terms moved to `homework.html`**, grouped,
  with notes rewritten for a reader. The Behance "Human or AI?" vote (needed
  wifi) is gone; the song vote stays as the optional bridge into Act 3.
- **Act 3** is rebuilt on 2026 data, with two new layouts: a then-vs-now
  comparison (`compare`) and a growth bar chart (`bars`). The old claims that
  could not be traced to a source (the Wipro "~0 freshers" quarter, "60% of TCS
  hires AI-skilled") are gone, and "international / remote is growing fastest"
  was reversed — the 2026 data says remote openings fell 23%.
- **Act 4** gains a "follow the money" slide (AI revenue at Infosys and TCS).
- **The 16 timeless rules act is removed**, including the hinge slide. Its
  layouts (`rule`, `hook`, `verse`, `creed`, `quote-slot`) are still in
  `render.js` / `deck.css` if you want it back for a longer slot.
- **Act 5** adds two slides from the original outline that were never built:
  "build ONE thing with AI" (each box calls back to an Act 2 term) and
  "Ship one tiny thing by Monday". The CGPA line is now "Your CGPA gets you
  shortlisted. A shipped project gets you picked." — some recruiters still
  filter hard on CGPA, so the old "beats a 9 CGPA" overstated it.

---

## Act 3 sources (checked 30 Nov 2026)

| Slide | Claim | Source |
|---|---|---|
| 46 | Entry-level tech openings −44% YoY, June 2026 (28-month low) | Xpheno, via Business Today, 8 Jun 2026 |
| 46 | Top-5 IT firms net −~7,000 in FY26; TCS cut ~12,000 roles | Business Standard, 23 Apr 2026; NewsFirst Prime, 25 Apr 2026 |
| 46 | US developers aged 22–25: employment down nearly 20% since 2024 | Stanford AI Index 2026 (HAI, 13 Apr 2026) |
| 47 | KCG 80% → 66% placed so far; RGIT Kottayam 70–80 → 30–40 IT offers; Sahyadri quote | The Economic Times, 28–29 Nov 2026 |
| 48 | Top-5 net hiring Apr–Sep 2026: 24,398 vs 2,689 | Moneycontrol, via Free Press Journal, 26 Oct 2026 |
| 48 | TCS ~24,000 freshers in H1 FY27; Infosys 20,000 target | TCS Q2 FY27 (People Matters, 9 Oct 2026); Infosys Q2 FY27 |
| 48, 49 | 1.23 lakh open tech roles (18-month high); ~15,000 entry-level | Xpheno, via India Today, Oct 2026 |
| 49 | Oct 2026 YoY: AI/ML +32%, GCC +18%, freshers +15%, IT +5%, SWE & QA +1% | Naukri JobSpeak, via Storyboard18, 3 Nov 2026 |
| 50, 52 | "…which freshers get hired" quote (50); IT fresher-hiring intent 81% → 76% (52, notes) | TeamLease EdTech Career Outlook HY2 2026 (The Hans India, 12 Aug 2026) |
| 51 | ~65% of new GCC fresher roles need AI skills | Adecco India, via The Economic Times, Nov 2026 |
| 51 | AI questions in IIT placement tests; Big Tech roles down | Careers360, 27 Nov 2026 |
| 52 | TCS Ninja / Digital / Prime pay bands | TCS NQT tracks as widely reported for 2026 (approximate) |
| 53 | ~2,100 GCCs; 2.28 lakh GCC hires H1 2026; 64% need AI/data skills | foundit, via Business Today, 1 Jul 2026 |
| 53 | Industry still added ~1.35 lakh jobs in FY26 | NASSCOM Strategic Review, Feb 2026 |
| 59 | Infosys AI revenue +29% QoQ (10.5% of revenue), FY27 guidance 1–2%; TCS AI $3.1B | Infosys and TCS Q2 FY27 results, Oct 2026 |

---

## Keyboard

Press <kbd>?</kbd> any time for this list on screen.

| | |
|---|---|
| <kbd>→</kbd> <kbd>space</kbd> | Next beat, then next slide |
| <kbd>←</kbd> | Back |
| <kbd>0</kbd>–<kbd>6</kbd> | Jump to act |
| <kbd>N</kbd> | Skip to the next buzzword tier (Act 2, tiers 2–3) |
| <kbd>O</kbd> | Overview grid — click any slide to jump |
| <kbd>P</kbd> | Presenter window (second screen) |
| <kbd>S</kbd> | Speaker-notes strip along the bottom |
| <kbd>F</kbd> | Fullscreen |
| <kbd>.</kbd> | Blackout — kills the screen while you answer a question |
| <kbd>C</kbd> | Clean mode — hides the progress bar and HUD |
| <kbd>T</kbd> / <kbd>R</kbd> | Start-stop / reset the talk timer |
| <kbd>[</kbd> <kbd>]</kbd> | Target length −/+ 5 min (default 60) |
| <kbd>X</kbd> | **Trim mode** — drops the 3 optional slides |
| <kbd>Q</kbd> | Full-screen question-board QR |
| <kbd>B</kbd> | AI Buzzword Bingo card |
| <kbd>esc</kbd> | Close anything |

Clicking the slide also advances it, and swipe works on a touchscreen.

### Trim mode
<kbd>X</kbd> skips the slides flagged `cut: true`: the second "parents think"
meme, MCP, and the song vote. 73 → 70 slides, about two minutes back. Toggle it
live — your position is preserved.

---

## Editing content

**Everything you say lives in [`js/slides.js`](js/slides.js).** One object per
slide, in order. Change the text, reorder, delete, duplicate — the deck rebuilds
itself.

- `notes` — speaker notes (presenter view). On homework terms, they are the
  reader's "why it matters" line instead.
- `meme` — a meme suggestion, shown in presenter view only.
- `beats: [...]` — items revealed one arrow-press at a time.
- `cut: true` — droppable by trim mode.
- `inHomework: true` — renders on `homework.html`, never in the deck.
  `hwGroup` starts a section there; `short` is the name on slide 41's list.
- `stats[].tone` — `good` / `bad` / `gold` / `muted` colours one number.

`type` picks the layout — the functions in [`js/render.js`](js/render.js).
To restyle one, edit its section in [`css/deck.css`](css/deck.css).

---

## Files

```
index.html          the deck
presenter.html      second-screen view: notes, next slide, timer, pace
homework.html       the 21 skipped buzzwords, as a scrollable page
print.html          every slide on its own 1280x720 page — print to PDF from Chrome
js/slides.js        ← all your content, this is the one you edit
js/render.js        one function per slide layout
js/deck.js          navigation, beats, overlays, timer, presenter sync
css/deck.css        design tokens + every layout
assets/             photos, GIFs, the song, fonts, QR codes
tools/              QR generator, dev server, image + PDF helpers
talk-outline.md     the original 3-hour HackGrid'26 outline (historical)
HackGrid26-Talk.pdf the VIT deck's PDF export — not this talk
```

---

## Notes

- **Fixed 1280×720 stage**, scaled to fit any screen. What you see at your desk
  is exactly what hits the projector. Every slide is verified not to overflow.
- **Your position is remembered** in `localStorage` (key `ait26.pos`) and
  mirrored to the URL hash, so a refresh mid-talk puts you back where you were.
  The key is deliberately different from the VIT copy's — decks opened from
  disk share storage, so a shared key would reopen this talk at the wrong slide.
- **Presenter sync** uses `BroadcastChannel('ait26')`. If the deck is on
  `http://localhost`, the presenter window must be too.
- **Act 0 shows no photo of today's face until slide 12.** That protects the
  reveal. Don't add a face to slides 3–11.
