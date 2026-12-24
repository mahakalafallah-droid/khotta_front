import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useAuthStore } from './auth'
import { apiFetch } from '@/services/api'

export const useCartStore = defineStore('cart', () => {
  const authStore = useAuthStore()

  const cartItems = ref([])
  const purchasedBookIds = ref([])
  const borrowedBooks = ref([])

  // تحميل بيانات المستخدم من الذاكرة المحلية
  const loadUserData = () => {
    const uid = authStore.user?.id
    if (!uid) {
      cartItems.value = []
      purchasedBookIds.value = []
      borrowedBooks.value = []
      return
    }
    try {
      cartItems.value = JSON.parse(localStorage.getItem(`horouf_cart_${uid}`) || '[]')
      purchasedBookIds.value = JSON.parse(localStorage.getItem(`horouf_purchased_${uid}`) || '[]')
      borrowedBooks.value = JSON.parse(localStorage.getItem(`horouf_borrowed_${uid}`) || '[]')
    } catch {
      cartItems.value = []
      purchasedBookIds.value = []
      borrowedBooks.value = []
    }
  }

  // استدعاء فوري عند إنشاء المتجر
  loadUserData()

  const saveCart = () => {
    const uid = authStore.user?.id
    if (uid) localStorage.setItem(`horouf_cart_${uid}`, JSON.stringify(cartItems.value))
  }

  const savePurchased = () => {
    const uid = authStore.user?.id
    if (uid) localStorage.setItem(`horouf_purchased_${uid}`, JSON.stringify(purchasedBookIds.value))
  }

  const saveBorrowed = () => {
    const uid = authStore.user?.id
    if (uid) localStorage.setItem(`horouf_borrowed_${uid}`, JSON.stringify(borrowedBooks.value))
  }

  // لدعم أي صفحة تستخدم items أو cartItems
  const items = computed(() => cartItems.value)
  const cartCount = computed(() => cartItems.value.length)
  const cartTotal = computed(() =>
    cartItems.value.reduce((sum, item) => sum + (Number(item.price) || 0), 0)
  )
  const total = computed(() => cartTotal.value)

  const isPurchased = (bookId) => {
    if (!authStore.isAuthenticated) return false
    return purchasedBookIds.value.includes(Number(bookId))
  }

  const isBorrowed = (bookId) => {
    if (!authStore.isAuthenticated) return false
    return borrowedBooks.value.some((b) => Number(b.id) === Number(bookId))
  }

  const addToCart = (book) => {
    if (!authStore.isAuthenticated) {
      return { success: false, needAuth: true, message: 'يجب تسجيل الدخول أولاً لإضافة كتب إلى السلة!' }
    }
    if (isPurchased(book.id)) {
      return { success: false, message: 'هذا الكتاب بحوزتك ومملوك لك بالفعل! ✓' }
    }
    if (cartItems.value.some((i) => Number(i.id) === Number(book.id))) {
      return { success: false, message: 'الكتاب موجود في السلة مسبقاً.' }
    }
    cartItems.value.push(book)
    saveCart()
    return { success: true, message: 'تمت إضافة الكتاب للسلة بنجاح 🛒' }
  }

  const removeFromCart = (bookId) => {
    cartItems.value = cartItems.value.filter((i) => Number(i.id) !== Number(bookId))
    saveCart()
  }

  const checkoutCart = async () => {
    if (!authStore.isAuthenticated) return { success: false, needAuth: true }
    if (cartItems.value.length === 0) return { success: false, message: 'السلة فارغة!' }

    const currentBalance = Number(authStore.user?.balance || 0)
    if (currentBalance < cartTotal.value) {
      return { 
        success: false, 
        message: `رصيدك الحالي (${currentBalance} ر.س) لا يكفي لإتمام الطلب بقيمة (${cartTotal.value} ر.س)!` 
      }
    }

    try {
      const res = await apiFetch('/orders', {
        method: 'POST',
        body: JSON.stringify({
          items: cartItems.value.map((item) => ({
            book_id: item.id,
            quantity: item.quantity || 1
          }))
        })
      })

      if (res.new_balance !== undefined && authStore.user) {
        authStore.user.balance = Number(res.new_balance)
        const saved = JSON.parse(localStorage.getItem('horouf_user') || '{}')
        saved.user = authStore.user
        localStorage.setItem('horouf_user', JSON.stringify(saved))
      }

      cartItems.value.forEach((item) => {
        const id = Number(item.id)
        if (!purchasedBookIds.value.includes(id)) {
          purchasedBookIds.value.push(id)
        }
      })
      savePurchased()
      cartItems.value = []
      saveCart()

      return { success: true, message: 'تهانينا! تم شراء جميع الكتب وتفعيلها في حسابك بنجاح 🎉' }
    } catch (e) {
      return { success: false, message: e.message || 'تعذر إتمام الطلب' }
    }
  }

  const borrowBook = async (book) => {
    if (!authStore.isAuthenticated) {
      return { success: false, needAuth: true, message: 'يجب تسجيل الدخول أولاً لتتمكن من الاستعارة!' }
    }
    if (isBorrowed(book.id)) return { success: false, message: 'أنت مستعير لهذا الكتاب حالياً!' }
    if (isPurchased(book.id)) return { success: false, message: 'الكتاب مملوك لك بالفعل!' }

    try {
      const res = await apiFetch('/borrowings', {
        method: 'POST',
        body: JSON.stringify({ book_id: book.id })
      })

      const data = res.data || res
      borrowedBooks.value.push({
        ...book,
        borrowingId: data.id,
        borrowDate: data.borrowed_at || new Date().toLocaleDateString('ar-EG'),
        expiryDate: data.due_date || '',
        daysLeft: 14
      })
      saveBorrowed()

      return { success: true, message: 'تمت استعارة الكتاب لمدة 14 يوماً بنجاح ⏳' }
    } catch (e) {
      return { success: false, message: e.message || 'تعذر إتمام الاستعارة' }
    }
  }

  const clearCart = () => {
    cartItems.value = []
    saveCart()
  }

  const syncWithServer = async () => {
    if (!authStore.isAuthenticated) return
    try {
      const [ordersRes, borrowingsRes] = await Promise.allSettled([
        apiFetch('/orders'),
        apiFetch('/borrowings')
      ])

      if (ordersRes.status === 'fulfilled') {
        const orders = ordersRes.value?.data || ordersRes.value || []
        const ids = new Set(purchasedBookIds.value)
        orders.forEach(order => {
          if (order.status !== 'cancelled') {
            order.items?.forEach(i => ids.add(Number(i.book_id || i.book?.id)))
          }
        })
        purchasedBookIds.value = Array.from(ids)
        savePurchased()
      }

      if (borrowingsRes.status === 'fulfilled') {
        const borrows = borrowingsRes.value?.data || borrowingsRes.value || []
        borrowedBooks.value = borrows.filter(b => b.status === 'active')
        saveBorrowed()
      }
    } catch {}
  }

  return {
    cartItems,
    items,
    cartCount,
    cartTotal,
    total,
    purchasedBookIds,
    borrowedBooks,
    isPurchased,
    isBorrowed,
    addToCart,
    removeFromCart,
    checkoutCart,
    borrowBook,
    clearCart,
    loadUserData,
    syncWithServer
  }
})