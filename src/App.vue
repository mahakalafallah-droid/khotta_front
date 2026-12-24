<template>
  <div class="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-ink-dark text-charcoal dark:text-paper font-body">
    <!-- إخفاء الهيدر في ركن الأطفال -->
    <AppHeader v-if="route.path !== '/kids'" @open-auth="isAuthOpen = true" />

    <main class="flex-1">
      <router-view />
    </main>

    <!-- الفوتر الأنيق (مخفي في ركن الأطفال) -->
    <AppFooter v-if="route.path !== '/kids'" />

    <!-- نافذة تسجيل الدخول الموحدة -->
    <AuthModal :is-open="isAuthOpen" @close="isAuthOpen = false" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import AuthModal from '@/components/AuthModal.vue'

const route = useRoute()
const isAuthOpen = ref(false)

const openAuthHandler = () => {
  isAuthOpen.value = true
}

onMounted(() => {
  window.addEventListener('open-auth-modal', openAuthHandler)
})

onUnmounted(() => {
  window.removeEventListener('open-auth-modal', openAuthHandler)
})
</script>