# AS91934 Natural Processes Learning App

GitHub-ready browser app for NCEA Level 1 Geography AS91934.

## Current features
- Tectonic processes modules
- Glacial processes modules
- Linked-process section
- Exam preparation
- Tectonic simulator
- Abrasion and plucking simulator
- Checkpoint quizzes
- Final mixed quiz
- Saved notes
- Saved written response
- Lesson completion
- Quiz scores
- Continue where I left off
- Revision targets based on low quiz scores

## Progress storage
This version uses browser `localStorage`.

That means progress persists on the same browser/device.

It does not yet sync between devices and there is no central teacher dashboard.

The code has been split into separate files so a cloud storage layer can be added later without rebuilding the teaching content.

## GitHub Pages deployment
1. Create a public GitHub repository.
2. Upload all files from this folder.
3. Keep `index.html` in the repository root.
4. Go to **Settings → Pages**.
5. Choose **Deploy from a branch**.
6. Select `main` and `/ (root)`.
7. Save.

The app will appear at:
`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

## File structure
- `index.html` — app shell
- `styles.css` — design
- `content.js` — teaching content and quizzes
- `app.js` — navigation, progress, notes, quizzes and simulators
- `README.md` — instructions

## Next upgrade
The local storage layer can later be replaced or supplemented with:
- Google sign-in
- Firebase / Firestore
- another backend
- school-hosted database

The course content does not need to be rebuilt.
