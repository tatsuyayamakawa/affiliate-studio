type SidebarProps = {
  activePage: string
  onNavigate: (page: string) => void
}

const navigation = [
  {
    section: 'WORKSPACE',
    items: [
      { label: 'ダッシュボード', icon: '▦' },
      { label: 'トレンド分析', icon: '↗' },
      { label: '商品管理', icon: '◇' },
      { label: '投稿生成', icon: '✦' },
      { label: '投稿管理', icon: '▤' }
    ]
  },
  {
    section: 'ANALYTICS',
    items: [{ label: '成果分析', icon: '▥' }]
  }
]

function Sidebar({ activePage, onNavigate }: SidebarProps): React.JSX.Element {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">A</div>
        <div>
          <div className="brand-name">Affiliate Studio</div>
          <div className="brand-caption">PERSONAL WORKSPACE</div>
        </div>
      </div>

      <div className="sidebar-divider" />

      <nav className="navigation">
        {navigation.map((group) => (
          <div className="nav-group" key={group.section}>
            <div className="nav-section-title">{group.section}</div>

            {group.items.map((item) => (
              <button
                className={`nav-item ${activePage === item.label ? 'active' : ''}`}
                key={item.label}
                onClick={() => onNavigate(item.label)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-item ${activePage === '設定' ? 'active' : ''}`}
          onClick={() => onNavigate('設定')}
        >
          <span className="nav-icon">⚙</span>
          <span>設定</span>
        </button>

        <div className="user-profile">
          <div className="user-avatar">U</div>
          <div className="user-info">
            <div className="user-name">Personal User</div>
            <div className="user-plan">Personal Plan</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
