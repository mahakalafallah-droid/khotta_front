// const API_BASE = 'http://127.0.0.1:8000/api'
const API_BASE = 'https://khottaback.onrender.com/api' // ضعي رابط موقعك هنا
// baseURL: 'https://khottaback.onrender.com/api'

function getToken() {
  try {
    const saved = JSON.parse(localStorage.getItem('horouf_user'))
    return saved?.token || null
  } catch {
    return null
  }
}

export async function apiFetch(path, options = {}) {
  const token = getToken()
  const isFormData = options.body instanceof FormData

  const headers = {
    Accept: 'application/json',
    ...(!isFormData && options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.message || 'حدث خطأ في الاتصال بالخادم')
  }

  return data
}