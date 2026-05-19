# FA Revision Tracker

ACCA Financial Accounting — 14-Day Revision Plan Tracker  
**Exam: 2 June 2026 · 9am · Kaplan London**

## Files

| File | Purpose |
|---|---|
| `dashboard.html` | Main dashboard — countdown, today's tasks, overall progress, phases |
| `plan.html` | Full 14-day plan — tick each session as done |
| `topics.html` | Per-topic tracker — Test, Kit Half, Kit Full, Study Hub |
| `data.js` | Shared data model used by all three files |

## How to use

1. Open all three files in separate browser tabs
2. Tick sessions in `plan.html` or `topics.html`
3. `dashboard.html` updates **live** without refreshing — keep it open as your main view
4. Progress saves automatically in your browser (localStorage)

## Live sync

All three files communicate via **BroadcastChannel** + **localStorage**.  
Tick something in any tab → all other tabs update instantly.

## Week 2 (25–31 May)

Days 7–13 are locked pending rota. Send rota on Friday 22 May.  
An updated `plan.html` with Week 2 unlocked will be provided — replace the file on GitHub.

## GitHub Pages

Enable GitHub Pages in repo Settings → Pages → Source: main branch.  
Your tracker will be live at: `https://[your-username].github.io/fa-revision-tracker/dashboard.html`
