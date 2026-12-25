<template>
  <div 
    :class="currentThemeClass" 
    class="min-h-screen flex flex-col font-body transition-colors duration-300 select-none text-right"
    dir="rtl"
  >
    <!-- 1. شريط التحكم العلوي للقارئ الرقمي -->
    <header class="sticky top-0 z-40 border-b backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs transition-colors"
      :class="headerThemeClass"
    >
      <!-- زر الرجوع + معلومات الكتاب -->
      <div class="flex items-center gap-3.5 min-w-0">
        <button 
          @click="goBack" 
          class="p-2 rounded-xl border hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          :class="buttonBorderClass"
          title="الرجوع"
        >
          <span>←</span>
          <span class="hidden sm:inline">العودة للمكتبة</span>
        </button>

        <div class="min-w-0">
          <h1 class="text-sm sm:text-base font-bold font-title truncate leading-tight">{{ book.title }}</h1>
          <p class="text-[11px] opacity-70 truncate">{{ book.author }} • {{ book.category }}</p>
        </div>
      </div>

      <!-- أدوات القارئ (حجم الخط، النمط، الصوت، الفهرس) -->
      <div class="flex items-center gap-2">
        <!-- زر القراءة الصوتية -->
        <button 
          @click="toggleAudio" 
          class="px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 transition cursor-pointer"
          :class="isSpeaking ? 'bg-wine text-white border-wine animate-pulse' : buttonBorderClass"
          :title="isSpeaking ? 'إيقاف القراءة الصوتية' : 'استماع صوتي للكتاب'"
        >
          <span>{{ isSpeaking ? '⏹️' : '🔊' }}</span>
          <span class="hidden md:inline">{{ isSpeaking ? 'إيقاف' : 'استماع' }}</span>
        </button>

        <!-- تغيير حجم الخط -->
        <div class="flex items-center border rounded-xl overflow-hidden text-xs" :class="buttonBorderClass">
          <button @click="changeFontSize(-1)" class="px-2.5 py-1.5 hover:bg-black/10 dark:hover:bg-white/10 font-bold cursor-pointer" title="تصغير الخط">A-</button>
          <span class="px-1.5 text-[10px] opacity-60">|</span>
          <button @click="changeFontSize(1)" class="px-2.5 py-1.5 hover:bg-black/10 dark:hover:bg-white/10 font-bold cursor-pointer" title="تكبير الخط">A+</button>
        </div>

        <!-- اختيار مظهر القراءة (ثيم) -->
        <div class="flex items-center gap-1 p-1 border rounded-xl" :class="buttonBorderClass">
          <button @click="theme = 'paper'" class="w-6 h-6 rounded-lg bg-[#FAF8F5] border border-gray-300 cursor-pointer" title="الوضع الكلاسيكي"></button>
          <button @click="theme = 'sepia'" class="w-6 h-6 rounded-lg bg-[#F4ECD8] border border-amber-300 cursor-pointer" title="وضع السيبيـا الدافئ"></button>
          <button @click="theme = 'dark'" class="w-6 h-6 rounded-lg bg-[#0F172A] border border-gray-700 cursor-pointer" title="الوضع الليلي"></button>
        </div>

        <!-- زر الفهرس -->
        <button 
          @click="isTocOpen = !isTocOpen"
          class="p-2 rounded-xl border text-sm font-bold transition cursor-pointer"
          :class="buttonBorderClass"
          title="فهرس الفصول"
        >
          📑
        </button>
      </div>
    </header>

    <!-- 2. محتوى القراءة الفعلي وسط الشاشة -->
    <main class="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-12 py-8 flex flex-col justify-between">
      
      <!-- تنبيه التحقق من ملكية الكتاب -->
      <div v-if="!isOwner && !isBorrowed" class="mb-6 p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-xs flex items-center justify-between">
        <span>⚠️ أنت تتصفح عينة مجانية من هذا الكتاب. لاقتناء النسخة الكاملة يمكنك شراؤه من الكتالوج.</span>
        <button @click="router.push('/catalog')" class="font-bold underline cursor-pointer">شراء الكتاب 🛒</button>
      </div>

      <!-- نص الصفحة الحالية -->
      <article class="prose max-w-none flex-1 leading-loose space-y-6" :style="{ fontSize: `${fontSize}px` }">
        <div class="flex items-center justify-between pb-3 border-b opacity-40 text-xs">
          <span>{{ currentChapter.title }}</span>
          <span>صفحة {{ currentPageIndex + 1 }} من {{ totalPages }}</span>
        </div>

        <h2 class="text-xl sm:text-2xl font-bold font-title text-gold pt-2">
          {{ currentChapter.title }}
        </h2>

        <div class="space-y-5 text-justify leading-relaxed whitespace-pre-line font-body font-normal">
          <p v-for="(paragraph, idx) in currentChapterPages[currentPageIndex]" :key="idx" class="indent-6">
            {{ paragraph }}
          </p>
        </div>
      </article>

      <!-- 3. شريط التنقل السفلي والصفحات -->
      <footer class="mt-10 pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" :class="buttonBorderClass">
        <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <button 
            :disabled="currentPageIndex === 0 && currentChapterIndex === 0"
            @click="prevPage" 
            class="px-4 py-2 rounded-xl border font-bold disabled:opacity-30 hover:opacity-80 transition cursor-pointer"
            :class="buttonBorderClass"
          >
            ← الصفحة السابقة
          </button>

          <span class="font-mono text-xs opacity-75">
            {{ progressPercent }}% مكتمل
          </span>

          <button 
            :disabled="currentPageIndex === currentChapterPages.length - 1 && currentChapterIndex === chapters.length - 1"
            @click="nextPage" 
            class="px-4 py-2 rounded-xl border font-bold disabled:opacity-30 hover:opacity-80 transition cursor-pointer"
            :class="buttonBorderClass"
          >
            الصفحة التالية →
          </button>
        </div>

        <!-- علامة مرجعية -->
        <button 
          @click="saveBookmark" 
          class="text-xs font-bold text-gold hover:underline flex items-center gap-1 cursor-pointer"
        >
          <span>🔖</span> حفظ علامة القراءة الحالية
        </button>
      </footer>
    </main>

    <!-- 4. قائمة الفهرس الجانبية (Drawer) -->
    <Teleport to="body">
      <div v-if="isTocOpen" class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" dir="rtl">
        <div class="w-80 h-full p-6 shadow-2xl flex flex-col justify-between" :class="currentThemeClass">
          <div>
            <div class="flex items-center justify-between pb-3 border-b" :class="buttonBorderClass">
              <h3 class="font-bold font-title text-base flex items-center gap-2"><span>📑</span> فهرس محتويات الكتاب</h3>
              <button @click="isTocOpen = false" class="text-xl font-bold cursor-pointer">✕</button>
            </div>

            <div class="mt-4 space-y-2 max-h-[75vh] overflow-y-auto">
              <button 
                v-for="(ch, idx) in chapters" 
                :key="idx"
                @click="goToChapter(idx)"
                class="w-full text-right p-3 rounded-xl border transition-all text-xs font-bold flex items-center justify-between cursor-pointer"
                :class="currentChapterIndex === idx ? 'border-gold bg-gold/15 text-gold' : buttonBorderClass"
              >
                <span>{{ ch.title }}</span>
                <span class="text-[10px] opacity-60">فصل {{ idx + 1 }}</span>
              </button>
            </div>
          </div>

          <p class="text-[10px] opacity-50 text-center">مكتبة حُـــرُوف • القارئ الرقمي الحديث</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCatalogStore } from '@/stores/catalog'
import { useCartStore } from '@/stores/cart'
import { apiFetch } from '@/services/api'
import { alertSuccess } from '@/utils/alerts'

const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const cartStore = useCartStore()

const bookId = Number(route.params.id)
const book = ref({
  id: bookId,
  title: 'جاري تحميل الكتاب...',
  author: '',
  category: '',
  summary: '',
  sampleText: '',
  cover: ''
})

const theme = ref(localStorage.getItem('horouf_reader_theme') || 'paper')
const fontSize = ref(Number(localStorage.getItem('horouf_reader_font') || 18))
const isTocOpen = ref(false)
const currentChapterIndex = ref(0)
const currentPageIndex = ref(0)
const isSpeaking = ref(false)

// التأكد من حالة الملكية
const isOwner = computed(() => cartStore.isPurchased(bookId))
const isBorrowed = computed(() => cartStore.isBorrowed(bookId))

// تخصيص المظاهر (Themes)
const currentThemeClass = computed(() => {
  if (theme.value === 'dark') return 'bg-[#0F172A] text-[#E2E8F0]'
  if (theme.value === 'sepia') return 'bg-[#F4ECD8] text-[#433422]'
  return 'bg-[#FAF8F5] text-[#14213D]'
})

const headerThemeClass = computed(() => {
  if (theme.value === 'dark') return 'bg-[#0F172A]/90 border-gray-800'
  if (theme.value === 'sepia') return 'bg-[#F4ECD8]/90 border-amber-300/40'
  return 'bg-[#FAF8F5]/90 border-[#C9A24B]/30'
})

const buttonBorderClass = computed(() => {
  if (theme.value === 'dark') return 'border-gray-700 hover:bg-gray-800 text-gray-200'
  if (theme.value === 'sepia') return 'border-amber-300 hover:bg-amber-100 text-[#433422]'
  return 'border-[#C9A24B]/30 hover:bg-[#C9A24B]/10 text-[#14213D]'
})

// بناء فصول متكاملة بناءً على نص ومحتوى الكتاب
const chapters = computed(() => {
  const baseSample = book.value.sampleText || book.value.summary || 'يقدم هذا الكتاب دراسة ممتعة ورؤى قيّمة تأخذ القارئ في رحلة معرفية فريدة تفتح آفاقاً جديدة للمطالعة.'
  return [
    {
      title: 'مقدمة الإصدار والتمهيد',
      content: [
        `بسم الله الرحمن الرحيم. بين يديك كتاب «${book.value.title}»؛ وهو أحد الأعمال القيّمة التي تتناول قضايا الفكر والمعرفة الإنسانية برؤية موضوعية متوازنة.`,
        `لقد استطاع المؤلف عبر هذه الصفحات أن يقدم طرحاً سلساً وعميقاً، يجمع بين متعة السرد وواقعية الفكرة ليجيب عن تساؤلات ملحة تشغل بال القارئ المعاصر.`,
        baseSample
      ]
    },
    {
      title: 'الفصل الأول: البذور والمنطلقات الأولى',
      content: [
        'إن البدايات الواعية لأي مشروع فكري تبدأ دائماً بسؤال منهجي يبحث عن الحقيقة ويفكك المسلمات السطحية.',
        'القراءة المتأنية ليست مجرد ترفيه عقلي، بل هي حوار مفتوح بين خبرات المؤلف وفطنة القارئ، حيث تتشكل القناعات الكبرى خطوة بخطوة.',
        'وفي هذا الباب نجد أن المفاهيم المطروحة تعيد بناء نظرتنا للواقع وتمنحنا الأدوات الذهنية اللازمة لفهم المتغيرات من حولنا.'
      ]
    },
    {
      title: 'الفصل الثاني: التحليل وبناء النموذج',
      content: [
        'ينتقل بنا الكاتب في هذا الجزء إلى العمق التحليلي مستعرضاً الشواهد والأمثلة التاريخية والمعاصرة التي تدعم فرضيته الأساسية.',
        'لا يقتصر العمل على رصد المشكلات، بل يقترح حلولاً عملية ومسارات واضحة يمكن تطبيقها على مستوى الفرد والمجتمع.',
        'تتجلى في هذه المرحلة قوة البرهان ودقة الاستدلال التي تضفي على النص هيبة علمية وتجعله مرجعاً يُعتد به في بابه.'
      ]
    },
    {
      title: 'الخاتمة: آفاق واستنتاجات ختامية',
      content: [
        'نصل في ختام هذه المطالعة إلى التأكيد على أن رحلة المعرفة لا تنتهي بإغلاق دفتي الكتاب، بل تبدأ منها.',
        `نأمل أن يكون كتاب «${book.value.title}» قد أضاف إلى رصيدك الفكري لبنة جديدة تثري رؤيتك للعالم وتلهمك للمزيد من الإنجاز والتعلم المستمر.`
      ]
    }
  ]
})

const currentChapter = computed(() => chapters.value[currentChapterIndex.value] || chapters.value[0])

// تقسيم الفصل إلى صفحات داخلية
const currentChapterPages = computed(() => {
  const paragraphs = currentChapter.value.content || []
  // كل صفحتين تعرضان محتوى الفصل
  return [
    paragraphs.slice(0, 2),
    paragraphs.slice(2)
  ].filter(page => page.length > 0)
})

const totalPages = computed(() => currentChapterPages.value.length)

const progressPercent = computed(() => {
  const totalSteps = chapters.value.length * 2
  const currentStep = (currentChapterIndex.value * 2) + (currentPageIndex.value + 1)
  return Math.min(100, Math.round((currentStep / totalSteps) * 100))
})

// التنقل بين الصفحات
function nextPage() {
  stopAudio()
  if (currentPageIndex.value < currentChapterPages.value.length - 1) {
    currentPageIndex.value++
  } else if (currentChapterIndex.value < chapters.value.length - 1) {
    currentChapterIndex.value++
    currentPageIndex.value = 0
  }
}

function prevPage() {
  stopAudio()
  if (currentPageIndex.value > 0) {
    currentPageIndex.value--
  } else if (currentChapterIndex.value > 0) {
    currentChapterIndex.value--
    currentPageIndex.value = 0
  }
}

function goToChapter(index) {
  stopAudio()
  currentChapterIndex.value = index
  currentPageIndex.value = 0
  isTocOpen.value = false
}

function changeFontSize(delta) {
  fontSize.value = Math.max(14, Math.min(28, fontSize.value + delta * 2))
  localStorage.setItem('horouf_reader_font', fontSize.value)
}

watch(theme, (newT) => {
  localStorage.setItem('horouf_reader_theme', newT)
})

// القراءة الصوتية عبر Web Speech API العربي المدمج بالمتصفح
function toggleAudio() {
  if (isSpeaking.value) {
    stopAudio()
    return
  }

  if (!('speechSynthesis' in window)) {
    alert('متصفحك لا يدعم خاصية القراءة الصوتية.')
    return
  }

  const textToRead = currentChapterPages.value[currentPageIndex.value].join(' ')
  const utterance = new SpeechSynthesisUtterance(textToRead)
  utterance.lang = 'ar-SA'
  utterance.rate = 0.95

  utterance.onend = () => { isSpeaking.value = false }
  utterance.onerror = () => { isSpeaking.value = false }

  window.speechSynthesis.speak(utterance)
  isSpeaking.value = true
}

function stopAudio() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
  isSpeaking.value = false
}

function saveBookmark() {
  const bookmark = {
    bookId,
    chapter: currentChapterIndex.value,
    page: currentPageIndex.value,
    date: new Date().toLocaleDateString('ar-EG')
  }
  localStorage.setItem(`horouf_bookmark_${bookId}`, JSON.stringify(bookmark))
  alertSuccess('تم حفظ موضع القراءة! 🔖', 'ستتمكن من متابعة القراءة من هذه الصفحة لاحقاً.')
}

function goBack() {
  stopAudio()
  router.back()
}

onMounted(async () => {
  // جلب الكتاب من الكتالوج أو من الـ API مباشرة
  const existing = catalog.books.find(b => Number(b.id) === bookId)
  if (existing) {
    book.value = existing
  } else {
    try {
      const res = await apiFetch(`/books/${bookId}`)
      book.value = res.data || res
    } catch {}
  }

  // استرجاع علامة القراءة إن وجدت
  try {
    const savedBookmark = JSON.parse(localStorage.getItem(`horouf_bookmark_${bookId}`))
    if (savedBookmark) {
      currentChapterIndex.value = savedBookmark.chapter || 0
      currentPageIndex.value = savedBookmark.page || 0
    }
  } catch {}
})

onUnmounted(() => {
  stopAudio()
})
</script>