import Link from "next/link"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      {/* サイドバー */}
      <nav className="w-64 bg-gray-50 border-r border-gray-200 p-4">
        <Link
          href="/admin/posts"
          className="block px-3 py-2 rounded-md hover:bg-gray-200 transition-colors"
        >
          記事一覧
        </Link>

        <Link
          href="/admin/categories"
          className="block px-3 py-2 rounded-md hover:bg-gray-200 transition-colors"
        >
          カテゴリー一覧
        </Link>
      </nav>

      {/* メイン */}
      <div className="flex-1">{children}</div>
    </div>
  )
}