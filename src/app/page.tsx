"use client";

import Link from "next/link";
import styles from "./_styles/page.module.css";
import { useEffect, useState } from "react";
import { Post } from "./_components/types";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts"
        );
        const data = await res.json()
        setPosts(data.posts)
      } finally {
        setIsLoading(false);
      }
    };

    fetcher();
  }, []);

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  return (
    <div className={styles.container}>
      {posts.map(elem => (
        <Link href={`/posts/${elem.id}`} key={elem.id} className={styles.box}>
          <div className={styles.flex}>
            <div className={styles.date}>{elem.createdAt}</div>
            <div>
              {elem.categories.map(category =>
                <span key={category} className={styles.category}>{category}</span>
              )}
            </div>
          </div>
          <h1 className={styles.title}>{elem.title}</h1>
          <div className={styles.content} dangerouslySetInnerHTML={{ __html: elem.content }}></div>
        </Link>
      ))}
    </div>
  );
}
