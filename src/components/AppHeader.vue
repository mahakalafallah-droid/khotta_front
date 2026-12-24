<template>
  <header class="sticky top-0 z-40 bg-[#FAF8F5]/95 dark:bg-[#14213D]/95 backdrop-blur-md border-b border-gold/30 shadow-xs transition-colors duration-300 font-body">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">

      <!-- الشعار -->
      <router-link to="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-xl bg-gold flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
          <span class="font-title text-2xl font-bold">ح</span>
        </div>
        <div>
          <span class="text-2xl font-bold font-title text-charcoal dark:text-paper tracking-wide">حُـــرُوف</span>
          <span class="block text-[10px] text-warmGray dark:text-paper/60 -mt-1 font-body">مكتبة إلكترونية عصرية</span>
        </div>
      </router-link>

      <!-- روابط التنقل -->
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium">
        <router-link to="/" class="text-charcoal dark:text-paper hover:text-gold transition-colors">الرئيسية</router-link>
        <router-link to="/catalog" class="text-warmGray dark:text-paper/70 hover:text-gold transition-colors">المكتبة</router-link>
        <router-link to="/kids" class="text-kids-coral hover:opacity-80 transition-opacity font-kids">ركن الصغار 🎈</router-link>
      </nav>

      <!-- أزرار الإجراءات -->
      <div class="flex items-center gap-3">

        <!-- زر سلة المشتريات -->
        <button 
          @click="isCartOpen = !isCartOpen"
          class="relative p-2.5 rounded-2xl bg-white/80 dark:bg-ink-cardDark border border-gold/30 hover:border-gold text-charcoal dark:text-paper transition-all cursor-pointer shadow-xs"
          title="سلة الكتب"
        >
          <span class="text-xl">🛒</span>
          <span v-if="cartStore.cartCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-wine text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow">
            {{ cartStore.cartCount }}
          </span>
        </button>

        <!-- تبديل الوضع الليلي -->
        <button 
          @click="toggleDarkMode"
          class="p-2 rounded-xl text-warmGray hover:text-gold hover:bg-gold/10 transition-colors cursor-pointer"
          title="تبديل المظهر"
        >
          <span class="text-lg">🌓</span>
        </button>

        <!-- حالة المستخدم عند تسجيل الدخول -->
        <div v-if="authStore.isAuthenticated" class="relative">
          <button 
            @click="dropdownOpen = !dropdownOpen"
            class="flex items-center gap-2.5 py-1.5 px-3 rounded-2xl bg-white/80 dark:bg-ink-cardDark border border-gold/30 hover:border-gold transition-all cursor-pointer shadow-xs"
          >
            <img :src="authStore.user?.avatar" class="w-9 h-9 rounded-xl object-cover bg-gold/15 border border-gold/20" />
            <div class="text-right">
              <div class="flex items-center gap-1.5">
                <span class="text-sm font-bold font-title text-charcoal dark:text-paper">
                  {{ authStore.user?.name }}
                </span>
                <span :class="authStore.isAdmin ? 'bg-wine/15 text-wine' : 'bg-gold/15 text-gold'" class="text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {{ authStore.user?.roleTitle }}
                </span>
              </div>
              <span class="text-[11px] text-emerald font-semibold block">
                الرصيد: {{ Number(authStore.user?.balance || 0).toFixed(2) }} ر.س
              </span>
            </div>
            <span class="text-xs text-warmGray">▼</span>
          </button>

          <!-- القائمة المنسدلة -->
          <div v-if="dropdownOpen" class="absolute left-0 mt-2 w-52 bg-[#FAF8F5] dark:bg-ink-dark rounded-2xl shadow-xl border border-gold/30 py-2 z-50 text-right animate-fade-up">
            <div class="px-4 py-2 border-b border-gold/15">
              <p class="text-xs font-bold text-charcoal dark:text-paper">{{ authStore.user?.name }}</p>
              <p class="text-[10px] text-warmGray truncate">{{ authStore.user?.email }}</p>
            </div>

            <router-link to="/profile" @click="dropdownOpen = false" class="block px-4 py-2.5 text-xs text-charcoal dark:text-paper hover:bg-gold/15 font-bold transition-colors">
              👤 ملفي الشخصي والمكتبة
            </router-link>

            <!-- زر الخروج بالسويت أليرت -->
            <button 
              type="button"
              @click="handleLogout"
              class="w-full text-right px-4 py-2 text-xs text-wine hover:bg-wine/10 font-bold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>🚪</span> تسجيل الخروج
            </button>
          </div>
        </div>

        <!-- زر تسجيل الدخول للزائر -->
        <button 
          v-else
          @click="$emit('open-auth')"
          class="px-4 py-2 text-sm font-bold rounded-xl bg-gold hover:bg-gold-hover text-white shadow-sm transition-all cursor-pointer"
        >
          تسجيل الدخول
        </button>

        <!-- زر القائمة الجانبية -->
        <button 
          type="button" 
          @click="isSideDrawerOpen = true"
          class="p-2.5 rounded-2xl bg-white/80 dark:bg-ink-cardDark border border-gold/30 hover:border-gold text-charcoal dark:text-paper transition-all cursor-pointer flex items-center justify-center shadow-xs"
          title="القائمة"
        >
          <svg class="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      </div>
    </div>

    <!-- نافذة إضافة كتاب للمدير -->
    <AdminAddBookModal :is-open="isAddBookOpen" @close="isAddBookOpen = false" />

    <!-- سلة الكتب الجانبية -->
    <div v-if="isCartOpen" class="fixed inset-0 z-50 flex justify-end bg-charcoal/50 backdrop-blur-xs text-right">
      <div class="w-full max-w-md bg-[#FAF8F5] dark:bg-ink-dark h-full shadow-2xl p-6 flex flex-col justify-between border-r border-gold/20 animate-fade-up">
        <div>
          <div class="flex items-center justify-between pb-4 border-b border-gold/20">
            <h3 class="text-xl font-bold font-title text-charcoal dark:text-paper flex items-center gap-2">
              <span>🛒</span> سلة الكتب
              <span class="text-xs px-2 py-0.5 rounded-full bg-gold/20 text-gold">({{ cartStore.cartCount }})</span>
            </h3>
            <button @click="isCartOpen = false" class="text-warmGray hover:text-wine font-bold text-lg cursor-pointer">✕</button>
          </div>

          <div v-if="cartStore.cartCount > 0" class="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            <div v-for="item in cartStore.cartItems" :key="item.id" class="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink-cardDark border border-gold/20 shadow-xs">
              <div>
                <h4 class="text-sm font-bold font-title text-charcoal dark:text-paper">{{ item.title }}</h4>
                <p class="text-xs text-warmGray">{{ item.author }}</p>
                <span class="text-xs font-bold text-emerald">{{ item.price }} ر.س</span>
              </div>
              <button @click="cartStore.removeFromCart(item.id)" class="text-xs text-wine hover:underline p-1 cursor-pointer">حذف</button>
            </div>
          </div>

          <div v-else class="text-center py-16 text-warmGray">
            <span class="text-4xl block mb-2">🛍️</span>
            <p class="text-sm">سلتك فارغة حالياً. تصفح المكتبة وأضف كتبك المفضلة!</p>
          </div>
        </div>

        <div v-if="cartStore.cartCount > 0" class="pt-4 border-t border-gold/20">
          <div class="flex items-center justify-between mb-4">
            <span class="text-sm font-bold text-charcoal dark:text-paper">الإجمالي:</span>
            <span class="text-lg font-bold text-emerald">{{ cartStore.cartTotal }} ر.س</span>
          </div>
          <button @click="handleCheckout" class="w-full py-3.5 rounded-2xl bg-gold hover:bg-gold-hover text-white font-bold text-sm shadow-md transition-all cursor-pointer">
            إتمام الشراء والطلب 💳
          </button>
        </div>
      </div>
    </div>
  </header>

  <!-- ستارة الداش بورد الجانبية -->
  <!-- ستارة الداش بورد كاملة الخصائص للقارئ والمدير -->
  <Teleport to="body">
    <div v-if="isSideDrawerOpen" class="fixed inset-0 z-50 overflow-hidden font-body" dir="rtl">
      <div class="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity cursor-pointer" @click="isSideDrawerOpen = false"></div>

      <div class="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] h-full bg-[#FAF8F5] dark:bg-ink-dark shadow-2xl p-6 flex flex-col justify-between border-r border-gold/30 z-50 text-right overflow-y-auto">
        <div class="space-y-5">
          
          <!-- رأس الستارة -->
          <div class="flex items-center justify-between pb-3 border-b border-gold/20">
            <h3 class="text-base font-bold font-title text-charcoal dark:text-paper">
              {{ authStore.isAdmin ? 'لوحة تحكم المدير' : (authStore.isAuthenticated ? 'لوحة تحكم القارئ' : 'مكتبة حُـــرُوف') }}
            </h3>
            <button type="button" @click="isSideDrawerOpen = false" class="w-8 h-8 rounded-full flex items-center justify-center text-warmGray hover:text-wine font-bold text-lg cursor-pointer">
              ✕
            </button>
          </div>

          <!-- بطاقة المستخدم في الستارة -->
          <div v-if="authStore.isAuthenticated" class="p-4 rounded-2xl bg-white dark:bg-ink-cardDark border border-gold/25 space-y-2 shadow-xs">
            <div class="flex items-center gap-3">
              <img :src="authStore.user?.avatar" class="w-11 h-11 rounded-xl object-cover bg-gold/20 border border-gold/30" />
              <div class="min-w-0 flex-1">
                <h4 class="text-xs font-bold font-title text-charcoal dark:text-paper truncate">{{ authStore.user?.name }}</h4>
                <p class="text-[10px] text-warmGray truncate">{{ authStore.user?.email }}</p>
                <span :class="authStore.isAdmin ? 'bg-wine/15 text-wine' : 'bg-gold/15 text-gold'" class="inline-block text-[10px] px-2 py-0.5 rounded-full font-bold mt-0.5">
                  {{ authStore.user?.roleTitle }}
                </span>
              </div>
            </div>
            <div class="pt-2 border-t border-gold/15 flex items-center justify-between text-xs">
              <span class="text-warmGray">الرصيد:</span>
              <span class="font-bold text-emerald">{{ Number(authStore.user?.balance || 0).toFixed(2) }} ر.س</span>
            </div>
          </div>

          <div v-else class="p-4 rounded-2xl bg-white dark:bg-ink-cardDark border border-gold/20 text-center space-y-2">
            <p class="text-xs font-bold text-charcoal dark:text-paper">أهلاً بك في مكتبة حُـــرُوف</p>
            <p class="text-[10px] text-warmGray">سجل دخولك لتتمكن من الشراء والاستعارة والمطالعة.</p>
            <button type="button" @click="$emit('open-auth'); isSideDrawerOpen = false" class="w-full py-2.5 rounded-xl bg-gold text-white text-xs font-bold shadow-sm cursor-pointer">
              تسجيل الدخول الآن 🔑
            </button>
          </div>

          <!-- زر إضافة كتاب للمدير -->
          <button v-if="authStore.isAdmin" type="button" @click="isAddBookOpen = true; isSideDrawerOpen = false"
            class="w-full py-2.5 rounded-2xl bg-gold hover:bg-gold-hover text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer">
            <span>✨</span> + إضافة كتاب جديد
          </button>

          <!-- روابط وأزرار المدير كاملة -->
          <div v-if="authStore.isAdmin" class="space-y-1.5 pt-1">
            <p class="text-[11px] font-bold text-wine px-1 mb-1">تحكم وإدارة المدير:</p>

            <button type="button" @click="navigateAndClose('/admin/books')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>📋</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">إدارة وجدول الكتب</span>
              </div>
              <span class="text-gold text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/admin/manager')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>📊</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">التقارير والمبيعات</span>
              </div>
              <span class="text-emerald text-xs font-bold">←</span>
            </button>

            <!-- زر إدارة المستخدمين والأدوار للمدير -->
            <button type="button" @click="navigateAndClose('/admin/super')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>👥</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">إدارة المستخدمين والأدوار</span>
              </div>
              <span class="text-wine text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/profile')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>👤</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">ملفي الشخصي والمكتبة</span>
              </div>
              <span class="text-gold text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/catalog')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-sand/60 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>📚</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">عرض المكتبة العامة</span>
              </div>
              <span class="text-warmGray text-xs">←</span>
            </button>
          </div>

          <!-- روابط وأزرار القارئ العادي كاملة -->
          <div v-else-if="authStore.isAuthenticated" class="space-y-1.5 pt-1">
            <p class="text-[11px] font-bold text-gold px-1 mb-1">صفحات وخدمات القارئ:</p>

            <button type="button" @click="navigateAndClose('/catalog')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>📚</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">تصفح كتب المكتبة</span>
              </div>
              <span class="text-gold text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/profile')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>👤</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">ملفي الشخصي ومكتبتي</span>
              </div>
              <span class="text-gold text-xs font-bold">←</span>
            </button>

            <button type="button" @click="isCartOpen = true; isSideDrawerOpen = false"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-gold/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>🛒</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">سلة مشترياتي ({{ cartStore.cartCount }})</span>
              </div>
              <span class="text-emerald text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/kids')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-kids-coral/15 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>🎈</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">ركن الصغار والألعاب</span>
              </div>
              <span class="text-kids-coral text-xs font-bold">←</span>
            </button>

            <button type="button" @click="navigateAndClose('/')"
              class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-sand/60 border border-sand dark:border-gray-800 transition-all text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>🏠</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">الصفحة الرئيسية</span>
              </div>
              <span class="text-warmGray text-xs">←</span>
            </button>
          </div>

          <!-- روابط الزائر -->
          <div v-else class="space-y-1.5 pt-1">
            <button type="button" @click="navigateAndClose('/catalog')" class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-sand/60 border border-sand dark:border-gray-800 text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>📚</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">تصفح المكتبة</span>
              </div>
              <span class="text-warmGray text-xs">←</span>
            </button>
            <button type="button" @click="navigateAndClose('/kids')" class="w-full flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-ink hover:bg-sand/60 border border-sand dark:border-gray-800 text-right cursor-pointer">
              <div class="flex items-center gap-2">
                <span>🎈</span>
                <span class="text-xs font-bold text-charcoal dark:text-paper">ركن الصغار</span>
              </div>
              <span class="text-warmGray text-xs">←</span>
            </button>
          </div>

        </div>

        <!-- أسفل الستارة -->
        <div class="pt-4 border-t border-gold/20 space-y-2">
          <button
            v-if="authStore.isAuthenticated"
            type="button"
            @click="handleLogout"
            class="w-full py-2.5 rounded-xl bg-wine/10 hover:bg-wine text-wine hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>🚪</span> تسجيل الخروج
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { alertConfirm, alertSuccess, alertError } from '@/utils/alerts'
import AdminAddBookModal from '@/components/AdminAddBookModal.vue'

const emit = defineEmits(['open-auth'])
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const dropdownOpen = ref(false)
const isCartOpen = ref(false)
const isAddBookOpen = ref(false)
const isSideDrawerOpen = ref(false)

const toggleDarkMode = () => document.documentElement.classList.toggle('dark')

function navigateAndClose(path) {
  isSideDrawerOpen.value = false
  router.push(path)
}

// دالة تأكيد تسجيل الخروج بالسويت أليرت
const handleLogout = async () => {
  dropdownOpen.value = false
  isSideDrawerOpen.value = false

  const confirm = await alertConfirm(
    'تسجيل الخروج 🚪',
    'هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟'
  )

  if (confirm.isConfirmed) {
    authStore.logout()
    await alertSuccess('تم تسجيل الخروج', 'نراك قريباً في مكتبة حُـــرُوف!')
    router.push('/')
  }
}

const handleCheckout = async () => {
  const res = await cartStore.checkoutCart()
  if (res.needAuth) {
    isCartOpen.value = false
    emit('open-auth')
  } else if (res.success) {
    isCartOpen.value = false
    await alertSuccess('تم الشراء بنجاح! 🎉', res.message)
  } else {
    await alertError('تعذر إتمام الشراء', res.message)
  }
}
</script>