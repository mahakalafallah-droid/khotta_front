<template>
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm"
      @click.self="closeModal"
    >
      <div class="relative w-full max-w-md max-h-[92vh] overflow-y-auto bg-[#FAF8F5] dark:bg-ink-dark rounded-3xl p-6 sm:p-8 shadow-2xl border border-gold/40 animate-fade-up text-right font-body" dir="rtl">
        
        <!-- زر الإغلاق -->
        <button
          type="button"
          aria-label="إغلاق"
          @click="closeModal"
          class="absolute top-5 left-5 text-warmGray hover:text-wine text-lg font-bold w-9 h-9 rounded-full flex items-center justify-center hover:bg-gold/10 transition-colors cursor-pointer"
        >
          ✕
        </button>

        <!-- الترويسة -->
        <div class="text-center mb-5">
          <span class="text-4xl block mb-1">📚</span>
          <h3 class="text-2xl font-bold font-title text-charcoal dark:text-paper">
            {{ isLogin ? 'تسجيل الدخول' : 'حساب جديد في حُـــرُوف' }}
          </h3>
          <p class="text-xs text-warmGray mt-1">
            {{ isLogin ? 'أدخل بريدك وكلمة المرور لمتابعة القراءة والشراء' : 'أنشئ حسابك واستمتع بمكتبتك الخاصة' }}
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-3.5">
          
          <!-- الاسم (فقط عند إنشاء حساب) -->
          <div v-if="!isLogin">
            <label class="block text-xs font-bold text-charcoal dark:text-paper mb-1">الاسم الكامل *</label>
            <input v-model.trim="form.name" type="text" placeholder="مثال: يوسف خالد" :class="inputClass" required />
          </div>

          <!-- البريد الإلكتروني -->
          <div>
            <label class="block text-xs font-bold text-charcoal dark:text-paper mb-1">البريد الإلكتروني *</label>
            <input v-model.trim="form.email" type="email" placeholder="user@khotta.com" :class="inputClass" required />
          </div>

          <!-- خيار رفع صورة البروفايل (فقط عند إنشاء حساب) -->
          <div v-if="!isLogin" class="p-3 bg-white/70 dark:bg-ink rounded-2xl border border-gold/25">
            <label class="block text-xs font-bold text-charcoal dark:text-paper mb-1">
              صورة البروفايل (اختياري):
            </label>
            <input 
              type="file" 
              accept="image/*" 
              @change="onAvatarChange"
              class="block w-full text-xs text-warmGray file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-gold file:text-white file:font-bold cursor-pointer" 
            />
          </div>

          <!-- كلمة المرور مع زر العين -->
          <div>
            <label class="block text-xs font-bold text-charcoal dark:text-paper mb-1">كلمة المرور *</label>
            <div class="relative flex items-center">
              <input
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                :minlength="isLogin ? undefined : 8"
                :class="inputClass"
                class="pl-10"
                required
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute left-3 text-warmGray hover:text-gold text-sm transition-colors cursor-pointer select-none"
                tabindex="-1"
                :title="showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'"
              >
                {{ showPassword ? '👁️' : '🔒' }}
              </button>
            </div>
          </div>

          <!-- تأكيد كلمة المرور مع زر العين (فقط عند إنشاء حساب) -->
          <div v-if="!isLogin">
            <label class="block text-xs font-bold text-charcoal dark:text-paper mb-1">تأكيد كلمة المرور *</label>
            <div class="relative flex items-center">
              <input
                v-model="form.password_confirmation"
                :type="showConfirmPassword ? 'text' : 'password'"
                placeholder="••••••••"
                :class="inputClass"
                class="pl-10"
                required
              />
              <button
                type="button"
                @click="showConfirmPassword = !showConfirmPassword"
                class="absolute left-3 text-warmGray hover:text-gold text-sm transition-colors cursor-pointer select-none"
                tabindex="-1"
                :title="showConfirmPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'"
              >
                {{ showConfirmPassword ? '👁️' : '🔒' }}
              </button>
            </div>
          </div>

          <p v-if="error" class="text-xs font-bold text-wine text-center">{{ error }}</p>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3.5 mt-1 rounded-xl bg-gold hover:bg-gold-hover text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span v-if="isLoading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ isLoading ? 'لحظة...' : (isLogin ? 'دخول الآن 🔑' : 'إنشاء الحساب الآن ✨') }}</span>
          </button>
        </form>

        <button type="button" @click="toggleMode" class="block mx-auto mt-3.5 text-xs text-gold font-bold hover:underline cursor-pointer">
          {{ isLogin ? 'ما عندك حساب؟ أنشئ حساباً جديداً مجاناً' : 'عندك حساب بالفعل؟ سجل الدخول الآن' }}
        </button>

        <!-- أزرار الدخول السريع -->
        <div v-if="isLogin" class="mt-5 pt-3.5 border-t border-gold/15">
          <p class="text-[11px] text-center text-warmGray mb-2 font-bold">⚡ تجربة سريعة وفورية:</p>
          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              :disabled="isLoading"
              @click="quickLogin('user@khotta.com', 'password')"
              class="py-2 text-xs rounded-xl bg-emerald/10 hover:bg-emerald/20 text-emerald font-bold transition-colors cursor-pointer"
            >
              📖 دخول كمستخدم
            </button>
            <button
              type="button"
              :disabled="isLoading"
              @click="quickLogin('admin@khotta.com', 'password123')"
              class="py-2 text-xs rounded-xl bg-wine/10 hover:bg-wine/20 text-wine font-bold transition-colors cursor-pointer"
            >
              👑 دخول كمدير
            </button>
          </div>
        </div>

      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { alertSuccess, alertError } from '@/utils/alerts'

defineProps({ isOpen: Boolean })
const emit = defineEmits(['close'])
const authStore = useAuthStore()

const inputClass =
  'w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-white/80 dark:bg-ink-cardDark dark:text-paper text-sm focus:outline-none focus:border-gold transition-colors'

const isLogin = ref(true)
const isLoading = ref(false)
const error = ref('')

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const avatarFile = ref(null)

const emptyForm = () => ({ name: '', email: '', password: '', password_confirmation: '' })
const form = reactive(emptyForm())

function onAvatarChange(e) {
  avatarFile.value = e.target.files?.[0] || null
}

const resetForm = () => {
  Object.assign(form, emptyForm())
  error.value = ''
  avatarFile.value = null
  showPassword.value = false
  showConfirmPassword.value = false
}

const closeModal = () => {
  resetForm()
  isLogin.value = true
  emit('close')
}

const toggleMode = () => {
  isLogin.value = !isLogin.value
  resetForm()
}

const handleSubmit = async () => {
  if (!isLogin.value && form.password !== form.password_confirmation) {
    error.value = 'كلمتا المرور غير متطابقتين!'
    return
  }

  error.value = ''
  isLoading.value = true
  try {
    if (isLogin.value) {
      await authStore.login({ email: form.email, password: form.password })
      closeModal()
      await alertSuccess('مرحباً بك مجدداً!', 'تم تسجيل الدخول بنجاح')
    } else {
      await authStore.register({ ...form, avatarFile: avatarFile.value })
      closeModal()
      await alertSuccess('أهلاً بك في حُـــرُوف!', 'تم إنشاء حسابك وتفعيله بنجاح')
    }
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
    closeModal()
    await alertSuccess('تم الدخول السريع!', `أهلاً بك يا ${authStore.user?.name}`)
  } catch (e) {
    await alertError('خطأ', e.message)
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>