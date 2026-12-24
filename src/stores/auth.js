import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useCartStore } from './cart'
import { useLibraryStore } from './library'

const API = 'https://khottaback.onrender.com/api'
const STORAGE_KEY = 'horouf_user'

const roleTitles = {
  admin: 'مدير النظام 👑',
  manager: 'المدير 📊',
  librarian: 'أمين المكتبة ✍️',
  member: 'قارئ / عضو 📖',
  user: 'قارئ / عضو 📖'
}

const makeAvatar = (name) => {
  const safeName = (name || 'م').trim()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
    <rect width="80" height="80" fill="#14213D"/>
    <text x="40" y="54" font-size="38" text-anchor="middle" fill="#FAF6EC">${safeName.charAt(0)}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const useAuthStore = defineStore('auth', () => {
  const getSaved = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY))
    } catch {
      return null
    }
  }

  const saved = getSaved()
  const user = ref(saved?.user ?? null)
  const token = ref(saved?.token ?? null)

  const isAuthenticated = computed(() => !!user.value && !!token.value)
  const isStaff = computed(() => ['admin', 'manager', 'librarian'].includes(user.value?.role))
  const isAdmin = computed(() => ['admin', 'manager'].includes(user.value?.role))

  const saveSession = (data) => {
    // إذا كان للمستخدم صورة حقيقية في قاعدة البيانات نعتمدها، وإلا نولد له صورة رمزية بالحرف
    const userAvatar = (data.user.avatar && String(data.user.avatar).trim().length > 0)
      ? data.user.avatar
      : makeAvatar(data.user.name)

    user.value = {
      ...data.user,
      roleTitle: roleTitles[data.user.role] || roleTitles.member,
      balance: Number(data.user.balance ?? 0),
      avatar: userAvatar
    }

    token.value = data.token
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: user.value, token: token.value }))

    try {
      const cartStore = useCartStore()
      if (cartStore && typeof cartStore.loadUserData === 'function') {
        cartStore.loadUserData()
        cartStore.syncWithServer()
      }
    } catch {}

    try {
      const libraryStore = useLibraryStore()
      if (libraryStore) {
        libraryStore.reset()
        libraryStore.syncFromServer()
      }
    } catch {}

    return user.value
  }

  // دالة تحديث بيانات المستخدم المباشرة وحفظها في localStorage فوراً
  const updateUserData = (updatedUser) => {
    if (!user.value) return
    const newAvatar = (updatedUser.avatar && String(updatedUser.avatar).trim().length > 0)
      ? updatedUser.avatar
      : user.value.avatar

    user.value = {
      ...user.value,
      ...updatedUser,
      avatar: newAvatar
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: user.value, token: token.value }))
  }

  const login = async (credentials, pass) => {
    const email = typeof credentials === 'object' ? credentials.email : credentials
    const password = typeof credentials === 'object' ? credentials.password : pass

    let res
    try {
      res = await fetch(API + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, password })
      })
    } catch {
      throw new Error('تعذر الاتصال بالسيرفر')
    }

    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.message || 'البريد أو كلمة المرور غير صحيحة')
    return saveSession(data)
  }

  // دعم إرسال ملف الصورة avatar_file كـ FormData
  const register = async (formData) => {
    let res
    try {
      if (formData.avatarFile instanceof File) {
        const fd = new FormData()
        fd.append('name', formData.name)
        fd.append('email', formData.email)
        fd.append('password', formData.password)
        fd.append('password_confirmation', formData.password_confirmation)
        fd.append('avatar_file', formData.avatarFile)

        res = await fetch(API + '/register', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: fd
        })
      } else {
        res = await fetch(API + '/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData)
        })
      }
    } catch {
      throw new Error('تعذر الاتصال بالسيرفر')
    }

    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.message || 'تعذر إنشاء الحساب')
    return saveSession(data)
  }

  const logout = () => {
    if (token.value) {
      fetch(API + '/logout', {
        method: 'POST',
        headers: { Accept: 'application/json', Authorization: `Bearer ${token.value}` }
      }).catch(() => {})
    }

    try {
      const cartStore = useCartStore()
      if (cartStore) {
        cartStore.clearCart()
        cartStore.loadUserData()
      }
    } catch {}

    user.value = null
    token.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    user,
    token,
    isAuthenticated,
    isStaff,
    isAdmin,
    login,
    register,
    logout,
    updateUserData
  }
})