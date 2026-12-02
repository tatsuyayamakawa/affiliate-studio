import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Rendererから利用するAPI
const api = {
  keywords: {
    list: () => ipcRenderer.invoke('keywords:list'),
    create: (keyword: string, category: string) =>
      ipcRenderer.invoke('keywords:create', keyword, category),
    delete: (id: number) => ipcRenderer.invoke('keywords:delete', id)
  },

  references: {
    list: () => ipcRenderer.invoke('references:list'),
    create: (name: string, url: string) => ipcRenderer.invoke('references:create', name, url),
    delete: (id: number) => ipcRenderer.invoke('references:delete', id)
  }
}

// APIをRendererに公開
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
