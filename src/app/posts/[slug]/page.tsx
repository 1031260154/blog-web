import Header from '@/components/Header'
import MarkdownRenderer from '@/components/MarkdownRenderer'
import { getPostBySlug } from '@/lib/api'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function PostDetailPage({ params }: PageProps) {
  const { slug } = await params

  try {
    const post = await getPostBySlug(slug)

    return (
      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="mx-auto max-w-4xl px-6 py-10">
          <article className="rounded-2xl bg-white p-8 shadow-sm">
            {post.coverImage ? (
              <img
                src={post.coverImage}
                alt={post.title}
                className="mb-6 h-72 w-full rounded-2xl object-cover"
              />
            ) : null}

            <h1 className="mb-3 text-4xl font-bold">{post.title}</h1>

            <p className="mb-3 text-sm text-gray-500">
              作者：{post.author.name || post.author.email}
            </p>

            <p className="mb-8 text-sm text-gray-500">
              发布时间：
              {new Date(post.publishedAt || post.createdAt).toLocaleString(
                'zh-CN',
              )}
            </p>

            {post.summary ? (
              <div className="mb-6 rounded-lg bg-gray-100 p-4 text-gray-700">
                {post.summary}
              </div>
            ) : null}

            <MarkdownRenderer content={post.content} />
          </article>
        </main>
      </div>
    )
  } catch {
    notFound()
  }
}