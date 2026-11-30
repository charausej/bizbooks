
## Google sign-in and Drive sync (optional)
Data syncs to your own Google Drive in the hidden app-data folder (scope `drive.appdata`); nothing goes to GitHub.
1. In Google Cloud Console create a project and enable the **Google Drive API**.
2. Configure the OAuth consent screen (External) and add your Google account as a test user if the app is in Testing mode.
3. Create credentials → **OAuth client ID → Web application**. Under *Authorized JavaScript origins* add `https://<user>.github.io` (no path, no trailing slash).
4. In the app: More → Google Sync → **Client ID** (paste it) → **Sign In With Google**. Repeat the Client ID + sign-in on each device.
Sync merges by record, so changes made on two devices are combined; the newest edit wins per record.
