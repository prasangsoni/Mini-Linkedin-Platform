interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

class ApiClient {
  private async request<T>(
    url: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      const data = await response.json()

      if (!response.ok) {
        return { error: data.error || 'Something went wrong' }
      }

      return { data }
    } catch (error) {
      return { error: 'Network error' }
    }
  }

  async register(userData: {
    email: string
    password: string
    fullName: string
    bio?: string
  }) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async login(credentials: { email: string; password: string }) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })
  }

  async logout() {
    return this.request('/api/auth/logout', {
      method: 'POST',
    })
  }

  async getCurrentUser() {
    return this.request('/api/me')
  }

  async getPosts() {
    return this.request('/api/posts')
  }

  async createPost(content: string) {
    return this.request('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ content }),
    })
  }

  async getUserProfile(userId: string) {
    return this.request(`/api/users/${userId}`)
  }
}

export const apiClient = new ApiClient()