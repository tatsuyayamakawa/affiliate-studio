const stats = [
  {
    label: '登録商品数',
    value: '128',
    unit: '件',
    note: '商品ライブラリ',
    icon: '◇',
    color: 'blue'
  },
  {
    label: '投稿候補',
    value: '24',
    unit: '件',
    note: '未投稿のアイデア',
    icon: '✦',
    color: 'purple'
  },
  {
    label: '投稿済み',
    value: '86',
    unit: '件',
    note: 'これまでの投稿',
    icon: '▤',
    color: 'green'
  },
  {
    label: '今月の報酬',
    value: '12,480',
    unit: '円',
    note: 'サンプルデータ',
    icon: '¥',
    color: 'orange'
  }
]

const activities = [
  { title: '新しい商品を取得しました', detail: '商品データを追加', time: '10分前', icon: '◇' },
  { title: 'AI投稿案を生成しました', detail: '投稿候補を3件作成', time: '1時間前', icon: '✦' },
  { title: '投稿を完了しました', detail: '投稿管理に記録', time: '昨日', icon: '▤' }
]

function Dashboard(): React.JSX.Element {
  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <div className="eyebrow">OVERVIEW</div>
          <h1>ダッシュボード</h1>
          <p>アフィリエイト運用の状況を確認できます。</p>
        </div>

        <div className="header-date">
          <span className="status-dot" />
          ローカル環境で動作中
        </div>
      </header>

      <section className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-top">
              <span className="stat-label">{stat.label}</span>
              <span className={`stat-icon ${stat.color}`}>{stat.icon}</span>
            </div>
            <div className="stat-value">
              {stat.value}
              <span>{stat.unit}</span>
            </div>
            <div className="stat-note">{stat.note}</div>
          </div>
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="panel activity-panel">
          <div className="panel-header">
            <div>
              <h2>最近の活動</h2>
              <p>アプリ内の最近の操作</p>
            </div>
            <span className="panel-more">最近の履歴</span>
          </div>

          <div className="activity-list">
            {activities.map((activity) => (
              <div className="activity-item" key={activity.title}>
                <div className="activity-icon">{activity.icon}</div>
                <div className="activity-text">
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-detail">{activity.detail}</div>
                </div>
                <div className="activity-time">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel trend-panel">
          <div className="panel-header">
            <div>
              <h2>トレンド情報</h2>
              <p>注目ジャンルのサンプル</p>
            </div>
            <span className="trend-badge">サンプル</span>
          </div>

          <div className="trend-list">
            <div className="trend-item">
              <div className="trend-rank">01</div>
              <div className="trend-info">
                <strong>話題の商品</strong>
                <span>商品・レビュー関連</span>
              </div>
              <span className="trend-arrow">↗</span>
            </div>
            <div className="trend-item">
              <div className="trend-rank">02</div>
              <div className="trend-info">
                <strong>季節の特集</strong>
                <span>季節・イベント関連</span>
              </div>
              <span className="trend-arrow">↗</span>
            </div>
            <div className="trend-item">
              <div className="trend-rank">03</div>
              <div className="trend-info">
                <strong>新着アイテム</strong>
                <span>新商品・発売情報</span>
              </div>
              <span className="trend-arrow">↗</span>
            </div>
          </div>
        </div>
      </section>

      <div className="dashboard-footer">
        <span>Affiliate Studio</span>
        <span>データは現在サンプルです</span>
      </div>
    </div>
  )
}

export default Dashboard
