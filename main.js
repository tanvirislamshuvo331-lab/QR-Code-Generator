const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const QRCode = require('qrcode');


function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 650,
    title: 'QR Code Generator',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}


ipcMain.handle('make-qr', async (_event, text) => {
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Please enter text or a website link.');
  }
  return QRCode.toDataURL(text.trim(), { width: 280, margin: 2 });
});


app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
