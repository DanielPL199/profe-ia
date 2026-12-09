const { app, BrowserWindow, session, ipcMain, shell } = require("electron");
const path = require("path");

app.enableSandbox();

// Solo https, o http hacia localhost / red local (servidores de IA propios)
const PRIV = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?$)|\.local$/i;
const okUrl = (u) => { try { const x = new URL(u); return x.protocol === "https:" || (x.protocol === "http:" && PRIV.test(x.hostname)); } catch (e) { return false; } };
const HDR = new Set(["content-type", "authorization", "x-api-key", "anthropic-version", "anthropic-dangerous-direct-browser-access"]);

// Peticiones a servicios de IA hechas desde el proceso principal (sin CORS) y validadas
ipcMain.handle("llm", async (e, { url, headers, body, method }) => {
  if (!e.senderFrame || !String(e.senderFrame.url).startsWith("file://")) throw new Error("Origen no permitido");
  if (!okUrl(url)) throw new Error("URL no permitida");
  const h = {};
  for (const k of Object.keys(headers || {})) if (HDR.has(k.toLowerCase())) h[k] = String(headers[k]);
  const m = method === "GET" ? "GET" : "POST";
  const r = await fetch(url, { method: m, headers: h, body: m === "GET" ? undefined : body });
  return { ok: r.ok, status: r.status, text: await r.text() };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 800, autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, "preload.js") }
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith("https://")) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (ev) => ev.preventDefault());
  win.loadFile(path.join(__dirname, "../www/index.html"));
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(perm === "media"));
  createWindow();
  app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
