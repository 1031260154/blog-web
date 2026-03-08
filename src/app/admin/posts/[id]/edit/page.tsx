'use client'

import Header from '@/components/Header'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import {
  getAdminPosts,
  updateAdminPost,
  uploadCoverImage,
} from '@/lib/api'
import { getAdminToken } from '@/lib/auth'
import { useParams, useRouter } from 'next/navigation'
import { FormEvent, useEffect, useState } from 'react'

export default function EditAdminPostPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()

  const postId = Number(params.id)

  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [summary, setSummary] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [published, setPublished] = useState(false)

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadPost() {
      const token = getAdminToken()

      if (!token) {
        router.replace('/admin/login')
        return
      }

      if (Number.isNaN(postId)) {
        setError('文章 ID 无效')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')

        const posts = await getAdminPosts(token)
        const post = posts.find((item) => item.id === postId)

        if (!post) {
          setError('没有找到这篇文章')
          setLoading(false)
          return
        }

        setTitle(post.title)
        setSlug(post.slug)
        setSummary(post.summary || '')
        setContent(post.content)
        setCoverImage(post.coverImage || '')
        setPublished(post.published)
      } catch {
        setError('加载文章失败，请稍后重试')
      } finally {
        setLoading(false)
      }
    }

    loadPost()
  }, [postId, router])

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
  }

  async function handleUpload(file: File) {
    const token = getAdminToken()

    if (!token) {
      router.replace('/admin/login')
      return
    }

    try {
      setUploading(true)
      setError('')
      const result = await uploadCoverImage(token, file)
      setCoverImage(result.url)
    } catch {
      setError('上传封面图失败，请重试')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const token = getAdminToken()

    if (!token) {
      router.replace('/admin/login')
      return
    }

    try {
      setSubmitting(true)
      setError('')

      await updateAdminPost(token, postId, {
        title,
        slug,
        summary,
        content,
        coverImage,
        published,
      })

      router.push('/admin/posts')
    } catch {
      setError('更新文章失败，请检查内容后重试')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="mx-auto max-w-5xl px-6 py-10">
          <div className="rounded-2xl bg-white p-8 shadow-sm">加载中...</div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="mb-6 text-3xl font-bold">编辑文章</h1>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium">标题</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="请输入文章标题"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(generateSlug(e.target.value))}
                placeholder="例如：my-first-real-post"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="mt-2 text-sm text-gray-500">
                建议使用小写字母、数字和中划线。
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">封面图</label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    handleUpload(file)
                  }
                }}
                className="block w-full text-sm"
              />

              {uploading ? (
                <p className="mt-2 text-sm text-gray-500">上传中...</p>
              ) : null}

              {coverImage ? (
                <img
                  src={coverImage}
                  alt="封面预览"
                  className="mt-4 h-56 w-full rounded-2xl object-cover"
                />
              ) : null}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">摘要</label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={3}
                placeholder="请输入文章摘要"
                className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  正文（Markdown）
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={16}
                  placeholder={`# 文章标题

这里写正文，支持 Markdown。

## 小标题

- 列表 1
- 列表 2

**加粗文字**
`}
                  className="w-full rounded-lg border px-4 py-3 font-mono outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  实时预览
                </label>
                <div className="min-h-[390px] rounded-lg border bg-white p-4">
                  {content ? (
                    <MarkdownRenderer content={content} />
                  ) : (
                    <p className="text-sm text-gray-400">
                      这里会显示 Markdown 预览
                    </p>
                  )}
                </div>
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm font-medium">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              已发布
            </label>

            {error ? (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            ) : null}

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={submitting || uploading}
                className="rounded-lg bg-black px-5 py-3 text-white disabled:opacity-60"
              >
                {submitting ? '保存中...' : '保存修改'}
              </button>

              <button
                type="button"
                onClick={() => router.push('/admin/posts')}
                className="rounded-lg border px-5 py-3"
              >
                返回列表
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}