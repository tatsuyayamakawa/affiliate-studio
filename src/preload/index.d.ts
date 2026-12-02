import { ElectronAPI } from '@electron-toolkit/preload'

type Keyword = {
  id: number
  keyword: string
  category: string
  createdAt: string
}

type ReferenceAccount = {
  id: number
  name: string
  url: string
  createdAt: string
}

type Api = {
  keywords: {
    list: () => Promise<Keyword[]>
    create: (keyword: string, category: string) => Promise<Keyword>
    delete: (id: number) => Promise<boolean>
  }
  references: {
    list: () => Promise<ReferenceAccount[]>
    create: (name: string, url: string) => Promise<ReferenceAccount>
    delete: (id: number) => Promise<boolean>
  }
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
