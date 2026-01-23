import Link from "next/link";
import styles from "./../_styles/Header.module.css"

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.link}>
        Blog
      </Link>
      <Link href="/inquiry" className={styles.link}>
        お問い合わせ
      </Link>
    </header>
  )
}