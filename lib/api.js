const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

// Helper function to get auth token
export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token')
  }
  return null
}

// Helper function to make API calls
export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`
  const token = getAuthToken()

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'API request failed')
    }

    return { success: true, data, status: response.status }
  } catch (error) {
    return { success: false, error: error.message }
  }
}

// Auth API calls
export const authAPI = {
  login: (email, password) =>
    apiCall('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  loginWithGoogle: (token) =>
    apiCall('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),

  signup: (email, password, name) =>
    apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  verifyToken: (token) =>
    apiCall('/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ token }),
      headers: { Authorization: `Bearer ${token}` },
    }),

  logout: () =>
    apiCall('/auth/logout', {
      method: 'POST',
    }),
}

// Dashboard API calls
export const dashboardAPI = {
  getStats: () =>
    apiCall('/dashboard/stats', {
      method: 'GET',
    }),

  getExpenses: (filters = {}) =>
    apiCall('/dashboard/expenses', {
      method: 'GET',
      query: new URLSearchParams(filters).toString(),
    }),

  getTransactions: (limit = 10, offset = 0) =>
    apiCall(`/dashboard/transactions?limit=${limit}&offset=${offset}`, {
      method: 'GET',
    }),

  getChartData: () =>
    apiCall('/dashboard/chart-data', {
      method: 'GET',
    }),
}

// Expense API calls
export const expenseAPI = {
  getAll: (filters = {}) =>
    apiCall('/expenses', {
      method: 'GET',
      query: new URLSearchParams(filters).toString(),
    }),

  getById: (id) =>
    apiCall(`/expenses/${id}`, {
      method: 'GET',
    }),

  create: (expense) =>
    apiCall('/expenses', {
      method: 'POST',
      body: JSON.stringify(expense),
    }),

  update: (id, expense) =>
    apiCall(`/expenses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expense),
    }),

  delete: (id) =>
    apiCall(`/expenses/${id}`, {
      method: 'DELETE',
    }),

  search: (query) =>
    apiCall(`/expenses/search?q=${encodeURIComponent(query)}`, {
      method: 'GET',
    }),
}

// User API calls
export const userAPI = {
  getProfile: () =>
    apiCall('/user/profile', {
      method: 'GET',
    }),

  updateProfile: (profile) =>
    apiCall('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),

  changePassword: (oldPassword, newPassword) =>
    apiCall('/user/change-password', {
      method: 'POST',
      body: JSON.stringify({ oldPassword, newPassword }),
    }),

  getSettings: () =>
    apiCall('/user/settings', {
      method: 'GET',
    }),

  updateSettings: (settings) =>
    apiCall('/user/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),
}

// Budget API calls
export const budgetAPI = {
  getAll: () =>
    apiCall('/budgets', {
      method: 'GET',
    }),

  getById: (id) =>
    apiCall(`/budgets/${id}`, {
      method: 'GET',
    }),

  create: (budget) =>
    apiCall('/budgets', {
      method: 'POST',
      body: JSON.stringify(budget),
    }),

  update: (id, budget) =>
    apiCall(`/budgets/${id}`, {
      method: 'PUT',
      body: JSON.stringify(budget),
    }),

  delete: (id) =>
    apiCall(`/budgets/${id}`, {
      method: 'DELETE',
    }),
}
