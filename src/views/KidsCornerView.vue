<template>
  <div class="min-h-screen bg-kids-sky/15 p-4 sm:p-6 font-kids space-y-8 select-none">
    
    <!-- ترويسة ركن الأطفال -->
    <div class="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center bg-white dark:bg-ink-cardDark p-6 rounded-3xl shadow-lg border-4 border-kids-sun gap-4">
      <div class="flex items-center gap-3">
        <span class="text-5xl animate-bounce">🎈</span>
        <div>
          <h1 class="text-2xl sm:text-3xl font-extrabold text-kids-coral">واحة الأبطال الصغار</h1>
          <p class="text-xs text-warmGray font-bold mt-1">قصص مصورة مشوقة وألعاب ذكاء ممتعة!</p>
        </div>
      </div>
      
      <!-- إحصائية النجوم وقفل الوالدين -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-1.5 px-4 py-2 bg-kids-sun/30 rounded-2xl border-2 border-kids-sun font-bold text-sm text-ink">
          <span>⭐ النجوم:</span>
          <span class="text-lg text-amber-600 font-extrabold">{{ starsCount }}</span>
        </div>
        <button 
          @click="exitKids" 
          class="text-xs bg-warmGray/15 hover:bg-wine hover:text-white px-4 py-2.5 rounded-2xl font-bold transition-colors cursor-pointer"
        >
          🔒 خروج الوالدين
        </button>
      </div>
    </div>

    <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      <!-- 1. لعبة الذاكرة ومطابقة الحروف -->
      <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl shadow-md border-4 border-kids-mint space-y-4 text-center">
        <div class="flex items-center justify-between border-b pb-3 border-kids-mint/30">
          <h2 class="font-extrabold text-base sm:text-lg text-kids-coral flex items-center gap-1.5">
            <span>🎮</span> لعبة مطابقة أزواج الحروف
          </h2>
          <button @click="resetMemoryGame" class="text-xs text-warmGray hover:text-ink underline">إعادة اللعب 🔄</button>
        </div>

        <div class="grid grid-cols-4 gap-3">
          <div 
            v-for="c in memoryCards" 
            :key="c.id" 
            @click="flipMemoryCard(c)"
            class="h-20 sm:h-24 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl font-extrabold cursor-pointer border-2 transition-all transform active:scale-95"
            :class="c.flipped || c.matched ? 'bg-kids-sun/40 border-kids-sun scale-100' : 'bg-sand/60 dark:bg-ink border-sand hover:bg-sand'"
          >
            {{ c.flipped || c.matched ? c.char : '❓' }}
          </div>
        </div>
        <p v-if="isMemoryWon" class="text-xs font-extrabold text-emerald animate-bounce">
          🎉 بطل متميز! لقد طابقت جميع الحروف بنجاح (+5 نجوم)!
        </p>
      </div>

      <!-- 2. اللعبة الجديدة: تخمين الكلمة والحيوان الذكي -->
      <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl shadow-md border-4 border-kids-sky space-y-4 text-center">
        <div class="border-b pb-3 border-kids-sky/30">
          <h2 class="font-extrabold text-base sm:text-lg text-kids-coral flex items-center justify-center gap-1.5">
            <span>🦁</span> تحدي الحرف والحيوان السحري
          </h2>
          <p class="text-[11px] text-warmGray">خمن الحرف الأول الذي يبدأ به الحيوان المعروض:</p>
        </div>

        <div class="py-4 bg-kids-sky/10 rounded-2xl border-2 border-dashed border-kids-sky flex flex-col items-center justify-center">
          <span class="text-6xl animate-pulse">{{ currentQuiz.emoji }}</span>
          <span class="text-lg font-extrabold text-ink dark:text-paper mt-2">{{ currentQuiz.name }}</span>
        </div>

        <!-- خيارات الحروف -->
        <div class="grid grid-cols-3 gap-3 pt-2">
          <button 
            v-for="letter in currentQuiz.options" 
            :key="letter"
            @click="checkQuizAnswer(letter)"
            class="py-3 rounded-2xl bg-kids-sun hover:bg-kids-sun/80 text-ink font-extrabold text-xl shadow-sm transition-transform active:scale-95 cursor-pointer"
          >
            {{ letter }}
          </button>
        </div>

        <p v-if="quizMessage" :class="quizMessageCorrect ? 'text-emerald' : 'text-wine'" class="text-xs font-bold animate-fade-up">
          {{ quizMessage }}
        </p>
      </div>

    </div>

    <!-- 3. سكشن قصص وكتب الصغار المصورة -->
    <div class="max-w-5xl mx-auto space-y-4">
      <div class="flex items-center gap-2 border-b border-sand pb-3">
        <span class="text-2xl">📚</span>
        <h3 class="font-extrabold text-xl text-ink dark:text-paper">مكتبة القصص المصورة للأطفال</h3>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div 
          v-for="story in kidsStories" 
          :key="story.id"
          class="bg-white dark:bg-ink-cardDark rounded-3xl border-2 border-kids-sun/40 p-4 shadow-sm flex flex-col justify-between hover:shadow-lg transition-all"
        >
          <div>
            <div class="h-48 rounded-2xl overflow-hidden bg-kids-sun/10 mb-3 border border-kids-sun/20">
              <img :src="story.cover" class="w-full h-full object-cover" />
            </div>
            <h4 class="font-extrabold text-base text-ink dark:text-paper">{{ story.title }}</h4>
            <p class="text-xs text-warmGray mt-1 line-clamp-2 leading-relaxed">{{ story.summary }}</p>
          </div>
          <button 
            @click="activeStory = story"
            class="mt-4 w-full py-2.5 rounded-2xl bg-kids-coral hover:bg-kids-coral/90 text-white font-extrabold text-xs shadow-sm cursor-pointer"
          >
            📖 اقرأ القصة المصورة
          </button>
        </div>
      </div>
    </div>

    <!-- نافذة قراءة القصة المصورة للطفل -->
    <Teleport to="body">
      <div v-if="activeStory" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" dir="rtl">
        <div class="bg-paper dark:bg-ink-dark rounded-3xl max-w-lg w-full p-6 border-4 border-kids-sun shadow-2xl space-y-4 text-right">
          <div class="flex items-center justify-between pb-3 border-b border-gold/30">
            <h4 class="font-extrabold text-lg text-kids-coral">{{ activeStory.title }}</h4>
            <button @click="activeStory = null" class="w-8 h-8 rounded-full bg-sand text-warmGray font-bold text-lg">✕</button>
          </div>
          
          <div class="h-44 rounded-2xl overflow-hidden">
            <img :src="activeStory.cover" class="w-full h-full object-cover" />
          </div>

          <div class="p-4 bg-white dark:bg-ink-cardDark rounded-2xl text-xs sm:text-sm text-charcoal dark:text-paper leading-loose max-h-48 overflow-y-auto">
            <p>{{ activeStory.sampleText || activeStory.summary }}</p>
          </div>

          <div class="flex justify-between items-center pt-2">
            <span class="text-xs text-emerald font-bold">✨ تمت القراءة (+2 نجوم)!</span>
            <button @click="activeStory = null; starsCount += 2" class="px-5 py-2 rounded-xl bg-kids-sun text-ink font-bold text-xs">
              أنهيت القصة يا بطل 👏
            </button>
          </div>
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCatalogStore } from '../stores/catalog'

const router = useRouter()
const catalog = useCatalogStore()

const starsCount = ref(Number(localStorage.getItem('kids_stars') || 10))
const activeStory = ref(null)

// 1. لعبة الذاكرة
const baseLetters = ['أ', 'ب', 'ت', 'ج']
const memoryCards = ref([])
let flippedQueue = []
const isMemoryWon = ref(false)

function resetMemoryGame() {
  isMemoryWon.value = false
  flippedQueue = []
  const doubled = [...baseLetters, ...baseLetters]
  memoryCards.value = doubled
    .sort(() => Math.random() - 0.5)
    .map((char, index) => ({ id: index, char, flipped: false, matched: false }))
}
resetMemoryGame()

function flipMemoryCard(card) {
  if (card.flipped || card.matched || flippedQueue.length === 2) return
  card.flipped = true
  flippedQueue.push(card)

  if (flippedQueue.length === 2) {
    if (flippedQueue[0].char === flippedQueue[1].char) {
      flippedQueue[0].matched = true
      flippedQueue[1].matched = true
      flippedQueue = []
      if (memoryCards.value.every(c => c.matched)) {
        isMemoryWon.value = true
        starsCount.value += 5
        localStorage.setItem('kids_stars', starsCount.value)
      }
    } else {
      setTimeout(() => {
        flippedQueue.forEach(c => (c.flipped = false))
        flippedQueue = []
      }, 700)
    }
  }
}

// 2. لعبة تخمين الحيوان
const quizList = [
  { name: 'أسد', emoji: '🦁', correct: 'أ', options: ['أ', 'ب', 'ف'] },
  { name: 'زرافة', emoji: '🦒', correct: 'ز', options: ['ر', 'ز', 'س'] },
  { name: 'فيل', emoji: '🐘', correct: 'ف', options: ['ق', 'ف', 'ك'] },
  { name: 'قرد', emoji: '🐒', correct: 'ق', options: ['ف', 'ق', 'ن'] }
]
const quizIndex = ref(0)
const currentQuiz = computed(() => quizList[quizIndex.value])
const quizMessage = ref('')
const quizMessageCorrect = ref(false)

function checkQuizAnswer(letter) {
  if (letter === currentQuiz.value.correct) {
    quizMessageCorrect.value = true
    quizMessage.value = 'إجابة صحيحة يا ذكي! أحسنت 🌟 (+3 نجوم)'
    starsCount.value += 3
    localStorage.setItem('kids_stars', starsCount.value)
    setTimeout(() => {
      quizMessage.value = ''
      quizIndex.value = (quizIndex.value + 1) % quizList.length
    }, 1200)
  } else {
    quizMessageCorrect.value = false
    quizMessage.value = 'حاول مرة أخرى، أنت تستطيع! 💪'
    setTimeout(() => { quizMessage.value = '' }, 1500)
  }
}

// قصص الأطفال من الكتالوج
const kidsStories = computed(() => {
  return catalog.books.filter(b => b.isKids || b.categoryId === 'kids' || b.category === 'أطفال ونشء')
})

// قفل الوالدين 1234
function exitKids() {
  const code = prompt("منطقة حماية الوالدين 🔒\nأدخل الرمز السري للعودة للمتجر الرئيسي (الرمز: 1234):")
  if (code === '1234') {
    router.push('/')
  } else if (code !== null) {
    alert("الرمز غير صحيح! هذه المنطقة مخصصة للوالدين فقط.")
  }
}
</script>