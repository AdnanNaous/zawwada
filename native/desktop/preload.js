const { contextBridge, ipcRenderer } = require('electron');
const on = (ch, cb) => { if (typeof cb !== 'function') return; ipcRenderer.removeAllListeners(ch); ipcRenderer.on(ch, (_e, v) => { try { cb(v); } catch (_) {} }); };
contextBridge.exposeInMainWorld('zwNative', {
  kind: 'desktop',
  ver: 4,
  platform: process.platform,
  mini: location.protocol === 'file:',
  save: json => ipcRenderer.invoke('zw:save', json),
  load: () => ipcRenderer.invoke('zw:load'),
  openDir: () => ipcRenderer.invoke('zw:dir'),
  autostart: on => ipcRenderer.invoke('zw:auto', on),
  notify: (title, body, urgent) => ipcRenderer.invoke('zw:notify', title, body, !!urgent),
  // صلاحيات أعمق
  exportFile: (json, name) => ipcRenderer.invoke('zw:export', json, name),
  importFile: () => ipcRenderer.invoke('zw:import'),
  backups: () => ipcRenderer.invoke('zw:backups'),
  awake: on => ipcRenderer.invoke('zw:awake', !!on),
  status: s => ipcRenderer.send('zw:status', s),
  miniToggle: () => ipcRenderer.invoke('zw:mini'),
  miniClose: () => ipcRenderer.send('zw:miniclose'),
  showMain: v => ipcRenderer.send('zw:show', v || ''),
  shortcuts: () => ipcRenderer.invoke('zw:keys'),
  update: () => ipcRenderer.invoke('zw:update'),
  download: () => ipcRenderer.invoke('zw:download'),
  // التنبيهات بالخلفية: الجدول للعملية الرئيسية، وأصوات المستخدم، ونافذة التنبيه
  alarms: d => ipcRenderer.invoke('zw:alarms', d),
  sound: (name, buf, ext) => ipcRenderer.invoke('zw:sound', name, buf, ext),
  alarmTest: ev => ipcRenderer.invoke('zw:altest', ev),
  alertData: cb => on('zw:aldata', cb),
  alertStop: cb => on('zw:alstop', cb),
  alertPlaying: v => ipcRenderer.send('zw:alplay', !!v),
  alertDone: () => ipcRenderer.send('zw:aldone'),
  onCmd: cb => on('zw:cmd', cb),
  onMini: cb => on('zw:minidata', cb)
});
