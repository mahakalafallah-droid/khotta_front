export const mockCategories = [
  { id: 'novels', name: 'روايات', icon: '📖' },
  { id: 'thought', name: 'فكر وفلسفة', icon: '🧠' },
  { id: 'history', name: 'تاريخ', icon: '⏳' },
  { id: 'science', name: 'علوم وتكنولوجيا', icon: '🔬' },
  { id: 'self-dev', name: 'تطوير ذات', icon: '🧭' },
  { id: 'business', name: 'ريادة وأعمال', icon: '💼' },
  { id: 'kids', name: 'أطفال ونشء', icon: '🎈' }
];

export const mockAuthors = [
  { id: 'a1', name: 'د. عبد الوهاب المسيري' },
  { id: 'a2', name: 'نجيب محفوظ' },
  { id: 'a3', name: 'رضوى عاشور' },
  { id: 'a4', name: 'أمل السعدي' },
  { id: 'a5', name: 'علي الوردي' },
  { id: 'a6', name: 'ابن خلدون' },
  { id: 'a7', name: 'جيمس كلير' },
  { id: 'a8', name: 'ستيفن هوكينغ' },
  { id: 'a9', name: 'بيتر ثيل' }
];

export const mockBooks = [
  // 1. روايات
  {
    id: 1,
    title: 'ثلاثية غرناطة',
    authorId: 'a3',
    categoryId: 'novels',
    price: 45,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
    summary: 'رواية ملحمية تتتبع سقوط غرناطة وحياة العائلات الأندلسية عبر أجيال متعاقبة في البيازين.',
    pages: 520,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.9,
    stock: 12,
    sample: [
      "في ذلك المساء من شتاء 1492، كانت غرناطة تتنفس رطوبة باردة حزينة، وصمت القصور ينبئ بالرحيل الأخير.",
      "نظرت مريمة من النافذة وقالت: ما زال الزيتون ينبت في ذات الأرض، والأرض لا تبدل لغتها حتى وإن تبدلت الرايات."
    ],
    bestseller: true
  },
  {
    id: 2,
    title: 'أولاد حارتنا',
    authorId: 'a2',
    categoryId: 'novels',
    price: 50,
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
    summary: 'إحدى كبرى روائع نجيب محفوظ الرمزية حول مسيرة الإنسان والبحث الأبدي عن المعرفة والعدل.',
    pages: 580,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.8,
    stock: 15,
    sample: [
      "كانت حارتنا ترى الجبلاوي في بيته المنيف ولا تجرؤ على الاقتراب منه إلا وجلاً وإكباراً.",
      "وتوارثت الأجيال حكايات الفتوات وحلم العدل الذي لم ينطفئ قط في القلوب الحائرة."
    ],
    bestseller: true
  },

  // 2. فكر وفلسفة
  {
    id: 3,
    title: 'رحلتي الفكرية: في البذور والجذور',
    authorId: 'a1',
    categoryId: 'thought',
    price: 60,
    cover: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80',
    summary: 'سيرة فكرية للمسيري تكشف تطور مفاهيمه ونماذجه التفسيرية للظواهر المعاصرة والإنسانية.',
    pages: 680,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.9,
    stock: 8,
    sample: [
      "إن البدايات الأولى في دمنهور شكلت رؤيتي للعالم، حيث الطبيعة المتداخلة مع الإنسانية الفطرية.",
      "النموذج التحليلي ليس قالباً صلباً بل منظاراً نكتشف به ما توارى وراء المادية السطحية."
    ],
    bestseller: true
  },
  {
    id: 4,
    title: 'مهزلة العقل البشري',
    authorId: 'a5',
    categoryId: 'thought',
    price: 40,
    cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    summary: 'دراسة اجتماعية نقدية جريئة تبحث في طبيعة المجتمع وسيكولوجيا التفكير البشري والتناقض الاجتماعي.',
    pages: 320,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.7,
    stock: 9,
    sample: [
      "إن الإنسان كائن متناقض في سلوكه، يطلب المثالية بلسانه ويمارس خلافها في واقعه اليومي."
    ],
    bestseller: false
  },

  // 3. تاريخ
  {
    id: 5,
    title: 'مقدمة ابن خلدون',
    authorId: 'a6',
    categoryId: 'history',
    price: 75,
    cover: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80',
    summary: 'كتاب تأسيسي في علم الاجتماع وفلسفة التاريخ وقوانين قيام وسقوط الدول والحضارات.',
    pages: 720,
    ageGroup: 'كبار',
    isKids: false,
    rating: 5.0,
    stock: 6,
    sample: [
      "اعلم أن التاريخ في ظاهره لا يزيد على الإخبار، وفي باطنه نظر وتحقيق وتعليل للكائنات ومبادئها دقيق.",
      "والظلم مؤذن بخراب العمران، فإذا خرب العمران انقطعت الدولة وتفرقت الجماعة."
    ],
    bestseller: true
  },

  // 4. علوم وتكنولوجيا
  {
    id: 6,
    title: 'تاريخ موجز للزمان',
    authorId: 'a8',
    categoryId: 'science',
    price: 55,
    cover: 'https://images.unsplash.com/photo-1507842229451-79b1be886a20?auto=format&fit=crop&w=600&q=80',
    summary: 'رحلة استكشافية مذهلة في أعماق الكون، الثقوب السوداء، والانفجار العظيم بأسلوب مبسط وشيق.',
    pages: 280,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.8,
    stock: 14,
    sample: [
      "حتى لو كان للكون بداية، يمكننا أن نفترض أنه خُلق بواسطة خالق وفق قوانين قابلة للفهم والاستكشاف."
    ],
    bestseller: false
  },

  // 5. تطوير ذات
  {
    id: 7,
    title: 'العادات الذرية',
    authorId: 'a7',
    categoryId: 'self-dev',
    price: 48,
    cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=600&q=80',
    summary: 'منهج عملي لتغيير حياتك عبر بناء عادات صغيرة إيجابية كل يوم والتخلص من العادات السلبية.',
    pages: 310,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.9,
    stock: 22,
    sample: [
      "أنت لا ترتقي إلى مستوى أهدافك، بل تنحدر إلى مستوى أنظمتك وعاداتك اليومية الدقيقة."
    ],
    bestseller: true
  },

  // 6. ريادة وأعمال
  {
    id: 8,
    title: 'من الصفر إلى الواحد (Zero to One)',
    authorId: 'a9',
    categoryId: 'business',
    price: 52,
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80',
    summary: 'ملاحظات ورؤى حول كيفية بناء شركات ناشئة تخلق أشياء جديدة وفريدة لم يسبق لها مثيل.',
    pages: 260,
    ageGroup: 'كبار',
    isKids: false,
    rating: 4.6,
    stock: 11,
    sample: [
      "القيام بما يعرفه الآخرون بالفعل ينقل العالم من 1 إلى n، أما الابتكار الحقيقي فينقل العالم من 0 إلى 1."
    ],
    bestseller: false
  },

  // 7. أطفال ونشء
  {
    id: 9,
    title: 'مغامرة الأرنب سمسم في الغابة',
    authorId: 'a4',
    categoryId: 'kids',
    price: 25,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    summary: 'قصة تفاعلية مبهجة للأطفال تعلم التعاون والشجاعة ومساعدة الأصدقاء في رحلة الغابة السحرية.',
    pages: 32,
    ageGroup: '3-5',
    isKids: true,
    rating: 5.0,
    stock: 20,
    sample: [
      "كان سمسم أرنباً صغيراً يحب القفز بين أزهار الربيع وأكل الجزر المقرمش كل صباح مشمس!",
      "وفي يوم من الأيام التقى بسلحفاة صغيرة لطيفة تبحث عن بيتها، فقال: هيا نذهب معاً يا صديقتي!"
    ],
    bestseller: false
  },
  {
    id: 10,
    title: 'حكاية النجمة المضيئة',
    authorId: 'a4',
    categoryId: 'kids',
    price: 28,
    cover: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80',
    summary: 'قصة جميلة مصورة قبل النوم تأخذ الصغار في رحلة هادئة بين النجوم والقمر.',
    pages: 28,
    ageGroup: '3-5',
    isKids: true,
    rating: 4.9,
    stock: 16,
    sample: [
      "كانت النجمة الصغيرة تنظر إلى الأرض وتسأل القمر: هل ينام الأطفال الآن؟ فابتسم القمر وقال: نعم يحلمون بأجمل الأحلام!"
    ],
    bestseller: false
  }
];

export const mockUsers = [
  { id: 'u1', name: 'سالم الشريف', email: 'admin@horouf.com', role: 'admin' },
  { id: 'u2', name: 'مها القحطاني', email: 'manager@horouf.com', role: 'manager' },
  { id: 'u3', name: 'طارق الأمين', email: 'librarian@horouf.com', role: 'librarian' },
  { id: 'u4', name: 'عبدالله السعيد', email: 'user@horouf.com', role: 'member' }
];