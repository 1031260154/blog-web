const TOKEN_KEY = 'blog_admin_token'

export function setAdminToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function removeAdminToken() {
  localStorage.removeItem(TOKEN_KEY)
}