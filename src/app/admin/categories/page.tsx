'use client'

import { useEffect, useState } from "react"
import type { CategoriesIndexResponse, CreateCategoryRequestBody } from "../../api/admin/categories/route"

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<CategoriesIndexResponse["categories"] | null>(null)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const fetchCategories = async () => {
    const res = await fetch('/api/admin/categories')
    const { categories }: CategoriesIndexResponse = await res.json()
    setCategories(categories)
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)

      const body: CreateCategoryRequestBody = { name: newCategoryName }

      await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      setNewCategoryName('')
      await fetchCategories()
    } catch (error) {
      console.error('カテゴリーの作成に失敗しました:', error)
      alert('カテゴリーの作成に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  // どのidを削除するか
  const handleDelete = async (id: number) => {
    if (!confirm('本当に削除しますか?')) return

    try {
      setIsDeleting(true)

      await fetch(`/api/admin/categories/${id}`, {
        method: 'DELETE',
      })

      await fetchCategories()
    } catch (error) {
      console.error('カテゴリーの削除に失敗しました:', error)
      alert('カテゴリーの削除に失敗しました。')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-xl font-bold mb-6">カテゴリー一覧</h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="新しいカテゴリー名"
          className="flex-1 border border-gray-300 rounded-md px-3 py-2"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
        >
          {isSubmitting ? '作成中...' : '追加する'}
        </button>
      </form>

      {/* カテゴリー一覧(削除ボタン付き) */}
      <div>
        {categories === null && <p className="text-gray-500">読み込み中...</p>}

        {categories?.map((category) => (
          <div
            key={category.id}
            className="flex items-center justify-between py-3 border-b border-gray-200"
          >
            <span>{category.name}</span>

            <button
              type="button"
              onClick={() => handleDelete(category.id)}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-800 text-sm font-medium"
            >
              削除する
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}