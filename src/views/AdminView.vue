<template>
  <div class="max-w-7xl mx-auto px-4 py-8 space-y-6 font-body text-right" dir="rtl">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-title text-3xl font-bold text-wine">👑 إدارة المستخدمين والأدوار (Admin)</h1>
        <p class="text-xs text-warmGray mt-1">عرض جميع المستخدمين بقاعدة البيانات مع الترقيم</p>
      </div>
      <button 
        @click="fetchUsers(currentPage)" 
        class="text-xs bg-gold/15 text-gold hover:bg-gold hover:text-white px-4 py-2 rounded-xl font-bold transition cursor-pointer"
      >
        تحديث القائمة 🔄
      </button>
    </div>

    <!-- جدول المستخدمين -->
    <div class="bg-white dark:bg-ink-cardDark rounded-3xl border border-sand dark:border-gray-800 shadow-sm overflow-hidden">
      <table class="w-full text-right text-xs">
        <thead class="bg-sand/60 dark:bg-ink text-charcoal dark:text-paper font-bold border-b border-sand dark:border-gray-800">
          <tr>
            <th class="p-4">اسم المستخدم</th>
            <th class="p-4">البريد الإلكتروني</th>
            <th class="p-4">الرصيد</th>
            <th class="p-4">الدور الحالي</th>
            <th class="p-4 text-center">تعديل الدور</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-sand/60 dark:divide-gray-800">
          <tr v-for="u in users" :key="u.id" class="hover:bg-sand/20 dark:hover:bg-ink/50 transition-colors">
            <td class="p-4 font-bold">{{ u.name }}</td>
            <td class="p-4 font-mono text-warmGray">{{ u.email }}</td>
            <td class="p-4 font-bold text-emerald">{{ Number(u.balance || 0).toFixed(2) }} ر.س</td>
            <td class="p-4 font-bold text-gold">{{ u.role }}</td>
            <td class="p-4 text-center">
              <select 
                :value="u.role" 
                @change="changeRole(u, $event.target.value)" 
                class="p-1.5 rounded-xl border border-sand bg-paper dark:bg-ink text-xs cursor-pointer"
              >
                <option value="member">عضو (member)</option>
                <option value="librarian">أمين مكتبة (librarian)</option>
                <option value="manager">مدير (manager)</option>
                <option value="admin">آدمن (admin)</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- أزرار الـ Pagination من لارافيل -->
      <div v-if="totalPages > 1" class="flex items-center justify-between p-4 bg-sand/20 border-t border-sand">
        <span class="text-xs text-warmGray">صفحة {{ currentPage }} من {{ totalPages }}</span>
        <div class="flex gap-2">
          <button 
            :disabled="currentPage <= 1" 
            @click="fetchUsers(currentPage - 1)"
            class="px-3 py-1.5 rounded-lg border border-gold text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            السابق
          </button>
          <button 
            :disabled="currentPage >= totalPages" 
            @click="fetchUsers(currentPage + 1)"
            class="px-3 py-1.5 rounded-lg border border-gold text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            التالي
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { apiFetch } from '@/services/api'
import { alertSuccess, alertError } from '@/utils/alerts'

const users = ref([])
const currentPage = ref(1)
const totalPages = ref(1)

const fetchUsers = async (page = 1) => {
  try {
    const res = await apiFetch(`/admin/users?page=${page}`)
    users.value = res.data || res
    currentPage.value = res.current_page || 1
    totalPages.value = res.last_page || 1
  } catch (e) {
    await alertError('خطأ', 'تعذر تحميل قائمة المستخدمين')
  }
}

async function changeRole(user, newRole) {
  try {
    await apiFetch(`/admin/users/${user.id}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role: newRole })
    })
    user.role = newRole
    await alertSuccess('تم التحديث بنجاح!', `تم تغيير صلاحية ${user.name} إلى: ${newRole}`)
  } catch (e) {
    await alertError('خطأ أثناء التحديث', e.message)
  }
}

onMounted(() => fetchUsers(1))
</script>