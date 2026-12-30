// Aplikasi desktop: membuka simulator dan memasang update dari GitHub Releases
const { app, BrowserWindow, Menu, dialog, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const fs = require('fs'), path = require('path');

const REPO = 'https://github.com/Xhorn7/Mixer-Gereja-St.-Paulus-Bandung';
const SMOKE = process.argv.find(a => a.startsWith('--smoke'));   // dipakai CI: buka, cek, keluar
const FORCE = process.argv.includes('--install-update');          // dipakai CI: pasang update tanpa tanya
let win, asked = false, ready = null;

if (!SMOKE && !app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 480, minHeight: 600, show: false,
    backgroundColor: '#202227', icon: path.join(__dirname, 'icon.png'),
    // Gate dan kompresor dihitung di JS, jadi jangan diperlambat waktu jendela di belakang
    webPreferences: { backgroundThrottling: false }
  });
  win.once('ready-to-show', () => { if (!SMOKE) win.maximize(); win.show(); });
  win.on('closed', () => { win = null; });
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}

const box = o => win ? dialog.showMessageBox(win, o) : dialog.showMessageBox(o);

async function offer(info) {
  const { response } = await box({
    type: 'info', title: 'Update siap', message: `Versi ${info.version} udah siap dipasang.`,
    detail: 'Aplikasi bakal restart sebentar. Kalau pilih nanti, update dipasang waktu aplikasinya ditutup.',
    buttons: ['Restart sekarang', 'Nanti'], defaultId: 0, cancelId: 1
  });
  if (response === 0) autoUpdater.quitAndInstall(true, true);
}

async function check(manual) {
  if (!app.isPackaged) { if (manual) box({ message: 'Update cuma jalan di versi yang sudah di-install.' }); return; }
  if (ready) { if (manual) offer(ready); return; }
  asked = manual;
  try { await autoUpdater.checkForUpdates(); }
  catch (e) { if (asked) box({ type: 'warning', message: 'Gagal ngecek update.', detail: 'Cek koneksi internet, terus coba lagi.' }); asked = false; }
}

function setupUpdates() {
  autoUpdater.on('error', e => console.error('update:', e.message));
  autoUpdater.on('update-not-available', () => { if (asked) box({ message: `Udah versi terbaru (${app.getVersion()}).` }); asked = false; });
  autoUpdater.on('update-available', i => { if (asked) box({ message: `Ada versi ${i.version}.`, detail: 'Lagi di-download. Nanti dikasih tau kalau sudah siap.' }); asked = false; });
  autoUpdater.on('download-progress', p => win?.setProgressBar(p.percent / 100));
  autoUpdater.on('update-downloaded', i => { win?.setProgressBar(-1); if (FORCE) return autoUpdater.quitAndInstall(true, false); const first = !ready; ready = i; if (first) offer(i); });
  check(false);
  setInterval(() => check(false), 60 * 60 * 1000);
}

function setupMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Aplikasi', submenu: [
      { label: 'Cek update', click: () => check(true) },
      { type: 'separator' },
      { label: 'Muat ulang', role: 'reload' },
      { label: 'Layar penuh', role: 'togglefullscreen' },
      { type: 'separator' },
      { label: 'Keluar', role: 'quit' }] },
    { label: 'Bantuan', submenu: [
      { label: 'Halaman GitHub', click: () => shell.openExternal(REPO) },
      { label: 'Laporkan masalah', click: () => shell.openExternal(REPO + '/issues') },
      { label: 'Tentang', click: () => box({ title: 'Tentang', message: `Simulator Mixer Gereja ${app.getVersion()}`, detail: 'Buat latihan tim sound. Tidak berafiliasi dengan Yamaha.' }) }] }
  ]));
}

async function smoke() {
  const bail = setTimeout(() => app.exit(2), 60000);
  await new Promise(r => win.webContents.once('did-finish-load', r));
  await new Promise(r => setTimeout(r, 5000));
  const r = await win.webContents.executeJavaScript(`({sim:!!window.SIM,webgl:!!window.SIM?.gl,faders:document.querySelectorAll('#desk [data-f]').length,menu:document.querySelectorAll('#panel button').length})`);
  const out = SMOKE.split('=')[1];
  if (out) fs.writeFileSync(out, (await win.webContents.capturePage()).toPNG());
  console.log(JSON.stringify(r)); clearTimeout(bail);
  app.exit(r.sim && r.faders === 18 && r.menu >= 14 ? 0 : 1);
}

app.whenReady().then(() => { setupMenu(); createWindow(); if (SMOKE) smoke().catch(e => { console.error(e); app.exit(1); }); else setupUpdates(); });
app.on('window-all-closed', () => app.quit());
