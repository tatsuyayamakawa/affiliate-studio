import { useEffect, useState } from 'react'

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
  const [keywords, setKeywords] = useState<Keyword[]>([])
  const [keywordInput, setKeywordInput] = useState('')
  const [category, setCategory] = useState('商品情報')

  const [references, setReferences] = useState<Reference[]>([])
  const [referenceName, setReferenceName] = useState('')
  const [referenceUrl, setReferenceUrl] = useState('')

  const [loading, setLoading] = useState(true)

  // SQLiteからデータを読み込む
  useEffect(() => {
    let cancelled = false

    const loadData = async (): Promise<void> => {
      try {
        const [keywordData, referenceData] = await Promise.all([
          window.api.keywords.list(),
          window.api.references.list()
        ])

        if (cancelled) return

        setKeywords(
          keywordData.map((item) => ({
            id: item.id,
            name: item.keyword,
            category: item.category
          }))
        )

        setReferences(
          referenceData.map((item) => ({
            id: item.id,
            name: item.name,
            url: item.url
          }))
        )
      } catch (error) {
        console.error('データの読み込みに失敗しました:', error)
        window.alert('データの読み込みに失敗しました。')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void loadData()

    return () => {
      cancelled = true
    }
  }, [])

  // キーワード登録
  const addKeyword = async (): Promise<void> => {
    const name = keywordInput.trim()

    if (!name || keywords.some((item) => item.name === name)) {
      return
    }

    try {
      const result = await window.api.keywords.create(name, category)

      setKeywords((current) => [
        ...current,
        {
          id: result.id,
          name: result.keyword,
          category: result.category
        }
      ])

      setKeywordInput('')
    } catch (error) {
      console.error('キーワード登録に失敗しました:', error)
      window.alert('キーワードを登録できませんでした。')
    }
  }

  // キーワード削除
  const removeKeyword = async (id: number): Promise<void> => {
    try {
      const deleted = await window.api.keywords.delete(id)

      if (deleted) {
        setKeywords((current) => current.filter((item) => item.id !== id))
      }
    } catch (error) {
      console.error('キーワード削除に失敗しました:', error)
      window.alert('キーワードを削除できませんでした。')
    }
  }

  // 参考アカウント登録
  const addReference = async (): Promise<void> => {
    const name = referenceName.trim()
    const url = referenceUrl.trim()

    if (!name || !url) return

    try {
      const result = await window.api.references.create(name, url)

      setReferences((current) => [
        ...current,
        {
          id: result.id,
          name: result.name,
          url: result.url
        }
      ])

      setReferenceName('')
      setReferenceUrl('')
    } catch (error) {
      console.error('参考情報の登録に失敗しました:', error)
      window.alert('参考情報を登録できませんでした。')
    }
  }

  // 参考アカウント削除
  const removeReference = async (id: number): Promise<void> => {
    try {
      const deleted = await window.api.references.delete(id)

      if (deleted) {
        setReferences((current) => current.filter((item) => item.id !== id))
      }
    } catch (error) {
      console.error('参考情報の削除に失敗しました:', error)
      window.alert('参考情報を削除できませんでした。')
    }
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
              void addKeyword()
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

            <button type="submit" className="primary-button" disabled={loading}>
              ＋ 追加
            </button>
          </form>

          <div className="keyword-list">
            {loading ? (
              <div className="empty-message">読み込み中...</div>
            ) : (
              <>
                {keywords.map((keyword) => (
                  <div className="keyword-item" key={keyword.id}>
                    <div className="keyword-item-info">
                      <span className="keyword-name">{keyword.name}</span>
                      <span className="keyword-category">{keyword.category}</span>
                    </div>
                    <button
                      className="remove-button"
                      onClick={() => void removeKeyword(keyword.id)}
                      aria-label={`${keyword.name}を削除`}
                    >
                      ×
                    </button>
                  </div>
                ))}

                {keywords.length === 0 && (
                  <div className="empty-message">キーワードが登録されていません。</div>
                )}
              </>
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
            void addReference()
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
          <button type="submit" className="primary-button" disabled={loading}>
            ＋ 登録
          </button>
        </form>

        <div className="reference-list">
          {loading ? (
            <div className="empty-message">読み込み中...</div>
          ) : (
            <>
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
                    onClick={() => void removeReference(reference.id)}
                    aria-label={`${reference.name}を削除`}
                  >
                    ×
                  </button>
                </div>
              ))}

              {references.length === 0 && (
                <div className="empty-message">参考アカウントや投稿はまだ登録されていません。</div>
              )}
            </>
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
