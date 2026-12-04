# BTC 15-Min Fair Value (desktop app)

## One-time setup
1. Install Node.js (the LTS version) from https://nodejs.org
2. Unzip this folder somewhere you will keep it.

## Run it
- Windows: double-click `start-windows.bat`
- Mac: double-click `start-mac.command` (first time: right-click, Open, then confirm)
- Or in a terminal inside this folder: `npm install` once, then `npm start`

The first run downloads Electron (about 100 MB), so it takes a minute. After that it opens quickly.

## Make a standalone app you can double-click
In a terminal inside this folder: `npm run dist`
The finished app appears in the `dist` folder (a portable .exe on Windows, a .dmg on Mac).
Build on the same type of computer you want to run it on. The app is unsigned, so Windows SmartScreen or
Mac Gatekeeper may warn you the first time. That is expected for a personal app.

## Your data
The log is stored inside the app. Still use Export log (CSV) regularly as a backup, and Import log to restore it.

## Troubleshooting
Press F12 to open developer tools and look at the Console tab for errors.
