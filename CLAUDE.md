# Handoff from claude.ai Project "Japanese Language Learning (JLL)"

Written Dec 16, 2026. Paste this into CLAUDE.md at the root of the kotoba-cho repo, or into a new Claude Code session.

## Who I am

I'm Pete. I'm learning Japanese. I finished Genki 1 and I'm on Genki 2 (from Lesson 13). I know fewer than 10 kanji.

- Always put the hiragana reading after kanji, like 毎日(まいにち).
- Correct my Japanese directly and explain the grammar point briefly. Keep examples at Genki level.
- Write in plain language: short sentences, no em dashes, direct tone.

## My two coding projects

1. **Kotoba-chō (言葉帳)**: my Japanese notebook web app. This is the main one.
2. **Kotoba-chō Launcher**: my Android home screen app for my Lenovo Yoga Tab. Separate folder, see the end of this file.

## Kotoba-chō in one minute

| Piece | Where | Job |
|---|---|---|
| `index.html` (whole app, about 720 KB) | GitHub repo `shamasha-spec/kotoba-cho`, GitHub Pages: https://shamasha-spec.github.io/kotoba-cho/ | Front end |
| `sw.js`, `manifest.webmanifest`, icons | Same repo | Offline copy, install, icons |
| `Code.gs` | Google Apps Script project "Kotoba-chō API", deployed as a web app | Sign-in, reads and writes the sheet, calls Claude with my API key |
| Google Sheet "Japanese Language Learning" | Google Drive | Vocab Bank, Journal, Grammar, App Data, learner tabs |
| AI | Anthropic API, `claude-haiku-5-5`, key in Apps Script properties | Auto-fill, sentence checks, furigana, Transmute, Library word reading |

- The main script in index.html is one big `(function(){ "use strict"; … })();` block. Nothing is global.
- index.html is large. Search it in parts. Don't read it whole.
- Code.gs is not in the repo. Ask me for my current copy.
- The claude.ai artifact copy is a frozen backup. Never update or recreate it.

Full details (sheet columns, App Data keys, accounts, features, rules, troubleshooting) are in `docs/kotoba-cho-setup-guide.md`. Read the section you need before changing something.

## Rules for changes (important)

- The GitHub app is the only version I maintain.
- Make the smallest change needed, as targeted edits inside existing files. Don't rewrite files that don't need changes.
- Keep my data, sheet columns, App Data tab, sign-in, accounts, AI calls, styling and progress intact.
- **Ask first** before changing sheet columns, App Data, Code.gs or the Apps Script deployment. Explain the plan first for bigger changes.
- Never put keys, tokens or passwords in index.html. They live in Apps Script properties and my Google Keep only.
- For big or visual features: mockups or a list of questions first, then small steps I can test.
- Visual style: flat 2D, matching the existing seals and banners. No 3D or glossy. Motion uses `cubic-bezier(.22,.9,.24,1)`, about .45s.
- Test before handing over. A headless browser (Playwright) with the Apps Script calls faked works well (see setup guide section 10).
- After a change: say which file changed and where it goes (index.html to GitHub, Code.gs to Apps Script), summarise what changed, and list what to test.
- Don't commit or push unless I say so.
- If I edit a file myself, I'll tell you first.

## Code.gs deploy reminder

Paste, Ctrl + S, then **Deploy → Manage deployments → pencil → Version: New version → Deploy**. Never "New deployment" (that changes the URL, which is built into index.html).

## Accounts

- `shamasha`: me, owner, everything.
- `pitter_ht`: Pitter, learner (Home, Words, Review; Auto-fill AI only). I want him to read the 多読 collections in the Library, labelled "Tadoku".
- `ara_n3`: Ara, learner, Home is her JLPT N3 reviewer.
- `demo_jp`: demo, own Demo tabs, AI off.

Kotoba-chō is my personal notebook first. My features come before learner features.

## Recent decisions (Dec 2026)

Check the repo to see which of these are already built.

- アンちゃん chat removed (done Dec 2). Old chat entries in the Journal stay.
- Desktop Home option 3, Genki II grammar L13 to 23 built in, faster start with saved copy, Library reader redesign (done Dec 2).
- Journal tab hidden; the Journal is reached as the first book on the Library shelf (layout A), standing upright.
- Grammar tab merged into Review with a clear Words / Grammar switch (option 7). Rank and XP bars kept. Clean, little scrolling.
- Word review: swipeable deck carousel with Start on each card (arrows on desktop; the swipe must not switch tabs).
- Review › Grammar: interactive verb charts (て, ない, た, potential) in the green to pink tile style, and a 数え方 Counters card (first chart: 頻度 Frequency, Genki L13).
- I add grammar forms only once I start studying them (volitional left out for now).
- Graded stories removed from the app.
- Laptop and tablet landscape: one top bar, logo and Kotoba-chō on the left.
- Library: collections look clearly different from single uploads. Halfway look: app colours, shelves with some depth.
- Not done yet (needs Code.gs, ask first): one batched script action returning Vocab, Journal, Grammar and App Data together.
- API key expires 30 January 2027. Renew by replacing `ANTHROPIC_KEY` in Script properties.

## Kotoba-chō Launcher (separate project)

- Folder: `C:\Users\peteg\AndroidStudioProjects\KotobaChoLauncher`. Package `com.pete.kotobacholauncher`, Jetpack Compose.
- Files: `MainActivity.kt` (almost all UI, about 4,000 lines), `KotobaApi.kt` (sign-in, sheet reads, word of the day, reading position).
- Git branch `master`. I make the commits myself. No GitHub backup yet.
- Release build signs with the debug key. Code shrinking (R8) must stay OFF. It crashed the app.
- Explain Gradle changes before doing them.
- Details: `docs/launcher-handoff-2026-12-02.md`. Give this folder its own CLAUDE.md with this section.
- Planned: Kotoba-chō screen saver (窓 Window and 縦書き Tategaki styles), one unified settings window, smoother app drawer swipe, Pixel-style folder cards in the drawer.

## Docs to copy from the claude.ai Project into `docs/`

- `kotoba-cho-setup-guide.md` (must have)
- `claude/launcher-handoff-2026-12-02.md` (for the launcher)
- Optional: `claude/library-book-view-2026-11-11.md`, `claude/charts-2026-12-08.md`, `claude/soumatome-n3-kanji-2026-11-22.md`
