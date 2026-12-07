const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("native", { post: (url, headers, body) => ipcRenderer.invoke("llm", { url, headers, body }) });
