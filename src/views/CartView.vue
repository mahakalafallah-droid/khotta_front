<script setup>
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

const cart = useCartStore()
const ui = useUiStore()

function checkout() {
  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000)
  cart.clearCart()
  ui.showToast(`تم تأكيد طلبك بنجاح! رقم الطلب: ${orderId}`, 'success')
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10 space-y-6">
    <h1 class="font-title text-3xl font-bold text-ink dark:text-paper">سلة مشترياتك 🛒</h1>

    <div v-if="cart.items.length === 0" class="text-center py-16 bg-sand/20 rounded-2xl">
      <p class="text-base text-warmGray font-bold">سلتك فارغة حالياً!</p>
      <router-link to="/catalog" class="mt-4 inline-block bg-gold text-ink font-bold px-6 py-2 rounded-full text-xs">تصفح الكتب الآن</router-link>
    </div>

    <div v-else class="space-y-4">
      <div v-for="item in cart.items" :key="item.id" class="flex items-center justify-between p-4 bg-sand/30 rounded-2xl border border-sand">
        <div class="flex items-center gap-3">
          <img :src="item.cover" class="w-14 h-18 object-cover rounded shadow">
          <div>
            <h4 class="font-bold text-sm text-ink dark:text-paper">{{ item.title }}</h4>
            <span class="text-xs text-gold font-bold">{{ item.price }} ر.س</span>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button @click="cart.updateQuantity(item.id, -1)" class="w-7 h-7 bg-paper rounded font-bold">-</button>
          <span class="font-bold text-sm">{{ item.quantity }}</span>
          <button @click="cart.updateQuantity(item.id, 1)" class="w-7 h-7 bg-paper rounded font-bold">+</button>
          <button @click="cart.removeFromCart(item.id)" class="text-xs text-wine font-bold mr-2">حذف</button>
        </div>
      </div>

      <div class="p-6 bg-sand/20 rounded-2xl border border-sand flex justify-between items-center">
        <div>
          <span class="text-xs text-warmGray block">المجموع الكلي:</span>
          <span class="font-bold text-2xl text-gold">{{ cart.total }} ر.س</span>
        </div>
        <button @click="checkout" class="bg-ink text-gold font-bold px-8 py-3 rounded-xl text-sm shadow hover:opacity-90">
          تأكيد الطلب والدفع 👈
        </button>
      </div>
    </div>
  </div>
</template>