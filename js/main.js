// js/main.js - Global logic and Translation Engine

// Safe LocalStorage Wrappers to prevent crashes on file:// protocol in strict browsers
let sessionLangFallback = 'en';
function getSavedLanguage() {
    try {
        return localStorage.getItem('lang') || 'en';
    } catch (e) {
        return sessionLangFallback;
    }
}
function setSavedLanguage(lang) {
    try {
        if (lang === 'en') {
            localStorage.removeItem('lang');
        } else {
            localStorage.setItem('lang', lang);
        }
    } catch (e) {
        sessionLangFallback = lang;
    }
}

let sessionThemeFallback = 'dark';
function getSavedTheme() {
    try {
        return localStorage.getItem('theme') || 'dark';
    } catch (e) {
        return sessionThemeFallback;
    }
}
function setSavedTheme(theme) {
    try {
        localStorage.setItem('theme', theme);
    } catch (e) {
        sessionThemeFallback = theme;
    }
}

// 1. Immediate Language & Layout Setup (avoids FOUT/Layout Shift)
const savedLang = getSavedLanguage();
if (savedLang === 'ar') {
    document.documentElement.setAttribute('dir', 'rtl');
    document.documentElement.setAttribute('lang', 'ar');
}

// 2. Translation Dictionary Database
const translations = {
  "ar": {
    // Common selectors across all pages
    "common": {
      // Sidebar
      ".sidebar-header span": "منصة PyAI",
      ".sidebar-nav a[href*='index.html']:not([href*='python/index.html']):not([href*='ai/index.html']) span": "الرئيسية",
      ".sidebar-nav a[href*='python/index.html'] span": "احتراف بايثون",
      ".sidebar-nav a[href*='ai/index.html'] span": "الذكاء الاصطناعي",
      ".sidebar-nav a[href*='challenges.html'] span": "التحديات البرمجية",
      ".sidebar-nav a[href*='projects.html'] span": "المشاريع التطبيقية",
      ".sidebar-nav a[href*='interview.html'] span": "الاستعداد للمقابلات",
      ".sidebar-nav a[href*='practice-arena.html'] span": "ساحة التدريب الذكي",
      ".sidebar-nav a[href*='about.html'] span": "المطور",
      ".sidebar-nav .nav-section-title:nth-of-type(1)": "مسارات التعلم",
      ".sidebar-nav .nav-section-title:nth-of-type(2)": "التدريب والتطبيق",
      
      // Navbar / Header
      ".search-input": { "placeholder": "بحث عن المواضيع..." },
      "#theme-toggle": { "title": "تغيير المظهر" },
      "#lang-toggle": { "title": "تغيير اللغة" },
      
      // Lesson common structure
      "#mark-complete-btn": "تحديد كمكتمل",
      ".content-section h2 i.fa-book-open": "شرح المفهوم",
      ".content-section h2 i.fa-laptop-code": "أمثلة برمجية",
      ".content-section h2 i.fa-lightbulb": "ملاحظات وأفضل الممارسات",
      ".content-section h2 i.fa-dumbbell": "تحديات تطبيقية",
      ".real-world-box h4": "تشبيه من الواقع",
      ".note-box h4": "نصيحة للمقابلات",
      ".toggle-solution-btn": "عرض الحل",
      ".challenge-card .badge-easy": "سهل",
      ".challenge-card .badge-medium": "متوسط",
      ".challenge-card .badge-hard": "صعب"
    },
    // Page-specific selectors
    "pages": {
      // Homepage
      "index.html": {
        ".hero h1": "احترف البايثون والذكاء الاصطناعي",
        ".hero p": "منصتك التعليمية الشاملة لتعلم لغة بايثون، وعلوم البيانات، والذكاء الاصطناعي، واجتياز مقابلات العمل البرمجية.",
        ".hero .btn": "ابدأ التعلم",
        
        // Homepage Stats
        ".stats-grid .stat-card:nth-child(1) p": "مواضيع بايثون",
        ".stats-grid .stat-card:nth-child(2) p": "مواضيع الذكاء الاصطناعي",
        ".stats-grid .stat-card:nth-child(3) p": "تحديات برمجية",
        ".stats-grid .stat-card:nth-child(4) p": "ساحة تدريب تفاعلية",
        ".stats-grid .stat-card:nth-child(4) h3": "تفاعلي",

        // AI Banner
        ".ai-featured-banner .ai-banner-badge": "تعلم تفاعلي",
        ".ai-featured-banner h2": "ساحة التدريب بالذكاء الاصطناعي",
        ".ai-featured-banner p": "اكتب كود بايثون، وشغله مباشرة في متصفحك عبر WebAssembly، واحصل على تقييم فوري وتوجيه شخصي من معلم الذكاء الاصطناعي.",
        ".ai-featured-banner .ai-banner-feature-item:nth-child(1) span": "بيئة تشغيل WebAssembly",
        ".ai-featured-banner .ai-banner-feature-item:nth-child(2) span": "تقييم ذكي وفوري",
        ".ai-featured-banner .ai-banner-feature-item:nth-child(3) span": "توجيه شخصي بالذكاء الاصطناعي",
        ".ai-featured-banner .ai-banner-action .btn": "جرب الساحة الآن",

        "main > .page-content > h2": "مسارات التعلم",
        ".grid-cards .card:nth-child(1) h3": "أساسيات بايثون",
        ".grid-cards .card:nth-child(1) p": "من المتغيرات والدورات إلى البرمجة كائنية التوجه والتعامل مع الملفات. ابنِ أساساً متيناً.",
        ".grid-cards .card:nth-child(1) span": "17 موضوعاً",
        ".grid-cards .card:nth-child(1) .btn": "استكشف المسار",
        ".grid-cards .card:nth-child(2) h3": "علوم البيانات والذكاء الاصطناعي",
        ".grid-cards .card:nth-child(2) p": "احترف مكتبات NumPy و Pandas و Scikit-Learn وابنِ نماذج التعلم الآلي الخاصة بك.",
        ".grid-cards .card:nth-child(2) span": "10 مواضيع",
        ".grid-cards .card:nth-child(2) .btn": "استكشف المسار",
        ".grid-cards .card:nth-child(3) h3": "مركز التدريب والتمارين",
        ".grid-cards .card:nth-child(3) p": "اختبر مهاراتك مع أكثر من 100 تحدٍ برميجي ومشاريع تعليمية متكاملة.",
        ".grid-cards .card:nth-child(3) span": "التحديات والمشاريع",
        ".grid-cards .card:nth-child(3) .btn": "استكشف المسار",
        ".grid-cards .card:nth-child(4) h3": "ساحة التدريب الذكي",
        ".grid-cards .card:nth-child(4) p": "اكتب كود بايثون وشغله مباشرة في متصفحك، واحصل على مراجعة ذكية وتوجيه مخصص من الذكاء الاصطناعي.",
        ".grid-cards .card:nth-child(4) span": "تمارين تفاعلية وذكاء اصطناعي",
        ".grid-cards .card:nth-child(4) .btn": "ادخل الساحة",

        // Footer
        ".app-footer .footer-brand p": "تعلم بايثون، الذكاء الاصطناعي، وعلوم البيانات من خلال تحديات تفاعلية، ومشاريع حقيقية، ومراجعة ذكية من الذكاء الاصطناعي.",
        ".app-footer .footer-section:nth-child(2) h3": "مسارات التعلم",
        ".app-footer .footer-section:nth-child(3) h3": "التدريب والتطبيق",
        ".app-footer .footer-section:nth-child(4) h3": "عن المنصة",
        ".app-footer a[href*='python/index.html']": "مسار بايثون",
        ".app-footer a[href*='ai/index.html']": "مسار الذكاء الاصطناعي",
        ".app-footer a[href*='challenges.html']": "التحديات البرمجية",
        ".app-footer a[href*='projects.html']": "المشاريع التطبيقية",
        ".app-footer a[href*='practice-arena.html']": "ساحة التدريب الذكي",
        ".app-footer a[href*='about.html']": "المطور",
        ".app-footer a[href*='interview.html']": "الاستعداد للمقابلات",
        ".app-footer .footer-bottom p:nth-child(1)": "© 2026 منصة PyAI Hub. جميع الحقوق محفوظة.",
        ".app-footer .footer-bottom p:nth-child(2)": "صُنع بكل حب بواسطة طالب مطور"
      },
      "pages/about.html": {
        "title": "من أنا - أحمد عبده",
        "#dev-name": "أحمد عبده",
        "#dev-title": "طالب ذكاء اصطناعي ومطور برمجيات",
        "#dev-tagline": "شغوف بإنشاء منصات الويب الذكية وتطوير المنتجات التقنية التعليمية.",
        ".about-content-card:nth-of-type(1) h2": "نبذة عني",
        "#dev-bio-p1": "أهلاً بك! أنا أحمد عبده، طالب في السنة الثالثة بتخصص الذكاء الاصطناعي (من مواليد 2005). قمت ببناء منصة PyAI Hub لتكون بيئة تعليمية تفاعلية متكاملة لتعلم لغة بايثون والذكاء الاصطناعي وتصميم البرمجيات.",
        "#dev-bio-p2": "هدفي الأساسي هو العمل كمهندس ذكاء اصطناعي (AI Engineer)، والتخصص في تصميم وتطوير الأنظمة التعليمية الذكية التي تعتمد على البيانات والتوجيه المخصص لتحسين تجربة التعلم.",
        "#stat-years": "سنوات في البرمجة",
        "#stat-projects": "مشاريع مكتملة",
        "#stat-challenges": "تحديات برمجية محلولة",
        "#stat-special": "تخصص الذكاء الاصطناعي",
        ".about-content-card:nth-of-type(2) h2": "مسيرتي",
        "#time-2023-title": "بداية البرمجة",
        "#time-2023-desc": "بدأت رحلتي في علوم الحاسوب، وتعلم المبادئ الأساسية للمنطق وتطوير الويب البسيط.",
        "#time-2024-title": "الواجهات وجافا سكريبت",
        "#time-2024-desc": "ركزت على بناء واجهات تفاعلية باستخدام جافا سكريبت وتصميمات CSS المخصصة.",
        "#time-2025-title": "بايثون وتحليل البيانات",
        "#time-2025-desc": "تعمقت في لغة بايثون، محترفاً مكتبات Pandas و NumPy وبناء السكربتات وهياكل البيانات.",
        "#time-2026-title": "تخصص الذكاء الاصطناعي",
        "#time-2026-desc": "التخصص في بناء نماذج التعلم الآلي وتطوير الأنظمة الذكية لحل المشكلات الواقعية.",
        ".about-content-card:nth-of-type(3) h2": "المهارات والتقدم",
        ".skills-container .skill-item:nth-child(1) .skill-info span:nth-child(1)": "لغة بايثون",
        "#skill-da": "تحليل البيانات",
        "#skill-ml": "التعلم الآلي",
        "#skill-fd": "تطوير واجهات الويب",
        "#skill-ps": "حل المشكلات (Problem Solving)",
        ".about-content-card:nth-of-type(4) h2": "التقنيات المستخدمة",
        ".about-content-card:nth-of-type(5) h2": "مشاريع بارزة",
        ".about-content-card:nth-of-type(5) .project-card-custom:nth-child(1) h3 span:nth-child(1)": "منصة PyAI Hub",
        "#badge-active": "نشط",
        "#proj-1-desc": "منصة تعليمية حديثة لتعلم لغة بايثون والذكاء الاصطناعي وتصميم البرمجيات.",
        ".about-content-card:nth-of-type(5) .project-card-custom:nth-child(2) h3 span:nth-child(1)": "ساحة التدريب بالذكاء الاصطناعي",
        "#badge-interactive": "تفاعلي",
        "#proj-2-desc": "بيئة برمجية داخل المتصفح لتشغيل كود بايثون عبر WebAssembly مع توجيه ذكي مدعوم بالذكاء الاصطناعي.",
        ".about-content-card:nth-of-type(5) .project-card-custom:nth-child(3) h3 span:nth-child(1)": "مجموعة مشاريع معرض الأعمال",
        "#badge-open": "مفتوح المصدر",
        "#proj-3-desc": "مجموعة من المشاريع الشخصية التي توضح مهارات هندسة البرمجيات وحل المشكلات المعقدة.",
        "#cta-title": "دعنا نبني شيئاً رائعاً معاً",
        "#cta-desc": "أنا منفتح دائماً لمناقشة الحلول البرمجية الذكية، وفرص التعاون، وتطوير المنتجات التقنية التعليمية.",
        ".project-card-custom .project-actions a.btn-primary": "عرض تجريبي",
        "#foot-about": "عن المطور",
        "#foot-projects": "المشاريع",
        "#foot-contact": "تواصل معي",
        ".about-footer-copy": "© 2026 أحمد عبده. جميع الحقوق محفوظة."
      },
      // Python Pathway
      "pages/python/index.html": {
        ".page-content h1": "احتراف لغة بايثون",
        ".page-content p": "من الصفر وحتى الاحتراف في برمجة بايثون.",
        ".progress-container h3": "تقدمك الحالي",
        ".progress-container p": "استمر في التقدم! الاستمرارية هي مفتاح النجاح.",
        ".page-content h2": "الوحدات التعليمية",
        ".topic-card[data-lesson-id='py-01'] .topic-title": "المتغيرات وأنواع البيانات",
        ".topic-card[data-lesson-id='py-02'] .topic-title": "المدخلات والمخرجات",
        ".topic-card[data-lesson-id='py-03'] .topic-title": "العمليات البرمجية (Operators)",
        ".topic-card[data-lesson-id='py-04'] .topic-title": "الشروط (If-Else)",
        ".topic-card[data-lesson-id='py-05'] .topic-title": "الدورات والتكرار (Loops)",
        ".topic-card[data-lesson-id='py-06'] .topic-title": "القوائم والصفوف (Lists & Tuples)",
        ".topic-card[data-lesson-id='py-07'] .topic-title": "القواميس والمجموعات (Dicts & Sets)",
        ".topic-card[data-lesson-id='py-08'] .topic-title": "الدوال (Functions)",
        ".topic-card[data-lesson-id='py-09'] .topic-title": "البرمجة كائنية التوجه (OOP)"
      },
      // AI & Data Science Pathway
      "pages/ai/index.html": {
        ".page-content h1": "الذكاء الاصطناعي وعلوم البيانات",
        ".page-content p": "احترف تحليل البيانات والتعلم الآلي.",
        ".progress-container h3": "تقدمك الحالي",
        ".progress-container p": "واصل التقدم! كل خطوة تقربك من هدفك.",
        ".page-content h2": "الوحدات التعليمية",
        ".topic-card[data-lesson-id='ai-01'] .topic-title": "أساسيات مكتبة NumPy",
        ".topic-card[data-lesson-id='ai-02'] .topic-title": "مكتبة Pandas وتنظيف البيانات",
        ".topic-card[data-lesson-id='ai-03'] .topic-title": "تمثيل البيانات (Matplotlib & Seaborn)",
        ".topic-card[data-lesson-id='ai-04'] .topic-title": "أساسيات التعلم الآلي",
        ".topic-card[data-lesson-id='ai-05'] .topic-title": "تعلم الآلة باستخدام Scikit-Learn",
        ".topic-card[data-lesson-id='ai-06'] .topic-title": "أساسيات التعلم العميق",
        ".topic-card[data-lesson-id='ai-07'] .topic-title": "الشبكات العصبية (PyTorch / TensorFlow)"
      },
      // Challenges Page
      "pages/challenges.html": {
        ".page-content h1": "مركز التحديات البرمجية",
        ".page-content p": "اختبر مهاراتك البرمجية من خلال حل المشكلات التفاعلية.",
        ".filter-bar button[data-filter='all']": "كل المستويات",
        ".filter-bar button[data-filter='easy']": "سهل",
        ".filter-bar button[data-filter='medium']": "متوسط",
        ".filter-bar button[data-filter='hard']": "صعب",
        ".challenge-item[data-difficulty='easy'] h3": "جمع رقمين",
        ".challenge-item[data-difficulty='easy'] p": "اكتب دالة باسم `sum_two(a, b)` تستقبل رقمين وترجع حاصل جمعهما.",
        ".challenge-item[data-difficulty='medium'] h3": "تصفية القوائم الذكية (List Comprehension)",
        ".challenge-item[data-difficulty='medium'] p": "بفرض لديك قائمة أرقام `nums`، اكتب كود سطر واحد يقوم بتربيع الأرقام الزوجية فقط وإرجاعها."
      },
      // Projects Page
      "pages/projects.html": {
        ".page-content h1": "المشاريع التطبيقية",
        ".page-content p": "ابنِ تطبيقات حقيقية لترسيخ مهاراتك البرمجية.",
        ".project-card:nth-of-type(1) h2": "1. تطبيق المهام اليومية (CLI)",
        ".project-card:nth-of-type(1) p": "تطبيق سطر أوامر لإدارة المهام اليومية، يوضح استخدام القوائم والدوال في بايثون.",
        ".project-card:nth-of-type(1) .toggle-project-btn": "عرض المشروع",
        ".project-card:nth-of-type(1) .project-details h3:nth-of-type(1)": "المتطلبات",
        ".project-card:nth-of-type(1) .project-details h3:nth-of-type(2)": "خطوات العمل",
        ".project-card:nth-of-type(1) .project-details h3:nth-of-type(3)": "الكود البرمجي النهائي",
        ".project-card:nth-of-type(1) .project-details ul li:nth-child(1)": "بايثون 3.x",
        ".project-card:nth-of-type(1) .project-details ul li:nth-child(2)": "فهم حلقات التكرار والقوائم",
        ".project-card:nth-of-type(1) .project-details ol li:nth-child(1)": "أنشئ قائمة فارغة لتخزين المهام.",
        ".project-card:nth-of-type(1) .project-details ol li:nth-child(2)": "أنشئ حلقة تكرار (while loop) للقائمة الرئيسية.",
        ".project-card:nth-of-type(1) .project-details ol li:nth-child(3)": "قم بتطبيق دوال لإضافة المهام، وعرضها، وحذفها.",
        
        ".project-card:nth-child(2) h2": "2. تحليل بيانات سفينة تيتانيك",
        ".project-card:nth-child(2) p": "تحليل بيانات ركاب سفينة تيتانيك باستخدام مكتبات Pandas و Matplotlib لاكتشاف أنماط النجاة.",
        ".project-card:nth-child(2) .toggle-project-btn": "عرض المشروع",
        ".project-card:nth-child(2) .project-details h3:nth-of-type(1)": "المتطلبات",
        ".project-card:nth-child(2) .project-details h3:nth-of-type(2)": "خطوات العمل",
        ".project-card:nth-child(2) .project-details h3:nth-of-type(3)": "الكود البرمجي النهائي",
        ".project-card:nth-child(2) .project-details ul li:nth-child(1)": "مكتبات Pandas & Matplotlib",
        ".project-card:nth-child(2) .project-details ul li:nth-child(2)": "ملف بيانات CSV",
        ".project-card:nth-child(2) .project-details ol li:nth-child(1)": "قم بتحميل ملف البيانات `titanic.csv`.",
        ".project-card:nth-child(2) .project-details ol li:nth-child(2)": "قم بتنظيف ومعالجة قيم الأعمار المفقودة.",
        ".project-card:nth-child(2) .project-details ol li:nth-child(3)": "صنف الركاب حسب الجنس واحسب معدلات النجاة."
      },
      // Interview Prep Page
      "pages/interview.html": {
        ".page-content h1": "الاستعداد للمقابلات الوظيفية",
        ".page-content p": "أشهر الأسئلة البرمجية في مقابلات بايثون والذكاء الاصطناعي.",
        ".tabs button[data-target='python-qa']": "لغة بايثون",
        ".tabs button[data-target='ai-qa']": "الذكاء الاصطناعي وتعلم الآلة",
        
        "#python-qa .qa-card:nth-child(1) .qa-question span": "1. ما هو الفرق بين القائمة (List) والصف الثابت (Tuple)؟",
        "#python-qa .qa-card:nth-child(1) .qa-answer p:nth-of-type(1)": "<strong>الإجابة:</strong> الفرق الأساسي هو أن القوائم قابلة للتعديل (mutable)، بينما الصفوف الثابتة غير قابلة للتعديل (immutable) بعد إنشائها.",
        "#python-qa .qa-card:nth-child(1) .qa-answer h4:nth-of-type(1)": "الشرح العلمي:",
        "#python-qa .qa-card:nth-child(1) .qa-answer p:nth-of-type(2)": "نظراً لأن الصفوف الثابتة غير قابلة للتغيير، فهي أسرع وتستهلك ذاكرة أقل. تُستخدم عادة كمفاتيح في القواميس، بينما لا يمكن استخدام القوائم كمفاتيح.",
        "#python-qa .qa-card:nth-child(1) .qa-answer h4:nth-of-type(2)": "مثال برمجي:",
        
        "#python-qa .qa-card:nth-child(2) .qa-question span": "2. ما هي المزينات (Decorators) في بايثون؟",
        "#python-qa .qa-card:nth-child(2) .qa-answer p:nth-of-type(1)": "<strong>الإجابة:</strong> المزينات هي نمط تصميمي يسمح بإضافة وظائف أو سلوكيات جديدة إلى دالة أو كائن حالي دون تعديل هيكله الداخلي.",
        "#python-qa .qa-card:nth-child(2) .qa-answer h4:nth-of-type(1)": "الشرح العلمي:",
        "#python-qa .qa-card:nth-child(2) .qa-answer p:nth-of-type(2)": "يتم كتابتها عادة باستخدام الرمز `@` قبل تعريف الدالة. المزينات هي عبارة عن دوال تستقبل دالة أخرى كوسيط وتقوم بتوسيع عملها.",
        "#python-qa .qa-card:nth-child(2) .qa-answer h4:nth-of-type(2)": "مثال برمجي:",
        
        "#ai-qa .qa-card:nth-child(1) .qa-question span": "1. ما هو الفرق بين الإفراط في التخصيص (Overfitting) والتقصير (Underfitting)؟",
        "#ai-qa .qa-card:nth-child(1) .qa-answer p:nth-of-type(1)": "<strong>الإجابة:</strong> يحدث Overfitting عندما يتعلم النموذج بيانات التدريب بشكل مفرط (بما في ذلك الضوضاء)، مما يؤدي لنتائج سيئة على البيانات الجديدة. أما Underfitting فيحدث عندما يكون النموذج بسيطاً جداً بحيث لا يستطيع استيعاب العلاقات الأساسية في البيانات.",
        "#ai-qa .qa-card:nth-child(1) .qa-answer h4:nth-of-type(1)": "الشرح العلمي:",
        "#ai-qa .qa-card:nth-child(1) .qa-answer p:nth-of-type(2)": "يشير Overfitting إلى تباين عالٍ (high variance) وانحياز منخفض (low bias). بينما يشير Underfitting إلى انحياز عالٍ وتباين منخفض. نسعى للموازنة بينهما باستخدام التقييد (regularization) والتحقق المتقاطع (cross-validation)."
      },
      
      // --- Python Modules ---
      "pages/python/variables.html": {
        ".lesson-header h1": "المتغيرات وأنواع البيانات",
        ".lesson-header p": "تعلم كيفية تخزين البيانات والتعامل معها في بايثون.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "الـ <strong>variable</strong> (المتغير) هو بمثابة حاوية لحفظ البيانات. يمكنك تخيل المتغير كصندوق يحمل اسماً معيناً تضع فيه البيانات لتستخدمها لاحقاً في برنامجك. لغة بايثون هي لغة ذات كتابة ديناميكية (dynamically typed)، مما يعني أنك لا تحتاج لتحديد نوع المتغير عند تعريفه.",
        ".real-world-box p": "تخيل مطبخك؛ لديك مرطبان مكتوب عليه 'سكر' وبداخله سكر بالفعل. كلمة 'سكر' هي اسم المتغير، والسكر بداخل المرطبان هو البيانات (القيمة). إذا قررت تفريغ المرطبان ووضع دقيق بداخله، فإن الملصق يظل 'سكر' ولكن القيمة بداخله قد تغيرت.",
        ".content-section:nth-of-type(1) h3": "أنواع البيانات الأساسية:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>الأعداد الصحيحة (Integer):</strong> الأرقام الكاملة بدون كسور (مثل: 10، -5)",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>الأعداد العشرية (Float):</strong> الأرقام ذات الكسور العشرية (مثل: 3.14، -0.001)",
        ".content-section:nth-of-type(1) ul li:nth-child(3)": "<strong>النصوص (String):</strong> سلاسل نصية محاطة بعلامات تنصيص (مثل: 'Hello World')",
        ".content-section:nth-of-type(1) ul li:nth-child(4)": "<strong>القيم المنطقية (Boolean):</strong> إما True (صواب) أو False (خطأ)",
        ".content-section:nth-of-type(2) p": "هكذا يتم تعريف المتغيرات بأنواع البيانات المختلفة في بايثون:",
        ".note-box p": "يسأل القائمون على المقابلات الوظيفية عادة عن معنى الكتابة الديناميكية في بايثون. كن مستعداً لشرح أن بايثون تحدد نوع المتغير وقت تشغيل الكود (runtime)، مما يعطي مرونة ولكنه قد يسبب أخطاء تشغيلية إذا قمت بخلط الأنواع بطريقة خاطئة.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>خطأ شائع:</strong> استخدام الكلمات المحجوزة للغة (مثل `class`، `for`، `if`) كأسماء للمتغيرات.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> استخدم نمط `snake_case` عند تسمية المتغيرات (مثال: `user_age` بدلاً من `userAge`).",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: المتغيرات الأساسية",
        ".challenge-card:nth-of-type(1) p": "قم بإنشاء متغير يسمى `city` وأسند إليه القيمة 'Cairo'. أنشئ متغير آخر باسم `population` وأسند إليه القيمة `20000000`. ثم قم بطباعتهما.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: تحويل الأنواع",
        ".challenge-card:nth-of-type(2) p": "بفرض لديك نص `num_str = '150'`، قم بتحويله إلى عدد صحيح، ثم أضف إليه الرقم 50، واطبع الناتج مدمجاً مع الكلمة ' total' ليصبح الناتج (مثال: '200 total').",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: تبديل قيم المتغيرات",
        ".challenge-card:nth-of-type(3) p": "بفرض لديك `a = 10` و `b = 20`، اكتب كود بايثون لتبديل قيمتهما <strong>بدون</strong> استخدام متغير ثالث مؤقت (خدعة خاصة بلغة بايثون)."
      },
      "pages/python/input_output.html": {
        ".lesson-header h1": "المدخلات والمخرجات",
        ".lesson-header p": "تفاعل مع برامجك عن طريق استقبال المدخلات وطباعة المخرجات المنسقة.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "يحتاج كل برنامج تفاعلي إلى وسيلة للتواصل مع المستخدم. في بايثون، نستخدم الدالة <code>print()</code> لإرسال المخرجات إلى الشاشة، والدالة <code>input()</code> لاستقبال المدخلات من المستخدم.",
        ".real-world-box p": "فكر في آلة بيع المشروبات الذاتية. الضغط على الأزرار لاختيار المشروب هو **الإدخال (Input)**. قيام الآلة بمعالجة طلبك وإخراج العبوة الباردة هو **الإخراج (Output)**. بدون إدخال لن تعرف الآلة ماذا تريد، وبدون إخراج لن تحصل على مشروبك!",
        ".content-section:nth-of-type(1) h3": "قواعد هامة:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>نوع المدخلات:</strong> دالة <code>input()</code> تعيد القيمة دائماً كـ **نص (String)** حتى وإن قام المستخدم بكتابة رقم. للتعامل مع الأرقام يجب تحويلها باستخدام <code>int()</code> أو <code>float()</code>.",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>نصوص F-Strings:</strong> توفر بايثون طريقة أنيقة لتنسيق النصوص بوضع حرف <code>f</code> قبل النص وكتابة المتغيرات داخل أقواس مجعدة: <code>f'Hello, {name}'</code>.",
        ".content-section:nth-of-type(2) p": "إليك كيفية التعامل مع المدخلات والمخرجات وتحويل الأنواع في بايثون:",
        ".note-box p": "من الأخطاء الكلاسيكية في مقابلات العمل البرمجية هي محاولة إجراء عمليات حسابية مباشرة على المدخلات دون تحويلها. تذكر دائماً أن <code>input()</code> تعيد نصاً. محاولة جمع <code>'5' + 2</code> ستسبب خطأً من نوع <code>TypeError</code>.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> احرص دائماً على كتابة رسالة توضيحية للمستخدم داخل دالة <code>input()</code> ليعرف ماذا يجب عليه كتابته.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> استخدم نصوص f-strings للتنسيق؛ فهي أسرع، أنظف، وأقل عرضة للأخطاء مقارنة بالطرق القديمة.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: ترحيب دافئ",
        ".challenge-card:nth-of-type(1) p": "اكتب برنامجاً يسأل المستخدم عن لونه المفضل، ثم يطبع: <code>'[Color] هو لون رائع!'</code>.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: آلة حاسبة بسيطة",
        ".challenge-card:nth-of-type(2) p": "اطلب من المستخدم إدخال رقمين. احسب مجموعهما، ضربهما، والفرق بينهما، ثم اطبع النتيجة في جملة واحدة منسقة باستخدام f-string.",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: الفاتورة المنسقة",
        ".challenge-card:nth-of-type(3) p": "اكتب برنامجاً يستقبل اسم المنتج، الكمية، وسعر المنتج الواحد. اطبع فاتورة منسقة بشكل أعمدة متوازية باستخدام محددات العرض في الـ f-strings."
      },
      "pages/python/operators.html": {
        ".lesson-header h1": "العمليات البرمجية (Operators)",
        ".lesson-header p": "قم بإجراء العمليات الحسابية والمنطقية وعمليات المقارنة على بياناتك.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "العمليات البرمجية هي رموز خاصة تقوم بإجراء حسابات أو منطق معين على القيم. تصنف بايثون هذه العمليات إلى عدة مجموعات رئيسية:",
        ".real-world-box p": "تخيل أنك تقوم بالدفع في السوبرماركت؛ يقوم الصندوق بجمع أسعار المنتجات (**حسابي: +**)، ويتأكد مما إذا كان الإجمالي أكبر من رصيدك (**مقارنة: >**)، ويتأكد من امتلاكك لبطاقة الخصم وصلاحيتها (**منطقي: and, not**) لحساب الخصم.",
        ".content-section:nth-of-type(1) h3": "أهم مجموعات العمليات:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>العمليات الحسابية:</strong> الجمع (<code>+</code>)، الطرح (<code>-</code>)، الضرب (<code>*</code>)، القسمة (<code>/</code>)، القسمة الصحيحة (<code>//</code>)، باقي القسمة (<code>%</code>)، والأس (<code>**</code>).",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>عمليات المقارنة:</strong> تفحص العلاقات بين القيم (<code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>)، وتعيد دائماً قيمة منطقية (True أو False).",
        ".content-section:nth-of-type(1) ul li:nth-child(3)": "<strong>العمليات المنطقية:</strong> لدمج الشروط (<code>and</code> - يجب تحقق كلاهما، <code>or</code> - يكفي تحقق أحدهما، <code>not</code> - لعكس القيمة المنطقية).",
        ".content-section:nth-of-type(2) p": "إليك أمثلة على استخدام مختلف العمليات في بايثون:",
        ".note-box p": "من الأسئلة الشائعة في المقابلات هو الفرق بين <code>/</code> (القسمة العشرية) و <code>//</code> (القسمة الصحيحة) في بايثون 3. كما أن عملية باقي القسمة (<code>%</code>) مهمة جداً لمعرفة الأعداد الفردية والزوجية.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> استخدم الأقواس لتنظيم وتسهيل قراءة العمليات المنطقية المعقدة.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>خطأ شائع:</strong> خلط رمز التعيين (<code>=</code>) برمز مقارنة التساوي (<code>==</code>).",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: فردي أم زوجي",
        ".challenge-card:nth-of-type(1) p": "اكتب كود بايثون يستقبل رقماً من المستخدم، ثم يستخدم عملية باقي القسمة للتأكد مما إذا كان الرقم زوجياً أم لا، واطبع <code>True</code> للزوجي و <code>False</code> للفردي.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: التحقق من النطاق",
        ".challenge-card:nth-of-type(2) p": "اكتب برنامجاً يتحقق مما إذا كانت درجة الطالب تقع ضمن النطاق الصحيح من `0` إلى `100` شاملة. اطبع `True` للمدخل الصحيح و `False` خلاف ذلك.",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: مؤشر كتلة الجسم (BMI)",
        ".challenge-card:nth-of-type(3) p": "يُحسب مؤشر كتلة الجسم بقسمة الوزن بالكيلوغرام على مربع الطول بالمتر. اكتب برنامجاً يحسب الـ BMI للمستخدم ويطبع `True` إذا كان يقع في النطاق الصحي (بين 18.5 و 24.9 شاملة)."
      },
      "pages/python/conditions.html": {
        ".lesson-header h1": "الشروط (If-Else)",
        ".lesson-header p": "اتخذ القرارات في برنامجك بناءً على شروط منطقية محددة.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "تسمح الجمل الشرطية للبرنامج بتنفيذ كتل برمجية مختلفة بناءً على كون الشرط صواباً (True) أو خطأً (False). يتم ذلك في بايثون باستخدام <code>if</code> و <code>elif</code> و <code>else</code>.",
        ".real-world-box p": "فكر في إشارات المرور. **إذا (if)** كانت الإشارة خضراء، يمكنك العبور. **أو إذا (elif)** كانت صفراء، قم بالتهدئة. **وإلا (else)** (حمراء)، يجب التوقف. سلوكك يتغير حسب حالة الإشارة.",
        ".note-box h4 i.fa-circle-exclamation": "تنبيه هام حول الصياغة",
        ".note-box p": "على عكس لغات مثل JavaScript أو C++ التي تستخدم الأقواس المجعدة <code>{}</code> لتحديد الكتل البرمجية، تعتمد بايثون بالكامل على **المسافات البادئة (Indentation)** (عادة 4 مسافات). عدم الالتزام بها يسبب خطأ صياغة.",
        ".content-section:nth-of-type(2) p": "إليك مثالاً على تصنيف الدرجات باستخدام جمل الشروط في بايثون:",
        ".note-box:nth-of-type(2) p": "ينتبه القائمون على المقابلات لمدى تداخل الشروط (Nesting) لديك. الشروط المتداخلة بشكل عميق تجعل الكود صعب القراءة والتصحيح. حاول تبسيطها باستخدام العمليات المنطقية.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> ضع دائماً جملة <code>else</code> للتعامل مع الحالات غير المتوقعة كخطة بديلة.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> اجعل الشروط بسيطة ومباشرة. إذا كان الشرط طويلاً، قم بتبسيطه في متغير منطقي مؤقت.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: موجب أم سالب",
        ".challenge-card:nth-of-type(1) p": "اكتب برنامجاً يستقبل رقماً ويطبع: <code>\"Positive\"</code> إذا كان أكبر من الصفر، <code>\"Negative\"</code> إذا كان أصغر من الصفر، و <code>\"Zero\"</code> إذا كان مساوياً للصفر.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: السنة الكبيسة",
        ".challenge-card:nth-of-type(2) p": "تكون السنة كبيسة إذا كانت تقبل القسمة على 4 ولكن لا تقبل القسمة على 100 إلا إذا كانت تقبل القسمة على 400 أيضاً. اكتب برنامجاً للتحقق من السنة.",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: حساب فاتورة الكهرباء",
        ".challenge-card:nth-of-type(3) p": "اكتب برنامجاً لحساب فاتورة الكهرباء حسب الاستهلاك: أول 100 وحدة بسعر $0.50 للوحدة؛ الـ 200 وحدة التالية بسعر $0.75؛ وما فوق ذلك بسعر $1.20 للوحدة."
      },
      "pages/python/loops.html": {
        ".lesson-header h1": "حلقات التكرار (Loops)",
        ".lesson-header p": "نفّذ المهام المتكررة بكفاءة باستخدام جمل التكرار في بايثون.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "تُستخدم حلقات التكرار لتنفيذ نفس الكتلة البرمجية عدة مرات. تدعم بايثون نوعين رئيسيين من الحلقات:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>حلقة For:</strong> تُستخدم عندما تريد تكرار كود لعدد محدد من المرات أو عبر مجموعة مرتبة (كقائمة أو نطاق أعداد).",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>حلقة While:</strong> تُستخدم لتكرار الكود طالما ظل شرط معين صحيحاً (True).",
        ".real-world-box p": "فكر في التمارين الرياضية؛ أداء 10 تمارين ضغط يشبه **حلقة For** (تكرار بعدد معلوم من 1 إلى 10). الركض حتى تشعر بالتعب يشبه **حلقة While** (تستمر بالركض طالما لم يتحقق شرط التعب).",
        ".content-section:nth-of-type(1) h3": "كلمات التحكم في التكرار:",
        ".content-section:nth-of-type(1) ul:nth-of-type(2) li:nth-child(1)": "<code>break</code>: لإنهاء الحلقة فوراً والخروج منها.",
        ".content-section:nth-of-type(1) ul:nth-of-type(2) li:nth-child(2)": "<code>continue</code>: لتخطي الخطوة الحالية والانتقال للخطوة التالية مباشرة.",
        ".content-section:nth-of-type(2) p": "إليك أمثلة على الحلقات التكرارية في بايثون:",
        ".note-box p": "الخطأ الشائع في حلقات <code>while</code> هو الوقوع في **تكرار لا نهائي (infinite loop)** بسبب نسيان تحديث متغير الشرط. احرص على وجود شرط خروج واضح دائماً.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> يفضل استخدام حلقات <code>for</code> عند التعامل مع المجموعات لأنها أكثر أماناً وتمنع التكرار اللانهائي.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> استخدم دالة <code>enumerate()</code> للحصول على الفهرس والقيمة معاً داخل حلقة <code>for</code>.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: مجموع الأرقام الزوجية",
        ".challenge-card:nth-of-type(1) p": "اكتب برنامجاً يحسب ويطبع مجموع الأرقام الزوجية من 1 إلى 100 شاملة باستخدام حلقة تكرار.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: حساب المضروب (Factorial)",
        ".challenge-card:nth-of-type(2) p": "احسب مضروب رقم معين يدخله المستخدم (مثال: 5! = 5 * 4 * 3 * 2 * 1 = 120) باستخدام حلقة تكرار.",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: لعبة التخمين",
        ".challenge-card:nth-of-type(3) p": "لعبة تخمين بسيطة: حدد رقماً سرياً (مثلاً 7)، واسأل المستخدم في حلقة تكرار <code>while</code> لتخمين الرقم مع إعطائه 3 محاولات. إن أصاب اطبع له <code>'Winner!'</code> واخرج، وإلا اطبع له عدد المحاولات المتبقية."
      },
      "pages/python/lists_tuples.html": {
        ".lesson-header h1": "القوائم والصفوف (Lists & Tuples)",
        ".lesson-header p": "خزن مجموعات من البيانات المرتبة باستخدام القوائم المرنة والصفوف الثابتة.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "تعد القوائم والصفوف من أنواع البيانات التسلسلية في بايثون والتي تتيح لك تخزين عناصر متعددة في متغير واحد.",
        ".real-world-box p": "الـ **List** تشبه قائمة مشتريات البقالة؛ يمكنك إضافة عناصر لها، حذف عناصر، أو استبدال عنصر بآخر. أما الـ **Tuple** فتشبه شهادة ميلادك؛ تحتوي على بيانات محددة ومرتبة (الاسم، التاريخ، المكان) وبمجرد إصدارها لا يمكنك تعديل أي تفاصيل فيها.",
        ".content-section:nth-of-type(1) h3": "الفروقات الأساسية:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>القوائم (Lists):</strong> تُعرف بالأقواس المربعة <code>[]</code>، وهي **قابلة للتعديل (mutable)**.",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>الصفوف (Tuples):</strong> تُعرف بالأقواس الدائرية <code>()</code>، وهي **غير قابلة للتعديل (immutable)**. تتميز بكونها أسرع وأكثر أماناً لحفظ البيانات الثابتة.",
        ".content-section:nth-of-type(1) ul li:nth-child(3)": "<strong>الفهرسة (Indexing):</strong> يبدأ الترقيم من الصفر <code>[0]</code>، وتدعم الفهرسة العكسية مثل <code>[-1]</code> للوصول للعنصر الأخير.",
        ".content-section:nth-of-type(2) p": "إليك كيفية إنشاء واستخدام القوائم والصفوف في بايثون:",
        ".note-box p": "يسأل المختبرون دوماً: \"ما الفرق بين القائمة والصف الثابت؟\" إجابتك يجب أن تركز على **التعديل (mutability)**، **الصياغة (brackets vs parentheses)**، و**الأداء واستهلاك الذاكرة**.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> استخدم الصفوف (tuples) للمجموعات الثابتة (مثل أيام الأسبوع، إحداثيات المواقع، مفاتيح الإعدادات).",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> استخدم تقطيع القوائم (list slicing) بدلاً من كتابة حلقات تكرارية لعكس القوائم أو استقطاع جزء منها.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: مدير الفريق",
        ".challenge-card:nth-of-type(1) p": "قم بإنشاء قائمة باسم `team` تحتوي على ثلاثة أسماء. أضف الاسم 'Samer' إلى القائمة. احذف الاسم الأول، واطبع القائمة النهائية."
      },
      "pages/python/dicts_sets.html": {
        ".lesson-header h1": "القواميس والمجموعات (Dictionaries & Sets)",
        ".lesson-header p": "أدر خرائط المفاتيح والقيم ومجموعات البيانات الفريدة وغير المتكررة.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "توفر بايثون هياكل بيانات قوية للربط التجميعي والبيانات الفريدة:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>القاموس (Dictionary):</strong> مجموعة من أزواج <code>key: value</code> (مفتاح وقيمة). المفاتيح فريدة وغير قابلة للتغيير، بينما القيم يمكن أن تكون أي شيء. سريعة جداً في البحث!",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>المجموعة (Set):</strong> تجميع غير مرتب لعناصر فريدة. يتم تجاهل العناصر المكررة تلقائياً. ممتازة للعمليات الرياضية مثل الاتحاد والتقاطع.",
        ".real-world-box p": "القاموس يشبه دليل الهاتف؛ تبحث عن اسم الشخص (المفتاح) لتجد رقم هاتفه (القيمة). أما المجموعة فتشبه هواية جمع الطوابع الفريدة؛ لو كان لديك طابعان متشابهان، تظل مجموعتك تحتوي على نوع فريد واحد منهما فقط.",
        ".content-section:nth-of-type(2) p": "إليك كيفية استخدام القواميس والمجموعات في بايثون:",
        ".note-box p": "عملية البحث في القواميس والمجموعات تتم في زمن ثابت **O(1) time complexity** بالمتوسط بفضل تقنية الـ Hashing. إذا كنت تحتاج للبحث المتكرر في مقابلة عمل، حول القائمة إلى مجموعة (set) لتسريع الكود!",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> استخدم دالة <code>dict.get(key, default)</code> للوصول للقيم بأمان بدلاً من التوجيه المباشر لتفادي انهيار البرنامج في حال عدم وجود المفتاح.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> يجب أن تكون عناصر المجموعة قابلة للـ hashing وغير قابلة للتعديل (لا يمكن وضع قائمة داخل مجموعة).",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: دليل الهاتف البسيط",
        ".challenge-card:nth-of-type(1) p": "أنشئ قاموساً لجهات الاتصال يحتوي على مفتاحين: 'Ahmad' و 'Sarah' مع أرقام هواتفهما. أضف جهة اتصال ثالثة باسم 'Mariam'، ثم اطبع رقم هاتف 'Sarah'."
      },
      "pages/python/functions.html": {
        ".lesson-header h1": "الدوال البرمجية (Functions)",
        ".lesson-header p": "اكتب كوداً برمجياً منظماً وقابلاً لإعادة الاستخدام لتقسيم منطق برنامجك.",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "الدالة (Function) هي كتلة برمجية منظمة وقابلة لإعادة الاستخدام تؤدي غرضاً واحداً مترابطاً. تساهم الدوال في جعل تطبيقك برمجياً نموذجياً وتسهل إعادة استخدام الكود. تُعرّف في بايثون باستخدام كلمة <code>def</code>.",
        ".real-world-box p": "فكر في وصفة خبز الكيك؛ المكونات (الدقيق، البيض، السكر) هي **المتغيرات الممررة (parameters/inputs)**. خطوات التحضير والخبز هي **جسم الدالة**. والكعكة الناتجة هي **قيمة الإرجاع (return value/output)**. يمكنك خبز العديد من الكعكات بإعادة استخدام نفس الوصفة بمكونات مختلفة!",
        ".content-section:nth-of-type(1) h3": "الخصائص الأساسية للدوال:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>المتغيرات والوسائط (Parameters):</strong> بيانات يتم تمريرها للدالة لتجعلها تعمل بشكل ديناميكي.",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>قيمة الإرجاع (Return Value):</strong> يمكن للدالة إرسال نتيجة حسابية للمستدعي باستخدام كلمة <code>return</code>، وإلا ستعيد <code>None</code> تلقائياً.",
        ".content-section:nth-of-type(1) ul li:nth-child(3)": "<strong>القيم الافتراضية للوسائط:</strong> يمكنك وضع قيمة بديلة للمتغير في حال لم يقم المستدعي بتمريرها.",
        ".content-section:nth-of-type(2) p": "إليك أمثلة على كتابة الدوال البرمجية في بايثون:",
        ".note-box p": "من الأسئلة الكلاسيكية في المقابلات هو موضوع **نطاق المتغيرات (Scope)**. المتغيرات المعرفة داخل الدالة تكون **محليّة (local)** ولا يمكن استخدامها خارجها. كما أن تقسيم الكود لدوال صغيرة يعكس جودته ونظافته.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> اجعل كل دالة صغيرة ومركزة في أداء غرض واحد محدد (مبدأ المسؤولية الواحدة).",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> استخدم أسماء معبرة للدوال وللمتغيرات الممررة (مثال: <code>calculate_taxes</code> بدلاً من <code>calc</code>)."
      },
      "pages/python/oop.html": {
        ".lesson-header h1": "البرمجة كائنية التوجه (OOP)",
        ".lesson-header p": "نظّم وهيكل برمجياتك باستخدام الفئات (Classes) والكائنات (Objects).",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "البرمجة كائنية التوجه (OOP) هي نمط برمجي يعتمد على **الكائنات (Objects)** لتمثيل البيانات والوظائف البرمجية. يتيح لك هذا النمط حزم الخصائص والسلوكيات المترابطة داخل كائنات مستقلة.",
        ".real-world-box p": "فكر في مخطط بناء مهندس معماري؛ المخطط هو الـ **Class** (يحدد عدد الغرف والخصائص ولكنه ليس بيتاً حقيقياً). أما المنازل المبنية فعلياً على هذا المخطط فهي الـ **Objects (Instances)**. قد تختلف ألوان طلائها ولكنها جميعاً تشترك في الهيكل الأساسي للمخطط.",
        ".content-section:nth-of-type(1) h3": "المفاهيم الأساسية للبرمجة الكائنية:",
        ".content-section:nth-of-type(1) ul li:nth-child(1)": "<strong>الفئة (Class):</strong> النموذج أو المخطط الرئيسي لإنشاء الكائنات.",
        ".content-section:nth-of-type(1) ul li:nth-child(2)": "<strong>الكائن (Object):</strong> نسخة فعلية (instance) من الفئة.",
        ".content-section:nth-of-type(1) ul li:nth-child(3)": "<strong>دالة البناء (<code>__init__</code>):</strong> دالة خاصة تُستدعى تلقائياً عند إنشاء كائن جديد لتهيئة خصائصه الأولية.",
        ".content-section:nth-of-type(1) ul li:nth-child(4)": "<strong>الكلمة المحجوزة self:</strong> تشير إلى الكائن الفعلي الحالي الذي نعمل عليه.",
        ".content-section:nth-of-type(2) p": "إليك كيفية تعريف الفئات، وبنائها، وتوريث الخصائص في بايثون:",
        ".note-box p": "كن مستعداً لشرح الأركان الأربعة للبرمجة الكائنية: **التغليف (Encapsulation)**، **التوريث (Inheritance)**، **تعدد الأشكال (Polymorphism)**، و**التجريد (Abstraction)** وكيفية صياغتها.",
        ".content-section:nth-of-type(3) ul li:nth-child(1)": "<strong>ممارسة فضلى:</strong> اكتب أسماء الفئات بطريقة `PascalCase` (مثل `BankAccount`)، بينما أسماء الدوال والمتغيرات بطريقة `snake_case`.",
        ".content-section:nth-of-type(3) ul li:nth-child(2)": "<strong>ممارسة فضلى:</strong> تجنب إنشاء شجيرات توريث عميقة جداً (أكثر من 3 مستويات)؛ واستخدم التركيب (composition) عند الحاجة.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: فئة الكتاب (Book Class)",
        ".challenge-card:nth-of-type(1) p": "قم بتعريف فئة باسم <code>Book</code> يستقبل مشيدها العنوان <code>title</code> والكاتب <code>author</code>، وبها دالة <code>get_info()</code> تعيد الوصف منسقاً.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: حساب الحساب البنكي (ATM)",
        ".challenge-card:nth-of-type(2) p": "أنشئ فئة <code>BankAccount</code> لإدارة الحساب البنكي، تحتوي على اسم المالك والرصيد، وبها دوال للإيداع، والسحب (مع منع سحب مبلغ أكبر من الرصيد)، والاستعلام.",
        ".challenge-card:nth-of-type(3) h3": "التحدي 3: هيكل نظام المركبات",
        ".challenge-card:nth-of-type(3) p": "قم بإنشاء فئة أساسية <code>Vehicle</code> وفئة فرعية <code>Car</code> ترث منها مع إضافة خصائص إضافية مخصصة وتعديل سلوك الدوال الموروثة."
      },
      
      // --- AI Modules ---
      "pages/ai/numpy.html": {
        ".lesson-header h1": "أساسيات مكتبة NumPy",
        ".lesson-header p": "المكتبة الأساسية للحسابات العلمية وتحليل البيانات الرياضية في بايثون.",
        ".content-section:nth-of-type(1) h2": "ما هي مكتبة NumPy؟",
        ".content-section:nth-of-type(1) p:nth-of-type(1)": "تعتبر <strong>NumPy</strong> (Numerical Python) مكتبة برمجية تتكون من كائنات مصفوفات متعددة الأبعاد ومجموعة من الإجراءات الرياضية لمعالجتها. وهي المكتبة الأساسية لعلوم البيانات والذكاء الاصطناعي.",
        ".real-world-box h4": "لماذا لا نكتفي بقوائم بايثون العادية؟",
        ".real-world-box p": "قوائم بايثون مرنة ولكنها بطيئة. تُخزن مصفوفات NumPy في مكان متصل ومستمر بالذاكرة، مما يسهل المعالجة السريعة للغاية. هذه الميزة تجعل NumPy أسرع حتى 50 ضعفاً من القوائم التقليدية.",
        ".content-section:nth-of-type(2) p": "إليك كيفية استيراد NumPy وإنشاء المصفوفات الحسابية:",
        ".note-box p": "إذا سألك القائم بالمقابلة عن سر سرعة مكتبة NumPy، فالإجابة هي: **توجيه الأشعة (Vectorization)** (تجنب الحلقات التكرارية) و**كتابة نواتها بلغة C البرمجية** فائقة السرعة.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: إنشاء وإعادة تشكيل المصفوفة",
        ".challenge-card:nth-of-type(1) p": "قم بإنشاء مصفوفة أحادية الأبعاد تحتوي الأرقام من 1 إلى 9. ثم قم بتحويلها إلى مصفوفة ثنائية الأبعاد بحجم 3x3.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: تصفية المصفوفات",
        ".challenge-card:nth-of-type(2) p": "بفرض لديك المصفوفة التالية، استخدم الفهرسة المنطقية (Boolean Indexing) لاستخراج الأرقام الأكبر من 20 فقط."
      },
      "pages/ai/pandas.html": {
        ".lesson-header h1": "مكتبة Pandas وتنظيف البيانات",
        ".lesson-header p": "الأداة الأكثر استخداماً لتحليل البيانات وهيكلتها في جداول برمجية.",
        ".content-section:nth-of-type(1) h2": "تحليل البيانات باستخدام Pandas",
        ".content-section:nth-of-type(1) p": "توفر مكتبة <strong>Pandas</strong> هياكل بيانات سريعة ومرنة مصممة لجعل العمل مع البيانات الهيكلية والجدولية سهلاً وبديهياً.",
        ".real-world-box h4": "تشبيه عملي",
        ".real-world-box p": "تخيل مكتبة Pandas كبرنامج Excel ولكن بشكل برمجي فائق السرعة والقوة، حيث يسمى الجدول في Pandas بـ DataFrame والعمود بـ Series.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: قراءة وتلخيص البيانات",
        ".challenge-card:nth-of-type(1) p": "اكتب كود بايثون لقراءة ملف CSV باسم `data.csv` وعرض أول 5 أسطر وتلخيص البيانات الإحصائية.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: معالجة القيم المفقودة",
        ".challenge-card:nth-of-type(2) p": "قم بتصفية الأسطر التي تحتوي على قيم فارغة (NaN) في عمود العمر واستبدالها بالقيمة المتوسطة."
      },
      "pages/ai/matplotlib.html": {
        ".lesson-header h1": "تمثيل البيانات (Matplotlib & Seaborn)",
        ".lesson-header p": "رسم المخططات البيانية وتجسيد البيانات بصرياً لفهمها بشكل أفضل.",
        ".content-section:nth-of-type(1) h2": "التمثيل البصري للبيانات",
        ".content-section:nth-of-type(1) p": "تتيح لك مكتبة Matplotlib و Seaborn تحويل الأرقام الصامتة إلى رسوم ومخططات بيانية معبرة وواضحة تسهل قراءتها من قبل صناع القرار.",
        ".real-world-box h4": "لماذا نستخدم seaborn؟",
        ".real-world-box p": "تبنى مكتبة Seaborn فوق Matplotlib لتوفير واجهة رسومية أكثر عصرية وتنسيقات جاهزة وجميلة بأسطر كود أقل.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: رسم خط بياني بسيط",
        ".challenge-card:nth-of-type(1) p": "قم برسم علاقة خطية بسيطة بين مجموعتين من الأعداد، وقم بتسمية المحاور وعنوان المخطط.",
        ".challenge-card:nth-of-type(2) h3": "التحدي 2: رسم توزيع البيانات (Histogram)",
        ".challenge-card:nth-of-type(2) p": "ارسم توزعاً بيانياً لأعمار ركاب سفينة تيتانيك باستخدام Seaborn."
      },
      "pages/ai/ml_basics.html": {
        ".lesson-header h1": "أساسيات التعلم الآلي",
        ".lesson-header p": "تعرف على كيفية جعل الحواسيب تتعلم من البيانات دون برمجة صريحة.",
        ".content-section:nth-of-type(1) h2": "ما هو التعلم الآلي؟",
        ".content-section:nth-of-type(1) p": "التعلم الآلي (Machine Learning) هو فرع من فروع الذكاء الاصطناعي يهتم بتطوير خوارزميات تمكن الأنظمة البرمجية من التنبؤ واستخلاص الأنماط من البيانات التاريخية.",
        ".real-world-box h4": "الأنواع الرئيسية للتعلم الآلي",
        ".real-world-box p": "1. التعلم الخاضع للإشراف (Supervised): معطيات ذات تسميات واضحة. 2. التعلم غير الخاضع للإشراف (Unsupervised): البحث عن الأنماط المخفية بدون تسميات. 3. التعلم المعزز (Reinforcement): التعلم بالمكافأة والعقاب.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: تصنيف الأنواع",
        ".challenge-card:nth-of-type(1) p": "حدد نوع خوارزمية التعلم الآلي المناسبة للتنبؤ بأسعار المنازل (تصنيف أم انحدار؟)."
      },
      "pages/ai/sklearn.html": {
        ".lesson-header h1": "تعلم الآلة باستخدام Scikit-Learn",
        ".lesson-header p": "بناء وتدريب نماذج الذكاء الاصطناعي الجاهزة باستخدام أشهر مكتبة بايثون.",
        ".content-section:nth-of-type(1) h2": "تطبيق خوارزميات التعلم الآلي",
        ".content-section:nth-of-type(1) p": "مكتبة Scikit-Learn هي المكتبة الأشهر لبناء نماذج الذكاء الاصطناعي الكلاسيكية مثل الانحدار الخطي، الغابات العشوائية، والتجميع.",
        ".real-world-box h4": "خطوات تدريب النموذج",
        ".real-world-box p": "1. تجهيز البيانات وتجزيئها. 2. استدعاء النموذج. 3. تدريب النموذج (fit). 4. تقييم دقة التوقعات.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: تجزئة البيانات للتوقعات",
        ".challenge-card:nth-of-type(1) p": "اكتب كوداً برمجياً يقسم البيانات إلى بيانات تدريب (80%) وبيانات اختبار (20%) باستخدام Scikit-Learn."
      },
      "pages/ai/dl_basics.html": {
        ".lesson-header h1": "أساسيات التعلم العميق",
        ".lesson-header p": "مقدمة لعلم الشبكات العصبية الاصطناعية التي تحاكي دماغ الإنسان.",
        ".content-section:nth-of-type(1) h2": "التعلم العميق مقابل التعلم الآلي الكلاسيكي",
        ".content-section:nth-of-type(1) p": "يستخدم التعلم العميق (Deep Learning) طبقات متعددة من الشبكات العصبية لمعالجة ميزات البيانات المعقدة مثل الصور والأصوات بدون تدخل بشري لتحديد الميزات.",
        ".real-world-box h4": "لماذا سمي عميقاً؟",
        ".real-world-box p": "لوجود طبقات مخفية عديدة (Hidden Layers) بين المدخلات والمخرجات تقوم باستخلاص الميزات الأكثر تعقيداً بالتدريج."
      },
      "pages/ai/neural_networks.html": {
        ".lesson-header h1": "الشبكات العصبية (PyTorch / TensorFlow)",
        ".lesson-header p": "بناء شبكات عصبية متكاملة للتعامل مع البيانات الضخمة والمعقدة.",
        ".content-section:nth-of-type(1) h2": "بناء الشبكات العصبية",
        ".content-section:nth-of-type(1) p": "تعد مكتبات PyTorch و TensorFlow الأدوات الأساسية التي تستخدمها الشركات الكبرى مثل Google و Meta لبناء نماذج الذكاء الاصطناعي التوليدي والشبكات العصبية المتطورة.",
        ".challenge-card:nth-of-type(1) h3": "التحدي 1: صياغة طبقة عصبية",
        ".challenge-card:nth-of-type(1) p": "اكتب البنية الأساسية لتعريف طبقة مدخلات وطبقة مخرجات عصبية بسيطة باستخدام مكتبة PyTorch."
      },
      "pages/practice-arena.html": {
        ".page-content h1": "ساحة التدريب بالذكاء الاصطناعي",
        ".page-content p": "اكتب الكود، اختبره مباشرة، واطلب مراجعة من المدرب الذكي.",
        "#btn-run": "تشغيل الكود",
        "#btn-submit": "ارسال الحل",
        "#btn-ai-review": "مراجعة الذكاء الاصطناعي",
        "#btn-reset": { "title": "إعادة تعيين الكود" },
        "#btn-copy": { "title": "نسخ الكود" },
        "#btn-hint": "طلب تلميحة",
        "#tab-console-btn": "منصة التشغيل (Console)",
        "#tab-tests-btn": "حالات الاختبار (Test Cases)",
        "#tab-ai-btn": "المدرب الذكي (AI Coach)",
        "#label-topic": "الموضوع البرمجي:",
        "#label-difficulty": "مستوى الصعوبة:",
        "#difficulty-easy": "سهل",
        "#difficulty-medium": "متوسط",
        "#difficulty-hard": "صعب",
        "#btn-generate": "توليد التحدي الذكي",
        "#btn-key-settings": "إعدادات مفتاح API",
        "#modal-key-title": "إعداد مفتاح Gemini API",
        "#modal-key-save": "حفظ المفتاح",
        "#modal-key-close": "إغلاق",
        "#modal-key-desc": "أدخل مفتاح Gemini API الخاص بك لتفعيل توليد التحديات اللانهائي ومراجعة الكود بالذكاء الاصطناعي. يُحفظ المفتاح محلياً في متصفحك فقط.",
        "#engine-status-text": "تهيئة محرك بايثون..."
      }
    }
  }
};

// Helper function to identify target page index for translations
function getPageKey() {
    const path = window.location.pathname;
    if (path.endsWith('/') || path.endsWith('/index.html') || !path.includes('.html')) {
        return 'index.html';
    }
    // Extract the pages/... relative path
    const match = path.match(/pages\/.+/);
    if (match) {
        return match[0];
    }
    return 'index.html';
}

// Translate logic runner
function applyTranslations(lang) {
    if (lang !== 'ar') return;
    const langData = translations[lang];
    if (!langData) return;

    // 1. Common translations (Sidebar/Navbar/Headers)
    if (langData.common) {
        for (const [selector, value] of Object.entries(langData.common)) {
            translateSelector(selector, value);
        }
    }

    // 2. Dynamic adjustments based on subdirectory (Translates Back buttons)
    if (window.location.pathname.includes('/ai/')) {
        translateSelector(".lesson-header a", "العودة إلى مسار الذكاء الاصطناعي");
    } else if (window.location.pathname.includes('/python/')) {
        translateSelector(".lesson-header a", "العودة إلى مسار بايثون");
    }

    // 3. Page-specific translations
    const pageKey = getPageKey();
    const decodedPageKey = decodeURIComponent(pageKey);
    const pageTranslations = langData.pages[pageKey] || langData.pages[decodedPageKey];
    
    if (pageTranslations) {
        for (const [selector, value] of Object.entries(pageTranslations)) {
            translateSelector(selector, value);
        }
    }
}

function translateSelector(selector, value) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
        if (typeof value === 'object') {
            for (const [attr, text] of Object.entries(value)) {
                element.setAttribute(attr, text);
            }
        } else {
            const icon = element.querySelector('i');
            if (icon) {
                element.innerHTML = '';
                element.appendChild(icon);
                element.appendChild(document.createTextNode(' ' + value));
            } else {
                element.textContent = value;
            }
        }
    });
}

// 3. Main Initialization on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    const htmlElement = document.documentElement;
    
    // Theme Toggling Setup
    const themeToggleBtn = document.getElementById('theme-toggle');
    const savedTheme = getSavedTheme();
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', newTheme);
            setSavedTheme(newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
    }

    // Dynamic Language Toggle Button Injection
    if (themeToggleBtn) {
        const langToggleBtn = document.createElement('button');
        langToggleBtn.className = 'btn-icon';
        langToggleBtn.id = 'lang-toggle';
        langToggleBtn.title = 'Switch Language / تغيير اللغة';
        langToggleBtn.style.marginRight = '0.5rem';
        langToggleBtn.style.marginLeft = '0.5rem';
        langToggleBtn.innerHTML = '<i class="fa-solid fa-language"></i>';
        
        // Insert language toggle next to theme toggle
        themeToggleBtn.parentNode.insertBefore(langToggleBtn, themeToggleBtn);
        
        langToggleBtn.addEventListener('click', () => {
            const currentLang = getSavedLanguage();
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setSavedLanguage(newLang);
            window.location.reload();
        });
    }

    // Apply translations if language is Arabic
    if (savedLang === 'ar') {
        applyTranslations('ar');
    }

    // Sidebar Toggle for Mobile
    const menuToggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    if (menuToggleBtn && sidebar) {
        menuToggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                if (!sidebar.contains(e.target) && !menuToggleBtn.contains(e.target) && sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                }
            }
        });
    }
});
