<template>
  <footer class="bg-[#F6F2EB] dark:bg-ink-dark text-charcoal dark:text-paper border-t border-gold/30 pt-10 pb-6 font-body text-right transition-colors" dir="rtl">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 pb-6 border-b border-sand dark:border-gray-800">
        <div class="space-y-2 md:col-span-1">
          <div class="flex items-center gap-2">
            <div class="w-9 h-9 rounded-xl bg-gold flex items-center justify-center text-white font-bold font-title text-xl shadow-xs">
              ح
            </div>
            <span class="text-xl font-bold font-title text-charcoal dark:text-paper tracking-wide">حُـــرُوف</span>
          </div>
          <p class="text-xs text-warmGray leading-relaxed">
            منصة إلكترونية حديثة تُعنى بنشر الفكر والأدب، لخدمة القارئ العربي في شتى الفئات.
          </p>
        </div>

        <div>
          <h4 class="font-bold text-xs text-gold mb-2 font-title">أقسام المنصة</h4>
          <ul class="space-y-1.5 text-xs text-warmGray">
            <li><router-link to="/catalog" class="hover:text-gold transition">المكتبة والكتب</router-link></li>
            <li><router-link to="/kids" class="hover:text-gold transition">ركن الصغار 🎈</router-link></li>
            <li><router-link to="/profile" class="hover:text-gold transition">مكتبتي الخاصة</router-link></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold text-xs text-gold mb-2 font-title">المعايير والأمان</h4>
          <ul class="space-y-1.5 text-xs text-warmGray">
            <li>حماية الأطفال (Parental PIN)</li>
            <li>محفظة الرصيد الرقمية</li>
            <li>حقوق العينات المصرحة</li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold text-xs text-gold mb-2 font-title">تواصل معنا</h4>
          <p class="text-xs text-warmGray leading-relaxed">
            فريق الدعم جاهز لمساعدتك والرد على استفساراتك.
          </p>
          <span class="inline-block mt-1 text-xs text-gold font-bold">support@horouf.com</span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-center justify-between text-xs text-warmGray gap-2">
        <p>© 2026 مكتبة حُـــرُوف الإلكترونية. جميع الحقوق محفوظة.</p>
        <p class="text-[11px] text-gold font-bold">صُممت بشغف لخدمة القارئ العربي ✨</p>
      </div>
    </div>
  </footer>
</template>