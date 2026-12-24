<template>
  <div 
    v-if="isOpen" 
    class="fixed inset-0 z-50 overflow-y-auto bg-charcoal/70 backdrop-blur-md p-4 flex items-center justify-center min-h-screen"
    @click.self="$emit('close')"
  >
    <div class="relative w-full max-w-xl my-auto max-h-[90vh] overflow-y-auto bg-[#FAF8F5] dark:bg-ink-dark rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/40 text-right font-body" dir="rtl">
      
      <button 
        type="button"
        @click="$emit('close')" 
        class="absolute top-5 left-5 w-9 h-9 rounded-full flex items-center justify-center text-warmGray hover:text-wine hover:bg-gold/10 font-bold text-xl cursor-pointer"
      >
        ✕
      </button>

      <div class="flex items-center gap-3 mb-6 pb-4 border-b border-gold/20">
        <div class="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center text-2xl">
          ✨
        </div>
        <div>
          <h3 class="text-xl font-bold font-title text-charcoal dark:text-paper">إضافة إصدار جديد للمكتبة</h3>
          <p class="text-xs text-warmGray">أدخلي بيانات الكتاب وحددي المخزون والصفحات بدقة</p>
        </div>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4 text-xs">
        
        <!-- رفع الغلاف ومعاينته -->
        <div class="p-4 rounded-2xl bg-white/80 dark:bg-ink-cardDark border-2 border-dashed border-gold/40">
          <div class="flex flex-col sm:flex-row items-center gap-4">
            <div class="w-24 h-32 rounded-xl overflow-hidden bg-sand/60 dark:bg-ink flex-shrink-0 flex items-center justify-center border border-gold/30">
              <img v-if="previewUrl" :src="previewUrl" class="w-full h-full object-cover" />
              <div v-else class="text-center p-2 text-warmGray">
                <span class="text-2xl block mb-1">🖼️</span>
                <span class="text-[10px]">معاينة الغلاف</span>
              </div>
            </div>

            <div class="flex-1 space-y-2 text-center sm:text-right w-full">
              <label class="block font-bold text-charcoal dark:text-paper">
                صورة غلاف الكتاب:
              </label>
              <input 
                type="file" 
                ref="fileInput"
                accept="image/*" 
                @change="onFileChange" 
                class="block w-full text-warmGray file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-gold file:text-white file:font-bold cursor-pointer" 
              />
              <button
                type="button"
                :disabled="generatingAi"
                @click="generateDescription"
                class="w-full sm:w-auto px-4 py-2 rounded-xl bg-gold/20 hover:bg-gold hover:text-white text-gold font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <span>{{ generatingAi ? '⏳ جاري الصياغة...' : '✨ صياغة نبذة ذكية للكتاب' }}</span>
              </button>
            </div>
          </div>
          <p v-if="aiNotice" class="text-[11px] text-emerald font-bold mt-2.5 bg-emerald/10 p-2 rounded-xl text-center">
            {{ aiNotice }}
          </p>
        </div>

        <div>
          <label class="block font-bold text-charcoal dark:text-paper mb-1">عنوان الكتاب *</label>
          <input 
            v-model="form.title"
            type="text" 
            placeholder="مثال: الخيميائي"
            class="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
            required
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-charcoal dark:text-paper mb-1">المؤلف / الكاتب *</label>
            <input 
              v-model="form.author"
              type="text" 
              placeholder="باولو كويلو"
              class="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>

          <div>
            <label class="block font-bold text-charcoal dark:text-paper mb-1">التصنيف *</label>
            <select 
              v-model="form.category"
              class="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold cursor-pointer"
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

        <!-- السعر والمخزون والصفحات صريحة ومحددة -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block font-bold text-charcoal dark:text-paper mb-1">السعر (ر.س) *</label>
            <input 
              v-model.number="form.price"
              type="number" 
              min="0"
              class="w-full px-4 py-2 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
              required 
            />
          </div>

          <div>
            <label class="block font-bold text-charcoal dark:text-paper mb-1">الكمية في المخزون *</label>
            <input 
              v-model.number="form.stock"
              type="number" 
              min="1"
              placeholder="10"
              class="w-full px-4 py-2 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>

          <div>
            <label class="block font-bold text-charcoal dark:text-paper mb-1">عدد الصفحات *</label>
            <input 
              v-model.number="form.pages"
              type="number" 
              min="1"
              placeholder="250"
              class="w-full px-4 py-2 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
              required
            />
          </div>
        </div>

        <div>
          <label class="block font-bold text-charcoal dark:text-paper mb-1">نبذة عن الكتاب</label>
          <textarea 
            v-model="form.description"
            rows="3"
            placeholder="اكتبي النبذة أو اضغطي على زر الصياغة الذكية..."
            class="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold"
          ></textarea>
        </div>

        <button 
          type="submit"
          :disabled="submitting"
          class="w-full py-3.5 mt-2 rounded-2xl bg-gold hover:bg-gold-hover text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          <span>{{ submitting ? 'جاري النشر في قاعدة البيانات...' : 'نشر الكتاب في المكتبة الآن 📚' }}</span>
        </button>
      </form>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useCatalogStore } from '@/stores/catalog'
import { alertSuccess, alertError } from '@/utils/alerts'

defineProps({ isOpen: Boolean })
const emit = defineEmits(['close'])
const catalogStore = useCatalogStore()

const fileInput = ref(null)
const coverFile = ref(null)
const previewUrl = ref('')
const generatingAi = ref(false)
const submitting = ref(false)
const aiNotice = ref('')

const form = reactive({
  title: '',
  author: '',
  category: 'روايات',
  price: 45,
  stock: 15,
  pages: 280,
  description: ''
})

function onFileChange(e) {
  const file = e.target.files?.[0] || null
  if (file) {
    coverFile.value = file
    previewUrl.value = URL.createObjectURL(file)
    aiNotice.value = '✓ تم اختيار صورة الغلاف بنجاح!'
  }
}

function generateDescription() {
  generatingAi.value = true
  const title = form.title.trim() || 'هذا الكتاب'
  const author = form.author.trim() || 'نخبة من كبار الكتّاب'
  const category = form.category || 'الأدب والمعرفة'

  setTimeout(() => {
    const templates = [
      `يأتي كتاب «${title}» للمؤلف ${author} كإضافة قيّمة لقسم ${category}. يقدّم العمل معالجة موضوعية بأسلوب شائق يجمع بين سلاسة السرد وعمق الفكرة، ليأخذ القارئ في رحلة معرفية ملهمة تثري الفكر والوعي.`,
      `يعد «${title}» من أبرز الأعمال في قسم ${category} للكاتب ${author}. يفتح هذا الإصدار آفاقاً جديدة للمطالعة بما يحمله من طرح متزن وأفكار ثرية تناسب جميع الباحثين عن المعرفة العميقة.`,
      `يقدم «${title}» بقلم ${author} طرحاً فريداً ضمن تصنيف ${category}، مستعرضاً أهم القضايا برؤية نقدية متوازنة تجمع متعة القراءة ودقة الطرح العلمي الرصين.`
    ]
    form.description = templates[Math.floor(Math.random() * templates.length)]
    aiNotice.value = '✓ تم توليد وصياغة النبذة بنجاح!'
    generatingAi.value = false
  }, 350)
}

const handleSubmit = async () => {
  submitting.value = true
  try {
    await catalogStore.addBook({
      ...form,
      coverFile: coverFile.value
    })
    form.title = ''
    form.author = ''
    form.description = ''
    form.price = 45
    form.stock = 15
    form.pages = 280
    coverFile.value = null
    previewUrl.value = ''
    aiNotice.value = ''
    if (fileInput.value) fileInput.value.value = ''
    emit('close')

    await alertSuccess('تم نشر الكتاب بنجاح! 📚', 'تمت إضافة الكتاب وتحديث المخزون بقاعدة البيانات.')
  } catch (e) {
    await alertError('فشل النشر', e.message || 'حدث خطأ أثناء حفظ الكتاب.')
  } finally {
    submitting.value = false
  }
}
</script>