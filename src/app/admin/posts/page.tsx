'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import type { PostIndexResponse } from "../../api/admin/posts/route"

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<PostIndexResponse["posts"] | null>(null)

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch('/api/admin/posts')
      const { posts }: PostIndexResponse = await res.json()
      setPosts(posts)
    }

    fetcher()
  }, [])

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold">記事一覧</h1>
        <Link
          href="/admin/posts/new"
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
        >
          新規作成
        </Link>
      </div>

      <div>
        {posts === null && (
          <p className="text-gray-500">読み込み中...</p>
        )}

        {posts !== null && posts.length === 0 && (
          <p className="text-gray-500">記事がありません</p>
        )}

        {posts?.map((post) => (
          <Link
            key={post.id}
            href={`/admin/posts/${post.id}`}
            className="block py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <p className="font-bold text-gray-900">{post.title}</p>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(post.createdAt).toLocaleDateString('ja-JP')}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}