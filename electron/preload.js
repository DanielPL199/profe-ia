const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("native", { post: (url, body) => ipcRenderer.invoke("llm", { url, body }) });
