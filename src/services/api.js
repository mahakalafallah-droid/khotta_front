// src/services/api.js

const BASE_URL = import.meta.env.VITE_API_URL || 'https://khottaback.onrender.com/api'

export async function apiFetch(endpoint, options = {}) {
  // جلب التوكن في حال كان المستخدم مسجل دخول
  const token = JSON.parse(localStorage.getItem('horouf_user') || '{}')?.token

  const headers = {
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  // إذا لم يكن الطلب عبارة عن FormData نرسل هيدر JSON
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  // بناء الرابط الكامل
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = endpoint.startsWith('http') ? endpoint : `${BASE_URL}${cleanEndpoint}`

  const response = await fetch(url, {
    ...options,
    headers
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'حدث خطأ أثناء جلب البيانات')
  }

  return data
}