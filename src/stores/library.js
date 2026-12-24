import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiFetch } from '@/services/api'
import { useAuthStore } from './auth'

export const useLibraryStore = defineStore('library', () => {
  const authStore = useAuthStore()

  const purchasedIds = ref([])
  const borrowedIds = ref([])
  const loadedForUserId = ref(null)

  const ownedOrBorrowedIds = computed(() => {
    const set = new Set([...purchasedIds.value, ...borrowedIds.value])
    return set
  })

  const storageKey = (userId) => `horouf_library_user_${userId}`

  const reset = () => {
    purchasedIds.value = []
    borrowedIds.value = []
    loadedForUserId.value = null
  }

  const persist = (userId) => {
    if (!userId) return
    localStorage.setItem(
      storageKey(userId),
      JSON.stringify({
        purchasedIds: purchasedIds.value,
        borrowedIds: borrowedIds.value
      })
    )
  }

  const loadFromCache = (userId) => {
    reset()
    if (!userId) return
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey(userId)))
      if (raw) {
        purchasedIds.value = Array.isArray(raw.purchasedIds) ? raw.purchasedIds : []
        borrowedIds.value = Array.isArray(raw.borrowedIds) ? raw.borrowedIds : []
        loadedForUserId.value = userId
      }
    } catch {
      reset()
    }
  }

  // جلب المشتريات والاستعارات الحقيقية من الباك-إند للمستخدم الحالي فقط
  const syncFromServer = async () => {
    const userId = authStore.user?.id
    if (!userId || !authStore.token) {
      reset()
      return
    }

    // لو تغيّر الحساب، صفّر فوراً قبل الجلب
    if (loadedForUserId.value !== userId) {
      loadFromCache(userId)
    }

    const [ordersRes, borrowingsRes] = await Promise.all([
      apiFetch('/orders').catch(() => null),
      apiFetch('/borrowings').catch(() => null)
    ])

    const orders = ordersRes?.data ?? ordersRes ?? []
    const borrowings = borrowingsRes?.data ?? borrowingsRes ?? []

    const nextPurchased = new Set()
    for (const order of orders) {
      if (order.status === 'cancelled') continue
      for (const item of order.items || []) {
        const bookId = item.book_id ?? item.book?.id
        if (bookId) nextPurchased.add(Number(bookId))
      }
    }

    const nextBorrowed = new Set()
    for (const b of borrowings) {
      if (b.status === 'active') {
        const bookId = b.book_id ?? b.book?.id
        if (bookId) nextBorrowed.add(Number(bookId))
      }
    }

    purchasedIds.value = [...nextPurchased]
    borrowedIds.value = [...nextBorrowed]
    loadedForUserId.value = userId
    persist(userId)
  }

  const canReadBook = (bookId) => {
    if (!authStore.isAuthenticated) return false
    if (authStore.isStaff) return true
    return ownedOrBorrowedIds.value.has(Number(bookId))
  }

  const markPurchased = (bookIds = []) => {
    const userId = authStore.user?.id
    const set = new Set(purchasedIds.value)
    bookIds.forEach((id) => id && set.add(Number(id)))
    purchasedIds.value = [...set]
    persist(userId)
  }

  const markBorrowed = (bookId) => {
    const userId = authStore.user?.id
    if (!bookId) return
    const set = new Set(borrowedIds.value)
    set.add(Number(bookId))
    borrowedIds.value = [...set]
    persist(userId)
  }

  const clearUserCache = (userId) => {
    if (userId) localStorage.removeItem(storageKey(userId))
    reset()
  }

  return {
    purchasedIds,
    borrowedIds,
    ownedOrBorrowedIds,
    canReadBook,
    syncFromServer,
    markPurchased,
    markBorrowed,
    reset,
    clearUserCache
  }
})