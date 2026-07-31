'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PostForm } from "../_components/PostForm"
import type { CreatePostRequestBody } from "../../../api/admin/posts/route"
import type { Category, CategoriesIndexResponse } from "../../../api/admin/categories/route"


export default function Page() {
  const router = useRouter()

  // フォームの入力値(新規作成なので、最初は全部空っぽ)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([])

  // チェックボックスの選択肢として使うカテゴリー一覧
  const [allCategories, setAllCategories] = useState<Category[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)

  // カテゴリー一覧だけ取得すればいい(記事データを取る必要はない)
  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch('/api/admin/categories')
      const { categories }: CategoriesIndexResponse = await res.json()
      setAllCategories(categories)
    }

    fetcher()
  }, [])

  // 作成ボタンが押されたときの処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)

      const body: CreatePostRequestBody = {
        title,
        content,
        thumbnailUrl,
        categories: selectedCategories.map((c) => ({ id: c.id })),
      }

      await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      alert('記事を作成しました。')
      router.push('/admin/posts')
    } catch (error) {
      console.error('記事の作成に失敗しました:', error)
      alert('記事の作成に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">記事作成</h1>
      </div>

      <PostForm
        mode="new"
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
        disabled={isSubmitting}
      />
    </div>
  )
}