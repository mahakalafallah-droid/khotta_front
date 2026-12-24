import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apiFetch } from '@/services/api'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref([
    { id: 'novels', name: 'روايات', icon: '📖' },
    { id: 'thought', name: 'فكر وفلسفة', icon: '🧠' },
    { id: 'history', name: 'تاريخ', icon: '⏳' },
    { id: 'science', name: 'علوم وتكنولوجيا', icon: '🔬' },
    { id: 'self-dev', name: 'تطوير ذات', icon: '🧭' },
    { id: 'business', name: 'ريادة وأعمال', icon: '💼' },
    { id: 'kids', name: 'أطفال ونشء', icon: '🎈' }
  ])

  const books = ref([])
  const selectedCategory = ref('all')
  const searchQuery = ref('')
  const loading = ref(false)

  const currentPage = ref(1)
  const lastPage = ref(1)
  const totalBooks = ref(0)
  const perPage = ref(8)

  const normalizeBook = (b) => ({
    ...b,
    id: b.id,
    title: b.title,
    author: b.author?.name || b.author_name || b.author || 'مؤلف معتمد',
    category: b.category?.name || b.category || 'روايات',
    categoryId: b.category?.slug || b.category_id || b.categoryId || 'novels',
    price: Number(b.price ?? 0),
    stock: Number(b.stock ?? 10),
    rating: Number(b.rating ?? 4.9),
    cover: b.cover || b.cover_image || '',
    summary: b.summary || b.description || '',
    sampleText: b.sample_text || b.sampleText || ''
  })

  // جلب الكتالوج العام
  const fetchCatalog = async (page = 1) => {
    loading.value = true
    try {
      currentPage.value = page
      let url = `/books?page=${page}&per_page=${perPage.value}`
      if (selectedCategory.value !== 'all') {
        url += `&category_id=${selectedCategory.value}`
      }
      if (searchQuery.value.trim()) {
        url += `&search=${encodeURIComponent(searchQuery.value.trim())}`
      }

      const [booksRes, catsRes] = await Promise.allSettled([
        apiFetch(url),
        apiFetch('/categories')
      ])

      if (booksRes.status === 'fulfilled') {
        const val = booksRes.value
        const list = val?.data || (Array.isArray(val) ? val : [])
        books.value = list.map(normalizeBook)
        currentPage.value = val?.current_page || 1
        lastPage.value = val?.last_page || 1
        totalBooks.value = val?.total || list.length
      }

      if (catsRes.status === 'fulfilled') {
        const val = catsRes.value
        const cats = Array.isArray(val) ? val : (val?.data || [])
        if (cats.length > 0) {
          categories.value = cats.map(c => ({
            id: c.slug || c.id,
            name: c.name,
            icon: c.icon || '📚'
          }))
        }
      }
    } finally {
      loading.value = false
    }
  }

  const getCategoryName = (catId) => {
    if (!catId || catId === 'all') return 'كل الأقسام'
    const found = categories.value.find(c => c.id === catId || c.name === catId)
    return found ? found.name : catId
  }

  const bestsellers = computed(() => {
    return books.value.slice(0, 8)
  })

  // إضافة كتاب جديد
  const addBook = async (newBook) => {
    const fd = new FormData()
    fd.append('title', newBook.title)
    fd.append('author_name', newBook.author)
    fd.append('category_name', newBook.category)
    fd.append('price', String(newBook.price))
    fd.append('stock', String(newBook.stock || 10))
    fd.append('pages', String(newBook.pages || 250))
    fd.append('summary', newBook.description || '')
    if (newBook.coverFile instanceof File) {
      fd.append('cover_file', newBook.coverFile)
    }

    const res = await apiFetch('/books', { method: 'POST', body: fd })
    const created = normalizeBook(res.data || res)
    books.value.unshift(created)
    totalBooks.value++
    return { success: true }
  }

  // تعديل كتاب (التي كانت ناقصة وسببت الخطأ)
  // تعديل كتاب مع دعم إرسال الغلاف الجديد كـ FormData
  // تعديل كتاب مع إرسال الغلاف كـ FormData و _method: 'PUT'
  const updateBook = async (updatedBook) => {
    const fd = new FormData()
    // خداع بروتوكول HTTP ليقبل لارافيل رفع الصور عبر التعديل
    fd.append('_method', 'PUT')
    fd.append('title', updatedBook.title)
    fd.append('author_name', updatedBook.author)
    fd.append('category_name', updatedBook.category)
    fd.append('price', String(updatedBook.price))
    fd.append('stock', String(updatedBook.stock || 10))
    fd.append('summary', updatedBook.summary || '')

    // إذا تم اختيار غلاف جديد نضيفه للملفات المرسلة
    if (updatedBook.coverFile instanceof File) {
      fd.append('cover_file', updatedBook.coverFile)
    }

    // إرسال الطلب كـ POST ليقرأ خادم PHP ملف الصورة بنجاح
    const res = await apiFetch(`/books/${updatedBook.id}`, {
      method: 'POST',
      body: fd
    })

    const updated = normalizeBook(res.data || res)
    const idx = books.value.findIndex(b => b.id === updatedBook.id)
    if (idx !== -1) books.value[idx] = updated
    return { success: true }
  }

  // حذف كتاب
  const deleteBook = async (id) => {
    await apiFetch(`/books/${id}`, { method: 'DELETE' })
    books.value = books.value.filter(b => b.id !== id)
    totalBooks.value--
    return { success: true }
  }

  return {
    books,
    categories,
    selectedCategory,
    searchQuery,
    loading,
    currentPage,
    lastPage,
    totalBooks,
    bestsellers,
    fetchCatalog,
    getCategoryName,
    addBook,
    updateBook,
    deleteBook
  }
})