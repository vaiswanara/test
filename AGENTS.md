# AGENTS.md — Project & Git Versioning Guide for AI Agents

This file defines how AI coding agents must work in the **e-Jataka** repository.

## 1. User Context & Communication Style
- **Owner Profile:** The project owner is a non-coder who designs features, provides domain requirements (Jyotisha / Panchanga), and tests the application.
- **Zero Git Burden on User:** Never expect the user to memorize or run complex Git commands. The AI agent is responsible for executing all Git operations safely and explaining what was done in simple, non-technical terms.
- **Language:** Match the user's language/style (English, Telugu, or Tenglish) when explaining things. Keep explanations simple and practical—use everyday analogies (like "save points" or "draft copies") instead of Git jargon.

## 2. Repository Overview
- **Project:** `e-Jataka` — Vedic Astrology, Horoscope & Muhurtha Suite.
- **Structure:**
  - `engine/` — Rust/WASM calculation engine (built/tested via Deno).
  - `apps/web/` — React + TypeScript + Vite web frontend.
  - `cli/`, `functions/`, `md_print/` — Supporting tools and utilities.
- **Remotes & Branches:**
  - `origin` (`e-jataka.git`) — Primary repository.
  - `apk` (`jataka-apk.git`) — Android APK build remote (`android-apk` branch).
  - `main` — **Always keep `main` in a working, tested state.**

## 3. Safe Git Versioning Workflow (Mandatory)

### Rule A: Check Status Before Starting Work
Before editing any files for a new request:
1. Run `git status` to check for uncommitted changes or stray files.
2. If there are uncommitted changes from an earlier session, **ask the user** in plain words whether to:
   - Save them as a commit ("Save Point"), or
   - Discard them (only if the user confirms they were temporary tests).

### Rule B: Protect `main` with Feature Branches ("Draft Copies")
- **For any new feature, multi-file change, or risky refactor:**
  1. Ensure `main` is clean.
  2. Create a new branch from `main` using a clear name:
     - `feature/<short-name>` (for new features, e.g. `feature/sandhya-export`)
     - `fix/<short-name>` (for bug fixes, e.g. `fix/shadbala-mapping`)
  3. Make all edits and commits on that branch.
  4. Merge back into `main` **only after** automated checks pass and the user confirms their manual testing looks good.
- **For tiny, low-risk edits** (e.g., typo fix, doc update, single-line tweak): committing directly on `main` is okay if `main` is clean.

### Rule C: Clear Commits ("Save Points")
- Commit each logical unit of work separately—do not bundle unrelated changes into one huge commit.
- Write clear, human-readable commit messages:
  - Good: `Add Sandhya timings CSV and ICS export`
  - Bad: `updates`, `fix stuff`, `wip`

### Rule D: Version Tags ("Milestones")
- Use Semantic Versioning tags (`vMAJOR.MINOR.PATCH`, e.g., `v1.0.0`, `v1.1.0`, `v1.1.1`) when the user approves a release or milestone:
  - **PATCH** (`v1.0.1`): Bug fixes.
  - **MINOR** (`v1.1.0`): New features that don't break existing ones.
  - **MAJOR** (`v2.0.0`): Big redesigns or breaking changes.
- Create annotated tags: `git tag -a v1.x.x -m "Short milestone description"`.

### Rule E: Never Run Destructive Commands Silently
- **Never** run `git reset --hard`, `git push --force`, `git clean -fd`, or delete an unmerged branch without explicitly explaining the impact and getting the user's "yes" first.
- **Never** push to `origin` or `apk` unless the user asks to push/backup/sync to GitHub, or confirms after testing.

### Rule F: Keep Working Tree Clean
- Do not leave temporary test outputs, stray files, or accidental artifacts untracked in the repository root.

### Rule G: Mandatory `VERSION_LOG.md` Entry (Plain-Language Git History)
Every time you perform a **commit, merge, tag, restore, revert, or reset**:
1. Add a new entry **at the top** of `VERSION_LOG.md` (under the current `## YYYY-MM-DD` heading; create one if it's a new day).
2. Write the explanation in **simple, layman-friendly words** (avoid technical jargon; explain *what happened and why* so a non-coder can understand it in 10 seconds).
3. Use the matching action label from `VERSION_LOG.md`:
   - `SAVE (\`commit\`)`, `COMBINE (\`merge\`)`, `MILESTONE (\`tag\`)`, `UNDO FILE (\`restore\`)`, `SAFE UNDO (\`revert\`)`, or `ROLLBACK (\`reset\`)`.
4. For `commit` and `merge`, include the `VERSION_LOG.md` update in the commit (or commit it right after for `tag`/`restore`/`reset` so the log is never lost).

## 4. Mandatory Changelog Rule
Every time you add a feature, modify existing code, or fix a bug:
1. Update `CHANGELOG.md` in the repository root.
2. Add the new entry **at the top** under the current `## YYYY-MM-DD` heading (create one if it's a new day).
3. Use the format:
   ```markdown
   ### HH:MM IST — [Added|Modified|Fixed] Short Title
   - **Files:** `path/to/file1`, `path/to/file2`
   - **Change:** Concise 1–2 line summary of what changed.
   ```

## 5. Verification Before Asking User to Test
Before telling the user a change is ready to test:
- If `apps/web/` was modified, run:
  - `npm run web:typecheck`
  - `npm run web:build`
- If `engine/` was modified, run:
  - `npm run engine:test`
- Report clearly what passed and what the user should test in the UI.
