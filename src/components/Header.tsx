import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          我的博客
        </Link>

        <nav className="flex gap-6 text-sm text-gray-700">
          <Link href="/">首页</Link>
          <Link href="/about">关于</Link>
          <Link href="/admin/login">后台</Link>
        </nav>
      </div>
    </header>
  )
}