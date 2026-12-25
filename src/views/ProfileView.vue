<template>
  <div class="min-h-[85vh] py-10 px-4 font-body flex justify-center items-start text-right" dir="rtl">
    <div class="w-full max-w-4xl space-y-8">

      <!-- كارت الهيدر الشخصي للمستخدم -->
      <div
        class="bg-paper dark:bg-ink-cardDark p-6 sm:p-8 rounded-3xl border border-gold/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-right">
          <div class="w-24 h-24 rounded-2xl overflow-hidden border-2 border-gold shadow-md bg-sand flex-shrink-0">
            <img :src="authStore.user?.avatar" class="w-full h-full object-cover" />
          </div>
          <div>
            <h1 class="text-2xl font-bold font-title text-charcoal dark:text-paper">{{ authStore.user?.name }}</h1>
            <p class="text-xs text-warmGray mt-0.5">{{ authStore.user?.email }}</p>
            <span
              class="inline-block mt-2 px-3 py-1 rounded-full bg-gold/15 text-gold text-xs font-bold border border-gold/20">
              {{ authStore.user?.roleTitle || 'عضو مميز 📖' }}
            </span>
          </div>
        </div>

        <!-- محفظة الرصيد الرقمية -->
        <div class="bg-sand/30 dark:bg-ink p-5 rounded-2xl border border-gold/20 text-center min-w-[240px]">
          <span class="text-xs text-warmGray block font-medium">رصيد المحفظة الرقمية:</span>
          <span class="text-3xl font-bold text-emerald font-title block my-1">
            {{ Number(authStore.user?.balance || 0).toFixed(2) }} ر.س
          </span>
          <button @click="chargeBalance"
            class="w-full mt-2 py-2 rounded-xl bg-gold hover:bg-gold-hover text-white text-xs font-bold transition shadow-sm cursor-pointer">
            💳 + شحن رصيد تجريبي (100 ر.س)
          </button>
        </div>
      </div>

      <!-- تبويبات التحكم -->
      <div class="flex justify-center border-b border-sand dark:border-gray-800 pb-3 gap-6">
        <button @click="activeTab = 'library'"
          :class="activeTab === 'library' ? 'border-b-2 border-gold text-gold font-bold text-base' : 'text-warmGray text-sm'"
          class="pb-2 px-4 transition cursor-pointer">
          📚 مكتبتي (المشتراة والمستعارة)
        </button>
        <button @click="activeTab = 'settings'"
          :class="activeTab === 'settings' ? 'border-b-2 border-gold text-gold font-bold text-base' : 'text-warmGray text-sm'"
          class="pb-2 px-4 transition cursor-pointer">
          ⚙️ إعدادات الحساب وكلمة المرور
        </button>
      </div>

      <!-- محتوى مكتبتي -->
      <div v-if="activeTab === 'library'" class="space-y-8 animate-fade-up">

        <!-- 1. الكتب المشتراة -->
        <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand dark:border-gray-800 shadow-sm">
          <h3 class="text-base font-bold font-title text-charcoal dark:text-paper mb-4 flex items-center justify-between">
            <span class="flex items-center gap-2"><span>📖</span> الكتب المملوكة لك في حسابك</span>
            <span class="text-xs text-gold font-bold">({{ userPurchasedBooks.length }} كتاب)</span>
          </h3>

          <div v-if="userPurchasedBooks.length > 0" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
            <div v-for="b in userPurchasedBooks" :key="b.id"
              class="p-3 bg-sand/20 dark:bg-ink rounded-2xl border border-gold/20 shadow-xs text-center flex flex-col justify-between">
              <div>
                <img :src="b.cover" class="w-full aspect-[3/4] object-cover rounded-xl mb-2 shadow-xs" />
                <h4 class="text-xs font-bold text-charcoal dark:text-paper truncate">{{ b.title }}</h4>
                <p class="text-[10px] text-warmGray truncate mt-0.5">{{ b.author?.name || b.author }}</p>
              </div>
              <button @click="$router.push(`/reader/${b.id}`)"
                class="mt-2.5 w-full py-2 rounded-xl bg-emerald hover:bg-emerald/90 text-white text-xs font-bold shadow-xs transition flex items-center justify-center cursor-pointer">
                اقرأ الآن
              </button>
            </div>
          </div>

          <p v-else class="text-xs text-warmGray py-8 text-center bg-sand/10 rounded-2xl">
            لم تقم بشراء أي كتب بعد. تصفح المكتبة وأضف كتبك المفضلة!
          </p>
        </div>

        <!-- 2. الكتب المستعارة (أزرار جانبية متناسقة ونظيفة وبدون أيقونات) -->
        <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand dark:border-gray-800 shadow-sm">
          <h3 class="text-base font-bold font-title text-charcoal dark:text-paper mb-4 flex items-center justify-between">
            <span class="flex items-center gap-2"><span>⏳</span> الكتب المستعارة حالياً</span>
            <span class="text-xs text-wine font-bold">({{ userBorrowedBooks.length }} كتاب)</span>
          </h3>

          <div v-if="userBorrowedBooks.length > 0" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
            <div v-for="item in userBorrowedBooks" :key="item.borrowingId"
              class="p-3 bg-sand/20 dark:bg-ink rounded-2xl border border-wine/25 shadow-xs text-center flex flex-col justify-between">
              <div>
                <img :src="item.book.cover" class="w-full aspect-[3/4] object-cover rounded-xl mb-2 shadow-xs" />
                <h4 class="text-xs font-bold text-charcoal dark:text-paper truncate">{{ item.book.title }}</h4>
                <p class="text-[10px] text-warmGray truncate mt-0.5">{{ item.book.author?.name || item.book.author }}</p>
              </div>

              <!-- أزرار بجانب بعض بنسب متوازنة ومريحة للعين وبدون أيقونات -->
              <div class="mt-3 grid grid-cols-2 gap-1.5">
                <button 
                  @click="$router.push(`/reader/${item.book.id}`)"
                  class="py-1.5 px-2 rounded-xl bg-wine hover:bg-wine/90 text-white text-[11px] font-bold shadow-xs transition text-center cursor-pointer"
                >
                  قراءة
                </button>

                <button 
                  @click="returnBook(item.borrowingId)"
                  class="py-1.5 px-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-wine/10 hover:text-wine text-[11px] font-bold text-charcoal dark:text-gray-200 transition text-center cursor-pointer border border-transparent hover:border-wine/30"
                >
                  إرجاع
                </button>
              </div>
            </div>
          </div>

          <p v-else class="text-xs text-warmGray py-8 text-center bg-sand/10 rounded-2xl">
            لا توجد استعارات نشطة في الوقت الحالي.
          </p>
        </div>

      </div>

      <!-- محتوى تعديل الحساب -->
      <div v-else class="flex justify-center animate-fade-up">
        <div
          class="w-full max-w-lg bg-white dark:bg-ink-cardDark p-7 sm:p-9 rounded-3xl border border-sand dark:border-gray-800 shadow-xl space-y-5">
          <h3 class="text-lg font-bold font-title text-charcoal dark:text-paper border-b border-sand pb-3">
            تحديث البيانات الشخصية وكلمة المرور
          </h3>

          <form @submit.prevent="saveProfile" class="space-y-4 text-xs">
            <div>
              <label class="block font-bold text-charcoal dark:text-paper mb-1">الاسم الكامل</label>
              <input v-model="form.name" type="text"
                class="w-full p-3 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold"
                required />
            </div>

            <div>
              <label class="block font-bold text-charcoal dark:text-paper mb-1">تحديث الصورة الشخصية (اختياري)</label>
              <input type="file" @change="onAvatarChange" accept="image/*"
                class="w-full text-xs text-warmGray file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-gold file:text-white file:font-bold cursor-pointer" />
            </div>

            <div class="pt-3 border-t border-sand">
              <p class="font-bold text-gold mb-2 text-xs">تغيير كلمة المرور (اتركها فارغة إن لم ترغب بالتغيير):</p>

              <div class="space-y-3">
                <div>
                  <label class="block font-bold text-charcoal dark:text-paper mb-1">كلمة المرور الحالية</label>
                  <input v-model="form.old_password" type="password" placeholder="••••••••"
                    class="w-full p-2.5 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold" />
                </div>

                <div>
                  <label class="block font-bold text-charcoal dark:text-paper mb-1">كلمة المرور الجديدة</label>
                  <input v-model="form.password" type="password" placeholder="••••••••"
                    class="w-full p-2.5 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold" />
                </div>

                <div>
                  <label class="block font-bold text-charcoal dark:text-paper mb-1">تأكيد كلمة المرور الجديدة *</label>
                  <input v-model="form.password_confirmation" type="password" placeholder="••••••••"
                    class="w-full p-2.5 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold" />
                </div>
              </div>
            </div>

            <button type="submit" :disabled="saving"
              class="w-full py-3.5 mt-2 rounded-xl bg-gold hover:bg-gold-hover text-white font-bold text-sm shadow-md transition cursor-pointer disabled:opacity-50">
              {{ saving ? 'جاري الحفظ...' : 'حفظ التعديلات الآن 💾' }}
            </button>
          </form>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { apiFetch } from '@/services/api'
import { alertSuccess, alertError, alertConfirm } from '@/utils/alerts'

const authStore = useAuthStore()

const activeTab = ref('library')
const avatarFile = ref(null)
const saving = ref(false)

const userPurchasedBooks = ref([])
const userBorrowedBooks = ref([])

const form = ref({
  name: authStore.user?.name || '',
  old_password: '',
  password: '',
  password_confirmation: ''
})

// جلب الكتب مع الحفاظ على معرّف الاستعارة الفعلي (borrowingId)
const fetchUserLibrary = async () => {
  try {
    const [ordersRes, borrowingsRes] = await Promise.allSettled([
      apiFetch('/orders'),
      apiFetch('/borrowings')
    ])

    if (ordersRes.status === 'fulfilled') {
      const orders = ordersRes.value?.data || (Array.isArray(ordersRes.value) ? ordersRes.value : [])
      const map = new Map()
      orders.forEach(order => {
        if (order.status !== 'cancelled') {
          order.items?.forEach(item => {
            const b = item.book
            if (b && !map.has(b.id)) {
              map.set(b.id, b)
            }
          })
        }
      })
      userPurchasedBooks.value = Array.from(map.values())
    }

    if (borrowingsRes.status === 'fulfilled') {
      const borrows = borrowingsRes.value?.data || (Array.isArray(borrowingsRes.value) ? borrowingsRes.value : [])
      // حفظ كل من معرّف الاستعارة الحقيقي وكائن الكتاب معاً
      userBorrowedBooks.value = borrows
        .filter(b => b.status === 'active' && b.book)
        .map(b => ({
          borrowingId: b.id,
          book: b.book
        }))
    }
  } catch { }
}

onMounted(() => {
  fetchUserLibrary()
})

function onAvatarChange(e) {
  avatarFile.value = e.target.files[0] || null
}

async function chargeBalance() {
  try {
    const res = await apiFetch('/profile/update', {
      method: 'POST',
      body: JSON.stringify({ add_balance: 100 })
    })
    authStore.user.balance = res.user.balance
    await alertSuccess('تم شحن الرصيد!', 'تمت إضافة 100 ر.س بنجاح إلى محفظتك الإلكترونية 💳')
  } catch (e) {
    alertError('تعذر الشحن', e.message)
  }
}

async function saveProfile() {
  if (form.value.password && form.value.password !== form.value.password_confirmation) {
    alertError('تنبيه', 'كلمة المرور الجديدة وتأكيدها غير متطابقين!')
    return
  }

  saving.value = true
  try {
    const fd = new FormData()
    if (form.value.name) fd.append('name', form.value.name)
    if (form.value.old_password) fd.append('old_password', form.value.old_password)
    if (form.value.password) {
      fd.append('password', form.value.password)
      fd.append('password_confirmation', form.value.password_confirmation)
    }
    if (avatarFile.value) fd.append('avatar_file', avatarFile.value)

    const res = await apiFetch('/profile/update', {
      method: 'POST',
      body: fd
    })

    if (typeof authStore.updateUserData === 'function') {
      authStore.updateUserData(res.user)
    } else if (res.user) {
      authStore.user = { ...authStore.user, ...res.user }
      localStorage.setItem('horouf_user', JSON.stringify({ user: authStore.user, token: authStore.token }))
    }

    form.value.old_password = ''
    form.value.password = ''
    form.value.password_confirmation = ''
    avatarFile.value = null

    await alertSuccess('تم الحفظ بنجاح ✨', 'تم تحديث صورتك الشخصية وبيانات ملفك بنجاح.')
  } catch (e) {
    await alertError('فشل التحديث', e.message)
  } finally {
    saving.value = false
  }
}

// دالة الإرجاع الصحيحة بنسبة 100%
async function returnBook(borrowingId) {
  const confirm = await alertConfirm('إرجاع الكتاب', 'هل ترغب في إنهاء الاستعارة وإعادة هذا الكتاب للمكتبة؟')
  if (confirm.isConfirmed) {
    try {
      await apiFetch(`/borrowings/${borrowingId}/return`, { method: 'POST' })
      await alertSuccess('تم الإرجاع بنجاح!', 'تمت إعادة الكتاب إلى رصيد المكتبة وأصبح بإمكانك استعارة عنوان جديد.')
      fetchUserLibrary()
    } catch (e) {
      alertError('تعذر الإرجاع', e.message || 'حدث خطأ أثناء محاولة إرجاع الكتاب.')
    }
  }
}
</script>