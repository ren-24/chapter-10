'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import { PostIndexResponse } from "../api/admin/posts/route"

export default function Page() {
  const [posts, setPosts] = useState<PostIndexResponse['posts']>([])

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch('/api/admin/posts')
      const { posts }: PostIndexResponse = await res.json()
      setPosts(posts)
    }

    fetcher()
  },[])

  return(
    <div>
      <div>
        <h1>記事一覧</h1>
        <button>
          <Link href="/admin/posts/new">新規作成</Link>
        </button>
      </div>

      <div>
        {posts.map((post) => {
          return (
            <Link href={`/admin/posts/${post.id}`} key={post.id}>
              <div>
                <div>{post.title}</div>

              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}