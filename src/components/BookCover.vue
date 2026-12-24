<template>
  <div class="group relative flex flex-col bg-sand/60 dark:bg-ink-cardDark p-4 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gold/20 hover:border-gold">
    
    <!-- غلاف الكتاب -->
    <div 
      @click="handleCheckDetails"
      class="relative w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-md bg-paper dark:bg-ink mb-3 group-hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
    >
      <img
        v-if="coverImage"
        :src="coverImage"
        :alt="title"
        class="w-full h-full object-cover"
      />
      <div v-else class="w-full h-full flex flex-col justify-center items-center p-3 text-center bg-gradient-to-br from-sand to-paper dark:from-ink dark:to-ink-dark">
        <span class="text-xs text-gold font-title">خُطَّة</span>
        <h4 class="text-sm font-bold font-title text-charcoal dark:text-paper mt-1">{{ title }}</h4>
      </div>

      <!-- وسام الحالة -->
      <span v-if="isBought" class="absolute top-2 right-2 bg-emerald text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
        مملوك لك ✓
      </span>
      <span v-else-if="isBorrowed" class="absolute top-2 right-2 bg-wine text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
        مُستعار ⏳
      </span>
    </div>

    <!-- تفاصيل مختصرة -->
    <div class="w-full text-right flex-1 flex flex-col justify-between">
      <div>
        <h3 
          @click="handleCheckDetails"
          class="text-base font-bold font-title text-charcoal dark:text-paper truncate cursor-pointer hover:text-gold"
        >
          {{ title }}
        </h3>
        <p class="text-xs text-warmGray truncate mt-0.5">{{ author || 'دار المعرفة' }}</p>
      </div>

      <!-- الأزرار السريعة -->
      <div class="flex items-center justify-between mt-3 pt-2 border-t border-gold/15 gap-1.5">
        <span class="text-sm font-bold text-emerald font-body">
          {{ price ? `${price} ر.س` : 'مجاني' }}
        </span>

        <div class="flex items-center gap-1">
          <!-- زر الاستعارة (يتطلب تسجيل الدخول) -->
          <button
            v-if="!isBought && !isBorrowed"
            @click="handleBorrow"
            class="text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-gold/15 hover:bg-gold hover:text-white text-gold transition-colors"
            title="استعارة لمدة 14 يوماً"
          >
            استعارة ⏳
          </button>

          <!-- زر السلة (يتطلب تسجيل الدخول) -->
          <button
            v-if="!isBought"
            @click="handleAddToCart"
            class="text-[11px] font-bold px-2.5 py-1.5 rounded-xl bg-gold text-white hover:bg-gold-hover shadow-sm transition-all"
          >
            + السلة
          </button>

          <!-- قراءة فورية إذا كان مملوكاً -->
          <button
            v-else
            @click="openPreview = true"
            class="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald/20 text-emerald"
          >
            اقرأ الآن 📖
          </button>
        </div>
      </div>

      <p v-if="feedback" class="text-[11px] text-center font-bold text-emerald mt-2 animate-fade-up">
        {{ feedback }}
      </p>
    </div>

    <!-- 1. نافذة تفاصيل الكتاب الكاملة -->
    <div v-if="openDetails" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm">
      <div class="relative w-full max-w-lg bg-paper dark:bg-ink-dark rounded-3xl p-6 shadow-2xl border border-gold/30 animate-fade-up">
        <button @click="openDetails = false" class="absolute top-5 left-5 text-warmGray hover:text-wine font-bold text-xl">✕</button>
        
        <div class="flex gap-4 items-start">
          <div class="w-28 aspect-[2/3] rounded-xl overflow-hidden shadow-md bg-sand flex-shrink-0">
            <img v-if="coverImage" :src="coverImage" class="w-full h-full object-cover" />
            <div v-else class="w-full h-full flex items-center justify-center font-bold text-gold">خطة</div>
          </div>
          <div>
            <h3 class="text-xl font-bold font-title text-charcoal dark:text-paper">{{ title }}</h3>
            <p class="text-xs text-warmGray mt-0.5">المؤلف: {{ author || 'مؤلف غير محدد' }}</p>
            <div class="mt-2 flex gap-2">
              <span class="text-xs px-2 py-0.5 rounded-full bg-emerald/15 text-emerald font-bold">{{ price }} ر.س</span>
              <span class="text-xs px-2 py-0.5 rounded-full bg-gold/15 text-gold font-bold">⭐ 4.8 / 5</span>
            </div>
            <p class="text-xs text-warmGray dark:text-paper/80 mt-3 leading-relaxed">
              كتاب قيّم يقدّم رؤى معرفية فريدة تُمكّن القارئ من توسيع مداركه الفكرية وبناء عادة قراءة منتظمة.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-gold/20">
          <button 
            @click="openPreview = true; openDetails = false" 
            class="py-2.5 rounded-xl bg-sand dark:bg-ink-cardDark border border-gold/40 text-charcoal dark:text-paper font-bold text-xs hover:border-gold"
          >
            👁️ عينة برو
          </button>
          <button 
            @click="handleBorrow(); openDetails = false" 
            class="py-2.5 rounded-xl bg-gold/15 text-gold font-bold text-xs hover:bg-gold hover:text-white"
          >
            ⏳ استعارة 14 يوم
          </button>
          <button 
            @click="handleAddToCart(); openDetails = false" 
            class="py-2.5 rounded-xl bg-gold text-white font-bold text-xs hover:bg-gold-hover shadow"
          >
            🛒 أضف للسلة
          </button>
        </div>
      </div>
    </div>

    <!-- 2. نافذة قراءة عينة البرو -->
    <div v-if="openPreview" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-md">
      <div class="relative w-full max-w-2xl bg-paper dark:bg-ink-dark rounded-3xl p-8 shadow-2xl border border-gold/30 max-h-[85vh] flex flex-col justify-between animate-fade-up">
        <div class="flex items-center justify-between pb-4 border-b border-gold/20">
          <div>
            <span class="text-[10px] text-gold font-bold">قارئ عينة البرو 📖</span>
            <h4 class="text-lg font-bold font-title text-charcoal dark:text-paper">{{ title }}</h4>
          </div>
          <button @click="openPreview = false" class="text-warmGray hover:text-wine font-bold text-xl">✕</button>
        </div>

        <div class="my-6 text-sm text-charcoal dark:text-paper/90 leading-loose space-y-4 overflow-y-auto font-body px-2">
          <p class="font-bold text-base text-gold">الفصل الأول: البدايات المعرفية</p>
          <p>
            إن القراءة ليست مجرد استهلاك للكلمات، بل هي حوار حيّ بين عقلك وعقول العظماء عبر العصور. كل كتاب تبدأه هو خطوة جديدة في بناء نموذجك الفكري المستقل.
          </p>
        </div>

        <div class="pt-4 border-t border-gold/20 flex justify-between items-center">
          <span class="text-xs text-warmGray">الصفحة 1 من 12 (عينة مجانية)</span>
          <button @click="handleAddToCart(); openPreview = false" class="px-4 py-2 rounded-xl bg-gold text-white font-bold text-xs">
            شراء الكتاب كاملاً 🛒
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const props = defineProps({
  id: {
    type: [Number, String],
    default: () => Math.floor(Math.random() * 1000)
  },
  title: {
    type: String,
    default: 'كتاب المعرفة والريادة'
  },
  author: {
    type: String,
    default: ''
  },
  coverImage: {
    type: String,
    default: ''
  },
  price: {
    type: [Number, String],
    default: 45
  }
})

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const feedback = ref('')
const openDetails = ref(false)
const openPreview = ref(false)

const isBought = computed(() => cartStore.isPurchased(props.id))
const isBorrowed = computed(() => cartStore.isBorrowed(props.id))

// فحص تسجيل الدخول قبل فتح التفاصيل
const handleCheckDetails = () => {
  if (!authStore.isAuthenticated) {
    alert('عذراً، يرجى تسجيل الدخول أولاً لتتمكن من تصفح تفاصيل الكتاب والاستعارة والشراء!')
    router.push('/login')
    return
  }
  openDetails.value = true
}

// فحص تسجيل الدخول قبل الإضافة للسلة
const handleAddToCart = () => {
  if (!authStore.isAuthenticated) {
    alert('عذراً، يجب تسجيل الدخول أولاً لإضافة الكتاب إلى السلة والشراء!')
    router.push('/login')
    return
  }
  const res = cartStore.addToCart({
    id: props.id,
    title: props.title,
    author: props.author,
    price: props.price,
    coverImage: props.coverImage
  })
  feedback.value = res.message
  setTimeout(() => { feedback.value = '' }, 3000)
}

// فحص تسجيل الدخول قبل الاستعارة
const handleBorrow = () => {
  if (!authStore.isAuthenticated) {
    alert('عذراً، يجب تسجيل الدخول أولاً لتتمكن من استعارة هذا الكتاب!')
    router.push('/login')
    return
  }
  const res = cartStore.borrowBook({
    id: props.id,
    title: props.title,
    author: props.author,
    price: props.price
  })
  feedback.value = res.message
  setTimeout(() => { feedback.value = '' }, 3500)
}
</script>