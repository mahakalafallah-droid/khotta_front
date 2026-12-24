
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { mockUsers } from '../data/mockData';

export const useSessionStore = defineStore('session', () => {
  // المستخدم الافتراضي كـ Member لأغراض المعاينة والتجربة
  const currentUser = ref(mockUsers[3]); 
  const activeChild = ref(null); // إذا تم التبديل لملف طفل

  const currentRole = computed(() => {
    if (activeChild.value) return 'child';
    return currentUser.value ? currentUser.value.role : 'visitor';
  });

  // مصفوفة الصلاحيات الدقيقة وفق بند SRS 3.2
  const permissions = {
    browseAndSearch: ['visitor', 'member', 'child', 'librarian', 'manager', 'admin'],
    readSample: ['visitor', 'member', 'child', 'librarian', 'manager', 'admin'],
    wishlistAndLists: ['member', 'librarian', 'manager', 'admin'],
    writeReview: ['member', 'librarian', 'manager', 'admin'],
    cartAndCheckout: ['member'],
    manageAccountAndKids: ['member', 'librarian', 'manager', 'admin'],
    manageBooks: ['librarian', 'manager', 'admin'],
    moderateReviews: ['librarian', 'manager', 'admin'],
    manageOrdersAndDiscounts: ['manager', 'admin'],
    viewReports: ['manager', 'admin'],
    manageUsersAndRoles: ['admin'],
    siteSettingsAndLogs: ['admin'],
  };

  function can(action) {
    const allowedRoles = permissions[action] || [];
    return allowedRoles.includes(currentRole.value);
  }

  function loginAs(role) {
    activeChild.value = null;
    const found = mockUsers.find(u => u.role === role);
    if (found) {
      currentUser.value = { ...found };
    } else {
      currentUser.value = null; // visitor
    }
  }

  function selectChild(child) {
    activeChild.value = child;
  }

  function exitChildMode() {
    activeChild.value = null;
  }

  function logout() {
    currentUser.value = null;
    activeChild.value = null;
  }

  return {
    currentUser,
    activeChild,
    currentRole,
    can,
    loginAs,
    selectChild,
    exitChildMode,
    logout
  };
});