const { app, BrowserWindow, session, ipcMain } = require("electron");
const path = require("path");

// Peticiones a servicios de IA hechas desde el proceso principal: sin problemas de CORS
ipcMain.handle("llm", async (_e, { url, headers, body, method }) => {
  const u = new URL(url);
  if (!["http:", "https:"].includes(u.protocol)) throw new Error("URL no permitida");
  const r = await fetch(url, { method: method || "POST", headers, body });
  return { ok: r.ok, status: r.status, text: await r.text() };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1100, height: 800, autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, "preload.js") }
  });
  win.loadFile(path.join(__dirname, "../www/index.html"));
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_wc, perm, cb) => cb(["media", "microphone"].includes(perm)));
  createWindow();
  app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
