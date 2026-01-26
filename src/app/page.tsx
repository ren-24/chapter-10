"use client";

import Link from "next/link";
import styles from "./_styles/page.module.css";
import { useEffect, useState } from "react";
// import { Post } from "./_types/types";
import { MicroCmsPost } from "./_types/MicroCmsPost";


export default function Home() {
  const [posts, setPosts] = useState<MicroCmsPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetcher = async () => {
      try {
        const res = await fetch(
          "https://zpfgd2u1t7.microcms.io/api/v1/posts",
          {
            headers: {
              'X-MICROCMS-API-KEY': process.env
                .NEXT_PUBLIC_MICROCMS_API_KEY as string,
            },
          })
        const {contents} = await res.json()
        setPosts(contents)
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
                <span key={category.id} className={styles.category}>{category.name}</span>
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
