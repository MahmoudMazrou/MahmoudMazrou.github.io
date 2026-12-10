/*
 * All site content lives here. Edit text freely; layout is in index.html / style.css.
 * Fields marked TODO(mahmoud) are placeholders: empty values are simply hidden on the page.
 */
window.SITE_DATA = {
  // Facts shared by both languages
  common: {
    name: "Mahmoud Mazrou",
    years: "7",
    startYear: "2019",
    email: "mahmoudmazrou96@gmail.com",
    github: "https://github.com/MahmoudMazrou",
    githubUser: "MahmoudMazrou",
    linkedin: "https://www.linkedin.com/in/mahmoud-said-mazrou-9a5a081b9/",
    openSourcePackage: "dicom_tags",
    featuredRepos: ["dicom_tags"], // only these GitHub repos are listed on the site
  },

  en: {
    meta: { title: "Mahmoud Mazrou | Senior Flutter Developer" },
    ui: {
      skip: "Skip to content",
      langBtn: "عربي",
      langLabel: "Switch language to Arabic",
      themeLabel: "Toggle light / dark theme",
      menuLabel: "Main navigation",
      footer: "Built by hand. No frameworks, no trackers.",
      backHome: "Back to home",
      notFoundTitle: "Page not found",
      notFoundText: "The page you are looking for does not exist or has moved.",
    },
    nav: [
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "open-source", label: "Open source" },
      { id: "writing", label: "Writing" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      greeting: "Hi, I'm",
      title: "Senior Flutter Developer",
      valueProp:
        "I build fast, reliable mobile apps for real-time products, from the Dart layer down to native Kotlin and Swift.",
      experience: "{years}+ years building production mobile apps", // shown only when years is set
      ctaContact: "Contact me",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      avatarAlt: "Portrait of Mahmoud Mazrou",
    },
    about: {
      heading: "About",
      paragraphs: [
        "I'm a Flutter developer focused on consumer apps people use every day: healthcare, e-commerce, food, fitness and on-demand services, where reliability matters more than novelty. I care about clean architecture, smooth performance and shipping features that hold up in production.",
        "When Flutter alone is not enough I go native: platform channels, Kotlin and Swift code, background services and push notifications. I work remotely from Gaza, Palestine, and enjoy owning a feature from first idea to store release.",
      ],
      facts: {
        experience: "Experience",
        experienceValue: "{years}+ years",
        since: "Building mobile apps since",
        role: "Current role",
        education: "Education",
        location: "Location",
        locationValue: "Gaza, Palestine",
      },
      currentRole: "",
      education: "Computer Engineering, Islamic University of Gaza",
    },
    skills: {
      heading: "What I do",
      intro: "A focused toolkit, from UI to native code to store release.",
      groups: [
        { title: "Flutter & Dart", items: ["Flutter", "Dart", "Custom UI & animations", "Responsive layouts", "RTL & localization", "Testing"] },
        { title: "State management", items: ["GetX", "Provider", "Bloc"] },
        { title: "Native", items: ["Kotlin", "Swift", "Platform channels", "Background services"] },
        { title: "Backend & cloud", items: ["Firebase", "REST / Dio", "Pusher / realtime", "FCM push notifications"] },
        { title: "Specialties",  items: ["Real-time maps & live tracking", "Video calling (WebRTC)", "Medical imaging (DICOM) parsing", "Offline-first"] },
        { title: "Delivery", items: ["CI builds", "App Store & Google Play releases", "Flavors (staging / production)"] },
      ],
    },
    openSource: {
      heading: "Open source",
      intro: "Packages and experiments I share publicly.",
      comingSoon: "New on pub.dev",
      comingSoonDefault: "dicom_tags",
      comingSoonText: "Pure-Dart DICOM metadata reader for mobile, web and server. dart pub add dicom_tags",
      reposHeading: "On GitHub",
      seeGithub: "See all on GitHub",
      updated: "Updated",
    },
    writing: {
      heading: "Writing",
      intro: "Articles on Flutter, native integration and shipping apps.",
      read: "Read on LinkedIn",
      // TODO(mahmoud): add articles, e.g. { title: "...", url: "https://www.linkedin.com/pulse/...", date: "2026-01-15", summary: "..." }
      items: [],
    },
    contact: {
      heading: "Contact",
      text: "Have a project, a role or just a question about Flutter? I'd love to hear from you.",
      email: "Email me",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "Gaza, Palestine · Open to remote work",
    },
  },

  ar: {
    meta: { title: "محمود مزروع | مطوّر Flutter خبير" },
    ui: {
      skip: "انتقل إلى المحتوى",
      langBtn: "EN",
      langLabel: "تغيير اللغة إلى الإنجليزية",
      themeLabel: "تبديل المظهر الفاتح / الداكن",
      menuLabel: "التنقل الرئيسي",
      footer: "مبني يدويًا. بدون أطر عمل وبدون متتبّعات.",
      backHome: "العودة إلى الرئيسية",
      notFoundTitle: "الصفحة غير موجودة",
      notFoundText: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    },
    nav: [
      { id: "about", label: "نبذة" },
      { id: "skills", label: "المهارات" },
      { id: "open-source", label: "المصدر المفتوح" },
      { id: "writing", label: "الكتابة" },
      { id: "contact", label: "تواصل" },
    ],
    hero: {
      greeting: "مرحبًا، أنا",
      title: "مطوّر Flutter خبير",
      valueProp:
        "أبني تطبيقات موبايل سريعة وموثوقة للمنتجات اللحظية، من طبقة Dart وحتى كود Kotlin وSwift الأصلي.",
      experience: "أكثر من {years} سنوات في بناء تطبيقات Flutter للإنتاج",
      ctaContact: "تواصل معي",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      avatarAlt: "صورة محمود مزروع",
    },
    about: {
      heading: "نبذة",
      paragraphs: [
        "أنا مطوّر Flutter أركّز على التطبيقات التي يستخدمها الناس كل يوم: الصحة والتسوق الإلكتروني والطعام واللياقة والخدمات عند الطلب، حيث الموثوقية أهم من الجِدّة. يهمّني التصميم المعماري النظيف والأداء السلس وتسليم ميزات تصمد في الإنتاج.",
        "حين لا يكفي Flutter وحده أنتقل إلى الكود الأصلي: قنوات المنصة وKotlin وSwift والخدمات الخلفية والإشعارات. أعمل عن بُعد من غزة، فلسطين، وأحب تولّي الميزة من الفكرة الأولى حتى النشر على المتجر.",
      ],
      facts: {
        experience: "الخبرة",
        experienceValue: "أكثر من {years} سنوات",
        since: "أبني تطبيقات الموبايل منذ",
        role: "الوظيفة الحالية",
        education: "التعليم",
        location: "الموقع",
        locationValue: "غزة، فلسطين",
      },
      currentRole: "",
      education: "هندسة الحاسوب، الجامعة الإسلامية بغزة",
    },
    skills: {
      heading: "ماذا أفعل",
      intro: "أدوات مركّزة، من الواجهة إلى الكود الأصلي إلى النشر على المتاجر.",
      groups: [
        { title: "Flutter و Dart", items: ["Flutter", "Dart", "واجهات مخصصة ورسوم متحركة", "تصميم متجاوب", "RTL والتعريب", "الاختبارات"] },
        { title: "إدارة الحالة", items: ["GetX", "Provider", "Bloc"] },
        { title: "الكود الأصلي", items: ["Kotlin", "Swift", "قنوات المنصة", "الخدمات الخلفية"] },
        { title: "الخلفية والسحابة", items: ["Firebase", "REST / Dio", "Pusher / الوقت الحقيقي", "إشعارات FCM"] },
        { title: "التخصصات",  items: ["الخرائط والتتبع اللحظي", "مكالمات الفيديو (WebRTC)", "تحليل الصور الطبية (DICOM)", "العمل دون اتصال أولًا"] },
        { title: "التسليم", items: ["بناء CI", "النشر على App Store وGoogle Play", "الـ Flavors (تجريبي / إنتاج)"] },
      ],
    },
    openSource: {
      heading: "المصدر المفتوح",
      intro: "حزم وتجارب أشاركها علنًا.",
      comingSoon: "جديد على pub.dev",
      comingSoonDefault: "dicom_tags",
      comingSoonText: "قارئ بيانات DICOM الوصفية بلغة Dart الخالصة، يعمل على الموبايل والويب والسيرفر.",
      reposHeading: "على GitHub",
      seeGithub: "عرض الكل على GitHub",
      updated: "آخر تحديث",
    },
    writing: {
      heading: "الكتابة",
      intro: "مقالات عن Flutter والتكامل مع الكود الأصلي ونشر التطبيقات.",
      read: "اقرأ على LinkedIn",
      items: [],
    },
    contact: {
      heading: "تواصل",
      text: "لديك مشروع أو وظيفة أو سؤال عن Flutter؟ يسعدني أن أسمع منك.",
      email: "راسلني",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "غزة، فلسطين · متاح للعمل عن بُعد",
    },
  },
};
