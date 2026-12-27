# Chapter 10 Lab · Tasting Follow-Up Board (Pure Blood + WebAssembly)

Open this branch in Orca by clicking **`+` (Create worktree)** on `orca-practice-notes` and choosing **`origin/lab-10-code`** under **Create From**. Your Chapters 2–7 `main` worktree stays untouched.

## What is inside

- `lab-10/blood/board.blood` — Pure Blood parser, HTML renderer, WebAssembly exports (`board_render_html`, `board_parse_json`), and 3 `blood test` checks (1 passing, 2 intentionally failing on the planted Friday + duplicate bugs).
- `lab-10/app/` — Static preview (`index.html`, `styles.css`, `app.js`, and pre-compiled `tasting-board.wasm`).
- `lab-10/build.sh` — Rebuilds `lab-10/app/tasting-board.wasm` from `lab-10/blood/board.blood`.
- `lab-10/setup.sh` — Copies `.env.example` to untracked `lab-10/.env` and enables `.githooks/pre-commit` (scoped only to `lab-10/`).

## Suggested lab sequence in Orca (`v1.4.323`)

1. Run `bash lab-10/setup.sh` in the worktree terminal. Confirm `lab-10/.env` is ignored in Source Control.
2. Serve `lab-10/app/` locally (e.g. `python3 -m http.server 4110 -d lab-10/app`) and open Preview: notice **Confirmed (3)** shows duplicate Jo cards and a bogus **Sam · Friday** card.
3. Ask an agent to fix the two `FIXME` bugs in `lab-10/blood/board.blood`, run `blood test`, and rebuild with `bash lab-10/build.sh`.
4. Open the **Diff** panel, press `c` on lines you want refined, batch your comments, and click **Send to agent**.
5. Toggle **Create more** in Create Worktree to race two agents on adding an **"Unassigned only"** filter (checking `[data-field="owner"][data-unknown="true"]` or passing `unassignedOnly = true` into Blood Wasm). Keep the cleaner diff and delete the losing worktree.
6. Stage your changes in **Source Control**: if `.githooks/pre-commit` blocks on `FIXME` or `blood test`, click **Fix with AI** rather than bypassing the check.

## What stays local vs. what leaves your machine

- **Stays local:** `lab-10/.env`, unstaged edits, and local worktree folders.
- **Leaves your machine if you push:** Only committed files in the branch you push to your own remote fork (upstream `createsomethingtoday/orca-practice-notes` is read-only).
