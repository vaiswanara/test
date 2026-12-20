# Version & Git Activity Log (`VERSION_LOG.md`)

> This file tracks all **Save Points, Draft Merges, Milestones, and Undo actions** in plain, everyday language so anyone can understand what happened and why — **latest entries are always at the top**.

### Quick Guide to Actions
- **SAVE (`commit`)**: Saved a new checkpoint of working changes.
- **COMBINE (`merge`)**: Brought a tested draft copy (`feature/...` or `fix/...`) into `main`.
- **MILESTONE (`tag`)**: Marked a tested, stable point with a version number (like `v1.0.0`).
- **UNDO FILE (`restore`)**: Discarded unsaved edits in specific file(s) back to the last Save Point.
- **SAFE UNDO (`revert`)**: Created a new Save Point that cleanly cancels an earlier Save Point without erasing history.
- **ROLLBACK (`reset`)**: Moved the project back to an older Save Point (used only with owner approval).

---

## 2026-12-20

### 08:46 IST — SAVE (`commit`): `Add VERSION_LOG.md plain-language Git activity log`
- **Branch / ID:** `main`
- **What happened & Why:** Created `VERSION_LOG.md` so every Save Point, Merge, Milestone, and Undo action is recorded in simple, easy-to-read words, and updated `AGENTS.md` so AI agents always log these actions automatically.

### 08:41 IST — MILESTONE (`tag`): `v1.0.0`
- **Branch / ID:** `main` (`ecf6e24`)
- **What happened & Why:** Removed the old `v4.0` tag and started clean versioning from `v1.0.0`. Pushed `main` and `v1.0.0` to GitHub (`origin`) as a fresh, clean backup.

### 08:38 IST — SAVE (`commit`): `Add AGENTS.md Git versioning guide and clean up stray files`
- **Branch / ID:** `main` (`ecf6e24`)
- **What happened & Why:** Added `AGENTS.md` (rules for AI agents to manage Git safely), updated `CHANGELOG.md`, removed the accidental `44d9a4b` text file and old deleted PDF entry so the project folder is 100% clean.
