import { useState } from 'react'

type Keyword = {
  id: number
  name: string
  category: string
}

type Reference = {
  id: number
  name: string
  url: string
}

const initialKeywords: Keyword[] = [
  { id: 1, name: '新商品', category: '商品情報' },
  { id: 2, name: 'ランキング', category: '商品情報' },
  { id: 3, name: '口コミ', category: 'レビュー' },
  { id: 4, name: 'おすすめ商品', category: 'レビュー' },
  { id: 5, name: '期間限定', category: 'キャンペーン' }
]

const trendSamples = [
  {
    name: '新商品・発売情報',
    category: '商品情報',
    status: '注目',
    description: '新しく発売された商品の紹介や発売日情報'
  },
  {
    name: 'ランキング・人気商品',
    category: '商品情報',
    status: '上昇傾向',
    description: '売れ筋商品や人気ランキングを紹介する投稿'
  },
  {
    name: '口コミ・使用レビュー',
    category: 'レビュー',
    status: '安定',
    description: '商品の特徴や使用感を伝えるレビュー投稿'
  },
  {
    name: '季節・イベント特集',
    category: '季節情報',
    status: '注目',
    description: '季節やイベントに合わせた商品紹介'
  }
]

function Trends(): React.JSX.Element {
  const [keywords, setKeywords] = useState(initialKeywords)
  const [keywordInput, setKeywordInput] = useState('')
  const [category, setCategory] = useState('商品情報')

  const [references, setReferences] = useState<Reference[]>([])
  const [referenceName, setReferenceName] = useState('')
  const [referenceUrl, setReferenceUrl] = useState('')

  const addKeyword = (): void => {
    const name = keywordInput.trim()

    if (!name || keywords.some((keyword) => keyword.name === name)) {
      return
    }

    setKeywords((current) => [...current, { id: Date.now(), name, category }])
    setKeywordInput('')
  }

  const removeKeyword = (id: number): void => {
    setKeywords((current) => current.filter((keyword) => keyword.id !== id))
  }

  const addReference = (): void => {
    const name = referenceName.trim()
    const url = referenceUrl.trim()

    if (!name || !url) return

    setReferences((current) => [...current, { id: Date.now(), name, url }])

    setReferenceName('')
    setReferenceUrl('')
  }

  const removeReference = (id: number): void => {
    setReferences((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="trends-page">
      <header className="page-header">
        <div>
          <div className="eyebrow">TREND RESEARCH</div>
          <h1>トレンド分析</h1>
          <p>市場の動向や人気投稿を調査し、アフィリエイト投稿のヒントを見つけます。</p>
        </div>

        <div className="header-date">
          <span className="status-dot" />
          ローカル環境で動作中
        </div>
      </header>

      <section className="trend-stats">
        <div className="trend-stat-card">
          <div className="trend-stat-label">登録キーワード</div>
          <div className="trend-stat-value">
            {keywords.length}
            <span>件</span>
          </div>
          <div className="trend-stat-note">調査対象として登録中</div>
        </div>

        <div className="trend-stat-card">
          <div className="trend-stat-label">参考アカウント・投稿</div>
          <div className="trend-stat-value">
            {references.length}
            <span>件</span>
          </div>
          <div className="trend-stat-note">手動で登録した参考情報</div>
        </div>

        <div className="trend-stat-card">
          <div className="trend-stat-label">トレンド情報</div>
          <div className="trend-stat-value">
            {trendSamples.length}
            <span>件</span>
          </div>
          <div className="trend-stat-note">現在はサンプルデータ</div>
        </div>
      </section>

      <section className="trends-content-grid">
        <div className="trend-panel">
          <div className="trend-section-header">
            <div>
              <h2>キーワード管理</h2>
              <p>調査したいキーワードを登録します。</p>
            </div>
            <span className="trend-count">{keywords.length}件</span>
          </div>

          <form
            className="keyword-form"
            onSubmit={(event) => {
              event.preventDefault()
              addKeyword()
            }}
          >
            <input
              value={keywordInput}
              onChange={(event) => setKeywordInput(event.target.value)}
              placeholder="キーワードを入力"
              aria-label="キーワード"
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="カテゴリ"
            >
              <option>商品情報</option>
              <option>レビュー</option>
              <option>キャンペーン</option>
              <option>季節情報</option>
              <option>その他</option>
            </select>

            <button type="submit" className="primary-button">
              ＋ 追加
            </button>
          </form>

          <div className="keyword-list">
            {keywords.map((keyword) => (
              <div className="keyword-item" key={keyword.id}>
                <div className="keyword-item-info">
                  <span className="keyword-name">{keyword.name}</span>
                  <span className="keyword-category">{keyword.category}</span>
                </div>
                <button
                  className="remove-button"
                  onClick={() => removeKeyword(keyword.id)}
                  aria-label={`${keyword.name}を削除`}
                >
                  ×
                </button>
              </div>
            ))}

            {keywords.length === 0 && (
              <div className="empty-message">キーワードが登録されていません。</div>
            )}
          </div>
        </div>

        <div className="trend-panel">
          <div className="trend-section-header">
            <div>
              <h2>注目トレンド</h2>
              <p>現在の分析対象となるトレンド例です。</p>
            </div>
            <span className="sample-badge">サンプル</span>
          </div>

          <div className="trend-research-list">
            {trendSamples.map((trend, index) => (
              <div className="trend-research-item" key={trend.name}>
                <div className="trend-research-rank">{String(index + 1).padStart(2, '0')}</div>
                <div className="trend-research-info">
                  <strong>{trend.name}</strong>
                  <span>{trend.description}</span>
                  <small>{trend.category}</small>
                </div>
                <span className="trend-status">{trend.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="trend-panel reference-panel">
        <div className="trend-section-header">
          <div>
            <h2>参考アカウント・投稿</h2>
            <p>参考にしたいSNSアカウントや投稿のURLを記録します。</p>
          </div>
          <span className="trend-count">{references.length}件</span>
        </div>

        <form
          className="reference-form"
          onSubmit={(event) => {
            event.preventDefault()
            addReference()
          }}
        >
          <input
            value={referenceName}
            onChange={(event) => setReferenceName(event.target.value)}
            placeholder="アカウント名・投稿のタイトル"
            aria-label="アカウント名または投稿タイトル"
          />
          <input
            value={referenceUrl}
            onChange={(event) => setReferenceUrl(event.target.value)}
            placeholder="https://..."
            aria-label="参考URL"
            type="url"
          />
          <button type="submit" className="primary-button">
            ＋ 登録
          </button>
        </form>

        <div className="reference-list">
          {references.map((reference) => (
            <div className="reference-item" key={reference.id}>
              <div className="reference-item-info">
                <strong>{reference.name}</strong>
                <a href={reference.url} target="_blank" rel="noreferrer">
                  {reference.url}
                </a>
              </div>
              <button
                className="remove-button"
                onClick={() => removeReference(reference.id)}
                aria-label={`${reference.name}を削除`}
              >
                ×
              </button>
            </div>
          ))}

          {references.length === 0 && (
            <div className="empty-message">参考アカウントや投稿はまだ登録されていません。</div>
          )}
        </div>
      </section>

      <section className="trend-panel ai-report-panel">
        <div className="trend-section-header">
          <div>
            <h2>AI分析レポート</h2>
            <p>収集したトレンド情報から投稿の方向性を分析します。</p>
          </div>
          <span className="ai-badge">AI ANALYSIS</span>
        </div>

        <div className="ai-report-placeholder">
          <div className="ai-report-icon">✦</div>
          <div>
            <strong>トレンド分析レポート</strong>
            <p>
              今後、登録キーワードや参考投稿、外部のトレンドデータをもとに、
              AIが注目ジャンルや投稿の切り口を提案します。
            </p>
          </div>
          <span className="coming-soon-badge">準備中</span>
        </div>
      </section>

      <div className="dashboard-footer">
        <span>Affiliate Studio</span>
        <span>トレンド情報は現在サンプルです</span>
      </div>
    </div>
  )
}

export default Trends
