export type Post = {
  id: number
  title: string
  slug: string
  summary: string
  content: string
  createdAt: string
}

export const mockPosts: Post[] = [
  {
    id: 1,
    title: '我的第一篇博客',
    slug: 'my-first-post',
    summary: '这是博客的第一篇文章摘要，用来测试列表和详情页。',
    content:
      '这是文章正文内容。现在我们先用假数据把前端页面做出来，后面再接 NestJS 和数据库。',
    createdAt: '2026-03-07',
  },
  {
    id: 2,
    title: '如何从 0 搭建个人博客',
    slug: 'build-blog-from-zero',
    summary: '这篇文章介绍从前端到后端，再到部署上线的完整路径。',
    content:
      '先完成前端页面骨架，再做后端接口，最后接数据库和部署，这是最稳妥的开发顺序。',
    createdAt: '2026-03-07',
  },
]