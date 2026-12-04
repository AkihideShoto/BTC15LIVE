const { app, BrowserWindow, session } = require('electron');
const path = require('path');

// Only the price and market-data hosts the page reads from.
const API_HOSTS = [
  'https://api.exchange.coinbase.com/*',
  'https://api.kraken.com/*',
  'https://api.gemini.com/*',
  'https://www.bitstamp.net/*',
  'https://external-api.kalshi.com/*',
  'https://api.elections.kalshi.com/*'
];

function createWindow() {
  // Let the page read those public APIs (a desktop app has no browser CORS restriction to respect).
  session.defaultSession.webRequest.onHeadersReceived({ urls: API_HOSTS }, (details, callback) => {
    const headers = details.responseHeaders || {};
    for (const k of Object.keys(headers)) {
      if (k.toLowerCase() === 'access-control-allow-origin') delete headers[k];
    }
    headers['Access-Control-Allow-Origin'] = ['*'];
    callback({ responseHeaders: headers });
  });

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    backgroundColor: '#1d1e21',
    title: 'BTC 15-Min Fair Value',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
  // F12 opens developer tools if you ever need to see an error.
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F12') win.webContents.toggleDevTools();
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
