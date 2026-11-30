# Biz Books
Offline-first bookkeeping PWA: sales, expenses, utility bills, payroll, SSS / PhilHealth / Pag-IBIG.
Data stays in your browser (localStorage). Use More → Backup to save/move it.

## Deploy on GitHub Pages
1. Create a new GitHub repo (private is fine with a paid plan; free plans need public for Pages) and upload these files.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`; the workflow publishes to `https://<user>.github.io/<repo>/`.

## Install
- PC (Chrome/Edge): install icon in the address bar, or the "Install app" button.
- Android: Chrome menu → Install app. iPhone: Safari → Share → Add to Home Screen.

## Important
- Contribution rates (More → Settings) are editable defaults. Verify against current SSS, PhilHealth and Pag-IBIG circulars before relying on them.
- After editing files, bump `C='bizbooks-v1'` in `sw.js` so installed copies update.
