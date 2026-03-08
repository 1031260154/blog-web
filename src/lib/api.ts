export type PostListItem = {
  id: number
  title: string
  slug: string
  summary: string | null
  coverImage: string | null
  publishedAt: string | null
  createdAt: string
  author: {
    id: number
    name: string | null
    email: string
  }
}

export type PostDetail = {
  id: number
  title: string
  slug: string
  summary: string | null
  content: string
  coverImage: string | null
  published: boolean
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  author: {
    id: number
    name: string | null
    email: string
  }
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'

export async function getPublishedPosts(): Promise<PostListItem[]> {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('获取文章列表失败')
  }

  return response.json()
}

export async function getPostBySlug(slug: string): Promise<PostDetail> {
  const response = await fetch(`${API_BASE_URL}/posts/${slug}`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('获取文章详情失败')
  }

  return response.json()
}

export type LoginResponse = {
  access_token: string
  user: {
    id: number
    email: string
    name: string | null
    role: string
  }
}

export async function loginAdmin(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      password,
    }),
  })

  if (!response.ok) {
    throw new Error('邮箱或密码错误')
  }

  return response.json()
}

export type AdminPostItem = {
  id: number
  title: string
  slug: string
  summary: string | null
  content: string
  coverImage: string | null
  published: boolean
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  author: {
    id: number
    name: string | null
    email: string
  }
}

export async function getAdminPosts(token: string): Promise<AdminPostItem[]> {
  const response = await fetch(`${API_BASE_URL}/posts/admin/all`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('获取后台文章列表失败')
  }

  return response.json()
}

export type CreateAdminPostInput = {
  title: string
  slug: string
  summary?: string
  content: string
  coverImage?: string
  published?: boolean
}

export async function createAdminPost(
  token: string,
  input: CreateAdminPostInput,
) {
  const response = await fetch(`${API_BASE_URL}/posts/admin`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('创建文章失败')
  }

  return response.json()
}

export async function deleteAdminPost(token: string, id: number) {
  const response = await fetch(`${API_BASE_URL}/posts/admin/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!response.ok) {
    throw new Error('删除文章失败')
  }

  return response.json()
}

export type UpdateAdminPostInput = {
  title: string
  slug: string
  summary?: string
  content: string
  coverImage?: string
  published?: boolean
}

export async function updateAdminPost(
  token: string,
  id: number,
  input: UpdateAdminPostInput,
) {
  const response = await fetch(`${API_BASE_URL}/posts/admin/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error('更新文章失败')
  }

  return response.json()
}

export async function uploadCoverImage(token: string, file: File) {
  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE_URL}/upload/image`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })

  if (!response.ok) {
    throw new Error('上传封面图失败')
  }

  return response.json() as Promise<{ filename: string; url: string }>
}






