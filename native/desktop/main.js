// زوّادة لسطح المكتب (Windows / macOS / Linux)
// يحمّل نفس تطبيق الويب من ملفات محلية، ويضيف: حفظ دائم بملف على الجهاز، أيقونة بجانب الساعة،
// تشغيل مع الجهاز (اختياري)، إشعارات النظام حتى لو النافذة مخفية، ونسخة واحدة فقط.
const { app, BrowserWindow, Tray, Menu, nativeImage, protocol, net, ipcMain, shell, Notification, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

protocol.registerSchemesAsPrivileged([{ scheme: 'zw', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true } }]);

const WEB = path.join(__dirname, 'web');
const ICON = path.join(__dirname, 'icon.png');
const DATA_DIR = () => path.join(app.getPath('userData'), 'data');
const DATA_FILE = () => path.join(DATA_DIR(), 'zawwada-data.json');

app.setAppUserModelId('com.zawwada.app');
if (!app.requestSingleInstanceLock()) { app.exit(0); }

let win = null, tray = null, quitting = false;

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 840, minWidth: 380, minHeight: 600,
    title: 'زوّادة', backgroundColor: '#2a2927', icon: ICON, autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, spellcheck: false, backgroundThrottling: false, webviewTag: true }
  });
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
  });
  win.on('close', e => { if (!quitting) { e.preventDefault(); win.hide(); } });
}

function show() { if (!win) createWindow(); win.show(); win.focus(); }

function createTray() {
  const img = nativeImage.createFromPath(ICON).resize({ width: 18, height: 18 });
  tray = new Tray(img);
  tray.setToolTip('زوّادة');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'افتح زوّادة', click: show },
    { label: 'مجلد بياناتي', click: () => { fs.mkdirSync(DATA_DIR(), { recursive: true }); shell.openPath(DATA_DIR()); } },
    { type: 'separator' },
    { label: 'إنهاء', click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on('click', show);
}

app.on('second-instance', show);
app.on('before-quit', () => { quitting = true; });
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
    const ok = ['notifications', 'geolocation', 'media', 'clipboard-sanitized-write'].includes(perm) && String((details && details.requestingUrl) || wc.getURL()).startsWith('zw://');
    cb(ok);
  });
  const fromApp = e => { try { return String(e.senderFrame && e.senderFrame.url || '').startsWith('zw://app/'); } catch (_) { return false; } };
  // حفظ دائم: نسخة كاملة من البيانات بملف داخل مجلد المستخدم (مع نسخة سابقة احتياطاً)
  ipcMain.handle('zw:save', async (_e, json) => {
    if (!fromApp(_e)) return false;
    if (typeof json !== 'string' || json.length > 50e6) return false;
    fs.mkdirSync(DATA_DIR(), { recursive: true });
    const f = DATA_FILE(), tmp = f + '.tmp';
    fs.writeFileSync(tmp, json, 'utf8');
    if (fs.existsSync(f)) { try { fs.copyFileSync(f, f + '.bak'); } catch (_) {} }
    fs.renameSync(tmp, f);
    return true;
  });
  ipcMain.handle('zw:load', async (e) => {
    if (!fromApp(e)) return null;
    for (const f of [DATA_FILE(), DATA_FILE() + '.bak']) { try { if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8'); } catch (_) {} }
    return null;
  });
  ipcMain.handle('zw:dir', async (e) => { if (!fromApp(e)) return null; fs.mkdirSync(DATA_DIR(), { recursive: true }); shell.openPath(DATA_DIR()); return DATA_DIR(); });
  ipcMain.handle('zw:auto', async (_e, on) => {
    if (!fromApp(_e) || process.platform === 'linux') return false;
    if (typeof on === 'boolean') app.setLoginItemSettings({ openAtLogin: on, args: ['--hidden'] });
    return app.getLoginItemSettings().openAtLogin;
  });
  ipcMain.handle('zw:notify', async (_e, title, body) => {
    if (!fromApp(_e)) return false;
    if (!Notification.isSupported()) return false;
    const n = new Notification({ title: String(title || 'زوّادة').slice(0, 120), body: String(body || '').slice(0, 300), icon: ICON, silent: false });
    n.on('click', show); n.show(); return true;
  });

  createWindow();
  createTray();
});

app.on('window-all-closed', () => { /* تبقى بالخلفية للتنبيهات؛ الإنهاء من أيقونة الساعة */ });
