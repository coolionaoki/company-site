import { useEffect, useState } from 'react'
import { loadMemos, saveMemos } from './memoStorage'

const dateTimeFormat = new Intl.DateTimeFormat('ja-JP', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

const CATEGORIES = [
  { id: 'work', label: '仕事' },
  { id: 'personal', label: '個人' },
  { id: 'idea', label: 'アイデア' },
  { id: 'bar-exam', label: '司法試験' },
]

const ALL = 'all'

const categoryLabel = (id) =>
  CATEGORIES.find((category) => category.id === id)?.label ?? id

function App() {
  const [text, setText] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0].id)
  // 初回表示時にローカルストレージから読み込む（遅延初期化なので一度だけ実行される）
  const [memos, setMemos] = useState(loadMemos)
  const [filter, setFilter] = useState(ALL)
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')
  const [editCategory, setEditCategory] = useState(CATEGORIES[0].id)

  // 追加・編集・削除でメモが変わるたびにローカルストレージへ保存する
  useEffect(() => {
    saveMemos(memos)
  }, [memos])

  const trimmed = text.trim()
  const editTrimmed = editText.trim()
  const visibleMemos =
    filter === ALL ? memos : memos.filter((memo) => memo.category === filter)

  function handleSubmit(event) {
    event.preventDefault()
    if (!trimmed) return

    const memo = {
      id: crypto.randomUUID(),
      text: trimmed,
      category,
      createdAt: new Date().toISOString(),
    }
    setMemos((prev) => [memo, ...prev])
    setText('')
  }

  function startEdit(memo) {
    setEditingId(memo.id)
    setEditText(memo.text)
    setEditCategory(memo.category)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditText('')
  }

  function handleEditSubmit(event) {
    event.preventDefault()
    if (!editTrimmed) return

    setMemos((prev) =>
      prev.map((memo) =>
        memo.id === editingId
          ? { ...memo, text: editTrimmed, category: editCategory }
          : memo,
      ),
    )
    cancelEdit()
  }

  function handleDelete(id) {
    setMemos((prev) => prev.filter((memo) => memo.id !== id))
    if (id === editingId) cancelEdit()
  }

  return (
    <main className="app">
      <h1>メモアプリ</h1>

      <form className="memo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="メモを入力"
          aria-label="メモ"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="カテゴリ"
        >
          {CATEGORIES.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <button type="submit" disabled={!trimmed}>
          追加
        </button>
      </form>

      <div className="filter" role="group" aria-label="カテゴリで絞り込み">
        {[{ id: ALL, label: 'すべて' }, ...CATEGORIES].map((option) => (
          <button
            key={option.id}
            type="button"
            className={`filter-button category-${option.id}`}
            aria-pressed={filter === option.id}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {memos.length === 0 ? (
        <p className="empty">メモはまだありません</p>
      ) : visibleMemos.length === 0 ? (
        <p className="empty">
          「{categoryLabel(filter)}」のメモはありません
        </p>
      ) : (
        <ul className="memo-list">
          {visibleMemos.map((memo) => (
            <li key={memo.id} className="memo-item">
              {memo.id === editingId ? (
                <form className="memo-form" onSubmit={handleEditSubmit}>
                  <input
                    type="text"
                    value={editText}
                    onChange={(event) => setEditText(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') cancelEdit()
                    }}
                    aria-label="メモを編集"
                    autoFocus
                  />
                  <select
                    value={editCategory}
                    onChange={(event) => setEditCategory(event.target.value)}
                    aria-label="カテゴリを編集"
                  >
                    {CATEGORIES.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <button type="submit" disabled={!editTrimmed}>
                    保存
                  </button>
                  <button
                    type="button"
                    className="secondary"
                    onClick={cancelEdit}
                  >
                    キャンセル
                  </button>
                </form>
              ) : (
                <div className="memo-body">
                  <span className={`category-badge category-${memo.category}`}>
                    {categoryLabel(memo.category)}
                  </span>
                  <p className="memo-text">{memo.text}</p>
                  <div className="memo-actions">
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => startEdit(memo)}
                    >
                      編集
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => handleDelete(memo.id)}
                    >
                      削除
                    </button>
                  </div>
                </div>
              )}
              <time className="memo-date" dateTime={memo.createdAt}>
                {dateTimeFormat.format(new Date(memo.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
