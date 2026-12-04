# BTC 15-Min Fair Value (desktop app)

## Just want to use it?
Download the file for your computer from the Releases page of this repository and double-click it.
Nothing else to install, and no command prompt opens.

- Windows: `BTC-Fair-Value-<version>-win-x64.exe` (a single portable file, no installer)
- Mac: the `.dmg`
- Linux: the `.AppImage`

The app is unsigned, so Windows SmartScreen ("More info", then "Run anyway") or Mac Gatekeeper
(right-click, Open) may warn you the first time. That is expected for a personal app.
The Windows file unpacks itself each time it starts, so allow a few seconds for the window to appear.

## Building the standalone app
Requires Node.js 22 or newer.

On Windows, double-click `build.bat`. It installs the build tools and puts the finished `.exe` in the
`dist` folder. Run it again after any change to rebuild.

Or from a terminal:

    npm ci
    npm run dist:win     # portable .exe (also builds from Linux or Mac if Wine is installed)
    npm run dist:mac     # .dmg (Mac only)
    npm run dist:linux   # .AppImage

The result appears in the `dist` folder.

GitHub Actions builds all three on every pull request (download them from the run's Artifacts),
and pushing a tag such as `v1.0.0` attaches them to a GitHub release.

## Running from source
`npm install` once, then `npm start`. The `start-windows.bat` and `start-mac.command` scripts do the
same thing by double-click, but they open a terminal window and need Node.js installed.

## Your data
The log is stored inside the app. Still use Export log (CSV) regularly as a backup, and Import log to restore it.

## Troubleshooting
Press F12 to open developer tools and look at the Console tab for errors.
