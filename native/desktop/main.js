// زوّادة لسطح المكتب (Windows / macOS / Linux)
// يحمّل نفس تطبيق الويب من ملفات محلية، ويضيف فوقه صلاحيات النظام:
// حفظ دائم بملف + نسخة يومية لآخر 30 يوم، تصدير واستيراد لأي مجلد، أيقونة جنب الساعة فيها أوقات الصلاة،
// اختصارات على مستوى النظام، نافذة صلاة مصغّرة فوق كل النوافذ، منع السكون وقت التركيز،
// روابط zawwada:// ، قائمة مهام بأيقونة شريط المهام، وتذكّر حجم ومكان النافذة.
const { app, BrowserWindow, Tray, Menu, nativeImage, protocol, net, ipcMain, shell, Notification, session, globalShortcut, powerSaveBlocker, dialog, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

protocol.registerSchemesAsPrivileged([{ scheme: 'zw', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);

const WEB = path.join(__dirname, 'web');
const ICON = path.join(__dirname, 'icon.png');
const DATA_DIR = () => path.join(app.getPath('userData'), 'data');
const DATA_FILE = () => path.join(DATA_DIR(), 'zawwada-data.json');
const BK_DIR = () => path.join(DATA_DIR(), 'backups');
const STATE_FILE = () => path.join(app.getPath('userData'), 'window-state.json');
const MOD = process.platform === 'darwin' ? 'Command' : 'Control';
const BUILD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'build.json'), 'utf8')).run | 0; } catch (_) { return 0; } })();
const REPO = 'AdnanNaous/zawwada';
const DL = { win32: 'Zawwada-Setup.exe', darwin: 'Zawwada-mac.dmg', linux: 'Zawwada-linux.AppImage' };
const GO_OK = ['today', 'health', 'gym', 'food', 'stats', 'more', 'hisn', 'notes', 'life', 'fatla', 'mushaf', 'search', 'focus', 'prayers', 'water', 'settings', 'apps'];

app.setAppUserModelId('com.zawwada.app');
if (!app.requestSingleInstanceLock()) { app.exit(0); }
try { app.setAsDefaultProtocolClient('zawwada'); } catch (_) {}

let win = null, mini = null, tray = null, quitting = false, awakeId = -1, lastStatus = null, upd = null;

/* ---------- حالة النافذة ---------- */
function readState() { try { return JSON.parse(fs.readFileSync(STATE_FILE(), 'utf8')) || {}; } catch (_) { return {}; } }
function writeState(patch) { try { const s = Object.assign(readState(), patch); fs.writeFileSync(STATE_FILE(), JSON.stringify(s)); } catch (_) {} }
function onScreen(b) {
  if (!b || typeof b.x !== 'number') return false;
  return screen.getAllDisplays().some(d => { const a = d.workArea; return b.x < a.x + a.width - 60 && b.x + b.width > a.x + 60 && b.y >= a.y - 10 && b.y < a.y + a.height - 60; });
}

/* ---------- أوامر للواجهة ---------- */
function send(cmd) { if (!win) return; const go = () => win.webContents.send('zw:cmd', cmd); if (win.webContents.isLoading()) win.webContents.once('did-finish-load', go); else go(); }
function routeArgs(argv) {
  for (const a of argv || []) {
    let v = null;
    if (/^--go=/.test(a)) v = a.slice(5);
    else if (/^zawwada:\/\//i.test(a)) { try { const u = new URL(a); v = (u.hostname === 'go' ? u.pathname.replace(/^\//, '') : u.hostname) || 'today'; } catch (_) {} }
    if (v === 'mini') { toggleMini(true); return true; }
    if (v && GO_OK.includes(v)) { show(); send({ go: v }); return true; }
  }
  return false;
}

/* ---------- النافذة الرئيسية ---------- */
function createWindow() {
  const st = readState(), b = onScreen(st.bounds) ? st.bounds : null;
  win = new BrowserWindow({
    width: b ? b.width : 1280, height: b ? b.height : 840, x: b ? b.x : undefined, y: b ? b.y : undefined, minWidth: 380, minHeight: 600,
    title: 'زوّادة', backgroundColor: '#1c1c1c', icon: ICON, autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false, backgroundThrottling: false, webviewTag: true }
  });
  if (st.max) win.maximize();
  win.once('ready-to-show', () => { if (!process.argv.includes('--hidden')) win.show(); });
  win.loadURL('zw://app/index.html');
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:|^mailto:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('zw://')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
  // المتصفح المدمج: صفحات الويب بمعزل تام عن التطبيق، وكوكيزها محفوظة بجلسة خاصة
  win.webContents.on('will-attach-webview', (e, prefs, params) => {
    delete prefs.preload; prefs.nodeIntegration = false; prefs.contextIsolation = true; prefs.sandbox = true;
    if (!/^https?:/.test(params.src || '')) { e.preventDefault(); return; }
    params.partition = 'persist:zw-browser';
  });
  win.webContents.on('did-attach-webview', (_e, wc) => {
    wc.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) wc.loadURL(url); return { action: 'deny' }; });
    wc.on('context-menu', (_ev, p) => editMenu(p, wc));
  });
  win.webContents.on('context-menu', (_e, p) => editMenu(p, win.webContents));
  const keep = () => { if (!win || win.isMinimized() || win.isFullScreen()) return; writeState({ max: win.isMaximized(), bounds: win.isMaximized() ? readState().bounds : win.getBounds() }); };
  let kt = 0; const later = () => { clearTimeout(kt); kt = setTimeout(keep, 400); };
  win.on('resize', later); win.on('move', later); win.on('maximize', keep); win.on('unmaximize', keep);
  win.on('close', e => { keep(); if (!quitting) { e.preventDefault(); win.hide(); } });
}

function show() { if (!win) createWindow(); if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
function toggleMain() { if (win && win.isVisible() && win.isFocused()) win.hide(); else show(); }

/* قائمة النسخ واللصق بالكليك اليمين */
function editMenu(p, wc) {
  const T = [];
  if (p.isEditable) T.push({ label: 'قص', role: 'cut', enabled: p.editFlags.canCut }, { label: 'نسخ', role: 'copy', enabled: p.editFlags.canCopy }, { label: 'لصق', role: 'paste', enabled: p.editFlags.canPaste }, { type: 'separator' }, { label: 'تحديد الكل', role: 'selectAll' });
  else if (p.selectionText && p.selectionText.trim()) T.push({ label: 'نسخ', role: 'copy' });
  if (p.linkURL && /^https?:/.test(p.linkURL)) { if (T.length) T.push({ type: 'separator' }); T.push({ label: 'افتح بالمتصفح الخارجي', click: () => shell.openExternal(p.linkURL) }); }
  if (wc !== win.webContents && wc.canGoBack && wc.canGoBack()) { if (T.length) T.push({ type: 'separator' }); T.push({ label: 'رجوع', click: () => wc.goBack() }, { label: 'تحديث', click: () => wc.reload() }); }
  if (T.length) Menu.buildFromTemplate(T).popup({ window: win });
}

/* ---------- نافذة الصلاة المصغّرة: فوق كل النوافذ ---------- */
function toggleMini(force) {
  if (mini && !mini.isDestroyed()) { if (force === true) { mini.showInactive(); return; } mini.close(); return; }
  const st = readState(), wa = screen.getPrimaryDisplay().workArea, W = 300, H = 132;
  const b = onScreen(st.mini) ? st.mini : { x: wa.x + wa.width - W - 18, y: wa.y + 18, width: W, height: H };
  mini = new BrowserWindow({
    x: b.x, y: b.y, width: W, height: H, frame: false, transparent: true, resizable: false, maximizable: false, minimizable: false,
    fullscreenable: false, skipTaskbar: true, alwaysOnTop: true, show: false, hasShadow: true, title: 'زوّادة', icon: ICON,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false }
  });
  mini.setAlwaysOnTop(true, 'floating');
  mini.setVisibleOnAllWorkspaces(true);
  mini.loadFile(path.join(__dirname, 'mini.html'));
  mini.webContents.on('will-navigate', e => e.preventDefault());
  mini.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mini.once('ready-to-show', () => { mini.showInactive(); if (lastStatus) mini.webContents.send('zw:minidata', lastStatus); });
  mini.on('moved', () => { try { writeState({ mini: mini.getBounds(), miniOn: true }); } catch (_) {} });
  mini.on('closed', () => { mini = null; if (!quitting) writeState({ miniOn: false }); refreshTray(); });
  writeState({ miniOn: true });
  refreshTray();
}

/* ---------- أيقونة الساعة: الصلاة الجاية وأوقات اليوم ---------- */
function refreshTray() {
  if (!tray) return;
  const s = lastStatus, T = [{ label: 'افتح زوّادة', click: show }];
  if (upd) T.push({ label: 'نزّل النسخة الجديدة (1.' + upd + ')', click: openDownload });
  if (s && s.list && s.list.length) {
    T.push({ type: 'separator' });
    for (const p of s.list) T.push({ label: (p.next ? '◂ ' : '') + p.n + '   ' + p.t, enabled: false });
  }
  T.push({ type: 'separator' },
    { label: 'نافذة الصلاة فوق الشاشة', type: 'checkbox', checked: !!(mini && !mini.isDestroyed()), click: () => toggleMini() },
    { label: 'بحث', accelerator: MOD + '+Shift+Space', click: () => { show(); send({ go: 'search' }); } },
    { label: 'المصحف', click: () => { show(); send({ go: 'mushaf' }); } },
    { label: 'جلسة تركيز', click: () => { show(); send({ go: 'focus' }); } },
    { type: 'separator' },
    { label: 'مجلد بياناتي ونسخها', click: () => { fs.mkdirSync(DATA_DIR(), { recursive: true }); shell.openPath(DATA_DIR()); } },
    { type: 'separator' },
    { label: 'إنهاء', click: () => { quitting = true; app.quit(); } });
  tray.setContextMenu(Menu.buildFromTemplate(T));
  tray.setToolTip(s && s.next ? 'زوّادة · ' + s.next + (s.left ? ' بعد ' + s.left : '') : 'زوّادة');
}
function createTray() {
  const img = nativeImage.createFromPath(ICON).resize({ width: 18, height: 18 });
  tray = new Tray(img);
  tray.on('click', toggleMain);
  refreshTray();
}

/* ---------- قائمة المهام (ويندوز) وقائمة الدوك (ماك) ---------- */
function jumpLists() {
  const items = [['mushaf', 'المصحف', 'افتح المصحف'], ['focus', 'جلسة تركيز', 'ابدأ جلسة تركيز'], ['prayers', 'أوقات الصلاة', 'أوقات اليوم'], ['mini', 'نافذة الصلاة', 'نافذة صغيرة فوق الشاشة']];
  if (process.platform === 'win32') {
    try { app.setUserTasks(items.map(([k, t, d]) => ({ program: process.execPath, arguments: '--go=' + k, iconPath: process.execPath, iconIndex: 0, title: t, description: d }))); } catch (_) {}
  }
  if (process.platform === 'darwin' && app.dock) {
    app.dock.setMenu(Menu.buildFromTemplate(items.map(([k, t]) => ({ label: t, click: () => k === 'mini' ? toggleMini() : (show(), send({ go: k })) }))));
  }
}

/* ---------- التحديث: كل كم ساعة منشوف إذا نزل إصدار أحدث على GitHub ---------- */
function dlUrl() { return 'https://github.com/' + REPO + '/releases/latest/download/' + (DL[process.platform] || ''); }
function openDownload() { shell.openExternal(DL[process.platform] ? dlUrl() : 'https://github.com/' + REPO + '/releases/latest'); }
async function checkUpdate() {
  if (!BUILD) return;
  try {
    const r = await net.fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Zawwada-Desktop' } });
    if (!r.ok) return;
    const m = /^v1\.(\d+)$/.exec(String((await r.json()).tag_name || ''));
    if (!m || +m[1] <= BUILD) return;
    upd = +m[1]; refreshTray();
    // إشعار وحيد كل 3 أيام كحد أقصى، مش مع كل إصدار
    const st = readState();
    if (Notification.isSupported() && Date.now() - (st.updAt || 0) > 3 * 864e5) {
      writeState({ updAt: Date.now() });
      const n = new Notification({ title: 'في نسخة أحدث من زوّادة', body: 'اضغط لتنزّلها، وبياناتك بتضل متل ما هي.', icon: ICON });
      n.on('click', openDownload); n.show();
    }
  } catch (_) {}
}

/* ---------- اختصارات على مستوى النظام ---------- */
const KEYS = [[MOD + '+Shift+Z', 'إظهار أو إخفاء زوّادة'], [MOD + '+Shift+Space', 'بحث بزوّادة من أي مكان'], [MOD + '+Shift+P', 'نافذة الصلاة فوق الشاشة']];
function shortcuts() {
  const ok = {};
  ok[KEYS[0][0]] = globalShortcut.register(KEYS[0][0], toggleMain);
  ok[KEYS[1][0]] = globalShortcut.register(KEYS[1][0], () => { show(); send({ go: 'search' }); });
  ok[KEYS[2][0]] = globalShortcut.register(KEYS[2][0], () => toggleMini());
  return ok;
}

/* ---------- نسخة يومية: ملف لكل يوم، ونحتفظ بآخر 30 ---------- */
function dailyBackup(json) {
  try {
    fs.mkdirSync(BK_DIR(), { recursive: true });
    const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    fs.writeFileSync(path.join(BK_DIR(), 'zawwada-' + k + '.json'), json, 'utf8');
    const all = fs.readdirSync(BK_DIR()).filter(f => /^zawwada-\d{4}-\d\d-\d\d\.json$/.test(f)).sort();
    for (const f of all.slice(0, Math.max(0, all.length - 30))) { try { fs.unlinkSync(path.join(BK_DIR(), f)); } catch (_) {} }
  } catch (_) {}
}

app.on('second-instance', (_e, argv) => { if (!routeArgs(argv)) show(); });
app.on('open-url', (e, url) => { e.preventDefault(); if (app.isReady()) routeArgs([url]); else app.once('ready', () => setTimeout(() => routeArgs([url]), 800)); });
app.on('before-quit', () => { quitting = true; });
app.on('will-quit', () => { try { globalShortcut.unregisterAll(); } catch (_) {} });
app.on('activate', show);

app.whenReady().then(() => {
  protocol.handle('zw', req => {
    let p;
    try { p = decodeURIComponent(new URL(req.url).pathname || '/'); } catch (_) { return new Response('', { status: 400 }); }
    if (p === '/' || p === '') p = '/index.html';
    const f = path.normalize(path.join(WEB, p));
    if (!f.startsWith(WEB + path.sep) || !fs.existsSync(f)) return new Response('', { status: 404 });
    return net.fetch(pathToFileURL(f).toString());
  });

  // الصلاحيات: الإشعارات والموقع والكاميرا فقط، ولصفحات التطبيق فقط
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb, details) => {
    const ok = ['notifications', 'geolocation', 'media', 'clipboard-sanitized-write', 'fullscreen'].includes(perm) && String((details && details.requestingUrl) || wc.getURL()).startsWith('zw://');
    cb(ok);
  });
  // المتصفح المدمج: ولا صلاحية إلا ملء الشاشة للفيديو، والتنزيلات تروح لمجلد التنزيلات مع إشعار
  const br = session.fromPartition('persist:zw-browser');
  br.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === 'fullscreen' || perm === 'clipboard-sanitized-write'));
  br.on('will-download', (_e, item) => {
    const f = path.join(app.getPath('downloads'), path.basename(item.getFilename() || 'download'));
    item.setSavePath(f);
    item.once('done', (_ev, state) => {
      if (state !== 'completed' || !Notification.isSupported()) return;
      const n = new Notification({ title: 'نزل الملف', body: path.basename(f), icon: ICON }); n.on('click', () => shell.showItemInFolder(f)); n.show();
    });
  });

  const fromApp = e => { try { const u = String(e.senderFrame && e.senderFrame.url || ''); return u.startsWith('zw://app/'); } catch (_) { return false; } };
  const fromMini = e => { try { return mini && !mini.isDestroyed() && e.sender === mini.webContents; } catch (_) { return false; } };
  // حفظ دائم: نسخة كاملة من البيانات بملف داخل مجلد المستخدم (مع نسخة سابقة احتياطاً، ونسخة لكل يوم)
  ipcMain.handle('zw:save', async (_e, json) => {
    if (!fromApp(_e)) return false;
    if (typeof json !== 'string' || json.length > 50e6) return false;
    fs.mkdirSync(DATA_DIR(), { recursive: true });
    const f = DATA_FILE(), tmp = f + '.tmp';
    fs.writeFileSync(tmp, json, 'utf8');
    if (fs.existsSync(f)) { try { fs.copyFileSync(f, f + '.bak'); } catch (_) {} }
    fs.renameSync(tmp, f);
    dailyBackup(json);
    return true;
  });
  ipcMain.handle('zw:load', async (e) => {
    if (!fromApp(e)) return null;
    for (const f of [DATA_FILE(), DATA_FILE() + '.bak']) { try { if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8'); } catch (_) {} }
    return null;
  });
  ipcMain.handle('zw:backups', async (e) => {
    if (!fromApp(e)) return [];
    try { return fs.readdirSync(BK_DIR()).filter(f => /^zawwada-\d{4}-\d\d-\d\d\.json$/.test(f)).sort().reverse().map(f => ({ f, d: f.slice(8, 18), kb: Math.round(fs.statSync(path.join(BK_DIR(), f)).size / 1024) })); } catch (_) { return []; }
  });
  ipcMain.handle('zw:export', async (e, json, name) => {
    if (!fromApp(e) || typeof json !== 'string' || json.length > 50e6) return false;
    const r = await dialog.showSaveDialog(win, { title: 'احفظ نسخة زوّادة', defaultPath: path.join(app.getPath('documents'), String(name || 'zawwada-backup.json').replace(/[\\/:*?"<>|]/g, '-')), filters: [{ name: 'JSON', extensions: ['json'] }] });
    if (r.canceled || !r.filePath) return false;
    fs.writeFileSync(r.filePath, json, 'utf8'); shell.showItemInFolder(r.filePath); return true;
  });
  ipcMain.handle('zw:import', async (e) => {
    if (!fromApp(e)) return null;
    const r = await dialog.showOpenDialog(win, { title: 'اختر نسخة زوّادة', defaultPath: fs.existsSync(BK_DIR()) ? BK_DIR() : app.getPath('documents'), properties: ['openFile'], filters: [{ name: 'JSON', extensions: ['json'] }] });
    if (r.canceled || !r.filePaths[0]) return null;
    try { const st = fs.statSync(r.filePaths[0]); if (st.size > 50e6) return null; return fs.readFileSync(r.filePaths[0], 'utf8'); } catch (_) { return null; }
  });
  ipcMain.handle('zw:dir', async (e) => { if (!fromApp(e)) return null; fs.mkdirSync(DATA_DIR(), { recursive: true }); shell.openPath(DATA_DIR()); return DATA_DIR(); });
  ipcMain.handle('zw:auto', async (_e, on) => {
    if (!fromApp(_e) || process.platform === 'linux') return false;
    if (typeof on === 'boolean') app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] });
    return app.getLoginItemSettings().openAtLogin;
  });
  ipcMain.handle('zw:notify', async (_e, title, body, urgent) => {
    if (!fromApp(_e)) return false;
    if (!Notification.isSupported()) return false;
    const n = new Notification({ title: String(title || 'زوّادة').slice(0, 120), body: String(body || '').slice(0, 300), icon: ICON, silent: false, urgency: urgent ? 'critical' : 'normal', timeoutType: urgent ? 'never' : 'default' });
    n.on('click', show); n.show();
    if (urgent && win && !win.isFocused()) { try { win.flashFrame(true); } catch (_) {} }
    return true;
  });
  // منع سكون الشاشة وقت جلسة التركيز أو التمرين أو القراءة
  ipcMain.handle('zw:awake', async (e, on) => {
    if (!fromApp(e)) return false;
    if (on && awakeId < 0) awakeId = powerSaveBlocker.start('prevent-display-sleep');
    if (!on && awakeId >= 0) { try { powerSaveBlocker.stop(awakeId); } catch (_) {} awakeId = -1; }
    return awakeId >= 0;
  });
  // حالة اليوم: للأيقونة، والنافذة المصغّرة، وشريط التقدم بشريط المهام
  ipcMain.on('zw:status', (e, s) => {
    if (!fromApp(e) || !s || typeof s !== 'object') return;
    const clean = { next: String(s.next || '').slice(0, 30), left: String(s.left || '').slice(0, 20), at: +s.at || 0, done: +s.done || 0, total: +s.total || 0, prog: typeof s.prog === 'number' ? s.prog : -1, hijri: String(s.hijri || '').slice(0, 40), dark: !!s.dark,
      list: Array.isArray(s.list) ? s.list.slice(0, 6).map(p => ({ n: String(p.n || '').slice(0, 20), t: String(p.t || '').slice(0, 10), next: !!p.next })) : [] };
    const changed = !lastStatus || JSON.stringify(lastStatus.list) !== JSON.stringify(clean.list) || lastStatus.next !== clean.next || lastStatus.left !== clean.left;
    lastStatus = clean;
    if (changed) refreshTray();
    if (mini && !mini.isDestroyed()) mini.webContents.send('zw:minidata', clean);
    try { if (win) win.setProgressBar(clean.prog >= 0 && clean.prog <= 1 ? clean.prog : -1); } catch (_) {}
    try { if (process.platform !== 'win32') app.setBadgeCount(Math.max(0, clean.total - clean.done)); } catch (_) {}
  });
  ipcMain.handle('zw:update', async (e) => fromApp(e) ? { cur: BUILD, latest: upd } : null);
  ipcMain.handle('zw:download', async (e) => { if (!fromApp(e)) return false; openDownload(); return true; });
  ipcMain.handle('zw:mini', async (e) => { if (!fromApp(e)) return false; toggleMini(); return !!mini; });
  ipcMain.on('zw:miniclose', e => { if (fromMini(e) && mini) mini.close(); });
  ipcMain.on('zw:show', (e, v) => { if (!fromMini(e) && !fromApp(e)) return; show(); if (v && GO_OK.includes(v)) send({ go: v }); });
  let keyState = {};
  ipcMain.handle('zw:keys', async (e) => fromApp(e) ? KEYS.map(([k, d]) => ({ k: k.replace('Control', 'Ctrl').replace('Command', '⌘'), d, ok: keyState[k] !== false })) : []);

  createWindow();
  createTray();
  jumpLists();
  keyState = shortcuts();
  if (readState().miniOn) setTimeout(() => toggleMini(true), 1500);
  setTimeout(() => routeArgs(process.argv), 1200);
  setTimeout(checkUpdate, 20000); setInterval(checkUpdate, 6 * 3600e3);
});

/* أي محتوى جديد (نوافذ أو webview): ما بيفتح نوافذ ولا بيتنقّل لبروتوكولات غريبة */
app.on('web-contents-created', (_e, wc) => {
  wc.on('will-navigate', (ev, url) => { if (!/^(zw:|https?:|file:)/.test(url)) ev.preventDefault(); });
});

app.on('window-all-closed', () => { /* تبقى بالخلفية للتنبيهات؛ الإنهاء من أيقونة الساعة */ });
