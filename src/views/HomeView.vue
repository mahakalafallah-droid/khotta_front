<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCatalogStore } from '../stores/catalog'
import BookCard from '../components/BookCard.vue'

const router = useRouter()
const catalog = useCatalogStore()

// نافذة قراءة العينة
const activeSample = ref(null)
const samplePage = ref(0)

function openSample(book) {
  activeSample.value = book
  samplePage.value = 0
}

// خريطة أيقونات جميلة لكل قسم بدلاً من الكلمات الإنجليزية
const categoryIcons = {
  'novels': '📖',
  'thought': '🧠',
  'history': '⏳',
  'science': '🔬',
  'self-dev': '🧭',
  'business': '💼',
  'kids': '🎈'
}

// دالة النقر على القسم: تفلتر القسم وتدخل لصفحة الكتب فوراً
function goToCategory(catId) {
  catalog.selectedCategory = catId
  router.push('/catalog')
}
</script>

<template>
  <div class="space-y-16 pb-20">
    
    <!-- 1. سكشن الهيرو الترحيبي -->
    <section class="bg-ink text-paper py-20 px-4 text-center space-y-6 relative overflow-hidden">
      <span class="inline-block px-4 py-1.5 rounded-full text-xs font-bold bg-gold/20 text-gold border border-gold/30">
        ✨ أهلاً بكم في دار المعرفة والأدب
      </span>
      <h1 class="font-title text-4xl sm:text-6xl font-bold leading-tight">
        مرحباً بك في مكتبة <span class="text-gold">حُـــــرُوف</span>
      </h1>
      <p class="text-paper/80 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
        اكتشف أندر الروايات وأمهات الكتب الفكرية بروح تقنية عصرية وتجربة قراءة سلسة.
      </p>
      <div class="pt-4 flex flex-wrap justify-center gap-4">
        <button @click="goToCategory('all')" class="bg-gold hover:bg-gold-hover text-ink font-bold px-8 py-3 rounded-full text-base shadow-lg transition transform hover:-translate-y-0.5">
          ابدأ التصفح الآن 👈
        </button>
        <router-link to="/kids" class="bg-kids-coral hover:bg-kids-coral/90 text-white font-bold px-8 py-3 rounded-full text-base shadow-lg transition flex items-center gap-2">
          <span>🎈</span> ركن أطفالنا
        </router-link>
      </div>
    </section>

    <!-- 2. سكشن الأقسام (4 بوكسات كبيرة في كل صف مع نقر مباشر) -->
    <section class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="font-title text-3xl sm:text-4xl font-bold text-ink dark:text-paper">أقسام الكتب والمصادر</h2>
          <p class="text-sm text-warmGray mt-1">اضغط على أي قسم لعرض جميع كتبه ومؤلفاته</p>
        </div>
        <button @click="goToCategory('all')" class="text-gold font-bold text-sm hover:underline flex items-center gap-1">
          <span>عرض كل الكتب</span>
          <span>←</span>
        </button>
      </div>

      <!-- شبكة 4 بوكسات واسعة وكبيرة في كل صف -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="cat in catalog.categories" 
          :key="cat.id"
          @click="goToCategory(cat.id)"
          class="group bg-white dark:bg-ink-cardDark p-6 rounded-3xl border-2 border-sand/80 dark:border-ink/60 hover:border-gold shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[160px] hover:-translate-y-1.5"
        >
          <!-- الجزء العلوي: الأيقونة مع العنوان -->
          <div class="flex items-start gap-4">
            <div class="w-14 h-14 rounded-2xl bg-sand/40 dark:bg-ink flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-300 shadow-sm">
              {{ categoryIcons[cat.id] || '📚' }}
            </div>
            
            <div class="min-w-0 flex-1">
              <h3 class="text-lg font-bold text-ink dark:text-paper group-hover:text-gold transition leading-snug">
                {{ cat.name }}
              </h3>
              <p class="text-xs text-warmGray mt-1">
                {{ catalog.books.filter(b => b.categoryId === cat.id).length }} مؤلف متوفر
              </p>
            </div>
          </div>

          <!-- الجزء السفلي: رابط الانتقال للقسم -->
          <div class="mt-4 pt-3 border-t border-sand/50 dark:border-ink/50 flex items-center justify-between text-xs font-bold text-gold">
            <span>تصفح كتب القسم</span>
            <span class="group-hover:translate-x-[-4px] transition-transform duration-300 text-sm">←</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. سكشن الأكثر رواجاً -->
    <section class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="font-title text-2xl sm:text-3xl font-bold text-ink dark:text-paper">⭐ الأكثر رواجاً وقراءة</h2>
          <p class="text-xs text-warmGray">كتب مختارة نالت إعجاب قرائنا</p>
        </div>
        <button @click="goToCategory('all')" class="text-gold font-bold text-sm hover:underline">عرض كل الكتب ←</button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <BookCard 
          v-for="book in catalog.bestsellers" 
          :key="book.id" 
          :book="book" 
          @open-sample="openSample" 
        />
      </div>
    </section>

    <!-- 4. نافذة قراءة العينة التفاعلية -->
    <div v-if="activeSample" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-paper dark:bg-ink-cardDark w-full max-w-xl rounded-3xl p-6 border-2 border-gold shadow-2xl space-y-4">
        <div class="flex justify-between items-center border-b border-sand pb-3">
          <h3 class="font-title text-xl font-bold text-gold">{{ activeSample.title }}</h3>
          <button @click="activeSample = null" class="text-warmGray hover:text-wine font-bold text-lg">✕</button>
        </div>
        <div class="min-h-[160px] flex items-center justify-center p-4 bg-sand/20 rounded-xl">
          <p class="font-title text-lg text-center italic text-ink dark:text-paper leading-loose">
            "{{ activeSample.sample[samplePage] }}"
          </p>
        </div>
        <div class="flex justify-between items-center pt-2">
          <button 
            @click="samplePage = Math.max(0, samplePage - 1)" 
            :disabled="samplePage === 0"
            class="text-xs border border-gold px-3 py-1.5 rounded-lg disabled:opacity-30"
          >
            ← الصفحة السابقة
          </button>
          <span class="text-xs text-warmGray">صفحة {{ samplePage + 1 }} من {{ activeSample.sample.length }}</span>
          <button 
            @click="samplePage = Math.min(activeSample.sample.length - 1, samplePage + 1)" 
            :disabled="samplePage === activeSample.sample.length - 1"
            class="text-xs border border-gold px-3 py-1.5 rounded-lg disabled:opacity-30"
          >
            الصفحة التالية →
          </button>
        </div>
      </div>
    </div>

  </div>
</template>