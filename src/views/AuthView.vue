<template>
  <div class="min-h-[85vh] flex items-center justify-center px-4 py-10 font-body text-right" dir="rtl">
    <div class="relative w-full max-w-md bg-white dark:bg-ink-cardDark rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/30 animate-fade-up">
      
      <!-- زر العودة للمكتبة -->
      <button
        type="button"
        @click="router.push('/catalog')"
        class="absolute top-5 left-5 text-warmGray hover:text-wine text-lg font-bold w-9 h-9 rounded-full flex items-center justify-center hover:bg-sand/60 dark:hover:bg-ink transition-colors cursor-pointer"
        title="العودة للكتب"
      >
        ✕
      </button>

      <div class="text-center mb-6">
        <span class="text-4xl block mb-2">📚</span>
        <h2 class="text-2xl font-bold font-title text-charcoal dark:text-paper">
          {{ isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد' }}
        </h2>
        <p class="text-xs text-warmGray mt-1">
          {{ isLogin ? 'أدخل بياناتك لتتمكن من الشراء والاستعارة والمطالعة' : 'أنشئ حسابك وانضم لنادي قراء مكتبة حُـــرُوف' }}
        </p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4 text-xs">
        <!-- حقل الاسم يظهر فقط عند إنشاء حساب جديد -->
        <div v-if="!isLogin">
          <label class="block font-bold text-charcoal dark:text-paper mb-1">الاسم الكامل *</label>
          <input
            v-model.trim="form.name"
            type="text"
            placeholder="مثال: يوسف خالد"
            class="w-full p-3 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold"
            required
          />
        </div>

        <div>
          <label class="block font-bold text-charcoal dark:text-paper mb-1">البريد الإلكتروني *</label>
          <input
            v-model.trim="form.email"
            type="email"
            placeholder="user@khotta.com"
            class="w-full p-3 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold"
            required
          />
        </div>

        <div>
          <label class="block font-bold text-charcoal dark:text-paper mb-1">كلمة المرور *</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            class="w-full p-3 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold"
            required
          />
        </div>

        <!-- تأكيد كلمة المرور عند إنشاء حساب جديد -->
        <div v-if="!isLogin">
          <label class="block font-bold text-charcoal dark:text-paper mb-1">تأكيد كلمة المرور *</label>
          <input
            v-model="form.password_confirmation"
            type="password"
            placeholder="••••••••"
            class="w-full p-3 rounded-xl border border-gold/30 bg-sand/20 dark:bg-ink text-sm focus:outline-none focus:border-gold"
            required
          />
        </div>

        <p v-if="error" class="text-xs font-bold text-wine text-center">{{ error }}</p>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3.5 mt-2 rounded-xl bg-gold hover:bg-gold-hover text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          <span v-if="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          <span>{{ isLoading ? 'جاري المعالجة...' : (isLogin ? 'دخول الآن 🔑' : 'إنشاء الحساب الآن ✨') }}</span>
        </button>
      </form>

      <!-- زر التبديل بين الدخول وإنشاء حساب -->
      <button 
        type="button" 
        @click="isLogin = !isLogin; error = ''" 
        class="block mx-auto mt-4 text-xs text-gold font-bold hover:underline cursor-pointer"
      >
        {{ isLogin ? 'ليس لديك حساب؟ أنشئ حساباً جديداً مجاناً' : 'لديك حساب بالفعل؟ سجل الدخول الآن' }}
      </button>

      <!-- أزرار الدخول السريع التجريبية للجنة المناقشة -->
      <div v-if="isLogin" class="mt-6 pt-4 border-t border-sand dark:border-gray-800">
        <p class="text-[11px] text-center text-warmGray mb-2.5 font-bold">⚡ تجربة سريعة وفورية:</p>
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            :disabled="isLoading"
            @click="quickLogin('user@khotta.com', 'password')"
            class="py-2.5 text-xs rounded-xl bg-emerald/10 hover:bg-emerald/20 text-emerald font-bold transition-colors cursor-pointer"
          >
            📖 دخول كقارئ
          </button>
          <button
            type="button"
            :disabled="isLoading"
            @click="quickLogin('admin@khotta.com', 'password123')"
            class="py-2.5 text-xs rounded-xl bg-wine/10 hover:bg-wine/20 text-wine font-bold transition-colors cursor-pointer"
          >
            👑 دخول كمدير
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { alertSuccess, alertError } from '@/utils/alerts'

const router = useRouter()
const authStore = useAuthStore()

const isLogin = ref(true)
const isLoading = ref(false)
const error = ref('')

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const handleSubmit = async () => {
  error.value = ''

  if (!isLogin.value && form.password !== form.password_confirmation) {
    error.value = 'كلمتا المرور غير متطابقتين!'
    return
  }

  isLoading.value = true
  try {
    if (isLogin.value) {
      await authStore.login({ email: form.email, password: form.password })
      await alertSuccess('مرحباً بك مجدداً!', 'تم تسجيل الدخول بنجاح')
    } else {
      await authStore.register(form)
      await alertSuccess('أهلاً بك في حُـــرُوف!', 'تم إنشاء حسابك وتفعيله بنجاح')
    }
    router.push('/catalog')
  } catch (e) {
    error.value = e.message
    await alertError('تعذر إتمام العملية', e.message)
  } finally {
    isLoading.value = false
  }
}

const quickLogin = async (email, password) => {
  isLoading.value = true
  try {
    await authStore.login({ email, password })
    await alertSuccess('تم الدخول السريع!', `أهلاً بك يا ${authStore.user?.name}`)
    router.push('/catalog')
  } catch (e) {
    await alertError('خطأ', e.message)
  } finally {
    isLoading.value = false
  }
}
</script>