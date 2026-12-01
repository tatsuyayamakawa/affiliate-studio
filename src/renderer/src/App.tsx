import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

function App(): React.JSX.Element {
  const [activePage, setActivePage] = useState('ダッシュボード')

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        {activePage === 'ダッシュボード' ? (
          <Dashboard />
        ) : (
          <div className="page-placeholder">
            <span className="eyebrow">COMING SOON</span>
            <h1>{activePage}</h1>
            <p>この機能は今後の開発で追加していきます。</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
