"use client";

import { useEffect, useState } from "react";
// import { Post } from "../../_types/types";
import { useParams } from "next/navigation";
import styles from "../../_styles/page.module.css";
import Image from "next/image";
import { MicroCmsPost } from "../../_types/MicroCmsPost";
import Link from "next/link";

export default function Page() {
  // const [post, setPost] = useState<MicroCmsPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          `/api/posts/${id}`,
          {
            headers: {
              'X-MICROCMS-API-KEY': process.env
                .NEXT_PUBLIC_MICROCMS_API_KEY as string,
            },
          }
        );
        const data = await res.json();
        setPost(data);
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
        src={post.thumbnail.url}
        height={400}
        width={800}
        alt={`${post.thumbnail}の画像`}
        className={styles.img}
      />
      <div className={styles.flex}>
        <div className={styles.date}>{post.createdAt}</div>
        <div>
          {post.categories.map(category => (
            <span key={category.id} className={styles.category}>{category.name}</span>
          ))}
        </div>
      </div>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: post?.content ?? "" }}></div>
    </div>
  );
}