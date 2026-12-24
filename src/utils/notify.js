// src/utils/notify.js
export function showNotification(message, type = 'success') {
  const existing = document.getElementById('horouf-toast')
  if (existing) existing.remove()

  const toast = document.createElement('div')
  toast.id = 'horouf-toast'
  toast.className = `fixed bottom-6 left-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl text-xs font-bold font-body transition-all duration-300 transform translate-y-8 opacity-0 border ${
    type === 'success' 
      ? 'bg-paper text-emerald border-emerald/30 dark:bg-ink-dark' 
      : 'bg-paper text-wine border-wine/30 dark:bg-ink-dark'
  }`
  
  toast.innerHTML = `
    <span class="text-base">${type === 'success' ? '✨' : '⚠️'}</span>
    <span>${message}</span>
  `

  document.body.appendChild(toast)

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-8', 'opacity-0')
  })

  setTimeout(() => {
    toast.classList.add('translate-y-8', 'opacity-0')
    setTimeout(() => toast.remove(), 400)
  }, 3200)
}