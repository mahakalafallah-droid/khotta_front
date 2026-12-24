// src/services/api.js

const BASE_URL = import.meta.env.VITE_API_URL || 'https://khottaback.onrender.com/api'

export async function apiFetch(endpoint, options = {}) {
  let token = null
  try {
    const saved = localStorage.getItem('horouf_user')
    if (saved) {
      token = JSON.parse(saved)?.token
    }
  } catch (e) {
    token = null
  }

  const headers = {
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${cleanEndpoint}`

  const response = await fetch(url, {
    ...options,
    headers
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'حدث خطأ في الاتصال بالخادم')
  }

  return data
}