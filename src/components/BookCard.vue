<template>
  <div ref="cardRef" :class="['scroll-book h-full', isVisible ? 'is-visible' : 'is-hidden']"
    :style="{ transitionDelay: isVisible ? `${staggerDelay}ms` : '0ms' }">
    <div
      class="group h-full relative flex flex-col justify-between bg-white dark:bg-ink-cardDark p-4 sm:p-5 rounded-3xl shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(201,162,75,0.35)] border border-gold/25 hover:border-gold transition-all duration-300 hover:-translate-y-1.5">

      <!-- زر الحذف للمدير فقط -->
      <button v-if="authStore.isAdmin" @click.stop="handleDelete"
        class="absolute top-3 left-3 z-30 px-2.5 py-1 rounded-xl bg-wine hover:bg-wine/90 text-white text-[11px] font-bold shadow-md transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
        title="حذف هذا الكتاب">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        حذف
      </button>

      <div>
        <!-- غلاف الكتاب ثلاثي الأبعاد -->
        <div class="book-perspective mb-3.5">
          <div @click="handleCheckDetails"
            class="book-cover-3d relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-paper dark:bg-ink cursor-pointer flex flex-col items-center justify-center text-center border border-gold/20">
            <img v-if="bookData.cover" :src="bookData.cover" :alt="bookData.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

            <div v-else
              class="w-full h-full flex flex-col items-center justify-between py-6 px-3 bg-gradient-to-br from-sand to-paper dark:from-ink dark:to-ink-dark">
              <span class="text-[10px] font-bold text-gold tracking-widest font-title">مكتبة حُـرُوف</span>
              <div class="my-auto">
                <span class="text-3xl block mb-2">📖</span>
                <h4 class="text-base font-bold font-title text-charcoal dark:text-paper line-clamp-2">
                  {{ bookData.title }}
                </h4>
                <p class="text-xs text-warmGray mt-1 font-body">{{ bookData.author }}</p>
              </div>
              <span class="text-[10px] text-warmGray/80 px-2 py-0.5 rounded-full border border-gold/20">
                {{ bookData.category }}
              </span>
            </div>

            <div
              class="absolute inset-y-0 right-0 w-2.5 bg-gradient-to-l from-black/25 via-white/20 to-transparent pointer-events-none z-10">
            </div>
            <div class="book-shine z-10"></div>

            <span v-if="isPurchased"
              class="absolute bottom-3 right-3 z-20 bg-emerald text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/20">
              <span>✓</span> في مكتبتك
            </span>
            <span v-else-if="isBorrowed"
              class="absolute bottom-3 right-3 z-20 bg-wine text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/20">
              <span>⏳</span> مستعار
            </span>
          </div>
        </div>

        <!-- معلومات الكتاب -->
        <div class="text-right">
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-bold text-gold bg-gold/15 px-2 py-0.5 rounded-lg border border-gold/20">
              {{ bookData.category }}
            </span>
            <span class="text-xs text-amber-500 font-bold flex items-center gap-1">
              ⭐ {{ bookData.rating || 4.9 }}
            </span>
          </div>

          <h3 @click="handleCheckDetails"
            class="text-base font-bold font-title text-charcoal dark:text-paper hover:text-gold cursor-pointer transition-colors truncate mt-1.5"
            :title="bookData.title">
            {{ bookData.title }}
          </h3>
          <p class="text-xs text-warmGray truncate mt-0.5 font-medium">بقلم: {{ bookData.author }}</p>

          <div class="flex items-center justify-between mt-2 pt-2 border-t border-sand dark:border-gray-800">
            <span class="text-xs text-warmGray">السعر:</span>
            <span class="text-base font-bold text-emerald font-body">
              {{ bookData.price }} <span class="text-xs font-normal">ر.س</span>
            </span>
          </div>
        </div>
      </div>

      <!-- أزرار الإجراءات -->
      <!-- أزرار الإجراءات -->
      <div class="mt-4 pt-3 border-t border-gold/15 flex flex-col gap-2">
        <div class="grid grid-cols-2 gap-2">
          <button @click="openPreview = true"
            class="py-2 px-3 rounded-xl bg-sand/50 dark:bg-ink border border-gold/30 hover:border-gold hover:bg-gold/10 text-charcoal dark:text-paper text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer">
            <span>👁️</span> عينة
          </button>

          <button v-if="!isPurchased && !isBorrowed" @click="handleBorrow"
            class="py-2 px-3 rounded-xl bg-gold/15 hover:bg-gold hover:text-white text-gold text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer">
            <span>⏳</span> استعارة
          </button>

          <button v-else-if="isBorrowed" @click="router.push(`/reader/${bookData.id}`)"
            class="py-2 px-3 rounded-xl bg-wine/15 hover:bg-wine hover:text-white text-wine text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition">
            <span>📖</span> اقرأ الآن
          </button>
        </div>

        <div>
          <button v-if="!isPurchased && !isBorrowed" @click="handleAddToCart"
            class="w-full py-2.5 rounded-xl bg-gold hover:bg-gold-hover text-white text-xs font-bold shadow-md hover:shadow-gold/30 transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer">
            <span>🛒</span> إضافة إلى السلة
          </button>

          <button v-else-if="isBorrowed" @click="router.push(`/reader/${bookData.id}`)"
            class="w-full py-2.5 rounded-xl bg-wine/15 hover:bg-wine hover:text-white text-wine text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition">
            <span>📖</span> اقرأ الآن
          </button>

          <button v-else @click="router.push(`/reader/${bookData.id}`)"
            class="w-full py-2.5 rounded-xl bg-emerald hover:bg-emerald/90 text-white text-xs font-bold shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer">
            <span>📖</span> فتح الكتاب وقراءته
          </button>
        </div>
      </div>

    </div>

    <!-- نافذة تفاصيل الكتاب -->
    <Teleport to="body">
      <div v-if="openDetails"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-up text-right"
        dir="rtl">
        <div
          class="relative w-full max-w-lg bg-paper dark:bg-ink-dark rounded-3xl p-6 md:p-8 shadow-2xl border border-gold/30">
          <button @click="openDetails = false"
            class="absolute top-5 left-5 text-warmGray hover:text-wine font-bold text-xl cursor-pointer">✕</button>

          <div class="flex gap-4 items-start">
            <div
              class="w-28 aspect-[3/4] rounded-2xl overflow-hidden shadow-md bg-sand flex-shrink-0 border border-gold/30">
              <img v-if="bookData.cover" :src="bookData.cover" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center text-3xl">📖</div>
            </div>
            <div>
              <span class="text-[11px] text-gold font-bold bg-gold/15 px-2.5 py-0.5 rounded-lg border border-gold/20">
                {{ bookData.category }}
              </span>
              <h3 class="text-xl font-bold font-title text-charcoal dark:text-paper mt-1.5 leading-snug">
                {{ bookData.title }}
              </h3>
              <p class="text-xs text-warmGray mt-0.5">المؤلف: {{ bookData.author }}</p>
              <p class="text-base font-bold text-emerald mt-2">{{ bookData.price }} ر.س</p>
            </div>
          </div>

          <div class="my-5 p-4 bg-sand/30 dark:bg-ink-cardDark rounded-2xl border border-gold/15">
            <h5 class="text-xs font-bold text-charcoal dark:text-paper mb-1.5">نبذة عن الكتاب:</h5>
            <p class="text-xs text-warmGray leading-relaxed">{{ bookData.summary }}</p>
          </div>

          <div class="grid grid-cols-2 gap-3 pt-2">
            <button @click="openPreview = true; openDetails = false"
              class="py-2.5 rounded-xl border border-gold/40 text-xs font-bold hover:bg-sand dark:hover:bg-ink cursor-pointer">
              👁️ قراءة عينة
            </button>
            <button v-if="!isPurchased" @click="handleAddToCart(); openDetails = false"
              class="py-2.5 rounded-xl bg-gold text-white text-xs font-bold hover:bg-gold-hover shadow cursor-pointer">
              🛒 أضف للسلة
            </button>
            <button v-else @click="openPreview = true; openDetails = false"
              class="py-2.5 rounded-xl bg-emerald text-white text-xs font-bold shadow cursor-pointer">
              📖 اقرأ كتابك
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- نافذة قراءة عينة الكتاب التفاعلية -->
    <Teleport to="body">
      <div v-if="openPreview"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-md animate-fade-up text-right"
        dir="rtl">
        <div
          class="relative w-full max-w-2xl bg-paper dark:bg-ink-dark rounded-3xl p-6 md:p-8 shadow-2xl border border-gold/30 max-h-[85vh] flex flex-col justify-between">
          <div class="flex items-center justify-between pb-4 border-b border-gold/20">
            <div>
              <span class="text-[10px] text-gold font-bold">قارئ عينة الكتاب 📖</span>
              <h4 class="text-lg font-bold font-title text-charcoal dark:text-paper">{{ bookData.title }}</h4>
            </div>
            <button @click="openPreview = false"
              class="text-warmGray hover:text-wine font-bold text-xl cursor-pointer">✕</button>
          </div>

          <div
            class="my-6 text-sm text-charcoal dark:text-paper/90 leading-loose space-y-4 overflow-y-auto px-3 font-body max-h-[50vh]">
            <p class="font-bold text-base text-gold font-title">مقتطف من الكتاب:</p>
            <p class="bg-sand/30 dark:bg-ink-cardDark p-5 rounded-2xl border-r-4 border-gold shadow-inner">
              {{ bookData.sampleText || bookData.summary }}
            </p>
          </div>

          <div class="pt-4 border-t border-gold/20 flex justify-between items-center">
            <span class="text-xs text-warmGray">عينة رقمية مصرحة للقراءة</span>
            <button v-if="!isPurchased" @click="handleAddToCart(); openPreview = false"
              class="px-5 py-2.5 rounded-xl bg-gold text-white font-bold text-xs hover:bg-gold-hover shadow cursor-pointer">
              شراء النسخة الكاملة ({{ bookData.price }} ر.س) 🛒
            </button>
            <span v-else class="text-xs font-bold text-emerald">الكتاب مملوك لك بالكامل ✓</span>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useCatalogStore } from '@/stores/catalog'
import { alertSuccess, alertError, alertConfirm } from '@/utils/alerts'

const props = defineProps({
  book: { type: Object, default: () => ({}) },
  id: [Number, String],
  title: String,
  author: String,
  price: [Number, String],
  cover: String,
  category: String,
  summary: String
})

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const catalogStore = useCatalogStore()

const openDetails = ref(false)
const openPreview = ref(false)
const cardRef = ref(null)
const isVisible = ref(true)
const staggerDelay = ref(0)
let observer = null

onMounted(() => {
  if (!cardRef.value) return
  if (cardRef.value.parentElement) {
    const siblings = Array.from(cardRef.value.parentElement.children)
    const colIndex = siblings.indexOf(cardRef.value) % 4
    staggerDelay.value = Math.max(0, colIndex) * 75
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { isVisible.value = e.isIntersecting })
    }, { threshold: 0.08, rootMargin: '80px 0px -30px 0px' })
    observer.observe(cardRef.value)
  }
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})

const bookData = computed(() => {
  const b = props.book || {}
  return {
    id: b.id || props.id || 1,
    title: b.title || props.title || 'كتاب في رحاب المعرفة',
    author: b.author?.name || b.author || props.author || 'مؤلف معتمد',
    category: b.category?.name || b.category || props.category || 'روايات',
    price: b.price !== undefined ? b.price : (props.price !== undefined ? props.price : 45),
    rating: b.rating || 4.9,
    cover: b.cover || props.cover || '',
    summary: b.summary || props.summary || 'عمل مميز يثري الفكر ويفتح آفاقاً جديدة للمطالعة.',
    sampleText: b.sampleText || b.sample_text || ''
  }
})

const isPurchased = computed(() => cartStore.isPurchased(bookData.value.id))
const isBorrowed = computed(() => cartStore.isBorrowed(bookData.value.id))

const handleCheckDetails = async () => {
  if (!authStore.isAuthenticated) {
    const confirm = await alertConfirm(
      'تسجيل الدخول مطلوب 🔑',
      'يرجى تسجيل الدخول أولاً لتتمكن من استعراض تفاصيل الكتاب. هل ترغب بالدخول الآن؟'
    )
    if (confirm.isConfirmed) {
      window.dispatchEvent(new CustomEvent('open-auth-modal'))
    }
    return
  }
  openDetails.value = true
}

const handleAddToCart = async () => {
  if (!authStore.isAuthenticated) {
    const confirm = await alertConfirm(
      'تسجيل الدخول مطلوب 🔑',
      'يجب تسجيل الدخول إلى حسابك لتتمكن من إضافة الكتب إلى سلة المشتريات. هل ترغب بالدخول الآن؟'
    )
    if (confirm.isConfirmed) {
      window.dispatchEvent(new CustomEvent('open-auth-modal'))
    }
    return
  }

  const res = await cartStore.addToCart(bookData.value)
  if (res.success) {
    await alertSuccess('تمت الإضافة للسلة! 🛒', res.message)
  } else {
    await alertError('تنبيه', res.message)
  }
}

const handleBorrow = async () => {
  if (!authStore.isAuthenticated) {
    const confirm = await alertConfirm(
      'تسجيل الدخول مطلوب 🔑',
      'يجب تسجيل الدخول لتتمكن من استعارة هذا الكتاب لمدة 14 يوماً. هل ترغب بالدخول الآن؟'
    )
    if (confirm.isConfirmed) {
      window.dispatchEvent(new CustomEvent('open-auth-modal'))
    }
    return
  }

  const res = await cartStore.borrowBook(bookData.value)
  if (res.success) {
    await alertSuccess('استعارة ناجحة ⏳', res.message)
  } else {
    await alertError('تعذر الاستعارة', res.message)
  }
}

const handleDelete = async () => {
  const confirmResult = await alertConfirm(
    'تأكيد الحذف',
    `هل أنت متأكد من حذف كتاب "${bookData.value.title}" نهائياً؟`
  )
  if (confirmResult.isConfirmed) {
    try {
      await catalogStore.deleteBook(bookData.value.id)
      await alertSuccess('تم الحذف بنجاح 🗑️', 'تمت إزالة الكتاب من قائمة المكتبة')
    } catch (e) {
      await alertError('خطأ أثناء الحذف', e.message)
    }
  }
}
</script>

<style scoped>
.scroll-book {
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: opacity, transform;
}

.scroll-book.is-hidden {
  opacity: 0;
  transform: translateY(35px) scale(0.96);
  pointer-events: none;
}

.scroll-book.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.book-perspective {
  perspective: 900px;
}

.book-cover-3d {
  transform-style: preserve-3d;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease;
}

.group:hover .book-cover-3d {
  transform: translateY(-5px) rotateY(8deg) scale(1.02);
  box-shadow: -8px 14px 24px rgba(0, 0, 0, 0.18);
}

.book-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%);
  transform: translateX(130%);
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  pointer-events: none;
}

.group:hover .book-shine {
  transform: translateX(-130%);
}
</style>