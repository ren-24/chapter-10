'use client'

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { PostForm } from "../_components/PostForm"
import type { PostShowResponse, UpdatePostRequestBody } from "../../../api/admin/posts/[id]/route"
import type { Category, CategoriesIndexResponse } from "../../../api/admin/categories/route"

export default function Page() {
  const { id } = useParams()
  const router = useRouter()

  // フォームの入力値(初期値は空)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([])

  // カテゴリー一覧(チェックボックスの選択肢として全部表示するため)
  const [allCategories, setAllCategories] = useState<Category[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)

  // 記事詳細とカテゴリー一覧を取得して、フォームの初期値にセット
  useEffect(() => {
    const fetcher = async () => {
      const [postRes, categoriesRes] = await Promise.all([
        fetch(`/api/admin/posts/${id}`),
        fetch('/api/admin/categories'),
      ])

      const { post }: PostShowResponse = await postRes.json()
      const { categories }: CategoriesIndexResponse = await categoriesRes.json()

      setTitle(post.title)
      setContent(post.content)
      setThumbnailUrl(post.thumbnailUrl)
      setSelectedCategories(post.postCategories.map((pc) => pc.category))
      setAllCategories(categories)
    }

    fetcher()
  }, [id])

  // 更新ボタンが押されたときの処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() // フォームのデフォルト動作(ページリロード)を止める

    try {
      setIsSubmitting(true)

      const body: UpdatePostRequestBody = {
        title,
        content,
        thumbnailUrl,
        categories: selectedCategories.map((c) => ({ id: c.id })),
      }

      await fetch(`/api/admin/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      alert('記事を更新しました。')
      router.push('/admin/posts')
    } catch (error) {
      console.error('記事の更新に失敗しました:', error)
      alert('記事の更新に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  // 削除ボタンが押されたときの処理
  const handleDelete = async () => {
    if (!confirm('記事を削除しますか?')) return

    try {
      setIsSubmitting(true)

      await fetch(`/api/admin/posts/${id}`, {
        method: 'DELETE',
      })

      alert('記事を削除しました。')
      router.push('/admin/posts')
    } catch (error) {
      console.error('記事の削除に失敗しました:', error)
      alert('記事の削除に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">記事編集</h1>
      </div>

      <PostForm
        mode="edit"
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        thumbnailUrl={thumbnailUrl}
        setThumbnailUrl={setThumbnailUrl}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        allCategories={allCategories}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
        disabled={isSubmitting}
      />
    </div>
  )
}