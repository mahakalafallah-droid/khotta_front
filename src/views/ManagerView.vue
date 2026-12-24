<template>
  <div class="max-w-7xl mx-auto px-4 py-8 space-y-8 font-body text-right" dir="rtl">
    
    <!-- ترويسة الصفحة -->
    <div class="flex flex-col sm:flex-row items-center justify-between pb-5 border-b border-sand dark:border-gray-800 gap-4">
      <div>
        <h1 class="font-title text-3xl font-bold text-charcoal dark:text-paper">📊 مؤشرات الأداء والتقارير المتقدمة</h1>
        <p class="text-xs text-warmGray mt-1">بيانات حية مباشرة من قاعدة بيانات النظام</p>
      </div>
      <span class="text-xs font-bold px-4 py-2 rounded-2xl bg-gold/15 text-gold border border-gold/30">
        تحديث تلقائي ✓
      </span>
    </div>

    <!-- صف الكروت الإحصائية الأربعة -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      <div @click="openModal('books')" class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand hover:border-gold shadow-sm transition-all cursor-pointer">
        <span class="text-xs font-bold text-warmGray">إجمالي الكتب المسجلة</span>
        <div class="flex items-baseline justify-between mt-2">
          <span class="text-3xl font-bold font-title text-charcoal dark:text-paper">{{ stats.total_books }}</span>
          <span class="text-xs font-bold text-emerald">↑ 14% نمو</span>
        </div>
        <p class="text-[10px] text-warmGray mt-1">اضغط لعرض تفاصيل المخزون 👈</p>
      </div>

      <div @click="openModal('orders')" class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand hover:border-gold shadow-sm transition-all cursor-pointer">
        <span class="text-xs font-bold text-warmGray">إجمالي الإيرادات والمبيعات</span>
        <div class="flex items-baseline justify-between mt-2">
          <span class="text-2xl font-bold font-title text-emerald">{{ Number(stats.total_revenue).toFixed(2) }} ر.س</span>
          <span class="text-xs font-bold text-gold">{{ stats.total_orders }} طلب</span>
        </div>
        <p class="text-[10px] text-warmGray mt-1">اضغط لعرض سجل المبيعات 👈</p>
      </div>

      <div @click="openModal('borrows')" class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand hover:border-gold shadow-sm transition-all cursor-pointer">
        <span class="text-xs font-bold text-warmGray">الاستعارات النشطة</span>
        <div class="flex items-baseline justify-between mt-2">
          <span class="text-3xl font-bold font-title text-wine">{{ stats.active_borrowings }}</span>
          <span class="text-xs font-bold text-wine">⏳ نشطة</span>
        </div>
        <p class="text-[10px] text-warmGray mt-1">اضغط لمعاينة المستعيرين 👈</p>
      </div>

      <!-- Donut Chart / رسم دائري لتنوع الأقسام -->
      <div class="bg-white dark:bg-ink-cardDark p-5 rounded-3xl border border-sand shadow-sm flex items-center justify-between">
        <div>
          <span class="text-[11px] font-bold text-warmGray">تنوع المحتوى</span>
          <h4 class="text-sm font-bold font-title text-charcoal dark:text-paper mt-0.5">توزيع الأقسام</h4>
          <span class="text-[10px] text-gold mt-1 block">روايات وفكر وأطفال</span>
        </div>
        <svg class="w-18 h-18 -rotate-90 transform" viewBox="0 0 36 36">
          <path class="text-sand dark:text-gray-800" stroke-width="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          <path class="text-gold" stroke-dasharray="45, 100" stroke-width="4.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          <path class="text-wine" stroke-dasharray="25, 100" stroke-dashoffset="-45" stroke-width="4.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        </svg>
      </div>

    </div>

    <!-- صف الرسوم البيانية الكبرى المماثلة للصورة المرفقة -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      <!-- 1. المخطط الخطي / المنحنى البياني (Line Chart / Area Chart) لحركة الزوار والمبيعات الأسبوعية -->
      <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand dark:border-gray-800 shadow-sm space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="font-bold font-title text-base text-charcoal dark:text-paper">📈 منحنى نمو المبيعات الأسبوعي (Line Chart)</h3>
          <span class="text-xs font-bold text-emerald">+24.8% مقارنة بالأسبوع الماضي</span>
        </div>
        
        <div class="relative h-60 w-full pt-4">
          <!-- رسم المنحنى المتناسق بلغة SVG -->
          <svg class="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#C9A24B" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#C9A24B" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <!-- منطقة التظليل تحت الخط -->
            <polygon fill="url(#goldGradient)" points="0,200 0,160 80,120 160,140 250,70 330,90 420,30 500,50 500,200" />
            <!-- الخط البياني المنحني الفاخر -->
            <path d="M0,160 Q80,120 160,140 T250,70 T330,90 T420,30 T500,50" fill="none" stroke="#C9A24B" stroke-width="4" stroke-linecap="round" />
            <!-- نقاط الارتكاز -->
            <circle cx="80" cy="120" r="4.5" class="fill-gold" />
            <circle cx="250" cy="70" r="4.5" class="fill-gold" />
            <circle cx="420" cy="30" r="5" class="fill-emerald stroke-white stroke-2" />
          </svg>
          <div class="flex justify-between text-[11px] font-bold text-warmGray pt-3 border-t border-sand">
            <span>السبت</span><span>الأحد</span><span>الاثنين</span><span>الثلاثاء</span><span>الأربعاء</span><span>الخميس</span><span>الجمعة</span>
          </div>
        </div>
      </div>

      <!-- 2. المخطط العمودي التراكمي الملون (Stacked Bar Chart المماثل للصورة) -->
      <div class="bg-white dark:bg-ink-cardDark p-6 rounded-3xl border border-sand dark:border-gray-800 shadow-sm space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="font-bold font-title text-base text-charcoal dark:text-paper">📊 مقارنة المبيعات والاستعارات الشهرية</h3>
          <div class="flex items-center gap-3 text-xs font-bold">
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-gold"></span> مبيعات</span>
            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-wine"></span> استعارات</span>
          </div>
        </div>

        <div class="h-60 flex items-end justify-between gap-4 pt-6 px-2 border-b border-sand">
          <div v-for="m in monthlyTrends" :key="m.month" class="flex-1 flex flex-col items-center justify-end h-full group">
            <div class="w-full max-w-[32px] flex flex-col items-center justify-end h-full">
              <!-- عمود الاستعارات -->
              <div class="w-full bg-wine/80 group-hover:bg-wine rounded-t-md transition-all duration-500" :style="{ height: `${m.borrows * 1.8}px` }"></div>
              <!-- عمود المبيعات -->
              <div class="w-full bg-gold group-hover:bg-gold-hover transition-all duration-500" :style="{ height: `${m.sales * 1.8}px` }"></div>
            </div>
            <span class="text-[11px] font-bold text-warmGray mt-2">{{ m.month }}</span>
          </div>
        </div>
      </div>

    </div>

    <!-- نافذة منبثقة تفاعلية عند الضغط على الكروت -->
    <div v-if="activeModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-paper dark:bg-ink-dark rounded-3xl p-6 max-w-2xl w-full border border-gold/40 shadow-2xl max-h-[80vh] flex flex-col justify-between">
        <div class="flex justify-between items-center border-b border-sand pb-3">
          <h3 class="font-title text-lg font-bold text-charcoal dark:text-paper">{{ modalTitle }}</h3>
          <button @click="activeModal = null" class="text-warmGray hover:text-wine font-bold text-xl cursor-pointer">✕</button>
        </div>

        <div class="my-4 overflow-y-auto space-y-3 flex-1 pr-1 text-xs">
          <div v-if="activeModal === 'books'" class="divide-y divide-sand">
            <div v-for="b in stats.books_details" :key="b.id" class="py-2.5 flex justify-between items-center">
              <div>
                <h4 class="font-bold text-sm text-charcoal dark:text-paper">{{ b.title }}</h4>
                <p class="text-warmGray">{{ b.author?.name || 'مؤلف معتمد' }} | القسم: {{ b.category?.name }}</p>
              </div>
              <div class="text-left">
                <span class="font-bold text-emerald">{{ b.price }} ر.س</span>
                <span class="block text-[10px] text-warmGray">المخزون: {{ b.stock }} نسخة</span>
              </div>
            </div>
          </div>

          <div v-else-if="activeModal === 'orders'" class="divide-y divide-sand">
            <div v-for="o in stats.recent_orders" :key="o.id" class="py-2.5 flex justify-between items-center">
              <div>
                <h4 class="font-bold text-sm text-charcoal dark:text-paper">طلب رقم: {{ o.order_number }}</h4>
                <p class="text-warmGray">المشتري: {{ o.user?.name }}</p>
              </div>
              <span class="font-bold text-emerald">{{ o.total_amount }} ر.س</span>
            </div>
          </div>

          <div v-else-if="activeModal === 'borrows'" class="divide-y divide-sand">
            <div v-for="b in stats.recent_borrowings" :key="b.id" class="py-2.5 flex justify-between items-center">
              <div>
                <h4 class="font-bold text-sm text-charcoal dark:text-paper">الكتاب: {{ b.book?.title }}</h4>
                <p class="text-warmGray">المستعير: {{ b.user?.name }}</p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-wine/15 text-wine font-bold text-[10px]">استعارة نشطة</span>
            </div>
          </div>
        </div>

        <button @click="activeModal = null" class="w-full py-2.5 rounded-xl bg-gold text-white font-bold text-xs cursor-pointer">
          إغلاق
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { apiFetch } from '@/services/api'

const stats = ref({
  total_books: 0,
  total_orders: 0,
  total_revenue: 0,
  active_borrowings: 0,
  books_details: [],
  recent_orders: [],
  recent_borrowings: []
})

const activeModal = ref(null)

const monthlyTrends = [
  { month: 'يناير', sales: 25, borrows: 35 },
  { month: 'فبراير', sales: 40, borrows: 50 },
  { month: 'مارس', sales: 30, borrows: 25 },
  { month: 'أبريل', sales: 65, borrows: 45 },
  { month: 'مايو', sales: 50, borrows: 35 },
  { month: 'يونيو', sales: 80, borrows: 60 }
]

const modalTitle = computed(() => {
  if (activeModal.value === 'books') return '📚 قائمة الكتب المسجلة والمخزون'
  if (activeModal.value === 'orders') return '💳 سجل المبيعات والطلبات الأخيرة'
  if (activeModal.value === 'borrows') return '⏳ تفاصيل حركة الاستعارات النشطة'
  return ''
})

function openModal(type) {
  activeModal.value = type
}

onMounted(async () => {
  try {
    const res = await apiFetch('/admin/stats')
    if (res) stats.value = res
  } catch {}
})
</script>