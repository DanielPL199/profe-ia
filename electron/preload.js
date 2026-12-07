const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("native", { post: (url, headers, body, method) => ipcRenderer.invoke("llm", { url, headers, body, method }) });
