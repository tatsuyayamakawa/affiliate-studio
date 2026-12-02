import { ipcMain } from 'electron'
import { getDatabase } from './database'

export function registerIpcHandlers(): void {
  const db = getDatabase()

  // キーワード一覧
  ipcMain.handle('keywords:list', () => {
    return db
      .prepare(
        `
      SELECT id, keyword, category, created_at AS createdAt
      FROM keywords
      ORDER BY id DESC
    `
      )
      .all()
  })

  // キーワード登録
  ipcMain.handle('keywords:create', (_, keyword: string, category: string) => {
    const normalizedKeyword = keyword.trim()
    const normalizedCategory = category.trim()

    if (!normalizedKeyword || !normalizedCategory) {
      throw new Error('キーワードとカテゴリを入力してください')
    }

    const result = db
      .prepare(
        `
        INSERT INTO keywords (keyword, category)
        VALUES (?, ?)
      `
      )
      .run(normalizedKeyword, normalizedCategory)

    return db
      .prepare(
        `
        SELECT id, keyword, category, created_at AS createdAt
        FROM keywords
        WHERE id = ?
      `
      )
      .get(result.lastInsertRowid)
  })

  // キーワード削除
  ipcMain.handle('keywords:delete', (_, id: number) => {
    const result = db.prepare('DELETE FROM keywords WHERE id = ?').run(id)

    return result.changes > 0
  })

  // 参考アカウント一覧
  ipcMain.handle('references:list', () => {
    return db
      .prepare(
        `
      SELECT id, name, url, created_at AS createdAt
      FROM reference_accounts
      ORDER BY id DESC
    `
      )
      .all()
  })

  // 参考アカウント登録
  ipcMain.handle('references:create', (_, name: string, url: string) => {
    const normalizedName = name.trim()
    const normalizedUrl = url.trim()

    if (!normalizedName || !normalizedUrl) {
      throw new Error('名前とURLを入力してください')
    }

    const result = db
      .prepare(
        `
        INSERT INTO reference_accounts (name, url)
        VALUES (?, ?)
      `
      )
      .run(normalizedName, normalizedUrl)

    return db
      .prepare(
        `
        SELECT id, name, url, created_at AS createdAt
        FROM reference_accounts
        WHERE id = ?
      `
      )
      .get(result.lastInsertRowid)
  })

  // 参考アカウント削除
  ipcMain.handle('references:delete', (_, id: number) => {
    const result = db.prepare('DELETE FROM reference_accounts WHERE id = ?').run(id)

    return result.changes > 0
  })
}
