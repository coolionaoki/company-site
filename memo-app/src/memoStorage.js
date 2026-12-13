const STORAGE_KEY = 'memo-app:memos'

const isMemo = (value) =>
  value !== null &&
  typeof value === 'object' &&
  typeof value.id === 'string' &&
  typeof value.text === 'string' &&
  typeof value.category === 'string' &&
  typeof value.createdAt === 'string'

// ローカルストレージからメモを読み込む。未保存・壊れたデータのときは空配列を返す。
export function loadMemos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return []

    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter(isMemo) : []
  } catch (error) {
    console.error('メモの読み込みに失敗しました', error)
    return []
  }
}

// メモ一覧をローカルストレージに保存する。容量超過などで失敗しても画面は止めない。
export function saveMemos(memos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
  } catch (error) {
    console.error('メモの保存に失敗しました', error)
  }
}
