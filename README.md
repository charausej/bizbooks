# Biz Books
Offline-first bookkeeping PWA: sales, expenses, utility bills, payroll, SSS / PhilHealth / Pag-IBIG.
Data stays in your browser (localStorage). Use More → Backup to save/move it, or turn on Google Drive sync (below).

## Files (all must be in the repo root)
`index.html`, `sw.js`, `manifest.json`, `icons/` (3 PNGs), `.github/workflows/pages.yml`

## Deploy on GitHub Pages
1. Create a new GitHub repo (free plans need a public repo for Pages) and upload these files, including the hidden `.github` folder.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`; the workflow publishes to `https://<user>.github.io/<repo>/`.

## Install
- PC (Chrome/Edge): install icon in the address bar, or the "Install app" button.
- Android: Chrome menu → Install app. iPhone: Safari → Share → Add to Home Screen.

## Updating
After changing files, bump `C='bizbooks-v6'` in `sw.js` so installed copies refresh.
Replace the PNGs in `icons/` (192, 512, maskable 512) to change the installed app icon.

## Contribution rates
Defaults are editable in More → Settings. Verify against current SSS, PhilHealth and Pag-IBIG circulars. Exact amounts can be typed per employee or per month in Payroll.

## Google sign-in and Drive sync (optional)
Data syncs to your own Google Drive in the hidden app-data folder (scope `drive.appdata`); nothing goes to GitHub.
1. In Google Cloud Console create a project and enable the **Google Drive API**.
2. Configure the OAuth consent screen (External) and add your Google account as a test user if the app is in Testing mode.
3. Create credentials → **OAuth client ID → Web application**. Under *Authorized JavaScript origins* add `https://<user>.github.io` (no path, no trailing slash).
4. In the app: More → Google Sync → **Client ID** (paste it) → **Sign In With Google**. Repeat the Client ID + sign-in on each device.
Sync merges by record, so changes made on two devices are combined; the newest edit wins per record.
