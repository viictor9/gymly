# gym-log

A tiny personal site to track gym visits, daily productive habits, and freeform notes — styled like a terminal / git log, since it lives on GitHub Pages.

## What's inside

- **Dashboard** (`index.html`) — a GitHub-style contribution heatmap for the last year plus a detailed month calendar. Click a day to log a session; click again to bump the intensity (4 levels); a 5th click clears it. Shows your current streak, sessions this month, and total logged.
- **Checklist** (`checklist.html`) — add any recurring productive habit (reading tech, stretching, meal prep, whatever). Tick which ones you actually did, per day, with prev/next day navigation.
- **Notes** (`notes.html`) — an endless, timestamped notes log. Add, edit, delete.

All data is saved in your browser's `localStorage` — nothing is sent anywhere. That also means:
- It's private to whichever browser/device you use it on.
- Clearing browser data/history will erase it, so use the **export backup** button (bottom of every page) every so often, and **import backup** to restore or move to another browser.

## Hosting it on GitHub Pages

1. Create a new GitHub repository (public or private both work), e.g. `gym-log`.
2. Upload all the files in this folder (`index.html`, `checklist.html`, `notes.html`, `style.css`, `app.js`) to the repo root — either via the GitHub web UI ("Add file → Upload files") or:
   ```
   git init
   git add .
   git commit -m "gym-log site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/gym-log.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a URL like `https://<your-username>.github.io/gym-log/` within a minute or two. Bookmark it (or add it to your phone's home screen) for your daily check-in.

## Using it day to day

- Open the site, click today's cell on the dashboard once you've been to the gym.
- Flip to Checklist and tick off whatever you got done.
- Drop a quick note if anything's worth remembering (a PR, how you felt, what to adjust).

No build step, no dependencies to install — it's plain HTML/CSS/JS, so it'll keep working indefinitely on GitHub Pages for free.

## Installing it as an iOS app

This is now a Progressive Web App (PWA), which is the closest thing to a real iOS app you can get without an Apple developer account and App Store review — no Xcode, no $99/year fee, no app review wait.

1. Deploy it to GitHub Pages as above (must be served over `https://`, which Pages gives you automatically).
2. On your iPhone, open the GitHub Pages URL **in Safari** (this only works from Safari, not Chrome, on iOS).
3. Tap the **Share** icon (square with an arrow) → **Add to Home Screen** → **Add**.
4. An icon named "gym-log" appears on your home screen. Opening it launches full-screen, no browser address bar — it behaves like a native app.
5. It also works **offline** once installed — a service worker caches the app shell, so you can log a session or check your streak with no signal at the gym. It'll sync back up with the latest version next time you have internet.

Notes on how this differs from a "real" native app:
- Your data still lives in that installed app's own local storage — it won't sync with the browser version or with an Android install unless you use export/import backup.
- If you ever delete the home-screen icon, you lose access to whatever wasn't backed up (iOS treats it as its own storage bucket, separate from Safari's).
- There's no App Store listing — you (and only you, from your own home screen) install it this way.
