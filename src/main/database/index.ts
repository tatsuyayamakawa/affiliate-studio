import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'

let db: Database.Database

export function initializeDatabase(): void {
  const dbPath = join(app.getPath('userData'), 'affiliate-studio.db')

  db = new Database(dbPath)

  // SQLiteの基本設定
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')

  // キーワード保存テーブル
  db.exec(`
    CREATE TABLE IF NOT EXISTS keywords (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      keyword TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // 参考アカウント・投稿保存テーブル
  db.exec(`
    CREATE TABLE IF NOT EXISTS reference_accounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      url TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)

  console.log('SQLite database initialized:', dbPath)
}

export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('Database has not been initialized')
  }

  return db
}
