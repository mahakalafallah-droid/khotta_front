<template>
  <div class="max-w-7xl mx-auto px-4 py-8 space-y-6 font-body text-right" dir="rtl">

    <!-- حماية الصفحة: تظهر فقط للمدير -->
    <div v-if="!authStore.isAdmin"
      class="text-center py-24 bg-white dark:bg-ink-cardDark rounded-3xl border border-sand p-8">
      <span class="text-5xl block mb-3">🔒</span>
      <h2 class="text-xl font-bold font-title text-charcoal dark:text-paper">منطقة خاصة بمدير المنصة فقط</h2>
      <p class="text-xs text-warmGray mt-1">يجب تسجيل الدخول بحساب مدير للوصول إلى جدول إدارة الكتب.</p>
      <router-link to="/login"
        class="mt-4 inline-block px-5 py-2.5 rounded-xl bg-gold text-white font-bold text-xs shadow">
        تسجيل الدخول كمدير ➜
      </router-link>
    </div>

    <!-- المحتوى الخاص بالمدير -->
    <div v-else class="space-y-6">

      <!-- ترويسة الصفحة مع زر الإضافة العلوي -->
      <div
        class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand dark:border-gray-800">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-2xl">📋</span>
            <h1 class="font-title text-2xl sm:text-3xl font-bold text-ink dark:text-paper">جدول إدارة ومخزون الكتب</h1>
            <span class="px-2.5 py-0.5 rounded-full bg-wine/15 text-wine text-[11px] font-bold">لوحة المدير</span>
          </div>
          <p class="text-xs text-warmGray mt-1">
            إدارة كافة الكتب وتعديل بياناتها وحذفها أو إضافة إصدارات جديدة للمكتبة.
          </p>
        </div>

        <button type="button" @click="isAddModalOpen = true"
          class="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-gold hover:bg-gold-hover text-white font-bold text-xs shadow-md transition-all cursor-pointer">
          <span>✨</span> + إضافة كتاب جديد
        </button>
      </div>

      <!-- إحصائية إجمالي الكتب الحقيقية (35 كتاب) مع شريط بحث -->
      <div
        class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-ink-cardDark p-4 rounded-2xl border border-sand dark:border-gray-800 shadow-sm">
        <span class="text-xs text-warmGray font-medium">
          إجمالي الكتب المسجلة بقاعدة البيانات: <strong class="text-gold font-bold text-sm">{{ totalDbBooks }}</strong>
          كتاب
          <span v-if="tableSearch.trim()" class="mr-2 text-warmGray">
            (المطابق للبحث: <strong class="text-ink dark:text-paper">{{ displayedBooks.length }}</strong>)
          </span>
        </span>
        <input v-model="tableSearch" type="text" placeholder="تصفية الجدول باسم الكتاب أو الكاتب..."
          class="text-xs p-2.5 px-4 rounded-xl border border-sand dark:border-gray-700 bg-sand/30 dark:bg-ink text-charcoal dark:text-paper focus:outline-none focus:border-gold w-full sm:w-72" />
      </div>

      <!-- جدول الكتب الشامل -->
      <div
        class="bg-white dark:bg-ink-cardDark rounded-3xl border border-sand dark:border-gray-800 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-right text-xs">
            <thead
              class="bg-sand/60 dark:bg-ink text-charcoal dark:text-paper font-bold border-b border-sand dark:border-gray-800">
              <tr>
                <th class="p-4">الغلاف</th>
                <th class="p-4">اسم الكتاب والمؤلف</th>
                <th class="p-4">التصنيف</th>
                <th class="p-4">السعر والمخزون</th>
                <th class="p-4 max-w-xs">التفاصيل والنبذة</th>
                <th class="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-sand/60 dark:divide-gray-800 text-charcoal dark:text-paper">
              <tr v-for="book in paginatedBooks" :key="book.id"
                class="hover:bg-sand/20 dark:hover:bg-ink/50 transition-colors">

                <td class="p-4 w-16">
                  <div
                    class="w-12 h-16 rounded-lg overflow-hidden bg-sand shadow-sm border border-gold/20 flex-shrink-0">
                    <img v-if="book.cover" :src="book.cover" :alt="book.title" class="w-full h-full object-cover" />
                    <div v-else class="w-full h-full flex items-center justify-center text-sm font-bold text-gold">📖
                    </div>
                  </div>
                </td>

                <td class="p-4 font-bold">
                  <p class="text-sm font-title text-ink dark:text-paper">{{ book.title }}</p>
                  <p class="text-[11px] text-warmGray font-normal mt-0.5">الكاتب: {{ book.author?.name || book.author }}
                  </p>
                </td>

                <td class="p-4">
                  <span
                    class="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold bg-gold/15 text-gold border border-gold/30">
                    {{ book.category?.name || book.category }}
                  </span>
                </td>

                <td class="p-4">
                  <span class="font-bold text-emerald block">{{ book.price }} ر.س</span>
                  <span class="text-[11px] text-warmGray">المتوفر: {{ book.stock || 10 }} نسخة</span>
                </td>

                <td class="p-4 max-w-xs">
                  <p class="text-warmGray dark:text-gray-400 line-clamp-2 text-[11px] leading-relaxed"
                    :title="book.summary">
                    {{ book.summary || 'لا توجد نبذة مسجلة.' }}
                  </p>
                </td>

                <!-- أزرار الإجراءات (تعديل وحذف) -->
                <td class="p-4 text-center whitespace-nowrap">
                  <div class="flex items-center justify-center gap-2">
                    <button type="button" @click="openEditModal(book)"
                      class="px-3 py-1.5 rounded-xl bg-gold/15 hover:bg-gold hover:text-white text-gold font-bold transition-all text-[11px] flex items-center gap-1 cursor-pointer"
                      title="تعديل بيانات الكتاب">
                      <span>✏️</span> تعديل
                    </button>

                    <button type="button" @click="handleDelete(book)"
                      class="px-3 py-1.5 rounded-xl bg-wine/15 hover:bg-wine hover:text-white text-wine font-bold transition-all text-[11px] flex items-center gap-1 cursor-pointer"
                      title="حذف الكتاب نهائياً">
                      <span>🗑️</span> حذف
                    </button>
                  </div>
                </td>

              </tr>

              <tr v-if="paginatedBooks.length === 0">
                <td colspan="6" class="p-10 text-center text-warmGray">
                  لا توجد كتب مطابقة للبحث الحالي.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- شريط الترقيم الداخلي للجدول -->
        <div v-if="totalPages > 1"
          class="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-sand/20 dark:bg-ink/40 border-t border-sand dark:border-gray-800">
          <p class="text-xs text-warmGray">
            صفحة <strong class="text-ink dark:text-paper">{{ currentPage }}</strong>
            من <strong class="text-ink dark:text-paper">{{ totalPages }}</strong>
            (إجمالي {{ displayedBooks.length }} كتاب)
          </p>

          <div class="flex items-center gap-1.5">
            <button type="button" :disabled="currentPage <= 1" @click="currentPage--"
              class="px-3.5 py-2 rounded-xl border border-sand dark:border-gray-700 bg-white dark:bg-ink-cardDark text-xs font-bold text-ink dark:text-paper disabled:opacity-40 hover:border-gold transition cursor-pointer">
              السابق
            </button>

            <button type="button" v-for="p in totalPages" :key="p" @click="currentPage = p" :class="[
              'w-9 h-9 rounded-xl text-xs font-bold transition cursor-pointer',
              p === currentPage
                ? 'bg-gold text-white shadow'
                : 'border border-sand dark:border-gray-700 bg-white dark:bg-ink-cardDark text-ink dark:text-paper hover:border-gold'
            ]">
              {{ p }}
            </button>

            <button type="button" :disabled="currentPage >= totalPages" @click="currentPage++"
              class="px-3.5 py-2 rounded-xl border border-sand dark:border-gray-700 bg-white dark:bg-ink-cardDark text-xs font-bold text-ink dark:text-paper disabled:opacity-40 hover:border-gold transition cursor-pointer">
              التالي
            </button>
          </div>
        </div>
      </div>

    </div>

    <!-- نافذة إضافة كتاب جديد -->
    <AdminAddBookModal :is-open="isAddModalOpen" @close="handleAddClose" />

    <!-- نافذة تعديل بيانات الكتاب المنبثقة -->
    <!-- نافذة تعديل بيانات الكتاب المنبثقة (تصميم واضح وصلب وبدون شفافية) -->
    <div 
      v-if="editingBook" 
      class="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md p-4 flex items-center justify-center min-h-screen"
      @click.self="editingBook = null"
    >
      <div 
        class="relative w-full max-w-xl my-auto max-h-[92vh] overflow-y-auto bg-white dark:bg-[#14213D] rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#C9A24B]/40 text-right font-body text-[#14213D] dark:text-[#FAF8F5]" 
        dir="rtl"
      >
        <!-- زر الإغلاق ✕ -->
        <button 
          type="button"
          @click="editingBook = null" 
          class="absolute top-5 left-5 text-gray-400 hover:text-[#6D2E46] font-bold text-xl w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
          title="إغلاق"
        >
          ✕
        </button>

        <!-- ترويسة المودال -->
        <div class="flex items-center gap-3 mb-6 pb-4 border-b border-[#C9A24B]/20">
          <div class="w-12 h-12 rounded-2xl bg-[#C9A24B]/15 flex items-center justify-center text-2xl flex-shrink-0">
            ✏️
          </div>
          <div>
            <h3 class="text-xl font-bold font-title text-[#14213D] dark:text-[#FAF8F5]">تعديل بيانات الكتاب</h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">تحديث معلومات وغلاف الكتاب مباشرة في قاعدة البيانات</p>
          </div>
        </div>

        <form @submit.prevent="saveEdit" class="space-y-4 text-xs">

          <!-- بوكس رفع ومعاينة غلاف الكتاب الفاخر -->
          <div class="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#1A2847] border-2 border-dashed border-[#C9A24B]/40">
            <div class="flex flex-col sm:flex-row items-center gap-4">
              
              <!-- معاينة الغلاف الحالية -->
              <div class="w-24 h-32 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800 border border-[#C9A24B]/30 flex-shrink-0 flex items-center justify-center shadow-md">
                <img v-if="editPreviewCover" :src="editPreviewCover" class="w-full h-full object-cover" alt="غلاف الكتاب" />
                <div v-else class="text-center p-2 text-gray-400">
                  <span class="text-3xl block mb-1">📖</span>
                  <span class="text-[10px]">لا يوجد غلاف</span>
                </div>
              </div>

              <!-- زر وأزرار التغيير -->
              <div class="flex-1 space-y-2 text-center sm:text-right w-full">
                <label class="block font-bold text-sm text-[#14213D] dark:text-[#FAF8F5]">
                  صورة غلاف الكتاب:
                </label>
                <div>
                  <label 
                    for="editCoverInput"
                    class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C9A24B] hover:bg-[#b08b39] text-white text-xs font-bold cursor-pointer transition shadow-sm w-full sm:w-auto"
                  >
                    <span>📷</span> تغيير صورة الغلاف
                  </label>
                  <input 
                    id="editCoverInput"
                    type="file" 
                    accept="image/*" 
                    class="hidden" 
                    @change="onEditCoverChange" 
                  />
                </div>
                <p class="text-[11px] text-gray-500 dark:text-gray-400">يدعم صيغ JPG, PNG, WEBP (حتى 5 ميجابايت)</p>
              </div>
            </div>
          </div>

          <!-- عنوان الكتاب -->
          <div>
            <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">عنوان الكتاب *</label>
            <input 
              v-model="editForm.title" 
              type="text" 
              class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs"
              required 
            />
          </div>

          <!-- المؤلف والتصنيف -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">المؤلف / الكاتب *</label>
              <input 
                v-model="editForm.author" 
                type="text" 
                class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs"
                required 
              />
            </div>
            <div>
              <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">التصنيف *</label>
              <select 
                v-model="editForm.category" 
                class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs cursor-pointer"
              >
                <option value="روايات">روايات</option>
                <option value="فكر وفلسفة">فكر وفلسفة</option>
                <option value="تاريخ">تاريخ</option>
                <option value="علوم وتكنولوجيا">علوم وتكنولوجيا</option>
                <option value="تطوير ذات">تطوير ذات</option>
                <option value="ريادة وأعمال">ريادة وأعمال</option>
                <option value="أطفال ونشء">أطفال ونشء</option>
              </select>
            </div>
          </div>

          <!-- السعر والمخزون -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">السعر (ر.س) *</label>
              <input 
                v-model.number="editForm.price" 
                type="number" 
                min="0"
                class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs"
                required 
              />
            </div>
            <div>
              <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">الكمية المتوفرة في المخزون</label>
              <input 
                v-model.number="editForm.stock" 
                type="number" 
                min="0"
                class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs"
              />
            </div>
          </div>

          <!-- النبذة -->
          <div>
            <label class="block font-bold text-xs text-[#14213D] dark:text-[#FAF8F5] mb-1.5">نبذة عن الكتاب</label>
            <textarea 
              v-model="editForm.summary" 
              rows="3" 
              class="w-full px-4 py-2.5 rounded-xl border border-[#C9A24B]/30 bg-white dark:bg-[#1A2847] text-[#14213D] dark:text-white text-sm focus:outline-none focus:border-[#C9A24B] shadow-xs leading-relaxed"
            ></textarea>
          </div>

          <!-- أزرار الإجراءات -->
          <div class="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
            <button 
              type="submit" 
              class="flex-1 py-3 rounded-2xl bg-[#C9A24B] hover:bg-[#b08b39] text-white font-bold text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2"
            >
              <span>💾</span> حفظ التعديلات الآن
            </button>
            <button 
              type="button" 
              @click="editingBook = null" 
              class="px-6 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 font-bold text-sm transition cursor-pointer"
            >
              إلغاء
            </button>
          </div>

        </form>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useCatalogStore } from '@/stores/catalog'
import { apiFetch } from '@/services/api'
import { alertConfirm, alertSuccess, alertError } from '@/utils/alerts'
import AdminAddBookModal from '@/components/AdminAddBookModal.vue'

const authStore = useAuthStore()
const catalog = useCatalogStore()

const isAddModalOpen = ref(false)
const editingBook = ref(null)
const tableSearch = ref('')

// قائمة كل كتب المدير (35 كتاب)
const allAdminBooks = ref([])
const totalDbBooks = ref(0)

const perPage = 10
const currentPage = ref(1)

const editForm = reactive({
  id: null,
  title: '',
  author: '',
  category: 'روايات',
  price: 35,
  stock: 10,
  summary: ''
})

// جلب كل كتب قاعدة البيانات للمدير مباشرة
const loadAdminBooks = async () => {
  try {
    const res = await apiFetch('/admin/books?per_page=150')
    const list = res.data || (Array.isArray(res) ? res : [])
    allAdminBooks.value = list
    totalDbBooks.value = res.total || list.length
  } catch (e) {
    allAdminBooks.value = catalog.books
    totalDbBooks.value = catalog.books.length
  }
}

onMounted(() => {
  loadAdminBooks()
})

const handleAddClose = () => {
  isAddModalOpen.value = false
  loadAdminBooks()
}

// التصفية بالبحث
const displayedBooks = computed(() => {
  if (!tableSearch.value.trim()) return allAdminBooks.value
  const q = tableSearch.value.toLowerCase().trim()
  return allAdminBooks.value.filter(b =>
    (b.title && b.title.toLowerCase().includes(q)) ||
    (b.author?.name && b.author.name.toLowerCase().includes(q)) ||
    (b.author && String(b.author).toLowerCase().includes(q)) ||
    (b.category?.name && b.category.name.toLowerCase().includes(q)) ||
    (b.category && String(b.category).toLowerCase().includes(q))
  )
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(displayedBooks.value.length / perPage))
)

const paginatedBooks = computed(() => {
  const safePage = Math.min(Math.max(1, currentPage.value), totalPages.value)
  const start = (safePage - 1) * perPage
  return displayedBooks.value.slice(start, start + perPage)
})


// // حفظ التعديل عبر السويت أليرت
// async function saveEdit() {
//   try {
//     await catalog.updateBook(editForm)
//     editingBook.value = null
//     await loadAdminBooks()
//     await alertSuccess('تم التعديل بنجاح! ✨', 'تم تحديث بيانات الكتاب في قاعدة البيانات.')
//   } catch (e) {
//     await alertError('خطأ أثناء التعديل', e.message || 'تعذر حفظ التعديلات')
//   }
// }

// زر الحذف المصحح بالكامل (يعتمد على كائن book المرسل من الجدول)
async function handleDelete(book) {
  const confirmResult = await alertConfirm(
    'تأكيد حذف الكتاب',
    `هل أنت متأكد من حذف كتاب "${book.title}" نهائياً من المكتبة؟`
  )
  if (confirmResult.isConfirmed) {
    try {
      await catalog.deleteBook(book.id)
      await loadAdminBooks()
      await alertSuccess('تم الحذف بنجاح 🗑️', 'تمت إزالة الكتاب من قائمة المكتبة.')
    } catch (e) {
      await alertError('خطأ أثناء الحذف', e.message)
    }
  }
}




// متغيرات غلاف الكتاب المعدل
const editCoverFile = ref(null)
const editPreviewCover = ref('')

// فتح نافذة التعديل وتحميل الغلاف الحالي
function openEditModal(book) {
  editingBook.value = book
  editForm.id = book.id
  editForm.title = book.title
  editForm.author = book.author?.name || book.author || ''
  editForm.category = book.category?.name || book.category || 'روايات'
  editForm.price = book.price
  editForm.stock = book.stock || 10
  editForm.summary = book.summary || ''
  
  // عرض الغلاف القديم وتصفير الملف الجديد
  editCoverFile.value = null
  editPreviewCover.value = book.cover || ''
}

// التقاط صورة الغلاف الجديدة وعرض معاينتها فوراً
function onEditCoverChange(e) {
  const file = e.target.files?.[0] || null
  if (file) {
    editCoverFile.value = file
    editPreviewCover.value = URL.createObjectURL(file)
  }
}

// حفظ التعديل وتمرير ملف الغلاف الجديد
async function saveEdit() {
  try {
    await catalog.updateBook({
      ...editForm,
      coverFile: editCoverFile.value
    })
    editingBook.value = null
    editCoverFile.value = null
    editPreviewCover.value = ''
    await loadAdminBooks()
    await alertSuccess('تم التعديل بنجاح! ✨', 'تم تحديث بيانات وغلاف الكتاب في قاعدة البيانات.')
  } catch (e) {
    await alertError('خطأ أثناء التعديل', e.message || 'تعذر حفظ التعديلات')
  }
}


</script>
