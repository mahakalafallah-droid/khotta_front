<template>
  <div class="max-w-7xl mx-auto px-4 py-8 space-y-8 font-body text-right" dir="rtl">
    
    <!-- ترويسة الصفحة والبحث -->
    <div class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand shadow-sm">
      <div>
        <h1 class="font-title text-3xl font-bold text-ink dark:text-paper">
          {{ catalog.selectedCategory === 'all' ? 'جميع الكتب والمؤلفات' : 'كتب قسم: ' + catalog.getCategoryName(catalog.selectedCategory) }}
        </h1>
        <p class="text-xs text-warmGray mt-1">
          إجمالي الكتب المتاحة: ({{ catalog.totalBooks }} كتاب في قاعدة البيانات)
        </p>
      </div>

      <!-- حقل البحث -->
      <div class="w-full md:w-80">
        <input 
          v-model="catalog.searchQuery" 
          @input="onSearch"
          type="text" 
          placeholder="ابحث بالعنوان أو اسم الكاتب..."
          class="w-full p-3 rounded-2xl border border-sand bg-paper dark:bg-ink text-xs focus:outline-none focus:border-gold shadow-inner"
        >
      </div>
    </div>

    <!-- أزرار الأقسام -->
    <div class="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button 
        @click="selectCategory('all')"
        :class="catalog.selectedCategory === 'all' ? 'bg-gold text-white font-bold shadow-md' : 'bg-sand/40 dark:bg-ink-cardDark text-charcoal dark:text-paper hover:bg-gold/15'"
        class="px-4 py-2.5 rounded-xl text-xs whitespace-nowrap transition cursor-pointer"
      >
        🌟 كل الأقسام
      </button>

      <button 
        v-for="cat in catalog.categories"
        :key="cat.id"
        @click="selectCategory(cat.id)"
        :class="catalog.selectedCategory === cat.id ? 'bg-gold text-white font-bold shadow-md' : 'bg-sand/40 dark:bg-ink-cardDark text-charcoal dark:text-paper hover:bg-gold/15'"
        class="px-4 py-2.5 rounded-xl text-xs whitespace-nowrap transition cursor-pointer"
      >
        {{ cat.icon }} {{ cat.name }}
      </button>
    </div>

    <!-- شبكة الكتب القادمة من لارافيل -->
    <div v-if="catalog.books.length > 0" class="space-y-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <BookCard 
          v-for="book in catalog.books" 
          :key="book.id" 
          :book="book" 
        />
      </div>

      <!-- شريط الـ Pagination من لارافيل -->
      <div
        v-if="catalog.lastPage > 1"
        class="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-sand"
      >
        <p class="text-xs text-warmGray">
          صفحة <strong class="text-ink dark:text-paper">{{ catalog.currentPage }}</strong>
          من <strong class="text-ink dark:text-paper">{{ catalog.lastPage }}</strong>
          (إجمالي {{ catalog.totalBooks }} كتاب)
        </p>

        <div class="flex items-center gap-1.5">
          <button
            :disabled="catalog.currentPage <= 1"
            @click="catalog.fetchCatalog(catalog.currentPage - 1)"
            class="px-3.5 py-2 rounded-xl border border-sand bg-white dark:bg-ink-cardDark text-xs font-bold text-ink dark:text-paper disabled:opacity-30 hover:border-gold transition cursor-pointer"
          >
            السابق
          </button>

          <button
            v-for="p in catalog.lastPage"
            :key="p"
            @click="catalog.fetchCatalog(p)"
            :class="[
              'w-9 h-9 rounded-xl text-xs font-bold transition cursor-pointer',
              p === catalog.currentPage
                ? 'bg-gold text-white shadow'
                : 'border border-sand bg-white dark:bg-ink-cardDark text-ink dark:text-paper hover:border-gold'
            ]"
          >
            {{ p }}
          </button>

          <button
            :disabled="catalog.currentPage >= catalog.lastPage"
            @click="catalog.fetchCatalog(catalog.currentPage + 1)"
            class="px-3.5 py-2 rounded-xl border border-sand bg-white dark:bg-ink-cardDark text-xs font-bold text-ink dark:text-paper disabled:opacity-30 hover:border-gold transition cursor-pointer"
          >
            التالي
          </button>
        </div>
      </div>
    </div>

    <!-- عند عدم وجود كتب -->
    <div v-else class="text-center py-20 bg-white dark:bg-ink-cardDark rounded-3xl border border-sand space-y-3">
      <span class="text-5xl block">📭</span>
      <h3 class="font-bold text-lg text-ink dark:text-paper">لا توجد كتب مضافة في هذا القسم حالياً!</h3>
      <button @click="selectCategory('all')" class="bg-gold text-white font-bold px-6 py-2 rounded-full text-xs cursor-pointer">
        عرض جميع الكتب
      </button>
    </div>

  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCatalogStore } from '@/stores/catalog'
import BookCard from '@/components/BookCard.vue'

const catalog = useCatalogStore()

onMounted(() => {
  catalog.fetchCatalog(1)
})

let searchTimer = null
function onSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    catalog.fetchCatalog(1)
  }, 400)
}

function selectCategory(catId) {
  catalog.selectedCategory = catId
  catalog.fetchCatalog(1)
}
</script>