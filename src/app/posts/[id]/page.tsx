"use client";

import { useEffect, useState } from "react";
import { Post } from "../../_components/types";
import { useParams } from "next/navigation";
import styles from "../../_styles/page.module.css";
import Image from "next/image";

export default function Page() {
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`
        );
        const { post } = await res.json();
        setPost(post);
      } catch (error) {
        console.error("データ取得エラー")
      } finally {
        setIsLoading(false);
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
        alt={`${post.thumbnailUrl}の画像`}
        className={styles.img}
      />
      <div className={styles.flex}>
        <div className={styles.date}>{post.createdAt}</div>
        <div>
          {post.categories.map(category => (
            <span key={category} className={styles.category}>{category}</span>
          ))}
        </div>
      </div>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post?.content ?? "" }}></div>
    </div>
  );
}