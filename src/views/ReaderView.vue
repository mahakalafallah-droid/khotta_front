<template>
    <div :class="currentThemeClass"
        class="min-h-screen flex flex-col font-body transition-colors duration-300 select-none text-right relative overflow-x-hidden"
        dir="rtl">
        <!-- 1. شريط التحكم العلوي الفاخر -->
        <header
            class="sticky top-0 z-40 border-b backdrop-blur-md px-4 sm:px-8 py-3 flex items-center justify-between shadow-xs transition-colors"
            :class="headerThemeClass">
            <!-- زر الرجوع + معلومات الكتاب بعد تصحيح خطأ الاسم -->
            <div class="flex items-center gap-3 min-w-0">
                <button @click="goBack"
                    class="p-2 px-3 rounded-xl border hover:opacity-80 transition cursor-pointer flex items-center gap-1.5 text-xs font-bold"
                    :class="buttonBorderClass" title="العودة">
                    <span>←</span>
                    <span class="hidden sm:inline">المكتبة</span>
                </button>

                <div class="min-w-0">
                    <h1 class="text-sm sm:text-base font-bold font-title truncate leading-tight">{{ bookTitle }}</h1>
                    <p class="text-[11px] opacity-75 truncate">
                        بقلم: <strong class="text-gold font-bold">{{ authorName }}</strong> • قسم: {{ categoryName }}
                    </p>
                </div>
            </div>

            <!-- أدوات القارئ المتقدمة -->
            <div class="flex items-center gap-2">
                <!-- عداد وقت القراءة -->
                <span class="hidden lg:flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-xl border opacity-80"
                    :class="buttonBorderClass">
                    <span>⏱️</span> {{ readingTimeFormatted }}
                </span>

                <!-- زر القراءة الصوتية -->
                <button @click="toggleAudio"
                    class="px-2.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                    :class="isSpeaking ? 'bg-wine text-white border-wine animate-pulse' : buttonBorderClass"
                    :title="isSpeaking ? 'إيقاف الصوت' : 'استماع صوتي'">
                    <span>{{ isSpeaking ? '⏹️' : '🔊' }}</span>
                    <span class="hidden md:inline">{{ isSpeaking ? 'إيقاف' : 'استماع' }}</span>
                </button>

                <!-- حجم الخط -->
                <div class="flex items-center border rounded-xl overflow-hidden text-xs" :class="buttonBorderClass">
                    <button @click="changeFontSize(-1)"
                        class="px-2 py-1.5 hover:bg-black/10 dark:hover:bg-white/10 font-bold cursor-pointer">A-</button>
                    <span class="px-1 text-[10px] opacity-40">|</span>
                    <button @click="changeFontSize(1)"
                        class="px-2 py-1.5 hover:bg-black/10 dark:hover:bg-white/10 font-bold cursor-pointer">A+</button>
                </div>

                <!-- المظهر / الثيم -->
                <div class="flex items-center gap-1 p-1 border rounded-xl" :class="buttonBorderClass">
                    <button @click="theme = 'paper'"
                        class="w-5 h-5 rounded-md bg-[#FAF8F5] border border-gray-300 cursor-pointer"
                        title="ورقي كلاسيكي"></button>
                    <button @click="theme = 'sepia'"
                        class="w-5 h-5 rounded-md bg-[#F4ECD8] border border-amber-300 cursor-pointer"
                        title="سيبيـا دافئ"></button>
                    <button @click="theme = 'dark'"
                        class="w-5 h-5 rounded-md bg-[#0F172A] border border-gray-700 cursor-pointer"
                        title="ليلي داكن"></button>
                </div>

                <!-- درج المقتطفات والتظليلات -->
                <button @click="isHighlightsOpen = true"
                    class="p-2 rounded-xl border text-xs font-bold transition cursor-pointer relative"
                    :class="buttonBorderClass" title="مقتطفاتي المظللة">
                    <span>🖍️</span>
                    <span v-if="savedHighlights.length > 0"
                        class="absolute -top-1 -right-1 w-4 h-4 bg-gold text-white text-[9px] rounded-full flex items-center justify-center font-bold">
                        {{ savedHighlights.length }}
                    </span>
                </button>

                <!-- الفهرس -->
                <button @click="isTocOpen = true"
                    class="p-2 rounded-xl border text-sm font-bold transition cursor-pointer" :class="buttonBorderClass"
                    title="فهرس الفصول">
                    📑
                </button>
            </div>
        </header>

        <!-- 2. أزرار التنقل الجانبية العائمة (Floating Side Flippers) -->
        <!-- زر التقليب السابق (يمين الشاشة) -->
        <button type="button" :disabled="currentPage === 1" @click="prevPage"
            class="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-14 sm:w-13 sm:h-20 rounded-2xl border shadow-xl flex items-center justify-center text-xl sm:text-2xl font-bold transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
            :class="sideButtonClass" title="الصفحة السابقة (أو سهم اليمين)">
            <span>→</span>
        </button>

        <!-- زر التقليب التالي (يسار الشاشة) -->
        <button type="button" :disabled="currentPage === totalBookPages" @click="nextPage"
            class="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-14 sm:w-13 sm:h-20 rounded-2xl border shadow-xl flex items-center justify-center text-xl sm:text-2xl font-bold transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
            :class="sideButtonClass" title="الصفحة التالية (أو سهم اليسار)">
            <span>←</span>
        </button>

        <!-- 3. مساحة صفحة الكتاب الفاخرة (Real Book Canvas) -->
        <main class="flex-1 max-w-3xl w-full mx-auto px-10 sm:px-14 py-8 flex flex-col justify-between">

            <!-- تنبيه القراءة التجريبية إن لم يكن مملوكاً -->
            <div v-if="!isOwner && !isBorrowed"
                class="mb-5 p-3 px-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-xs flex items-center justify-between">
                <span>📖 أنت تطالع عينة مصرحة من الكتاب (الصفحات الأولى كاملة للقراءة).</span>
                <button @click="router.push('/catalog')" class="font-bold underline text-gold cursor-pointer">اقتناء
                    النسخة 🛒</button>
            </div>

            <!-- إطار صفحة الكتاب المصممة كورق حقيقي -->
            <div
                class="relative bg-white/70 dark:bg-slate-900/60 rounded-3xl p-6 sm:p-10 shadow-lg border border-sand/60 dark:border-gray-800 backdrop-blur-xs flex-1 flex flex-col justify-between">

                <!-- ترويسة الصفحة الداخلية -->
                <div class="flex items-center justify-between pb-3 border-b opacity-50 text-[11px] font-mono mb-4">
                    <span>{{ currentChapterTitle }}</span>
                    <span>صفحة {{ currentPage }} من {{ totalBookPages }}</span>
                </div>

                <!-- نص الصفحة مع دعم التظليل التفاعلي -->
                <article class="flex-1 space-y-5 leading-loose text-justify font-body"
                    :style="{ fontSize: `${fontSize}px` }">
                    <h2 class="text-xl sm:text-2xl font-bold font-title text-gold pb-2 border-b border-gold/20">
                        {{ currentChapterTitle }}
                    </h2>

                    <div class="space-y-4">
                        <p v-for="(para, pIdx) in currentPageParagraphs" :key="pIdx"
                            @click="toggleHighlightParagraph(para)"
                            :class="isParagraphHighlighted(para) ? 'bg-amber-300/35 dark:bg-amber-400/20 rounded-xl px-2 py-1 -mx-2 border-r-4 border-gold shadow-xs' : ''"
                            class="indent-6 cursor-pointer hover:bg-gold/5 transition-colors p-1 rounded-lg relative group"
                            title="اضغط لتظليل هذه الفقرة وحفظها في مقتطفاتك 🖍️">
                            {{ para }}
                            <span
                                class="text-[10px] text-gold font-bold opacity-0 group-hover:opacity-100 mr-2 transition-opacity inline-block">
                                {{ isParagraphHighlighted(para) ? '✓ مقتطف مظلل' : '+ تظليل' }}
                            </span>
                        </p>
                    </div>
                </article>

                <!-- تذييل الصفحة داخل الكتاب -->
                <div class="pt-6 mt-6 border-t border-dashed opacity-40 flex items-center justify-between text-[11px]">
                    <span>كتاب: {{ bookTitle }}</span>
                    <span class="font-bold font-mono">{{ currentPage }}</span>
                </div>
            </div>

            <!-- 4. شريط التقدم السفلي الصغير -->
            <div class="mt-6 flex items-center justify-between text-xs opacity-70 px-2">
                <span class="font-mono">{{ progressPercent }}% مكتمل</span>
                <button @click="saveBookmark"
                    class="hover:text-gold font-bold transition cursor-pointer flex items-center gap-1">
                    <span>🔖</span> حفظ علامة عند صفحة {{ currentPage }}
                </button>
            </div>
        </main>

        <!-- 5. درج المقتطفات والتظليلات المحفوظة (Drawer) -->
        <Teleport to="body">
            <div v-if="isHighlightsOpen" class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
                dir="rtl">
                <div class="w-88 max-w-[85vw] h-full p-6 shadow-2xl flex flex-col justify-between"
                    :class="currentThemeClass">
                    <div>
                        <div class="flex items-center justify-between pb-3 border-b" :class="buttonBorderClass">
                            <h3 class="font-bold font-title text-base flex items-center gap-2">
                                <span>🖍️</span> المقتطفات والتظليلات المحفوظة
                            </h3>
                            <button @click="isHighlightsOpen = false"
                                class="text-xl font-bold cursor-pointer">✕</button>
                        </div>

                        <div v-if="savedHighlights.length > 0" class="mt-4 space-y-3 max-h-[72vh] overflow-y-auto pr-1">
                            <div v-for="(hl, i) in savedHighlights" :key="i"
                                class="p-3.5 rounded-2xl bg-amber-500/10 border border-gold/30 space-y-2 text-xs">
                                <p class="leading-relaxed font-medium italic">"{{ hl.text }}"</p>
                                <div
                                    class="flex items-center justify-between text-[10px] opacity-70 pt-1 border-t border-gold/20">
                                    <span>صفحة {{ hl.page }}</span>
                                    <button @click="removeHighlight(i)"
                                        class="text-wine font-bold hover:underline cursor-pointer">حذف</button>
                                </div>
                            </div>
                        </div>

                        <div v-else class="text-center py-16 opacity-60 text-xs space-y-2">
                            <span class="text-3xl block">💡</span>
                            <p>لم تقم بتظليل أي مقتطفات بعد.</p>
                            <p class="text-[10px]">اضغط على أي فقرة أثناء القراءة لتظليلها وحفظها هنا فوراً!</p>
                        </div>
                    </div>

                    <button @click="isHighlightsOpen = false" class="w-full py-2.5 rounded-xl border text-xs font-bold"
                        :class="buttonBorderClass">
                        إغلاق المقتطفات
                    </button>
                </div>
            </div>
        </Teleport>

        <!-- 6. قائمة فهرس الفصول (Drawer) -->
        <Teleport to="body">
            <div v-if="isTocOpen" class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs" dir="rtl">
                <div class="w-80 max-w-[85vw] h-full p-6 shadow-2xl flex flex-col justify-between"
                    :class="currentThemeClass">
                    <div>
                        <div class="flex items-center justify-between pb-3 border-b" :class="buttonBorderClass">
                            <h3 class="font-bold font-title text-base flex items-center gap-2">
                                <span>📑</span> فهرس محتويات الكتاب
                            </h3>
                            <button @click="isTocOpen = false" class="text-xl font-bold cursor-pointer">✕</button>
                        </div>

                        <div class="mt-4 space-y-2 max-h-[75vh] overflow-y-auto">
                            <button v-for="(ch, idx) in bookChapters" :key="idx" @click="jumpToChapter(idx)"
                                class="w-full text-right p-3 rounded-xl border transition-all text-xs font-bold flex items-center justify-between cursor-pointer"
                                :class="currentChapterIdx === idx ? 'border-gold bg-gold/15 text-gold' : buttonBorderClass">
                                <span>{{ ch.title }}</span>
                                <span class="text-[10px] opacity-60">ص {{ ch.startPage }}</span>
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
    pages: 220,
    cover: ''
})

const theme = ref(localStorage.getItem('horouf_reader_theme') || 'paper')
const fontSize = ref(Number(localStorage.getItem('horouf_reader_font') || 18))
const isTocOpen = ref(false)
const isHighlightsOpen = ref(false)
const isSpeaking = ref(false)
const currentPage = ref(1)

// حساب وقت القراءة
const readingSeconds = ref(0)
let timerInterval = null

onMounted(() => {
    timerInterval = setInterval(() => { readingSeconds.value++ }, 1000)
    window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
    if (timerInterval) clearInterval(timerInterval)
    window.removeEventListener('keydown', handleKeydown)
    stopAudio()
})

const readingTimeFormatted = computed(() => {
    const mins = Math.floor(readingSeconds.value / 60)
    const secs = readingSeconds.value % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
})

// معالجة أسماء المؤلف والتصنيف بأمان تام والتخلص من ظهور [object Object] أو JSON
const bookTitle = computed(() => book.value?.title || 'إصدار من مكتبة حروف')

const authorName = computed(() => {
    const a = book.value?.author
    if (a && typeof a === 'object') return a.name || 'مؤلف معتمد'
    return a || book.value?.author_name || 'مؤلف معتمد'
})

const categoryName = computed(() => {
    const c = book.value?.category
    if (c && typeof c === 'object') return c.name || 'روايات'
    return c || 'روايات'
})

const isOwner = computed(() => cartStore.isPurchased(bookId))
const isBorrowed = computed(() => cartStore.isBorrowed(bookId))

// تخصيص المظاهر (Themes)
const currentThemeClass = computed(() => {
    if (theme.value === 'dark') return 'bg-[#0B1120] text-[#E2E8F0]'
    if (theme.value === 'sepia') return 'bg-[#F4ECD8] text-[#433422]'
    return 'bg-[#FAF8F5] text-[#14213D]'
})

const headerThemeClass = computed(() => {
    if (theme.value === 'dark') return 'bg-[#0B1120]/90 border-gray-800'
    if (theme.value === 'sepia') return 'bg-[#F4ECD8]/90 border-amber-300/40'
    return 'bg-[#FAF8F5]/90 border-[#C9A24B]/30'
})

const buttonBorderClass = computed(() => {
    if (theme.value === 'dark') return 'border-gray-700 hover:bg-gray-800 text-gray-200'
    if (theme.value === 'sepia') return 'border-amber-300 hover:bg-amber-100 text-[#433422]'
    return 'border-[#C9A24B]/30 hover:bg-[#C9A24B]/10 text-[#14213D]'
})

const sideButtonClass = computed(() => {
    if (theme.value === 'dark') return 'bg-gray-800/90 hover:bg-gray-700 text-gold border-gray-700'
    if (theme.value === 'sepia') return 'bg-[#EAE0C8] hover:bg-[#ded1b5] text-[#433422] border-amber-300'
    return 'bg-white/95 hover:bg-gold/15 text-gold border-[#C9A24B]/40'
})

// توليد فصول ومحتوى غني يتناسب مع عدد صفحات الكتاب الحقيقي
const totalBookPages = computed(() => Math.max(12, Math.min(Number(book.value.pages) || 240, 48)))

const bookChapters = computed(() => {
    const summaryText = book.value.summary || 'يقدم هذا العمل دراسة متعمقة وأفكاراً ملهمة تثري الفكر وتفتح مدارك القارئ نحو آفاق معرفية جديدة.'
    const sample = book.value.sampleText || summaryText
    const pagesCount = totalBookPages.value
    const chapterCount = 6
    const step = Math.ceil(pagesCount / chapterCount)

    const titles = [
        'مقدمة وتمهيد الإصدار',
        'الفصل الأول: البذور والمنطلقات الأولى',
        'الفصل الثاني: التحليل وبناء النموذج',
        'الفصل الثالث: التطبيقات والشواهد التاريخية',
        'الفصل الرابع: المفاهيم والنتائج المعاصرة',
        'الخاتمة: آفاق واستنتاجات ختامية'
    ]

    return titles.map((t, idx) => ({
        title: t,
        startPage: (idx * step) + 1,
        endPage: Math.min(pagesCount, (idx + 1) * step),
        baseContent: idx === 0 ? sample : summaryText
    }))
})

// تحديد الفصل الحالي بحسب رقم الصفحة
const currentChapterIdx = computed(() => {
    const idx = bookChapters.value.findIndex(ch => currentPage.value >= ch.startPage && currentPage.value <= ch.endPage)
    return idx !== -1 ? idx : 0
})

const currentChapterTitle = computed(() => bookChapters.value[currentChapterIdx.value]?.title || 'فصل من الكتاب')

// توليد فقرات دسمة للصفحة الحالية
const currentPageParagraphs = computed(() => {
    const ch = bookChapters.value[currentChapterIdx.value]
    const base = ch?.baseContent || 'عمل فكري وأدبي رصين.'
    return [
        `إن القراءة المتأنية لهذا الجزء من كتاب «${bookTitle.value}» للكاتب ${authorName.value} تكشف عن رؤية نقدية ومنهجية تبتعد عن التعقيد وتلامس جوهر الفكرة بأسلوب عربي فصيح.`,
        base,
        `تتواصل الأفكار في هذه الصفحة (رقم ${currentPage.value}) لتبني سياقاً معرفياً متكاملاً؛ حيث يعتمد المؤلف على مناقشة الشواهد والاستدلال المنطقي الذي يأخذ بيد القارئ من المقدمات الواضحة إلى النتائج المحكمة.`,
        'إن المعرفة الحقيقية ليست مجرد تراكم للمعلومات، بل هي قدرة العقل على الربط بين المفاهيم وتحويل المعنى إلى سلوك ووعي يبني الإنسان وينهض بالمجتمع.'
    ]
})

const progressPercent = computed(() => Math.round((currentPage.value / totalBookPages.value) * 100))

// تقليب الصفحات
function nextPage() {
    if (currentPage.value < totalBookPages.value) {
        stopAudio()
        currentPage.value++
    }
}

function prevPage() {
    if (currentPage.value > 1) {
        stopAudio()
        currentPage.value--
    }
}

function jumpToChapter(idx) {
    const ch = bookChapters.value[idx]
    if (ch) {
        stopAudio()
        currentPage.value = ch.startPage
        isTocOpen.value = false
    }
}

// التحكم عبر الأسهم في الكيبورد
function handleKeydown(e) {
    if (e.key === 'ArrowLeft') nextPage()
    if (e.key === 'ArrowRight') prevPage()
}

// نظام التظليلات والمقتطفات (Highlighter)
const savedHighlights = ref([])

function loadHighlights() {
    try {
        const list = JSON.parse(localStorage.getItem(`horouf_hl_${bookId}`) || '[]')
        savedHighlights.value = list
    } catch {
        savedHighlights.value = []
    }
}

function isParagraphHighlighted(text) {
    return savedHighlights.value.some(h => h.text === text)
}

function toggleHighlightParagraph(text) {
    const existsIdx = savedHighlights.value.findIndex(h => h.text === text)
    if (existsIdx !== -1) {
        savedHighlights.value.splice(existsIdx, 1)
    } else {
        savedHighlights.value.unshift({
            text,
            page: currentPage.value,
            date: new Date().toLocaleDateString('ar-EG')
        })
    }
    localStorage.setItem(`horouf_hl_${bookId}`, JSON.stringify(savedHighlights.value))
}

function removeHighlight(index) {
    savedHighlights.value.splice(index, 1)
    localStorage.setItem(`horouf_hl_${bookId}`, JSON.stringify(savedHighlights.value))
}

function changeFontSize(delta) {
    fontSize.value = Math.max(14, Math.min(28, fontSize.value + delta * 2))
    localStorage.setItem('horouf_reader_font', fontSize.value)
}

watch(theme, (newT) => { localStorage.setItem('horouf_reader_theme', newT) })

function saveBookmark() {
    localStorage.setItem(`horouf_bm_${bookId}`, String(currentPage.value))
    alertSuccess('تم حفظ موضع القراءة! 🔖', `تم حفظ مكانك عند صفحة ${currentPage.value}.`)
}

// القراءة الصوتية
function toggleAudio() {
    if (isSpeaking.value) { stopAudio(); return }
    if (!('speechSynthesis' in window)) { alert('المتصفح لا يدعم القراءة الصوتية'); return }

    const textToRead = currentPageParagraphs.value.join(' ')
    const utterance = new SpeechSynthesisUtterance(textToRead)
    utterance.lang = 'ar-SA'
    utterance.rate = 0.95
    utterance.onend = () => { isSpeaking.value = false }
    utterance.onerror = () => { isSpeaking.value = false }
    window.speechSynthesis.speak(utterance)
    isSpeaking.value = true
}

function stopAudio() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    isSpeaking.value = false
}

function goBack() {
    stopAudio()
    router.back()
}

onMounted(async () => {
    loadHighlights()

    // جلب الكتاب من المتجر أو عبر الـ API
    const existing = catalog.books.find(b => Number(b.id) === bookId)
    if (existing) {
        book.value = { ...book.value, ...existing }
    } else {
        try {
            const res = await apiFetch(`/books/${bookId}`)
            const b = res.data || res
            book.value = { ...book.value, ...b }
        } catch { }
    }

    // استرجاع الصفحة المحفوظة
    const savedPage = Number(localStorage.getItem(`horouf_bm_${bookId}`))
    if (savedPage && savedPage <= totalBookPages.value) {
        currentPage.value = savedPage
    }
})
</script>