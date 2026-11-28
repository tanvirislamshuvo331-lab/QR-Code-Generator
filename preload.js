const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('qrApp', {
  generate: (text) => ipcRenderer.invoke('make-qr', text)
});
