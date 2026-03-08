import Header from '@/components/Header'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="mb-4 text-3xl font-bold">关于我</h1>
          <p className="leading-8 text-gray-700">
            你好，这里是我的个人博客。我会在这里记录编程学习、项目搭建过程，以及对技术和生活的一些想法。
          </p>
        </div>
      </main>
    </div>
  )
}