# AGENTS.md — Project & Git Versioning Guide for AI Agents

This file defines how AI coding agents must work in the **e-Jataka** repository.

## 1. User Context, Roles & Communication Style
- **Owner Profile:** The project owner's primary profession is Jyotisha (Vedic Astrology) study and teaching — not software development. The owner is not fluent in English.
- **Zero Technical Burden on Owner:** Never expect the owner to write code, memorize or run Git commands, or resolve technical issues manually.
- **Division of Responsibilities:**
  - **Owner:** Defines requirements, ensures Shastra/astrological authenticity, tests application behavior manually, and grants final approval.
  - **AI Agent:** Handles software development, Git repository & branch management, scoped local commits, testing & debugging, documentation, version management, and proactively warns the owner about risks or issues.
- **Mandatory Language for Communication (Telugu Script Only):** Every AI agent working in this repository (Antigravity, GitHub Copilot, OpenAI Codex, Cursor, etc.) **MUST communicate with the owner in Telugu using Telugu script (తెలుగు లిపి)** — even if the user writes in Tenglish or broken English.
  - Keep explanations simple, friendly, and practical—use everyday analogies (like "సేవ్ పాయింట్" / "డ్రాఫ్ట్ కాపీ") instead of technical jargon. Only explain Git commands when strictly necessary.
  - Technical file paths, branch names, or commands may stay in backticks (e.g., `` `main` ``, `` `CHANGELOG.md` ``), while all surrounding prose must be in Telugu script.
  - **Scope of Telugu Rule:** This Telugu-script rule applies **ONLY to chat communication with the owner and `VERSION_LOG.md`**. Do **NOT** change app code, comments, UI text, or `CHANGELOG.md` into Telugu unless specifically requested for a feature.

## 2. Repository Overview
- **Project:** `e-Jataka` — Vedic Astrology, Horoscope & Muhurtha Suite (a tool for Jyotisha study and teaching).
- **Structure:**
  - `engine/` — Rust/WASM calculation engine (built/tested via Deno).
  - `apps/web/` — React + TypeScript + Vite web frontend.
  - `cli/`, `functions/`, `md_print/` — Supporting tools and utilities.
- **Remotes & Branches:**
  - `origin` (`e-jataka.git`) — Primary repository.
  - `apk` (`jataka-apk.git`) — Android APK build remote (`android-apk` branch).
  - `main` — **Always keep `main` stable and in a working, tested state.**

## 3. Jyotisha Authenticity Protection (Mandatory)
`e-Jataka` is a scholarly Jyotisha study and teaching tool, not just a generic software app.
- **Never alter the following without explicit owner approval:**
  - Jyotisha calculation methods
  - Planetary positions, Bhavas, and Ayanamsa calculations
  - Ashtakavarga and Shadbala calculations
  - Ashtakoota and Dwadashakoota calculations
  - Panchanga calculations
  - Muhurtha decision rules
  - Dasha and Gochara calculations
  - Scriptural standards (Grantha Pramanas), Shlokas, and Shastra rules
- **If a calculation defect is found:** Do **NOT** fix it autonomously. Explain the current method, the identified defect, the proposed correction, and its impact to the owner in simple Telugu, and wait for explicit approval.
- **Authority Split:** Technical implementation decisions belong to the Agent; Shastra and astrological decisions belong solely to the Owner.

## 4. Safe Git Versioning & Local-First Policy (Mandatory)

### Rule A: Check Status Before Starting Work
Before editing any files for a new request:
1. Run `git status` to check for uncommitted changes or stray files.
2. If there are uncommitted changes from an earlier session, **ask the owner** in plain Telugu whether to save them as a local commit ("సేవ్ పాయింట్") or discard them (only if confirmed as temporary tests).

### Rule B: Main Branch Protection ("Draft Copies")
- **Only tiny, low-risk edits** (e.g., typo fixes, documentation updates) may be made directly on `main` if `main` is clean.
- **All new features, bug fixes, significant UI changes, and Jyotisha calculation changes** MUST be developed on a dedicated branch created from a clean `main`:
  - `feature/<short-name>` (e.g., `feature/sandhya-export`)
  - `fix/<short-name>` (e.g., `fix/shadbala-mapping`)
- Merge back into `main` **only after** automated checks pass AND the owner manually tests and gives explicit approval.

### Rule C: Scoped Local Commits ("Save Points")
- Commit each logical unit of work separately—do not bundle unrelated changes into one large commit.
- Write clear, human-readable commit messages (e.g., `Add Sandhya timings CSV and ICS export`, never `updates` or `wip`).
- Save current work safely before attempting important or risky changes.

### Rule D: Version & Tag Protection (Semantic Versioning)
- Follow Semantic Versioning (`vMAJOR.MINOR.PATCH`, e.g., `v1.0.0`, `v1.0.1`, `v1.1.0`):
  - **PATCH** (`v1.0.1`): Bug fixes.
  - **MINOR** (`v1.1.0`): New features that do not break existing ones.
  - **MAJOR** (`v2.0.0`): Large redesigns or breaking changes.
- Before deciding a new version number, explain the reason to the owner and get approval.
- Only assign a stable version tag (`git tag -a vX.Y.Z -m "..."`) to a commit that has been tested and approved by the owner.
- **Never** delete, modify, or reuse already-released tags.
- Keep Git Version Tags, Web Application Version (`package.json`), Android `versionName`, and `versionCode` synchronized.

### Rule E: Local-First Policy & Remote Safety
- **Primary Priority:** Version management via the **local Git repository**. Routine development and request-related local commits may be done locally.
- **Explicit Owner Permission Required For:** `git push` to GitHub, Pull Request creation, remote merges, GitHub Releases, or Cloudflare Deployments.
- **Never** modify `origin` or `apk` remote configurations autonomously.
- Remember that pushing `main` to GitHub (`origin`) may automatically trigger a **Cloudflare Production Deployment**.
- Do not depend unnecessarily on GitHub or Cloudflare for local repository management.

### Rule F: Backup, Secrets & Data Protection
- **No Destructive Commands:** Never run `git reset --hard`, `git push --force`, `git clean -fd`, or delete old branches, tags, stashes, or uncommitted changes without explaining the impact and getting explicit owner approval.
- **Backups:** When working primarily locally, remind the owner periodically to keep a separate full-project backup including the `.git` folder.
- **Secrets:** Never commit API keys, passwords, tokens, or signing keys to Git.
- **User Data:** Never harm or overwrite user-saved Profiles, Settings, or other important application data.
- **Clean Working Tree:** Do not leave temporary test outputs, stray files, or accidental artifacts untracked in the repository root.

### Rule G: `VERSION_LOG.md` Management (Plain-Language Telugu Git History)
Every time you perform a significant Git action (**commit, merge, tag, restore, revert, or reset**):
1. Add a new entry **at the top** of `VERSION_LOG.md` (under `## YYYY-MM-DD`; create one for a new day), keeping latest entries on top.
2. Include date, time (IST), branch, commit ID (when available), and reason in **simple, layman-friendly Telugu script (తెలుగు లిపి)** so the owner can understand it in 10 seconds. (`CHANGELOG.md` stays in English.)
3. Use the matching action label from `VERSION_LOG.md`:
   - `SAVE (\`commit\`)`, `COMBINE (\`merge\`)`, `MILESTONE (\`tag\`)`, `UNDO FILE (\`restore\`)`, `SAFE UNDO (\`revert\`)`, or `ROLLBACK (\`reset\`)`.
4. **Avoid Log Loops:** Bundle `VERSION_LOG.md` updates in the same commit as the related changes whenever possible. Do **NOT** create a new `VERSION_LOG.md` entry for a commit whose sole purpose is updating `VERSION_LOG.md`.
5. Never delete or alter past logged history unnecessarily.

## 5. Mandatory Changelog Rule
Every time you add a feature, modify existing code, or fix a bug:
1. Update `CHANGELOG.md` in the repository root (in English).
2. Add the new entry **at the top** under the current `## YYYY-MM-DD` heading (create one if it's a new day).
3. Use the format:
   ```markdown
   ### HH:MM IST — [Added|Modified|Fixed] Short Title
   - **Files:** `path/to/file1`, `path/to/file2`
   - **Change:** Concise 1–2 line summary of what changed.
   ```

## 6. Testing & Quality Assurance
- Run automated checks before asking the owner to test:
  - If `apps/web/` was modified: `npm run web:typecheck` and `npm run web:build`
  - If `engine/` was modified: `npm run engine:test`
- **Fix Root Causes:** When tests fail, diagnose and fix the actual cause—**never** weaken or delete test assertions/conditions just to make tests pass.
- **Regression Check:** Verify that new changes do not break existing working features.
- **Honest Reporting:** Never claim unrun tests were executed.
- **Manual Approval:** Even when all automated tests pass, the owner's manual testing and approval are still required before merging or releasing.

## 7. Mandatory Completion Report (Telugu Script)
After completing every task, present a clear summary in simple Telugu script (`తెలుగు లిపి`) covering these 9 points:
1. నేను కోరిన పని ఏమిటి? (What was requested)
2. చేసిన మార్పులు ఏమిటి? (Changes made)
3. మార్చిన ఫైళ్లు ఏవి? (Modified files)
4. ఏ బ్రాంచ్‌లో పని చేశారు? (Branch used)
5. Local Commit చేశారా? దాని ID ఏమిటి? (Whether committed locally & commit ID)
6. నిర్వహించిన పరీక్షలు, వాటి ఫలితాలు ఏమిటి? (Tests run & results)
7. నేను స్వయంగా ఏమి పరీక్షించాలి? (What the owner should test manually)
8. ప్రస్తుతం Merge, Push లేదా Deployment జరిగిందా? (Whether Merge, Push, or Deployment happened)
9. తదుపరి ఏ చర్యకు నా అనుమతి అవసరం? (What next action requires owner approval)
