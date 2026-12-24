// src/utils/alerts.js
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

const isDark = () => document.documentElement.classList.contains('dark')

export const alertSuccess = (title, text = '') => {
  return Swal.fire({
    title: `<span style="font-family: Cairo, sans-serif; font-weight: bold; color: ${isDark() ? '#FAF8F5' : '#14213D'}">${title}</span>`,
    html: `<span style="font-family: Cairo, sans-serif; font-size: 13px; color: #736B5E">${text}</span>`,
    icon: 'success',
    confirmButtonText: 'حسناً 👍',
    confirmButtonColor: '#C9A24B',
    background: isDark() ? '#1E1E1E' : '#FFFFFF',
    customClass: {
      popup: 'rounded-3xl border border-gold/40 shadow-2xl p-6',
      confirmButton: '!px-6 !py-2.5 !rounded-xl !font-bold !text-sm !text-white !bg-[#C9A24B]'
    }
  })
}

export const alertError = (title, text = '') => {
  return Swal.fire({
    title: `<span style="font-family: Cairo, sans-serif; font-weight: bold; color: #6D2E46">${title}</span>`,
    html: `<span style="font-family: Cairo, sans-serif; font-size: 13px; color: #736B5E">${text}</span>`,
    icon: 'error',
    confirmButtonText: 'إغلاق وتراجع ✕',
    confirmButtonColor: '#6D2E46',
    background: isDark() ? '#1E1E1E' : '#FFFFFF',
    customClass: {
      popup: 'rounded-3xl border border-wine/40 shadow-2xl p-6',
      confirmButton: '!px-6 !py-2.5 !rounded-xl !font-bold !text-sm !text-white !bg-[#6D2E46]'
    }
  })
}

export const alertConfirm = (title, text = 'هل أنت متأكد من هذا الإجراء؟') => {
  return Swal.fire({
    title: `<span style="font-family: Cairo, sans-serif; font-weight: bold; color: ${isDark() ? '#FAF8F5' : '#14213D'}">${title}</span>`,
    html: `<span style="font-family: Cairo, sans-serif; font-size: 13px; color: #736B5E">${text}</span>`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'نعم، استمر',
    cancelButtonText: 'إلغاء',
    confirmButtonColor: '#C9A24B',
    cancelButtonColor: '#6D2E46',
    background: isDark() ? '#1E1E1E' : '#FFFFFF',
    customClass: {
      popup: 'rounded-3xl border border-gold/40 shadow-2xl p-6',
      confirmButton: '!px-5 !py-2.5 !rounded-xl !font-bold !text-sm !text-white !bg-[#C9A24B]',
      cancelButton: '!px-5 !py-2.5 !rounded-xl !font-bold !text-sm !text-white !bg-[#6D2E46]'
    }
  })
}

// تصدير كائن notify منعاً لأي خطأ استدعاء
export const notify = {
  success: alertSuccess,
  error: alertError,
  confirm: alertConfirm
}