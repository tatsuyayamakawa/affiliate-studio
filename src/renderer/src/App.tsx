import { useState } from 'react'
import type { ComponentType } from 'react'

import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Trends from './pages/Trends'
import Products from './pages/Products'
import Generator from './pages/Generator'
import Posts from './pages/Posts'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

const pageComponents: Record<string, ComponentType> = {
  ダッシュボード: Dashboard,
  トレンド分析: Trends,
  商品管理: Products,
  投稿生成: Generator,
  投稿管理: Posts,
  成果分析: Analytics,
  設定: Settings
}

function App(): React.JSX.Element {
  const [activePage, setActivePage] = useState('ダッシュボード')

  const ActivePage = pageComponents[activePage] ?? Dashboard

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <ActivePage />
      </main>
    </div>
  )
}

export default App
