'use client'

import Header from '@/components/Header'
import { getAdminToken, removeAdminToken } from '@/lib/auth'
import { AdminPostItem, deleteAdminPost, getAdminPosts } from '@/lib/api'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function AdminPostsPage() {
  const router = useRouter()

  const [posts, setPosts] = useState<AdminPostItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)

  async function loadPosts() {
    const token = getAdminToken()

    if (!token) {
      router.replace('/admin/login')
      return
    }

    try {
      setLoading(true)
      setError('')
      const data = await getAdminPosts(token)
      setPosts(data)
    } catch {
      setError('获取文章列表失败，请重新登录后再试')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  function handleLogout() {
    removeAdminToken()
    router.push('/admin/login')
  }

  async function handleDelete(id: number, title: string) {
    const token = getAdminToken()

    if (!token) {
      router.replace('/admin/login')
      return
    }

    const confirmed = window.confirm(`确定要删除文章《${title}》吗？`)

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(id)
      setError('')
      await deleteAdminPost(token, id)
      setPosts((prev) => prev.filter((post) => post.id !== id))
    } catch {
      setError('删除文章失败，请稍后重试')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold">后台文章管理</h1>
            <p className="mt-2 text-sm text-gray-500">
              这里显示后台所有文章，包括草稿和已发布文章。
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/admin/posts/new"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white"
            >
              新建文章
            </Link>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-black px-4 py-2 text-white"
            >
              退出登录
            </button>
          </div>
        </div>

        {error ? (
          <div className="mb-6 rounded-2xl bg-red-50 p-6 text-red-600 shadow-sm">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="rounded-2xl bg-white p-6 shadow-sm">加载中...</div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-gray-500 shadow-sm">
            暂无文章
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                {post.coverImage ? (
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="mb-4 h-56 w-full rounded-xl object-cover"
                  />
                ) : null}

                <div className="mb-3 flex items-center justify-between gap-4">
                  <h2 className="text-xl font-bold">{post.title}</h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      post.published
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {post.published ? '已发布' : '草稿'}
                  </span>
                </div>

                <p className="mb-2 text-sm text-gray-500">slug：{post.slug}</p>

                <p className="mb-2 text-sm text-gray-500">
                  作者：{post.author.name || post.author.email}
                </p>

                <p className="mb-4 text-sm text-gray-500">
                  创建时间：{new Date(post.createdAt).toLocaleString('zh-CN')}
                </p>

                <p className="mb-4 text-gray-700">
                  {post.summary || '暂无摘要'}
                </p>

                <div className="flex gap-4 text-sm">
                  <Link
                    href={`/posts/${post.slug}`}
                    className="text-blue-600 hover:underline"
                  >
                    查看前台页面
                  </Link>

                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="text-amber-600 hover:underline"
                  >
                    编辑文章
                  </Link>

                  <button
                    onClick={() => handleDelete(post.id, post.title)}
                    disabled={deletingId === post.id}
                    className="text-red-600 hover:underline disabled:opacity-60"
                  >
                    {deletingId === post.id ? '删除中...' : '删除文章'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}