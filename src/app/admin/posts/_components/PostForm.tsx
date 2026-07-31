'use client'

import { useState } from "react"
import { Category } from "../../../api/admin/categories/route"

// このフォームが受け取る props(親から渡されるデータや関数)の型
type Props = {
  mode: 'new' | 'edit'          // 新規作成なのか編集なのかの区別
  title: string
  setTitle: (title: string) => void
  content: string
  setContent: (content: string) => void
  thumbnailUrl: string
  setThumbnailUrl: (url: string) => void
  selectedCategories: Category[]
  setSelectedCategories: (categories: Category[]) => void
  allCategories: Category[]
  onSubmit: (e: React.FormEvent) => void
  onDelete?: () => void          // 編集モードのときだけ使うので「?」で任意にする
  disabled: boolean
}

export const PostForm = ({
  mode,
  title,
  setTitle,
  content,
  setContent,
  thumbnailUrl,
  setThumbnailUrl,
  selectedCategories,
  setSelectedCategories,
  allCategories,
  onSubmit,
  onDelete,
  disabled,
}: Props) => {

  const [isOpen, setIsOpen] = useState(false)

  // チェックボックスのON/OFF切り替え
  const toggleCategory = (category: Category) => {
    const isSelected = selectedCategories.some((c) => c.id === category.id)

    if (isSelected) {
      setSelectedCategories(selectedCategories.filter((c) => c.id !== category.id))
    } else {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-2xl">
      <div>
        <label className="block text-sm font-medium mb-1">タイトル</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">サムネイルURL</label>
        <input
          type="text"
          value={thumbnailUrl}
          onChange={(e) => setThumbnailUrl(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">本文</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          className="w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">カテゴリー</label>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 flex items-center justify-between bg-white"
        >
          <span>
            {selectedCategories.length === 0
              ? 'カテゴリーを選択'
              : selectedCategories.map((c) => c.name).join(', ')}
          </span>
          <span>▼</span>
        </button>

        {isOpen && (
          <div className="space-y-2 mt-2 border border-gray-200 rounded-md p-3">
            {allCategories.map((category) => (
              <label key={category.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedCategories.some((c) => c.id === category.id)}
                  onChange={() => toggleCategory(category)}
                />
                <span>{category.name}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between pt-4">
        {mode === 'edit' && onDelete && (
          <button
            type="button"
            onClick={onDelete}
            disabled={disabled}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            削除する
          </button>
        )}

        <button
          type="submit"
          disabled={disabled}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors ml-auto"
        >
          {disabled ? '送信中...' : mode === 'edit' ? '更新する' : '作成する'}
        </button>
      </div>
    </form>
  )
}