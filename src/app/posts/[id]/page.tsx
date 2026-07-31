'use client'

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import styles from "../../_styles/page.module.css"
import Image from "next/image"
import type { PostShowResponse } from "../../api/posts/[id]/route"

export default function Page() {
  const [post, setPost] = useState<PostShowResponse["post"] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { id } = useParams()

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(`/api/posts/${id}`)
        const { post }: PostShowResponse = await res.json()
        setPost(post)
      } catch (error) {
        console.error("データ取得エラー", error)
      } finally {
        setIsLoading(false)
      }
    }
    fetcher()
  }, [id])

  if (isLoading) return <div>読み込み中...</div>

  if (!post) return <div>記事が見つかりません。</div>

  return (
    <div className={styles.container}>
      <Image
        src={post.thumbnailUrl}
        height={400}
        width={800}
        alt={`${post.title}の画像`}
        className={styles.img}
      />
      <div className={styles.flex}>
        <div className={styles.date}>
          {new Date(post.createdAt).toLocaleDateString('ja-JP')}
        </div>
        <div>
          {post.postCategories.map((pc) => (
            <span key={pc.category.id} className={styles.category}>
              {pc.category.name}
            </span>
          ))}
        </div>
      </div>
      <h1 className={styles.title}>{post.title}</h1>
      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: post.content }}
      ></div>
    </div>
  )
}