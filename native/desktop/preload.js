const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('zwNative', {
  kind: 'desktop',
  platform: process.platform,
  save: json => ipcRenderer.invoke('zw:save', json),
  load: () => ipcRenderer.invoke('zw:load'),
  openDir: () => ipcRenderer.invoke('zw:dir'),
  autostart: on => ipcRenderer.invoke('zw:auto', on),
  notify: (title, body) => ipcRenderer.invoke('zw:notify', title, body)
});
