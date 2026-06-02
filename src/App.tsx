import { useState, useEffect, useRef } from "react";
import canvasConfetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, Check, Download, GraduationCap, Info, Layout, Mail, 
  MapPin, Phone, Plus, RefreshCw, Sparkles, Trash2, User,
  CheckCircle, Eye, X, Send, Share2, Copy, FileText,
  ArrowLeft, ArrowRight, Briefcase, Calendar, Languages
} from "lucide-react";
import { ResumeData, LanguageCode, ResumeTheme, SpacingPreset } from "./types";


// Density Spacing presets
const densityPresets: Record<string, SpacingPreset> = {
  compact: {
    avatarSize: "w-24 h-24 sm:w-28 sm:h-28",
    paddingClass: "p-4 sm:p-5",
    paddingLeftCol: "p-4",
    paddingRightCol: "p-4",
    spacingClass: "space-y-3.5",
    itemSpacing: "space-y-2"
  },
  standard: {
    avatarSize: "w-32 h-32 sm:w-36 sm:h-36",
    paddingClass: "p-6 sm:p-8",
    paddingLeftCol: "p-5 sm:p-6",
    paddingRightCol: "p-6 sm:p-7",
    spacingClass: "space-y-6",
    itemSpacing: "space-y-4"
  },
  spacious: {
    avatarSize: "w-36 h-36 sm:w-44 sm:h-44",
    paddingClass: "p-8 sm:p-10",
    paddingLeftCol: "p-7 sm:p-8",
    paddingRightCol: "p-8 sm:p-10",
    spacingClass: "space-y-8",
    itemSpacing: "space-y-6"
  }
};

// Preset professional avatars
const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200", // Young Male Portrait
  "https://i.ibb.co/qY0jsCRj/ef52091f-6eb6-4606-9575-42229e60fa8b.png", // Premium Uzbek Frontend Dev Portrait (Temur Aliyev default image)
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200", // Male Technical Lead
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200"  // Young Professional Engineer
];

// Complete Multilingual Locale Dictionaries
const locales = {
  uz: {
    title: "Resyume AI",
    tagline: "Mukammal va professional rezyumeni bir zumda yarating",
    personal: "Shaxsiy Ma'lumotlar",
    fullName: "To'liq ism-sharif",
    jobTitle: "Soha / Lavozim",
    photo: "Profil rasmi",
    age: "Yosh / Tug'ilgan yil",
    educationLevel: "Ma'lumot darajasi",
    military: "Harbiy xizmat",
    driverLicense: "Haydovchilik guvohnomasi",
    monthlySalary: "Kutilayotgan maosh",
    telegram: "Telegram Username",
    email: "Email pochta",
    phone: "Telefon raqami",
    address: "Yashash manzili",
    summary: "O'zingiz haqingizda (Summary)",
    education: "Ta'lim ma'lumotlari",
    workExperience: "Ish tajribasi",
    skills: "Asosiy ko'nikmalar",
    computerSkills: "IT ko'nikmalar",
    certifications: "Sertifikatlar",
    languages: "Chet tillari",
    current: "Hozirgacha",
    add: "Qo'shish",
    delete: "O'chirish",
    presets: "Namunaviy kadr",
    reset: "Tozalash",
    download: "Chop etish / PDF",
    theme: "Mavzu andozasi",
    density: "Matn zichligi",
    compact: "Zich",
    standard: "O'rtacha",
    spacious: "Keng",
    degree: "Mutaxassislik darajasi",
    school: "O'quv maskani / Universitet",
    startYear: "Boshlangan yili",
    gradYear: "Tugallangan yili",
    position: "Lavozim",
    company: "Tashkilot nomi",
    startDate: "Boshlangan vaqti",
    endDate: "Tugagan vaqti",
    description: "Batafsil ma'lumot",
    languageName: "Til nomi",
    level: "Bilish darajasi",
    levelNative: "Ona tili",
    levelFluent: "Erkin suhbatlasha oladi",
    levelIntermediate: "O'rta daraja",
    levelBeginner: "Boshlang'ich",
    generatedBy: "Resyume AI orqali shakllantirildi",
    certification: "Sertifikat",
    skillsPlaceholder: "Ko'nikmani yozing va enter bosing",
    certPlaceholder: "Sertifikat yoki bilimni yozing",
    personalDetailsTitle: "Shaxsiy Ma'lumotlar",
    previewInstruction: "A4 formatdagi rezyume maketi. PDF tugmasi orqali yuklab oling.",
    aboutMe: "O'ZIM HAQIMDA",
    softSkills: "Yumshoq ko'nikmalar",
    projects: "Loyihalar",
    achievements: "Yutuqlar",
    contactInfo: "Aloqa ma'lumotlari",
    references: "Tavsiyanomalar",
    pdfBannerTitle: "A4 PDF • Vektor sifat • Jonli xarita",
    paymentTitle: "Resume PDF yuklab olish uchun 5,000 so'm to'lov qiling",
    paymentAmount: "To'lov summasi",
    paymentInstructions: "To'lov ko'rsatmalari",
    paymentStep1: "1. Uzcard kartasiga 5,000 so'm to'lov qiling:",
    paymentStep2: "2. To'lov tasdiqlangan chek yoki screenshot faylini yuklang:",
    paymentStep3: "3. Tasdiqlash uchun ismingiz va telefon raqamingizni kiriting:",
    cardCopied: "Karta raqami nusxalandi!",
    copyCard: "Karta raqamini nusxalash",
    uploadScreenshot: "To'lov chekini (screenshot) yuklash",
    dragDropText: "Screenshot faylini sudrab kelib tashlang yoki tanlash uchun bosing",
    submitPayment: "To'lovni tasdiqlash uchun yuborish",
    paymentPending: "To'lov tekshirilmoqda (odatda 5-15 daqiqa davom etadi). Iltimos kuting...",
    paymentRejected: "To'lov tasdiqlanmadi. Qaytadan urinib ko'ring yoki yangi chek yuklang.",
    paymentApproved: "To'lov muvaffaqiyatli tasdiqlandi! Rezyumeni bemalol yuklab olishingiz mumkin.",
    enterFullName: "Ism va familiyangiz",
    enterPhone: "Telefon raqamingiz",
    payToDownload: "Yuklab olish uchun to'lov",
    adminTitle: "Admin Panel",
    adminLoginTitle: "Admin Tizimiga Kirish",
    passwordLabel: "Parol (Parol: admin)",
    loginBtn: "Kirish",
    invalidPassword: "Muvaffaqiyatsiz kirish! Parol noto'g'ri.",
    allPayments: "Barcha to'lovlar",
    pendingStatus: "Kutilmoqda",
    approvedStatus: "Tasdiqlangan",
    rejectedStatus: "Rad etilgan",
    approveBtn: "Tasdiqlash",
    rejectBtn: "Rad etish",
    searchPlaceholder: "Foydalanuvchi ismi yoki telefoni bo'yicha qidirish...",
    noPayments: "Hozircha hech qanday to'lov so'rovi mavjud emas.",
    backToEditor: "Muharrirga qaytish"
  },
  ru: {
    title: "Резюме AI",
    tagline: "Создайте идеальное профессиональное резюме за пару кликов",
    personal: "Личные данные",
    fullName: "Полное имя",
    jobTitle: "Профессия / Должность",
    photo: "Фото профиля",
    age: "Возраст / Год рождения",
    educationLevel: "Уровень образования",
    military: "Военная служба",
    driverLicense: "Водительские права",
    monthlySalary: "Ожидаемая зарплата",
    telegram: "Telegram Username",
    email: "Электронная почта",
    phone: "Номер телефона",
    address: "Адрес проживания",
    summary: "О себе",
    education: "Образование",
    workExperience: "Опыт работы",
    skills: "Ключевые навыки",
    computerSkills: "IT-навыки",
    certifications: "Сертификаты",
    languages: "Владение языками",
    current: "По настоящее время",
    add: "Добавить",
    delete: "Удалить",
    presets: "Заполнить шаблон",
    reset: "Очистить всё",
    download: "Печать / PDF",
    theme: "Шаблон оформления",
    density: "Плотность текста",
    compact: "Компактный",
    standard: "Обычный",
    spacious: "Просторный",
    degree: "Степень / Специальность",
    school: "Учебное заведение",
    startYear: "Год начала",
    gradYear: "Год окончания",
    position: "Должность",
    company: "Организация / Компания",
    startDate: "Дата начала",
    endDate: "Дата окончания",
    description: "Обязанности и достижения",
    languageName: "Язык",
    level: "Уровень владения",
    levelNative: "Родной язык",
    levelFluent: "Свободно (C1/C2)",
    levelIntermediate: "Средний (B1/B2)",
    levelBeginner: "Базовый (A1/A2)",
    generatedBy: "Сгенерировано в Резюме AI",
    certification: "Сертификаты",
    skillsPlaceholder: "Введите навык и нажмите enter",
    certPlaceholder: "Название сертификата",
    personalDetailsTitle: "ЛИЧНЫЕ ДАННЫЕ",
    previewInstruction: "Макет А4 для печати. Скачайте в формате PDF одной кнопкой.",
    aboutMe: "О СЕБЕ",
    softSkills: "Гибкие навыки (Soft Skills)",
    projects: "Проекты",
    achievements: "Достижения",
    contactInfo: "Контактная информация",
    references: "Рекомендации",
    pdfBannerTitle: "A4 PDF • Векторное качество • Живая карта",
    paymentTitle: "Для скачивания резюме в формате PDF оплатите 5 000 сум",
    paymentAmount: "Сумма оплаты",
    paymentInstructions: "Инструкция по оплате",
    paymentStep1: "1. Переведите 5 000 сум на карту Uzcard:",
    paymentStep2: "2. Загрузите снимок экрана (скриншот) или чек транзакции:",
    paymentStep3: "3. Введите ваше имя и телефон для подтверждения:",
    cardCopied: "Номер карты скопирован!",
    copyCard: "Копировать номер карты",
    uploadScreenshot: "Загрузить скриншот / чек оплаты",
    dragDropText: "Перетащите скриншот сюда или кликните для выбора",
    submitPayment: "Отправить платеж на подтверждение",
    paymentPending: "Платеж проверяется (обычно это занимает 5-15 минут). Пожалуйста, подождите...",
    paymentRejected: "Платеж не подтвержден. Пожалуйста, попробуйте еще раз.",
    paymentApproved: "Платеж успешно подтвержден! Теперь вы можете скачать файл.",
    enterFullName: "Имя и фамилия",
    enterPhone: "Номер телефона",
    payToDownload: "Оплатить для скачивания",
    adminTitle: "Панель администратора",
    adminLoginTitle: "Вход для администратора",
    passwordLabel: "Пароль (Пароль: admin)",
    loginBtn: "Войти",
    invalidPassword: "Неверный пароль! Попробуйте еще раз.",
    allPayments: "Все платежи",
    pendingStatus: "Ожидает",
    approvedStatus: "Одобрено",
    rejectedStatus: "Отклонено",
    approveBtn: "Одобрить",
    rejectBtn: "Отклонить",
    searchPlaceholder: "Поиск по имени или телефону...",
    noPayments: "Запросов на оплату пока нет.",
    backToEditor: "Вернуться в редактор"
  },
  en: {
    title: "Resume AI",
    tagline: "Build a polished, highly professional resume in moments",
    personal: "Personal Particulars",
    fullName: "Full Name",
    jobTitle: "Profession / Target Job",
    photo: "Profile Picture",
    age: "Age / Birth Year",
    educationLevel: "Education Level",
    military: "Military Status",
    driverLicense: "Driver's License",
    monthlySalary: "Expected Salary",
    telegram: "Telegram Username",
    email: "Email Address",
    phone: "Phone Number",
    address: "Base Address",
    summary: "Professional Summary",
    education: "Education",
    workExperience: "Work Experience",
    skills: "Core Competencies",
    computerSkills: "IT Skills",
    certifications: "Certifications",
    languages: "Languages",
    current: "Present",
    add: "Add Entry",
    delete: "Delete",
    presets: "Load Template",
    reset: "Clear Profile",
    download: "Print / Save PDF",
    theme: "Layout Theme",
    density: "Content Spacing",
    compact: "Compact",
    standard: "Standard",
    spacious: "Spacious",
    degree: "Degree / Specialization",
    school: "Academic Institution",
    startYear: "Start Year",
    gradYear: "End Year",
    position: "Position / Title",
    company: "Employer / Company",
    startDate: "Start Date",
    endDate: "End Date",
    description: "Duties & Key Contributions",
    languageName: "Language",
    level: "Fluency Level",
    levelNative: "Native Speaker",
    levelFluent: "Conversational / Fluent",
    levelIntermediate: "Intermediate",
    levelBeginner: "Beginner",
    generatedBy: "Formatted via Resume AI",
    certification: "Certification",
    skillsPlaceholder: "Type skill and press enter",
    certPlaceholder: "E.g. AWS Solutions Architect",
    personalDetailsTitle: "PERSONAL DETAILS",
    previewInstruction: "A4 print layout. Click 'Print / Save PDF' to download your resume.",
    aboutMe: "ABOUT ME",
    softSkills: "Soft Skills",
    projects: "Projects",
    achievements: "Achievements",
    contactInfo: "Contact Information",
    references: "References",
    pdfBannerTitle: "A4 PDF • Vector quality • Live map",
    paymentTitle: "Pay 5,000 so'm to download your Resume PDF",
    paymentAmount: "Payment Amount",
    paymentInstructions: "Payment Instructions",
    paymentStep1: "1. Transfer 5,000 so'm to the following Uzcard number:",
    paymentStep2: "2. Upload the payment receipt / screenshot below:",
    paymentStep3: "3. Complete your contact details for verification:",
    cardCopied: "Card number copied to clipboard!",
    copyCard: "Copy Card Number",
    uploadScreenshot: "Upload Payment Screenshot",
    dragDropText: "Drag & drop screenshot here or click to browse",
    submitPayment: "Submit Payment for Verification",
    paymentPending: "Payment verification pending (usually takes 5-15 minutes). Please wait...",
    paymentRejected: "Payment verification failed. Please check the receipt and try again.",
    paymentApproved: "Payment approved successfully! You can download your PDF now.",
    enterFullName: "Your full name",
    enterPhone: "Your phone number",
    payToDownload: "Pay to Download",
    adminTitle: "Admin Panel",
    adminLoginTitle: "Admin Login Portal",
    passwordLabel: "Password (Key: admin)",
    loginBtn: "Login",
    invalidPassword: "Invalid password! Please try again.",
    allPayments: "All Payments",
    pendingStatus: "Pending",
    approvedStatus: "Approved",
    rejectedStatus: "Rejected",
    approveBtn: "Approve",
    rejectBtn: "Reject",
    searchPlaceholder: "Search by user name or phone number...",
    noPayments: "No payment transactions logged yet.",
    backToEditor: "Back to Editor"
  }
};

// Curated multilingual default profile datasets
const presetsByLang: Record<LanguageCode, ResumeData> = {
  uz: {
    personalDetails: {
      fullName: "Temur Aliyev",
      jobTitle: "Senior Frontend Developer (Software Engineer)",
      photo: AVATAR_PRESETS[1],
      age: "26 yosh / 2000",
      educationLevel: "Oliy (Bakalavr - Computer Science)",
      military: "Safarbarlik chaqiruvi zahirasi",
      driverLicense: "B toifasi",
      monthlySalary: "$2,500 / Kelishuv asosida",
      telegram: "@aliyev_frontend",
      email: "temur.aliyev@devtech.uz",
      phone: "+998 90 123 45 67",
      address: "Toshkent shahri, Mirobod tumani",
      summary: "Zamonaviy, tezkor va yuqori darajada optimallashgan veb-ilovalarni yaratish bo‘yicha 5+ yillik tajribaga ega bo‘lgan Senior Frontend muhandisi. React, Next.js, TypeScript va zamonaviy UI/UX yechimlar yo‘nalishida chuqur bilim va ko‘nikmalarga ega. Ilovalar ishlash unumdorligini 40% ga yaxshilash, mukammal dizayn tizimlarini joriy qilish va jamoada yetakchilik qilish hisobiga biznes samaradorligiga sezilarli hissa qo‘shgan."
    },
    workExperience: [
      {
        id: "w-1",
        position: "Senior Frontend Engineer",
        company: "Payme (Tashkent Office)",
        startDate: "2022",
        endDate: "Hozirgi kunda",
        current: true,
        description: "- React va Next.js ekotizimida noldan boshlab yangi mikrofrontend arxitekturali to‘lov ilovasini ishlab chiqish.\n- Veb-sahifalarning dastlabki yuklanish tezligini (LCP) 2.5 soniyadan kamroq vaqtga tushirish hisobiga konversiyani 15% ga oshirish.\n- Junior va Middle dasturchilar uchun mentorlik qilish va kod sifatini yaxshilash bo'yicha Code Review jarayonlarini joriy etish."
      },
      {
        id: "w-2",
        position: "Software Engineer (Frontend)",
        company: "Uzum Technologies",
        startDate: "2020",
        endDate: "2022",
        current: false,
        description: "- Katta foydalanuvchilar oqimiga ega bo‘lgan elektron tijorat platformasi (e-commerce) interfeysini va boshqaruv panellarini noldan yaratish.\n- Redux Toolkit va React Query vositasida holat va ma'lumotlar keshlanishini optimallashtirish, server yuklamasini kamaytirish."
      }
    ],
    education: [
      {
        id: "e-1",
        degree: "Kompyuter muhandisligi (Bakalavr)",
        school: "Toshkent shahridagi Amity Universiteti",
        fieldOfStudy: "Dasturiy Injenering (Software Engineering)",
        startYear: "2016",
        gradYear: "2020",
        description: "Ilg'or veb-texnologiyalar va sun'iy intellekt integratsiyasi yo'nalishidagi eng yaxshi bitiruv ishi mukofoti."
      }
    ],
    skills: [
      "Muammolarni yechish",
      "Jamoada ishlash",
      "Kommunikativlik",
      "Moslashuvchanlik",
      "Mas'uliyatlilik",
      "Vaqtni to'g'ri rejalashtirish",
      "Kritik fikrlash"
    ],
    computerSkills: [
      "React", "Next.js", "TypeScript", "JavaScript", 
      "Tailwind CSS", "Redux Toolkit", "React Query", 
      "REST API & GraphQL", "Web Performance Optimization", "Git & GitHub", "Figma Design & UI/UX"
    ],
    certifications: [
      "Meta Front-End Developer Professional Certificate",
      "Legacy Front-End Web Development Cert",
      "AWS Certified Cloud Practitioner"
    ],
    languages: [
      { id: "l-1", language: "O'zbek tili", level: "native" },
      { id: "l-2", language: "Ingliz tili (IELTS 7.5)", level: "fluent" },
      { id: "l-3", language: "Rus tili", level: "intermediate" }
    ]
  },
  en: {
    personalDetails: {
      fullName: "Temur Aliyev",
      jobTitle: "Senior Frontend Developer (Software Engineer)",
      photo: AVATAR_PRESETS[1],
      age: "26 years old / 2000",
      educationLevel: "Higher (Bachelor of Computer Science)",
      military: "Mobilized Reserve",
      driverLicense: "Category B",
      monthlySalary: "$2,500 / Negotiable",
      telegram: "@aliyev_frontend",
      email: "temur.aliyev@devtech.uz",
      phone: "+998 90 123 45 67",
      address: "Toshkent, Mirobod Rayon",
      summary: "Senior Frontend Engineer with 5+ years of experience in building modern, fast, and highly optimized web applications. Proficient in React, Next.js, TypeScript, and modern UI/UX solutions. Contribute significantly to business growth by improving web performance by 40%, implementing robust design systems, and providing technical leadership."
    },
    workExperience: [
      {
        id: "w-1",
        position: "Senior Frontend Engineer",
        company: "Payme (Tashkent Office)",
        startDate: "2022",
        endDate: "Present",
        current: true,
        description: "- Developing a greenfield payment application using modern micro-frontend architecture in the React and Next.js ecosystem.\n- Enhancing initial load speed (LCP) to less than 2.5s, resulting in a 15% increase in user conversion rates.\n- Mentoring junior and mid-level developers while establishing rigorous code review practices to elevate team quality."
      },
      {
        id: "w-2",
        position: "Software Engineer (Frontend)",
        company: "Uzum Technologies",
        startDate: "2020",
        endDate: "2022",
        current: false,
        description: "- Built user interfaces and administration dashboards from scratch for a high-traffic e-commerce platform.\n- Optimized data caching and state management using Redux Toolkit and React Query, successfully reducing server loads."
      }
    ],
    education: [
      {
        id: "e-1",
        degree: "Computer Science and Engineering (Bachelor)",
        school: "Amity University in Tashkent",
        fieldOfStudy: "Software Engineering",
        startYear: "2016",
        gradYear: "2020",
        description: "Awarded Best Graduation Project on advanced web technologies and artificial intelligence integration."
      }
    ],
    skills: [
      "Problem Solving",
      "Teamwork",
      "Communication",
      "Adaptability",
      "Responsibility",
      "Time Management",
      "Critical Thinking"
    ],
    computerSkills: [
      "React", "Next.js", "TypeScript", "JavaScript", 
      "Tailwind CSS", "Redux Toolkit", "React Query", 
      "REST API & GraphQL", "Web Performance Optimization", "Git & GitHub", "Figma Design & UI/UX"
    ],
    certifications: [
      "Meta Front-End Developer Professional Certificate",
      "Legacy Front-End Web Development Cert",
      "AWS Certified Cloud Practitioner"
    ],
    languages: [
      { id: "l-1", language: "Uzbek", level: "native" },
      { id: "l-2", language: "English (IELTS 7.5)", level: "fluent" },
      { id: "l-3", language: "Russian", level: "intermediate" }
    ]
  },
  ru: {
    personalDetails: {
      fullName: "Темур Алиев",
      jobTitle: "Ведущий фронтенд-разработчик (Senior Frontend Developer)",
      photo: AVATAR_PRESETS[1],
      age: "26 лет / 2000",
      educationLevel: "Высшее (Бакалавр - Компьютерные науки)",
      military: "Мобилизационный призывной резерв",
      driverLicense: "Категория B",
      monthlySalary: "$2,500 / По договоренности",
      telegram: "@aliyev_frontend",
      email: "temur.aliyev@devtech.uz",
      phone: "+998 90 123 45 67",
      address: "Ташкент, Мирабадский район",
      summary: "Ведущий фронтенд-разработчик с более чем 5-летним опытом создания современных, быстрых и масштабируемых веб-приложений. Глубокие знания React, Next.js, TypeScript и современных стандартов UI/UX. Внес значительный вклад в развитие бизнеса за счет улучшения производительности сайтов на 40%, успешного проектирования дизайн-систем и технического лидерства в командах."
    },
    workExperience: [
      {
        id: "w-1",
        position: "Senior Frontend Engineer",
        company: "Payme (Tashkent Office)",
        startDate: "2022",
        endDate: "По настоящее время",
        current: true,
        description: "- Разработка нового платежного решения с нуля с использованием микрофронтенд-архитектуры в экосистеме React/Next.js.\n- Оптимизация скорости начальной загрузки (LCP) менее чем за 2.5 секунды, что повысило конверсию на 15%.\n- Наставничество джуниор- и мидл-разработчиков, внедрение строгих практик проверки кода (Code Review)."
      },
      {
        id: "w-2",
        position: "Software Engineer (Frontend)",
        company: "Uzum Technologies",
        startDate: "2020",
        endDate: "2022",
        current: false,
        description: "- Проектирование веб-интерфейсов и панелей управления с нуля для высоконагруженной платформы электронной коммерции.\n- Оптимизация кэширования данных и состояния приложения с помощью Redux Toolkit и React Query, снизившая нагрузку на серверы."
      }
    ],
    education: [
      {
        id: "e-1",
        degree: "Компьютерная инженерия (Бакалавр)",
        school: "Университет Амити в Ташкенте",
        fieldOfStudy: "Программная инженерия (Software Engineering)",
        startYear: "2016",
        gradYear: "2020",
        description: "Награда за лучший выпускной проект в сфере современных веб-технологий и интеграции искусственного интеллекта."
      }
    ],
    skills: [
      "Решение проблем",
      "Командная работа",
      "Коммуникабельность",
      "Гибкость (Adaptability)",
      "Ответственность",
      "Тайм-менеджмент",
      "Критическое мнение"
    ],
    computerSkills: [
      "React", "Next.js", "TypeScript", "JavaScript", 
      "Tailwind CSS", "Redux Toolkit", "React Query", 
      "REST API & GraphQL", "Web Performance Optimization", "Git & GitHub", "Figma Design & UI/UX"
    ],
    certifications: [
      "Meta Front-End Developer Professional Certificate",
      "Legacy Front-End Web Development Cert",
      "AWS Certified Cloud Practitioner"
    ],
    languages: [
      { id: "l-1", language: "Узбекский язык", level: "native" },
      { id: "l-2", language: "Английский (IELTS 7.5)", level: "fluent" },
      { id: "l-3", language: "Русский язык", level: "intermediate" }
    ]
  }
};

// Initial empty template for resume data structure
const initialDefaultData: ResumeData = {
  personalDetails: {
    fullName: "",
    jobTitle: "",
    photo: "",
    age: "",
    educationLevel: "",
    military: "",
    driverLicense: "",
    monthlySalary: "",
    telegram: "",
    email: "",
    phone: "",
    address: "",
    summary: ""
  },
  workExperience: [],
  education: [],
  skills: [],
  computerSkills: [],
  certifications: [],
  languages: []
};

export default function App() {
  const [lang, setLang] = useState<LanguageCode>("uz");
  const [theme, setTheme] = useState<ResumeTheme>("modern");
  const [density, setDensity] = useState<string>("standard");
  const [zoom, setZoom] = useState<number>(100);
  
  const [photoFit, setPhotoFit] = useState<"cover" | "contain">(() => {
    return (localStorage.getItem("resume_photo_fit") as "cover" | "contain") || "contain";
  });
  const [resumeData, setResumeData] = useState<ResumeData>(initialDefaultData);
  const [activeTab, setActiveTab] = useState<string>("language");
  const [mobileMode, setMobileMode] = useState<"edit" | "preview">("edit");

  const STEP_ORDER = [
    "language",
    "template",
    "personal",
    "summary",
    "experience",
    "education",
    "skills",
    "certifications",
    "languages",
    "review",
    "download"
  ];
  const currentIndex = STEP_ORDER.indexOf(activeTab);
  const prevTab = currentIndex > 0 ? STEP_ORDER[currentIndex - 1] : null;
  const nextTab = currentIndex < STEP_ORDER.length - 1 ? STEP_ORDER[currentIndex + 1] : null;

  // Responsive Scale-To-Fit state and refs for mobile Telegram App
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(800);
  const [canvasHeight, setCanvasHeight] = useState<number>(1123);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect && entry.contentRect.width > 50) {
          setContainerWidth(entry.contentRect.width);
        }
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [mobileMode]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect && entry.contentRect.height > 50) {
          setCanvasHeight(entry.contentRect.height);
        }
      }
    });
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [theme, density, resumeData, mobileMode]); // Re-observe/update metrics when styling changes

  // State elements for inputs addition
  const [newSkill, setNewSkill] = useState("");
  const [newITSkill, setNewITSkill] = useState("");
  const [newCert, setNewCert] = useState("");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfGenerationStep, setPdfGenerationStep] = useState(1);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [tempPdfId, setTempPdfId] = useState<string | null>(null);
  const [sentToTelegram, setSentToTelegram] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [pdfDebugLog, setPdfDebugLog] = useState<string[]>([]);
  const [generatedPdfBlob, setGeneratedPdfBlob] = useState<Blob | null>(null);
  const [shareNotification, setShareNotification] = useState<string | null>(null);
  const [activeFields, setActiveFields] = useState<string[]>(["military", "driverLicense", "monthlySalary"]);


  // Telegram WebApp full-screen expansion & general viewport management
  useEffect(() => {
    try {
      const tg = (window as any).Telegram?.WebApp;
      if (tg) {
        tg.ready();
        tg.expand();
        
        // Let Telegram handle smooth closing/back actions and prevent accidental drops
        if (tg.enableClosingConfirmation) {
          tg.enableClosingConfirmation();
        }
        
        // Color headers dynamically to matching theme standard values
        if (tg.setHeaderColor) {
          tg.setHeaderColor("#1e293b"); // Nice sleek header matching dark themes
        }
        
        if (tg.setBackgroundColor) {
          tg.setBackgroundColor("#f8fafc");
        }
      }
    } catch (e) {
      console.error("Telegram App configuration failed", e);
    }
  }, []);

  // Payments and admin panel have been completely removed.
  // The app now allows direct, free, and unlimited PDF generation instantly.
  const [zoomImage, setZoomImage] = useState<string | null>(null);



  const t = locales[lang];
  const d = densityPresets[density];

  const stepsMetadata = [
    { 
      key: "language", 
      label: lang === "uz" ? "Tilni tanlang" : lang === "ru" ? "Выбор языка" : "Select Language", 
      shortLabel: lang === "uz" ? "Til" : lang === "ru" ? "Язык" : "Language", 
      icon: Languages, 
      required: true 
    },
    { 
      key: "template", 
      label: lang === "uz" ? "Dizaynni tanlang" : lang === "ru" ? "Выбор дизайна" : "Choose Design", 
      shortLabel: lang === "uz" ? "Dizayn" : lang === "ru" ? "Шаблон" : "Design", 
      icon: Layout, 
      required: true 
    },
    { 
      key: "personal", 
      label: t.personal, 
      shortLabel: lang === "uz" ? "Shaxsiy" : lang === "ru" ? "Личные" : "Personal", 
      icon: User, 
      required: true 
    },
    { 
      key: "summary", 
      label: lang === "uz" ? "Men haqimda" : lang === "ru" ? "Обо мне" : "About Me", 
      shortLabel: lang === "uz" ? "Sarlavha" : lang === "ru" ? "Инфо" : "About", 
      icon: Info, 
      required: false 
    },
    { 
      key: "experience", 
      label: t.workExperience, 
      shortLabel: lang === "uz" ? "Tajriba" : lang === "ru" ? "Опыт" : "Experience", 
      icon: Briefcase, 
      required: false 
    },
    { 
      key: "education", 
      label: t.education, 
      shortLabel: lang === "uz" ? "Ta'lim" : lang === "ru" ? "Учеба" : "Education", 
      icon: GraduationCap, 
      required: true 
    },
    { 
      key: "skills", 
      label: t.skills, 
      shortLabel: lang === "uz" ? "Ko'nikma" : lang === "ru" ? "Навыки" : "Skills", 
      icon: Award, 
      required: false 
    },
    { 
      key: "certifications", 
      label: lang === "uz" ? "Sertifikat va Kurslar" : lang === "ru" ? "Сертификаты и курсы" : "Certificates & Courses", 
      shortLabel: lang === "uz" ? "Sertifikat" : lang === "ru" ? "Курсы" : "Certs", 
      icon: CheckCircle, 
      required: false 
    },
    { 
      key: "languages", 
      label: t.languages, 
      shortLabel: lang === "uz" ? "Tillar" : lang === "ru" ? "Языки" : "Languages", 
      icon: Languages, 
      required: false 
    },
    { 
      key: "review", 
      label: lang === "uz" ? "Ko'rib chiqish" : lang === "ru" ? "Обзор резюме" : "Review CV", 
      shortLabel: lang === "uz" ? "Ko'rish" : lang === "ru" ? "Обзор" : "Review", 
      icon: Eye, 
      required: true 
    },
    { 
      key: "download", 
      label: lang === "uz" ? "Yuklab olish" : lang === "ru" ? "Скачать PDF" : "Download PDF", 
      shortLabel: lang === "uz" ? "Yuklash" : lang === "ru" ? "Скачать" : "Download", 
      icon: Download, 
      required: true 
    }
  ];

  const techSkillsList = lang === "uz" ? [
    "JavaScript / TypeScript", "React / Next.js", "Python / Django", "HTML5 & CSS3 / Tailwind",
    "DevOps (Docker, CI/CD)", "REST API / Node.js", "SQL & NoSQL Datastore", "Git & Team Collaboration", "Figma Design & UI/UX"
  ] : lang === "ru" ? [
    "JavaScript / TypeScript", "React / Next.js", "Python / Django", "HTML5 & CSS3 / Tailwind",
    "DevOps (Docker, CI/CD)", "REST API / Node.js", "Базы данных SQL", "Git & Team Collaboration", "Дизайн в Figma / UI/UX"
  ] : [
    "JavaScript / TypeScript", "React / Next.js", "Python / Django", "HTML5 & CSS3 / Tailwind",
    "DevOps (Docker, CI/CD)", "REST API / Node.js", "SQL & Databases", "Git & Team Collaboration", "Figma Design & UI/UX"
  ];

  const softSkillsList = lang === "uz" ? [
    "Jamoada ishlash", "Muammolarni hal qilish", "Kommunikativlik", "Moslashuvchanlik",
    "Mas'uliyatlilik", "Vaqtni to'g'ri rejalashtirish", "Kritik fikrlash", "Leadership"
  ] : lang === "ru" ? [
    "Командная работа", "Решение проблем", "Коммуникабельность", "Гибкость (Adaptability)",
    "Ответственность", "Тайм-менеджмент", "Критическое мышление", "Лидерство / Leadership"
  ] : [
    "Teamwork", "Problem Solving", "Communication", "Adaptability",
    "Responsibility", "Time Management", "Critical Thinking", "Leadership"
  ];

  // Helper functions for localized items
  const getLocalizedLanguageLevel = (lvl: string, lCode: LanguageCode) => {
    const loc = locales[lCode];
    if (lvl === "native") return loc.levelNative;
    if (lvl === "fluent") return loc.levelFluent;
    if (lvl === "intermediate") return loc.levelIntermediate;
    return loc.levelBeginner;
  };

  const getNormalizedLanguageLevel = (lvl: string): string => {
    return lvl;
  };

  // Pre-configured image handle
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setResumeData(prev => ({
            ...prev,
            personalDetails: {
              ...prev.personalDetails,
              photo: uploadEvent.target!.result as string
            }
          }));
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const selectAvatarPreset = (url: string) => {
    setResumeData(prev => ({
      ...prev,
      personalDetails: { ...prev.personalDetails, photo: url }
    }));
  };

  const handleLanguageChange = (newLang: LanguageCode) => {
    setLang(newLang);
  };

  // Reset/Preset commands
  const handleLoadPreset = () => {
    setResumeData(presetsByLang[lang]);
    setActiveFields(["military", "driverLicense", "monthlySalary"]);
    canvasConfetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 }
    });
  };

  const handleClearAll = () => {
    setResumeData({
      personalDetails: {
        fullName: "", jobTitle: "", photo: "", age: "", educationLevel: "",
        military: "", driverLicense: "", monthlySalary: "", telegram: "",
        email: "", phone: "", address: "", summary: ""
      },
      workExperience: [],
      education: [],
      skills: [],
      computerSkills: [],
      certifications: [],
      languages: []
    });
    setActiveFields([]);
  };

  const handlePrint = async () => {
    if (isGeneratingPdf) return;
    setPdfBlobUrl(null);
    setTempPdfId(null);
    setSentToTelegram(false);
    setPdfError(null);
    setPdfDebugLog([]);
    setIsGeneratingPdf(true);
    setPdfGenerationStep(1); // Set Step 1: Formatting and preparing layout
    
    const logs: string[] = [];
    const log = (msg: string) => {
      const entry = `[${new Date().toTimeString().split(' ')[0]}] ${msg}`;
      logs.push(entry);
      setPdfDebugLog([...logs]);
      console.log("[PDF_GEN_LOG]", msg);
    };

    log("1-bosqich boshlandi: Rezyume hujjati tayyorlanmoqda...");
    log(`Qurilma ma'lumoti: ${navigator.userAgent}`);
    log(`Ekran o'lchami: ${window.innerWidth}x${window.innerHeight} (pixelRatio: ${window.devicePixelRatio || 1})`);
    
    // Give React some time to apply the state updates (removing outer borders, rounded corners, shadows)
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      setPdfGenerationStep(2); // Set Step 2: high-density image rendering
      log("2-bosqich boshlandi: Yuqori sifatli tasvir yaratilmoqda...");
      const element = document.getElementById("resume-preview-canvas");
      if (!element) {
        throw new Error("Rezyume sahifasi elementi (resume-preview-canvas) topilmadi.");
      }

      log("jspdf va html2canvas-pro kutubxonalari yuklanmoqda...");
      // Dynamically import jspdf and html2canvas-pro
      const html2canvasImport = await import("html2canvas-pro");
      const html2canvas = html2canvasImport.default || html2canvasImport;
      const { jsPDF } = await import("jspdf");
      log("Kutubxonalar muvaffaqiyatli yuklandi.");

      // Temporarily set styling to force standard A4 layout dimensions and remove UI boundaries
      const originalWidth = element.style.width;
      const originalMaxWidth = element.style.maxWidth;
      const originalMinHeight = element.style.minHeight;
      const originalBorder = element.style.border;
      const originalBoxShadow = element.style.boxShadow;
      const originalBorderRadius = element.style.borderRadius;

      // Also reset parent layout transforms so html2canvas renders perfectly at 1:1 scale
      const printWrapper = document.getElementById("resume-print-wrapper");
      const originalTransform = printWrapper ? printWrapper.style.transform : "";

      log("A4 format o'lchamlari vaqtinchalik o'rnatilmoqda (kenglik 794px)...");
      // Fix width to standard A4 desktop width (794px is equivalent to A4 width at 96 DPI).
      // Let height grow with content (minHeight: auto) so short resumes are not
      // padded with blank space and tall ones are not clipped.
      element.style.width = "794px";
      element.style.maxWidth = "794px";
      element.style.minHeight = "auto";
      element.style.border = "none";
      element.style.boxShadow = "none";
      element.style.borderRadius = "0px";

      if (printWrapper) {
        printWrapper.style.transform = "none";
      }

      // Wait for the browser to fully reflow at the new fixed A4 dimensions.
      // A double rAF guarantees layout + paint have flushed before we measure.
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(null)))
      );
      await new Promise((resolve) => setTimeout(resolve, 250));

      // Measure the REAL rendered size after reflow. This is the dimension we
      // capture and the dimension we use to compute the PDF aspect ratio.
      const captureWidth = element.offsetWidth || 794;
      const captureHeight = Math.max(
        element.scrollHeight,
        element.offsetHeight,
        1123
      );
      log(`Haqiqiy o'lchamlar o'lchandi: ${captureWidth}px x ${captureHeight}px`);

      if (captureHeight < 50 || captureWidth < 50) {
        throw new Error(
          `Rezyume o'lchamlari noto'g'ri (${captureWidth}x${captureHeight}). Sahifa hali tayyor emas.`
        );
      }

      // Choose a mobile-optimized or desktop pixelRatio to protect Canvas memory limit on mobile devices
      const selectedPixelRatio = window.innerWidth < 768 ? 1.5 : 2.0;
      log(`Tasvirlash o'lchami (scale/pixelRatio): ${selectedPixelRatio}x`);

      log("HTML kodi tasvirga (Canvas) o'tkazilmoqda...");
      let imgData = "";
      let renderedCanvasWidth = captureWidth;
      let renderedCanvasHeight = captureHeight;
      try {
        const canvas = await (html2canvas as any)(element, {
          scale: selectedPixelRatio,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          scrollX: 0,
          scrollY: -window.scrollY,
          width: captureWidth,
          height: captureHeight,
          windowWidth: captureWidth,
          windowHeight: captureHeight,
        });

        // Guard against an empty/zero-dimension canvas, the classic blank-PDF cause.
        if (!canvas || !canvas.width || !canvas.height) {
          throw new Error(
            "html2canvas bo'sh tasvir qaytardi (canvas o'lchami nol)."
          );
        }
        renderedCanvasWidth = canvas.width;
        renderedCanvasHeight = canvas.height;
        log(
          `Canvas yaratildi: ${canvas.width}px x ${canvas.height}px. PNG formatiga o'tkazilmoqda...`
        );

        // PNG keeps text crisp and avoids JPEG compression artifacts on a resume.
        imgData = canvas.toDataURL("image/png");
        if (!imgData || imgData.length < 5000) {
          throw new Error(
            "Yaratilgan tasvir bo'sh yoki juda kichik (imgData yetarli emas)."
          );
        }
        log(`PNG tasvir tayyorlandi. Hajmi: ${Math.round(imgData.length / 1024)} KB.`);
      } catch (renderingError: any) {
        log(`Rendering jarayonida xatolik: ${renderingError?.message || renderingError}`);
        throw renderingError;
      } finally {
        log("Asl sahifa o'lchamlari qayta tiklanmoqda...");
        // Restore original container and parent styling immediately to prevent layout glitching
        element.style.width = originalWidth;
        element.style.maxWidth = originalMaxWidth;
        element.style.minHeight = originalMinHeight;
        element.style.border = originalBorder;
        element.style.boxShadow = originalBoxShadow;
        element.style.borderRadius = originalBorderRadius;
        if (printWrapper) {
          printWrapper.style.transform = originalTransform;
        }
      }

      setPdfGenerationStep(3); // Set Step 3: Vector PDF creation
      log("3-bosqich boshlandi: Vector PDF fayli yig'ilmoqda...");
      await new Promise((resolve) => setTimeout(resolve, 100)); // Repaint tick

      // Create a perfectly proportioned standard A4 PDF document
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      log(`A4 PDF varog'ining o'lchamlari: ${pdfWidth}pt x ${pdfHeight}pt`);

      // Scale the captured image to the A4 WIDTH and preserve its true aspect
      // ratio. Distorting/stretching to full A4 height (the previous behaviour)
      // is what produced blank or garbled pages.
      const imgRatio = renderedCanvasHeight / renderedCanvasWidth;
      const renderWidth = pdfWidth;
      const renderHeight = pdfWidth * imgRatio;
      log(`Tasvir A4 enига moslashtirildi: ${renderWidth.toFixed(1)}pt x ${renderHeight.toFixed(1)}pt`);

      if (renderHeight <= pdfHeight + 1) {
        // Fits on a single page — place it at the top, no stretching.
        pdf.addImage(imgData, "PNG", 0, 0, renderWidth, renderHeight, undefined, "FAST");
        log("Tasvir PDF hujjat ichiga kiritildi (1 sahifa).");
      } else {
        // Taller than one A4 page — slice across multiple pages by shifting the
        // image up each page so nothing is clipped or squashed.
        let heightLeft = renderHeight;
        let position = 0;
        pdf.addImage(imgData, "PNG", 0, position, renderWidth, renderHeight, undefined, "FAST");
        heightLeft -= pdfHeight;
        while (heightLeft > 0) {
          position -= pdfHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, renderWidth, renderHeight, undefined, "FAST");
          heightLeft -= pdfHeight;
        }
        log(`Tasvir PDF hujjat ichiga kiritildi (${Math.ceil(renderHeight / pdfHeight)} sahifa).`);
      }

      const rawName = resumeData.personalDetails.fullName?.trim();
      const finalFileName = `${rawName ? rawName.replace(/[^a-zA-Z0-9]/g, "_") : "rezyume"}_ai.pdf`;

      log("Fayl serverga vaqtinchalik yuklab olish hamda WebView cheklovlarini aylanib o'tish uchun keshlanmoqda...");
      // Cache a copy of the PDF on the server to allow bulletproof mobile webview download bypass
      const pdfDataUri = pdf.output("datauristring");
      try {
        const cacheRes = await fetch("/api/save-temp-pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            pdf: pdfDataUri,
            fileName: finalFileName,
          }),
        });
        if (cacheRes.ok) {
          const cacheData = await cacheRes.json() as any;
          if (cacheData.ok && cacheData.id) {
            setTempPdfId(cacheData.id);
            log(`Fayl keshlandi! ID: ${cacheData.id}`);
          } else {
            log("Fayl keshlash javob xabari muvaffaqiyatsiz bo'ldi.");
          }
        } else {
          log(`Fayl keshlashda muvaffaqiyatsiz fetch. Status: ${cacheRes.status}`);
        }
      } catch (cacheErr: any) {
        log(`Vaqtinchalik keshga yuklashda xatolik: ${cacheErr?.message || cacheErr}`);
      }

      // Create local blob URL for mobile manual downloads as a fail-safe fallback
      try {
        log("Mahalliy Blob URL yuklanish manzili yaratilmoqda...");
        const blob = pdf.output("blob");
        if (blob && blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setPdfBlobUrl(url);
          setGeneratedPdfBlob(blob);
          log(`Mahalliy Blob URL tayyorlandi: ${url.substring(0, 30)}... (Hajmi: ${Math.round(blob.size / 1024)} KB, MIME: ${blob.type})`);
        } else {
          log("Xatolik: Yaratilgan PDF blob bo'sh.");
        }
      } catch (blobErr: any) {
        log(`Mahalliy Blob URL hozirlashda xatolik: ${blobErr?.message || blobErr}`);
      }

      // If user is accessing from within a Telegram WebApp, deliver directly to their active bot chat!
      const tg = (window as any).Telegram?.WebApp;
      const chatId = tg?.initDataUnsafe?.user?.id;
      if (chatId) {
        log(`Telegram Mini App topildi. Foydalanuvchi ID: ${chatId}. Telegram chatga yuborilmoqda...`);
        try {
          const tgDeliveryRes = await fetch("/api/send-pdf", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              pdf: pdfDataUri,
              chatId: chatId,
              fileName: finalFileName,
            }),
          });
          if (tgDeliveryRes.ok) {
            setSentToTelegram(true);
            log("PDF rezyume faylingiz Telegram bot chatiga muvaffaqiyatli yuborildi!");
          } else {
            const errTxt = await tgDeliveryRes.text();
            log(`Telegram botga yuborishda api xatosi: ${errTxt}`);
          }
        } catch (tgErr: any) {
          log(`Telegram bot chatiga yuborishda xatolik: ${tgErr?.message || tgErr}`);
        }
      }

      // Fallback: Trigger standard web browser automatic file downloading
      try {
        log("Avtomatik yuklab olish buyrug'i (pdf.save) chaqirilmoqda...");
        pdf.save(finalFileName);
        log("Avtomatik yuklab olish buyrug'i yuborildi.");
      } catch (saveErr: any) {
        log(`Avtomatik yuklab olishda muammo (mobil WebView'larda odatiy hol): ${saveErr?.message || saveErr}`);
      }

      setPdfGenerationStep(4); // Set Step 4: Download ready!
      log("Professional rezyume tayyor boldi! Muvaffaqiyatli yakunlandi.");
      
      // Trigger sweet celebration confetti!
      canvasConfetti({
        particleCount: 150,
        spread: 85,
        origin: { y: 0.6 }
      });

      // Pause to let the success animation/confetti be appreciated
      await new Promise((resolve) => setTimeout(resolve, chatId ? 3500 : 2000));

    } catch (err: any) {
      const errMsg = err?.message || String(err);
      console.error("PDF generation failed:", err);
      log(`Generatsiya muvaffaqiyatsiz bo'ldi: ${errMsg}`);
      setPdfError(errMsg);
    }
  };

  const handleNativeShare = async () => {
    try {
      if (!generatedPdfBlob) {
        setShareNotification(lang === "uz" ? "Kutib turing, PDF yuklanmoqda..." : "Пожалуйста, подождите, PDF загружается...");
        return;
      }
      const rawName = resumeData.personalDetails.fullName?.trim();
      const finalFileName = `${rawName ? rawName.replace(/[^a-zA-Z0-9]/g, "_") : "rezyume"}_ai.pdf`;
      
      const file = new File([generatedPdfBlob], finalFileName, { type: "application/pdf" });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: finalFileName,
          text: lang === "uz" ? "Mening professional rezyume faylim" : "Моё профессиональное резюме",
        });
        setShareNotification(lang === "uz" ? "Muvaffaqiyatli ulashildi! 📲" : "Успешно отправлено! 📲");
      } else {
        const shareUrl = tempPdfId 
          ? `${window.location.origin}/api/download-temp-pdf/${tempPdfId}` 
          : window.location.href;
        await navigator.share({
          title: finalFileName,
          text: lang === "uz" ? "Mening professional rezyume faylim" : "Моё профессиональное резюме",
          url: shareUrl,
        });
        setShareNotification(lang === "uz" ? "Havola tizim orqali ulashildi! 📲" : "Ссылка отправлена! 📲");
      }
    } catch (err: any) {
      console.warn("Native share failed, copying clipboard link instead:", err);
      handleCopyLink();
    } finally {
      setTimeout(() => setShareNotification(null), 3500);
    }
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = tempPdfId 
        ? `${window.location.origin}/api/download-temp-pdf/${tempPdfId}` 
        : window.location.href;
      
      await navigator.clipboard.writeText(shareUrl);
      setShareNotification(
        lang === "uz" ? "Yuklab olish havolasi nusxalandi! 📋" : 
        lang === "ru" ? "Ссылка на скачивание скопирована! 📋" : 
        "Download link copied! 📋"
      );
    } catch (clipboardErr: any) {
      console.error("Clipboard copy failed:", clipboardErr);
      setShareNotification(
        lang === "uz" ? "Nusxalash muvaffaqiyatsiz bo'ldi ❌" : 
        lang === "ru" ? "Ошибка копирования ❌" : 
        "Copy failed ❌"
      );
    } finally {
      setTimeout(() => setShareNotification(null), 3500);
    }
  };

  // Add sub-lists helpers
  const appendSkill = () => {
    if (newSkill.trim() && !resumeData.skills.includes(newSkill.trim())) {
      setResumeData(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill("");
    }
  };

  const appendComputerSkill = () => {
    if (newITSkill.trim() && !resumeData.computerSkills.includes(newITSkill.trim())) {
      setResumeData(prev => ({ ...prev, computerSkills: [...prev.computerSkills, newITSkill.trim()] }));
      setNewITSkill("");
    }
  };

  const appendCert = () => {
    if (newCert.trim() && !resumeData.certifications.includes(newCert.trim())) {
      setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, newCert.trim()] }));
      setNewCert("");
    }
  };

  const appendWork = () => {
    const id = "w-" + Date.now();
    const newJob = {
      id,
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      current: false,
      description: ""
    };
    setResumeData(prev => ({ ...prev, workExperience: [...prev.workExperience, newJob] }));
  };

  const appendEdu = () => {
    const id = "e-" + Date.now();
    const newAcademic = {
      id,
      degree: "",
      school: "",
      fieldOfStudy: "",
      startYear: "",
      gradYear: "",
      description: ""
    };
    setResumeData(prev => ({ ...prev, education: [...prev.education, newAcademic] }));
  };

  const appendLanguage = () => {
    const id = "l-" + Date.now();
    const newLang = { id, language: "", level: "intermediate" };
    setResumeData(prev => ({ ...prev, languages: [...prev.languages, newLang] }));
  };

  // Update specific array items
  const editWork = (id: string, field: string, value: any) => {
    setResumeData(prev => ({
      ...prev,
      workExperience: prev.workExperience.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const editEdu = (id: string, field: string, value: any) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  const editLanguage = (id: string, field: string, value: any) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    }));
  };

  // Delete helpers
  const removeSkill = (sk: string) => {
    setResumeData(prev => ({ ...prev, skills: prev.skills.filter(i => i !== sk) }));
  };

  const removeComputerSkill = (sk: string) => {
    setResumeData(prev => ({ ...prev, computerSkills: prev.computerSkills.filter(i => i !== sk) }));
  };

  const removeCert = (c: string) => {
    setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter(i => i !== c) }));
  };

  const removeWork = (id: string) => {
    setResumeData(prev => ({ ...prev, workExperience: prev.workExperience.filter(i => i.id !== id) }));
  };

  const removeEdu = (id: string) => {
    setResumeData(prev => ({ ...prev, education: prev.education.filter(i => i.id !== id) }));
  };

  const removeLanguage = (id: string) => {
    setResumeData(prev => ({ ...prev, languages: prev.languages.filter(i => i.id !== id) }));
  };

  // Calculate responsive scale factor for the A4 live resume preview
  const paddingAmount = containerWidth < 400 ? 12 : containerWidth < 640 ? 24 : 48;
  const availableSpace = containerWidth - paddingAmount;
  const responsiveScale = Math.min(zoom / 100, Math.max(0.35, availableSpace / 794));
  return (
      <div className="min-h-screen w-full bg-slate-50 flex flex-col justify-start relative font-sans overflow-x-hidden">
      
      {/* Top Professional Header Bar (No Printing) */}
      <header id="designer-controller-header" className="no-print bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-3.5 py-2.5 sm:px-6 flex flex-row justify-between items-center h-14 sm:h-16 gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-sky-600 text-white p-1.5 sm:p-2 rounded-xl shadow-xs">
            <Layout className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h1 className="text-sm sm:text-lg font-black tracking-tight text-slate-900 flex items-center gap-1.5">
              <span>{t.title}</span>
              <span className="hidden sm:inline-block bg-sky-50 text-sky-700 text-[9px] px-1.5 py-0.5 rounded font-bold">V2.0</span>
            </h1>
            <p className="hidden sm:block text-[10px] text-slate-400 font-bold uppercase tracking-widest">{lang === "uz" ? "Tezkor Rezyume Yaratuvchi" : lang === "ru" ? "Онлайн конструктор резюме" : "AI CV Builder"}</p>
          </div>
        </div>

        {/* Global Toolbar Controls - Compact single-row list */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick presets & clear buttons - visible on larger screens, hidden on mobile header since they are neatly in the wizard flow */}
          <button 
            id="btn-load-preset"
            onClick={handleLoadPreset} 
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black text-sky-700 bg-sky-50 border border-sky-100 hover:bg-sky-100 transition-all rounded-lg cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.presets}</span>
          </button>



          {/* Save & Print to PDF - Desktop Version always visible */}
          <button 
            id="btn-print-resume"
            onClick={handlePrint}
            disabled={isGeneratingPdf}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-black text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 transition-all rounded-lg shadow-sm cursor-pointer border-0 active:scale-98"
          >
            {isGeneratingPdf ? (
              <RefreshCw className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-spin" />
            ) : (
              <Download className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            )}
            <span className="hidden xs:inline">{isGeneratingPdf ? (lang === "uz" ? "Yuklanmoqda..." : lang === "ru" ? "Загрузка..." : "Generating...") : t.download}</span>
          </button>
        </div>
      </header>

      {/* Main Work Area Container (Optimized for full viewport width on Desktop / Telegram Desktop) */}
      <div id="resume-builder-app-container" className="flex-1 w-full max-w-7xl lg:max-w-none lg:w-[98%] xl:w-[96%] 2xl:w-[95%] mx-auto p-1.5 xs:p-3 sm:p-5 lg:p-6 lg:px-8 xl:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 xl:gap-8 lg:items-start no-print">
        
        {/* LEFT COLUMN: INTERACTIVE FORM WORKSPACE */}
        <section 
          id="resume-editor-sidebar" 
          className={`lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-sm p-4 sm:p-5 lg:p-6 xl:p-7 space-y-5 lg:space-y-6 ${
            mobileMode === "edit" ? "block" : "hidden lg:block"
          }`}
        >
          {/* Current Active Step Title Display (Onboarding-Style) */}
          {(() => {
            const currentStepMeta = stepsMetadata.find(s => s.key === activeTab) || stepsMetadata[0];
            const CurrentStepIcon = currentStepMeta.icon;
            return (
              <div id="active-step-header" className="flex items-center justify-between pb-3.5 border-b border-slate-150 mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-sky-50 text-sky-600 rounded-xl">
                    <CurrentStepIcon className="w-5 h-5 shrink-0" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-800 tracking-tight leading-tight">
                      {currentStepMeta.label}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                      {lang === "uz" ? `BOSQICH ${currentIndex + 1} / ${STEP_ORDER.length}` : lang === "ru" ? `ШАГ ${currentIndex + 1} / ${STEP_ORDER.length}` : `STEP ${currentIndex + 1} / ${STEP_ORDER.length}`}
                    </p>
                  </div>
                </div>
                <div>
                  {currentStepMeta.required ? (
                    <span className="text-[9px] font-black uppercase tracking-wider px-2 py-1 bg-amber-50 text-amber-600 rounded-full border border-amber-100">
                      {lang === "uz" ? "Majburiy" : lang === "ru" ? "Обязательно" : "Required"}
                    </span>
                  ) : (
                    <span className="text-[9px] font-black uppercase tracking-wider px-2 py-1 bg-slate-50 text-slate-500 rounded-full border border-slate-100">
                      {lang === "uz" ? "Ixtiyoriy" : lang === "ru" ? "Необязательно" : "Optional"}
                    </span>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Form Content body dynamically selected */}
          <div id="form-tab-panel" className="space-y-4 animate-fadeIn">
            
            {/* STEP 1: LANGUAGE SELECTION SCREEN */}
            {activeTab === "language" && (
              <div className="space-y-6 text-center py-4">
                <div className="max-w-md mx-auto">
                  <h3 className="text-base font-black text-slate-800 leading-tight">
                    {lang === "uz" ? "Rezyume tilini tanlang" : lang === "ru" ? "Выберите язык резюме" : "Choose Resume Language"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-semibold">
                    {lang === "uz" ? "Siz kiritgan barcha bo'lim sarlavhalari va tizimli matnlar shu tilda shakllantiriladi." : lang === "ru" ? "Все заголовки разделов и системные тексты будут сгенерированы на выбранном языке." : "All section headings and structure texts will be formatted in the chosen language."}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto pt-2 justify-center">
                  {[
                    { code: "uz", name: "O'zbekcha (UZ)", desc: "O'zbek tilidagi mukammal shablon", flag: "🇺🇿" },
                    { code: "ru", name: "Русский (RU)", desc: "Формат резюме на русском языке", flag: "🇷🇺" },
                    { code: "en", name: "English (EN)", desc: "CV layout in English", flag: "🇬🇧" }
                  ].map((l) => {
                    const isSelected = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => handleLanguageChange(l.code as LanguageCode)}
                        className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all cursor-pointer shadow-3xs hover:-translate-y-0.5 active:scale-98 ${
                          isSelected 
                            ? "border-sky-600 bg-sky-50 text-sky-800 ring-2 ring-sky-500/25" 
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span className="text-3xl mb-2.5 filter drop-shadow-sm select-none">{l.flag}</span>
                        <span className="font-extrabold text-xs tracking-tight">{l.name}</span>
                        <span className="text-[10px] text-slate-400 font-bold mt-1 max-w-[130px] leading-tight text-center">{l.desc}</span>
                        
                        {isSelected && (
                          <span className="mt-3.5 inline-flex items-center gap-1 text-[10px] bg-sky-600 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-3xs animate-fadeIn">
                            <Check className="w-3 h-3 stroke-[3]" />
                            {lang === "uz" ? "Tanlandi" : lang === "ru" ? "Выбрано" : "Selected"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: TEMPLATE DESIGN SELECTION SCREEN */}
            {activeTab === "template" && (
              <div className="space-y-6 py-3 animate-fadeIn">
                <div className="text-center max-w-xl mx-auto space-y-1.5">
                  <h3 className="text-base font-black text-slate-800">
                    {lang === "uz" ? "Dizayn shablonini tanlang" : lang === "ru" ? "Выберите шаблон дизайна" : "Select Your Design Template"}
                  </h3>
                  <p className="text-xs text-slate-550 font-semibold leading-relaxed">
                    {lang === "uz" ? "Istalgan vaqtda keyingi qadamlarda dizayn shablonini bir marta bosish bilan o'zgartira olasiz!" : lang === "ru" ? "Вы всегда сможете сменить шаблон в один клик без потери данных!" : "Switch templates with a single click at any point in the future without losing your data!"}
                  </p>
                </div>

                {/* 4 Beautiful Grid Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1 max-w-5xl mx-auto">
                  {[
                    { 
                      key: "modern", 
                      name: lang === "uz" ? "Swiss Tech (Modern)" : lang === "ru" ? "Swiss Tech (Модерн)" : "Swiss Modern Space", 
                      desc: lang === "uz" ? "Ikki ustunli professional shablon." : lang === "ru" ? "Двухколоночный хай-тек шаблон." : "A stunning 2-column high-contrast layout.",
                      previewClass: "bg-slate-900 border-t-4 border-t-sky-500",
                      badge: lang === "uz" ? "TAVSIYA" : lang === "ru" ? "РЕКОМЕНДУЕМ" : "RECOMMENDED",
                    },
                    { 
                      key: "minimal", 
                      name: lang === "uz" ? "Minimalist Ink" : lang === "ru" ? "Минималист" : "Ink Minimalist", 
                      desc: lang === "uz" ? "Klassik dizaynni xush ko'ruvchilar uchun." : lang === "ru" ? "Элегантный одноколоночный шаблон." : "Sleek typography, single column spacing.",
                      previewClass: "bg-stone-50 border-t-4 border-t-stone-900",
                      badge: null,
                    },
                    { 
                      key: "professional", 
                      name: lang === "uz" ? "Executive Pro" : lang === "ru" ? "Профессионал" : "Executive Classic", 
                      desc: lang === "uz" ? "Korporativ rasmiy xodimlar uchun." : lang === "ru" ? "Строгий корпоративный шаблон." : "High density conservative design.",
                      previewClass: "bg-slate-50 border-t-4 border-t-[#1e3a8a]",
                      badge: null,
                    },
                    { 
                      key: "premium", 
                      name: lang === "uz" ? "Luxurious Geometric" : lang === "ru" ? "Премиум" : "Geometric Luxury", 
                      desc: lang === "uz" ? "Kreativ soha va dizaynlar uchun." : lang === "ru" ? "Яркий шаблон для дизайнеров." : "Charming gold-slate grid for marketing.",
                      previewClass: "bg-amber-950 border-t-4 border-t-amber-500",
                      badge: "PREMIUM",
                    }
                  ].map((tpl) => {
                    const isSelected = theme === tpl.key;
                    return (
                      <button
                        key={tpl.key}
                        type="button"
                        onClick={() => setTheme(tpl.key as ResumeTheme)}
                        className={`flex flex-col rounded-2xl border p-4 text-left transition-all hover:shadow-md cursor-pointer select-none active:scale-99 ${
                          isSelected 
                            ? "border-sky-600 bg-sky-50/20 ring-2 ring-sky-500/25 shadow-xs" 
                            : "border-slate-200 bg-white hover:border-slate-350"
                        }`}
                      >
                        {/* Interactive representative micro-visual */}
                        <div className={`w-full h-20 rounded-xl mb-3 flex items-center justify-center relative shadow-3xs overflow-hidden ${tpl.previewClass}`}>
                          {tpl.key === "modern" && (
                            <div className="w-full h-full flex">
                              <div className="w-1/3 bg-slate-800 h-full p-2 space-y-1">
                                <span className="block w-3 h-3 bg-slate-600 rounded-full" />
                                <span className="block w-6 h-0.5 bg-slate-600 rounded" />
                                <span className="block w-4 h-0.5 bg-slate-600 rounded" />
                              </div>
                              <div className="w-2/3 h-full p-2 space-y-1.5">
                                <span className="block w-10 h-2 bg-sky-500 rounded" />
                                <span className="block w-16 h-0.5 bg-slate-300 rounded" />
                                <span className="block w-12 h-0.5 bg-slate-300 rounded" />
                              </div>
                            </div>
                          )}

                          {tpl.key === "minimal" && (
                            <div className="w-full h-full p-2 flex flex-col justify-between items-center space-y-1 text-center">
                              <span className="block w-4 h-4 bg-slate-200 rounded-full mt-1" />
                              <span className="block w-12 h-2 bg-stone-900 rounded" />
                              <span className="block w-16 h-0.5 bg-stone-300 rounded" />
                            </div>
                          )}

                          {tpl.key === "professional" && (
                            <div className="w-full h-full p-2 flex flex-col space-y-1">
                              <div className="h-4 bg-[#1e3a8a] text-center rounded flex items-center justify-center">
                                <span className="block w-10 h-0.5 bg-white rounded" />
                              </div>
                              <div className="grid grid-cols-2 gap-1 px-1">
                                <div className="space-y-0.5"><span className="block w-5 h-0.5 bg-slate-400 rounded" /></div>
                                <div className="space-y-0.5"><span className="block w-6 h-0.5 bg-slate-400 rounded" /></div>
                              </div>
                            </div>
                          )}

                          {tpl.key === "premium" && (
                            <div className="w-full h-full flex flex-col justify-between">
                              <div className="bg-amber-600 h-4 p-1 flex justify-between items-center">
                                <span className="block w-6 h-0.5 bg-white rounded" />
                                <span className="block w-2 h-2 bg-white rounded-full" />
                              </div>
                              <div className="p-2 space-y-1">
                                <span className="block w-12 h-0.5 bg-amber-400 rounded" />
                                <span className="block w-16 h-0.5 bg-amber-200 rounded" />
                              </div>
                            </div>
                          )}

                          {tpl.badge && (
                            <span className="absolute top-1 right-1 z-15 text-[7px] font-black tracking-widest text-white bg-slate-900/80 px-1.5 py-0.5 rounded-full select-none">
                              {tpl.badge}
                            </span>
                          )}
                        </div>

                        <div className="space-y-0.5 flex-1">
                          <h4 className="font-extrabold text-xs text-slate-800 tracking-tight flex items-center gap-1">
                            <span>{tpl.name}</span>
                            {isSelected && <Check className="w-3 h-3 text-sky-600 stroke-[3.5] animate-fadeIn" />}
                          </h4>
                          <p className="text-[10px] text-slate-400 leading-normal font-medium">
                            {tpl.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Beginner Friendly option: Starter Kit (Demo Data vs Empty) */}
                <div className="max-w-xl mx-auto bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-3xs text-center mt-2 select-none">
                  <div className="flex items-center justify-center gap-1.5 text-sky-800">
                    <Sparkles className="w-4 h-4 text-sky-600 animate-pulse animate-duration-1000 shrink-0" />
                    <span className="text-[11px] font-black uppercase tracking-wider">
                      {lang === "uz" ? "REZYUMENI NAMUNA BILAN TO'LDIRISH" : lang === "ru" ? "ЗАПОЛНИТЬ ШАБЛОН ПРИМЕРОМ" : "LOAD PROFESSIONAL DEMO DATA"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold max-w-sm mx-auto">
                    {lang === "uz" ? "Yozishga vaqt sarflamaslik uchun namunaviy mutaxassis rezyumesidan boshlang va shunchaki tahrirlab o'zingiznikiga almashtiring!" : lang === "ru" ? "Заполните бланк готовым профессиональным примером. Вам останется только заменить данные на свои!" : "Start with beautiful pre-filled metrics matching your design and simply edit information in place!"}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      id="btn-onboard-load-preset"
                      onClick={() => {
                        handleLoadPreset();
                        setActiveTab("personal");
                      }}
                      className="inline-flex items-center gap-1.5 px-4.5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-lg cursor-pointer border-0 transition-all active:scale-97"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{lang === "uz" ? "Namunani yuklash" : lang === "ru" ? "Да, заполнить примером" : "Load sample data"}</span>
                    </button>
                    <button
                      type="button"
                      id="btn-onboard-clean"
                      onClick={() => {
                        handleClearAll();
                        setActiveTab("personal");
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-2 bg-white border border-slate-250 hover:bg-slate-50 text-slate-650 font-black text-xs rounded-lg cursor-pointer transition-all active:scale-97"
                    >
                      <span>{lang === "uz" ? "Toza boshlash" : lang === "ru" ? "С чистого листа" : "Start blank"}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* A. PERSONAL DETAILS TAB */}
            {activeTab === "personal" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">{t.fullName}</label>
                    <input 
                      id="input-fullName"
                      type="text" 
                      value={resumeData.personalDetails.fullName}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, fullName: e.target.value } })}
                      placeholder={lang === "uz" ? "Masalan: Temur Aliyev" : lang === "ru" ? "Например: Темур Алиев" : "E.g. Temur Aliyev"}
                      className="w-full border border-slate-250 rounded-lg p-2 text-xs focus:ring-1 focus:ring-sky-500 font-sans font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">{t.jobTitle}</label>
                    <input 
                      id="input-jobTitle"
                      type="text" 
                      value={resumeData.personalDetails.jobTitle}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, jobTitle: e.target.value } })}
                      placeholder={lang === "uz" ? "Masalan: Senior Frontend Developer" : lang === "ru" ? "Например: Старший фронтенд разработчик" : "E.g. Senior Frontend Developer"}
                      className="w-full border border-slate-250 rounded-lg p-2 text-xs focus:ring-1 focus:ring-sky-500 font-sans"
                    />
                  </div>
                </div>

                {/* Profile Photo Uploader & Presets */}
                <div className="bg-slate-55 shadow-2xs border border-slate-200 p-3 rounded-xl space-y-2">
                  <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider">{t.photo}</label>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    {resumeData.personalDetails.photo ? (
                      <div className="w-16 h-16 rounded-xl overflow-hidden relative border border-slate-300">
                        <img src={resumeData.personalDetails.photo} className="w-full h-full object-cover rounded-xl" alt="Avatar upload" crossOrigin="anonymous" />
                        <button 
                          onClick={() => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, photo: "" } })}
                          className="absolute inset-0 bg-black/60 text-white text-[9px] font-black opacity-0 hover:opacity-100 flex items-center justify-center transition-all cursor-pointer"
                        >
                          {t.delete.toUpperCase()}
                        </button>
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center bg-slate-50 text-slate-400">
                        <User className="w-6 h-6" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2 w-full">
                      <div className="flex flex-wrap items-center gap-2">
                        <input 
                          id="input-photo-upload"
                          type="file" 
                          accept="image/*" 
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                        <label 
                          htmlFor="input-photo-upload"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-100 rounded-md text-[10px] sm:text-xs font-bold leading-normal transition-all cursor-pointer shadow-3xs hover:scale-101 active:scale-98"
                        >
                          Rasm yuklash
                        </label>
                        <span className="text-[10px] sm:text-xs text-slate-400 font-semibold truncate max-w-[180px]">
                          {resumeData.personalDetails.photo ? "Rasm yuklangan" : "Rasm yuklanmagan"}
                        </span>
                      </div>
                      <div className="flex gap-1.5 items-center">
                        <span className="text-[10px] text-slate-405 font-bold">Namunalar:</span>
                        <div className="flex gap-1">
                          {AVATAR_PRESETS.map((url, index) => (
                            <button 
                              key={url}
                              id={`avatar-preset-${index}`}
                              type="button"
                              onClick={() => selectAvatarPreset(url)}
                              className="w-6 h-6 rounded-full overflow-hidden border border-slate-300 hover:scale-110 active:scale-95 transition-all"
                            >
                              <img src={url} className="w-full h-full object-cover" alt="Preset" crossOrigin="anonymous" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {resumeData.personalDetails.photo && (
                        <div className="pt-1.5 border-t border-slate-100 flex flex-col gap-1 select-none">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">
                            {lang === "uz" ? "Rasm moslanishi (Scaling)" : lang === "ru" ? "Масштаб фото" : "Photo Scaling Mode"}
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              id="photo-fit-contain-btn"
                              onClick={() => {
                                localStorage.setItem("resume_photo_fit", "contain");
                                setPhotoFit("contain");
                              }}
                              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${photoFit === "contain" ? "bg-sky-600 border-sky-600 text-white shadow-2xs" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                            >
                              {lang === "uz" ? "To'liq (Contain) - Yuz kesilmaydi" : lang === "ru" ? "Вписать (Contain)" : "Fit Whole (Contain)"}
                            </button>
                            <button
                              type="button"
                              id="photo-fit-cover-btn"
                              onClick={() => {
                                localStorage.setItem("resume_photo_fit", "cover");
                                setPhotoFit("cover");
                              }}
                              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${photoFit === "cover" ? "bg-sky-600 border-sky-600 text-white shadow-2xs" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                            >
                              {lang === "uz" ? "To'ldirish (Cover)" : lang === "ru" ? "Заполнить (Cover)" : "Crop Fill (Cover)"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.age}</label>
                    <input 
                      id="input-age"
                      type="text" 
                      value={resumeData.personalDetails.age}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, age: e.target.value } })}
                      placeholder={lang === "uz" ? "Masalan: 26 yosh / 2000" : lang === "ru" ? "Например: 26 лет / 2000" : "E.g. 26 years old / 2000"}
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.educationLevel}</label>
                    <input 
                      id="input-educationLevel"
                      type="text" 
                      value={resumeData.personalDetails.educationLevel}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, educationLevel: e.target.value } })}
                      placeholder={lang === "uz" ? "Masalan: Oliy (Bakalavr)" : lang === "ru" ? "Например: Высшее (Бакалавр)" : "E.g. Higher (Bachelor)"}
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                    />
                  </div>
                  {activeFields.includes("military") && (
                    <div className="relative group animate-fadeIn">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.military}</label>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields(activeFields.filter(f => f !== "military"));
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, military: "" } });
                          }}
                          className="text-slate-400 hover:text-red-500 text-[10px] font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          {t.delete}
                        </button>
                      </div>
                      <input 
                        id="input-military"
                        type="text" 
                        value={resumeData.personalDetails.military}
                        onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, military: e.target.value } })}
                        placeholder={lang === "uz" ? "Masalan: Safarbarlik zahirasi" : lang === "ru" ? "Например: Военнообязанный" : "E.g. Mobilized Reserve"}
                        className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                      />
                    </div>
                  )}
                  {activeFields.includes("driverLicense") && (
                    <div className="relative group animate-fadeIn">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.driverLicense}</label>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields(activeFields.filter(f => f !== "driverLicense"));
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, driverLicense: "" } });
                          }}
                          className="text-slate-400 hover:text-red-500 text-[10px] font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          {t.delete}
                        </button>
                      </div>
                      <input 
                        id="input-driverLicense"
                        type="text" 
                        value={resumeData.personalDetails.driverLicense}
                        onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, driverLicense: e.target.value } })}
                        placeholder={lang === "uz" ? "Masalan: B toifasi" : lang === "ru" ? "Например: Категория B" : "E.g. Category B"}
                        className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                      />
                    </div>
                  )}
                  {activeFields.includes("monthlySalary") && (
                    <div className="relative group animate-fadeIn">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.monthlySalary}</label>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields(activeFields.filter(f => f !== "monthlySalary"));
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, monthlySalary: "" } });
                          }}
                          className="text-slate-400 hover:text-red-500 text-[10px] font-bold transition-all flex items-center gap-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          {t.delete}
                        </button>
                      </div>
                      <input 
                        id="input-monthlySalary"
                        type="text" 
                        value={resumeData.personalDetails.monthlySalary}
                        onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, monthlySalary: e.target.value } })}
                        placeholder={lang === "uz" ? "Masalan: $2,500 / Kelishuv asosida" : lang === "ru" ? "Например: $2,500 / По договоренности" : "E.g. $2,500 / Negotiable"}
                        className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.telegram}</label>
                    <input 
                      id="input-telegram"
                      type="text" 
                      value={resumeData.personalDetails.telegram}
                      placeholder="@username"
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, telegram: e.target.value } })}
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                    />
                  </div>
                </div>

                {/* Optional Columns adder panel */}
                {(!activeFields.includes("military") || !activeFields.includes("driverLicense") || !activeFields.includes("monthlySalary")) && (
                  <div className="bg-sky-50/50 border border-sky-100 p-3 rounded-xl space-y-2">
                    <span className="text-[10px] font-black text-sky-800 uppercase tracking-widest block">
                      {lang === "uz" ? "Qo'shimcha maydon qo'shish" : lang === "ru" ? "Добавить дополнительное поле" : "Add Optional Column"}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {!activeFields.includes("military") && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields([...activeFields, "military"]);
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, military: lang === "uz" ? "Safarbarlik zahirasi" : lang === "ru" ? "Военнообязанный" : "Completed" } });
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-sky-200 text-sky-700 hover:bg-sky-100 rounded-lg text-xs font-bold transition-all shadow-3xs cursor-pointer active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {t.military}
                        </button>
                      )}
                      {!activeFields.includes("driverLicense") && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields([...activeFields, "driverLicense"]);
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, driverLicense: "B toifasi" } });
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-sky-200 text-sky-700 hover:bg-sky-100 rounded-lg text-xs font-bold transition-all shadow-3xs cursor-pointer active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {t.driverLicense}
                        </button>
                      )}
                      {!activeFields.includes("monthlySalary") && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveFields([...activeFields, "monthlySalary"]);
                            setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, monthlySalary: "$2,500 / Kelishuv asosida" } });
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-sky-200 text-sky-700 hover:bg-sky-100 rounded-lg text-xs font-bold transition-all shadow-3xs cursor-pointer active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {t.monthlySalary}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.phone}</label>
                    <input 
                      id="input-phone"
                      type="text" 
                      value={resumeData.personalDetails.phone}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, phone: e.target.value } })}
                      placeholder="+998 90 123 45 67"
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.email}</label>
                    <input 
                      id="input-email"
                      type="email" 
                      value={resumeData.personalDetails.email}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, email: e.target.value } })}
                      placeholder="temur.aliyev@devtech.uz"
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t.address}</label>
                    <input 
                      id="input-address"
                      type="text" 
                      value={resumeData.personalDetails.address}
                      onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, address: e.target.value } })}
                      placeholder={lang === "uz" ? "Masalan: Toshkent sh., Mirobod tumani" : lang === "ru" ? "Например: г. Ташкент, Мирабадский район" : "E.g. Tashkent, Mirobod region"}
                      className="w-full border border-slate-250 rounded-lg p-2 mt-1 text-xs"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* STEP 4: ABOUT ME (SUMMARY) SCREEN */}
            {activeTab === "summary" && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-sky-50/50 border border-sky-100 p-4 rounded-xl space-y-1.5 select-none">
                  <div className="flex items-center gap-2 text-sky-850 font-black text-xs">
                    <Info className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{lang === "uz" ? "MUVAFFAQIYATLI REZYUME SIRI" : lang === "ru" ? "СЕКРЕТ УСПЕШНОГО РЕЗЮМЕ" : "THE SECRET OF AN EYE-CATCHING RESUME"}</span>
                  </div>
                  <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                    {lang === "uz" ? "Zamonaviy rezyumelarning eng yuqori qismida professional sammari (o'z haqida matn) joylashadi. Quyidagi 3-4 gapdan iborat qisqa ma'lumot beruvchi misollardan birini tanlang yoki o'zingiz haqingizda kiriting." : lang === "ru" ? "В верхней части резюме размещается профессиональное саммари. Напишите 3-4 предложения о вашем опыте, сильных сторонах и планах, либо выберите один из готовых шаблонов ниже." : "A high-quality summary explains your career highlights and focus in 3-4 clear sentences. Select one of our templates below to populate immediately!"}
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-2">{t.summary}</label>
                  <textarea 
                    id="input-summary"
                    rows={5}
                    value={resumeData.personalDetails.summary}
                    onChange={(e) => setResumeData({ ...resumeData, personalDetails: { ...resumeData.personalDetails, summary: e.target.value } })}
                    placeholder={lang === "uz" ? "Soha bo'yicha tajribangiz, yutuqlaringiz va maqsadlaringiz haqida qisqacha ma'lumot..." : lang === "ru" ? "Краткий обзор ваших профессиональных навыков, опыта и основных достижений..." : "A concise summary of your professional background, milestones, and career goals..."}
                    className="w-full border border-slate-250 rounded-lg p-3 text-xs focus:ring-1 focus:ring-sky-500 font-sans font-medium leading-relaxed"
                  />
                  <div className="text-right text-[10px] text-slate-400 font-bold mt-1">
                    {lang === "uz" ? `${resumeData.personalDetails.summary?.length || 0} ta harf yozildi` : lang === "ru" ? `${resumeData.personalDetails.summary?.length || 0} символов` : `${resumeData.personalDetails.summary?.length || 0} characters`}
                  </div>
                </div>

                {/* Preformatted Click-to-Apply Suggestions */}
                <div className="space-y-2 pt-1 select-none">
                  <label className="block text-[10px] font-black text-slate-405 uppercase tracking-widest">{lang === "uz" ? "TAYYOR SAMMARI MISOLLARI" : lang === "ru" ? "ГОТОВЫЕ ШАБЛОНЫ" : "READY-MADE TEMPLATES"}</label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      {
                        title: lang === "uz" ? "Dasturchilar & IT Mutaxassislar uchun" : lang === "ru" ? "Для IT & Технических специалистов" : "For IT & Engineers",
                        text: lang === "uz" 
                          ? "O'zining zamonaviy, tezkor va mukammal loyihalarini yaratish bilan hamkorlar va mijozlar ishonchini qozongan frontend muhandisiman. Ilovalar tezkorligini yaxshilash, dizayn tizimlari joriy qilish va zamonaviy UI/UX yechimlarni amalga oshirishda boy tajribaga egaman."
                          : lang === "ru"
                          ? "Опытный специалист с глубоким пониманием процессов разработки и оптимизации. Обладаю сильными аналитическими способностями и опытом внедрения современных решений, повышающих стабильность и скорость работы продуктов на 40%."
                          : "Results-driven specialist with a proven track record. Proficient in optimizing system performance, implementing scalable architectures, and designing seamless user-centric interfaces. Highly collaborative team player."
                      },
                      {
                        title: lang === "uz" ? "Menejerlar, Savdo & Bank sohasi" : lang === "ru" ? "Для менеджеров, продаж и финансов" : "For Managers, Sales & Finance",
                        text: lang === "uz" 
                          ? "Savdo jarayonlarini samarali yo'lga qo'yish, yangi mijozlarni jalb qilish va jamoaning savdo ko'rsatkichlarini 25% dan yuqori darajada oshirish bo'yicha 3 yillik tajribaga ega menejerman. Muzokaralar va jamoani yo'naltirish bo'yicha chuqur ko'nikmaga egaman."
                          : lang === "ru"
                          ? "Профессиональный менеджер с опытом выстраивания эффективных бизнес-процессов, увеличения продаж на 25% и расширения партнерских отношений. Обладаю сильными лидерскими качествами."
                          : "Experienced coordinator with a strong background in managing campaigns, boosting sales volumes by 25%, and cultivating long-term client relationships. Skilled in negotiation and business development."
                      },
                      {
                        title: lang === "uz" ? "Yosh mutaxassislar / Ishni endi boshlovchi" : lang === "ru" ? "Для начинающих специалистов" : "For Juniors / Starter CV",
                        text: lang === "uz" 
                          ? "Yangi texnologiyalar va bilimlarni o'zlashtirishga tayyor, intizomli va mehnatsevar mutaxassis. Universitetdagi jamoaviy va amaliy loyihalarda faol qatnashib, amaliy tahliliy bilimga ega bo'lganman. Katta jamoalarda o'z faoliyatimni boshlashga tayyorman."
                          : lang === "ru"
                          ? "Инициативный начинающий специалист с высоким уровнем обучаемости и самодисциплины. Активно участвовал в академических кейсах, умею эффективно работать с информацией и быстро перенимать опыт."
                          : "Highly motivated and fast-learning individual eager to contribute to collaborative environments. Possesses excellent communication skills, structured problem-solving abilities, and a strong work ethic."
                      }
                    ].map((sug, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setResumeData(prev => ({
                            ...prev,
                            personalDetails: { ...prev.personalDetails, summary: sug.text }
                          }));
                        }}
                        className="text-left p-3 rounded-xl border border-slate-200 bg-white hover:border-sky-500 hover:bg-sky-50/5 transition-all cursor-pointer group active:scale-99"
                      >
                        <div className="flex justify-between items-center text-[10px] font-black text-slate-750 tracking-tight mb-1">
                          <span>{sug.title}</span>
                          <span className="text-sky-600 font-extrabold group-hover:underline">{lang === "uz" ? "Biriktirish" : lang === "ru" ? "Применить" : "Apply"} &rarr;</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium leading-normal line-clamp-2 max-w-full">
                          {sug.text}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* B. WORK EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-slate-500" />
                    <span>{t.workExperience}</span>
                  </h4>
                  <button 
                    id="btn-add-work"
                    onClick={appendWork}
                    className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-sky-600 hover:bg-sky-500 transition-all text-white px-2.5 py-1 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {t.add}
                  </button>
                </div>

                {resumeData.workExperience.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">No entries added</p>
                ) : (
                  <div className="space-y-4">
                    {resumeData.workExperience.map((job) => (
                      <div key={job.id} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-3 relative">
                        <button 
                          onClick={() => removeWork(job.id)}
                          className="absolute right-3 top-3 text-slate-400 hover:text-red-500 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t.position}</label>
                            <input 
                              id={`input-job-position-${job.id}`}
                              type="text"
                              value={job.position}
                              onChange={(e) => editWork(job.id, "position", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t.company}</label>
                            <input 
                              id={`input-job-company-${job.id}`}
                              type="text"
                              value={job.company}
                              onChange={(e) => editWork(job.id, "company", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t.startDate}</label>
                            <input 
                              id={`input-job-start-${job.id}`}
                              type="text"
                              value={job.startDate}
                              placeholder="2019"
                              onChange={(e) => editWork(job.id, "startDate", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t.endDate}</label>
                            <input 
                              id={`input-job-end-${job.id}`}
                              type="text"
                              value={job.current ? t.current : job.endDate}
                              disabled={job.current}
                              onChange={(e) => editWork(job.id, "endDate", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1 disabled:bg-slate-100 disabled:text-slate-400"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <input 
                            id={`input-job-current-${job.id}`}
                            type="checkbox"
                            checked={job.current}
                            onChange={(e) => editWork(job.id, "current", e.target.checked)}
                            className="w-3.5 h-3.5 accent-sky-600 rounded"
                          />
                          <label className="text-[11px] font-semibold text-slate-600">{t.current}</label>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t.description}</label>
                          <textarea 
                            id={`input-job-desc-${job.id}`}
                            rows={3}
                            value={job.description}
                            onChange={(e) => editWork(job.id, "description", e.target.value)}
                            className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* C. EDUCATION HISTORY TAB */}
            {activeTab === "education" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-550" />
                    <span>{t.education}</span>
                  </h4>
                  <button 
                    id="btn-add-edu"
                    onClick={appendEdu}
                    className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-sky-600 hover:bg-sky-500 transition-all text-white px-2.5 py-1 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {t.add}
                  </button>
                </div>

                {resumeData.education.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">No entries added</p>
                ) : (
                  <div className="space-y-4">
                    {resumeData.education.map((edu) => (
                      <div key={edu.id} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50/50 space-y-3 relative">
                        <button 
                          onClick={() => removeEdu(edu.id)}
                          className="absolute right-3 top-3 text-slate-400 hover:text-red-500 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 tracking-wide">{t.degree}</label>
                            <input 
                              id={`input-edu-degree-${edu.id}`}
                              type="text"
                              value={edu.degree}
                              onChange={(e) => editEdu(edu.id, "degree", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 tracking-wide">{t.school}</label>
                            <input 
                              id={`input-edu-school-${edu.id}`}
                              type="text"
                              value={edu.school}
                              onChange={(e) => editEdu(edu.id, "school", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div className="col-span-2">
                            <label className="block text-[10px] font-bold text-slate-500 tracking-wide">Soha (Field of study)</label>
                            <input 
                              id={`input-edu-field-${edu.id}`}
                              type="text"
                              value={edu.fieldOfStudy}
                              onChange={(e) => editEdu(edu.id, "fieldOfStudy", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 tracking-wide">{t.gradYear}</label>
                            <input 
                              id={`input-edu-gradYear-${edu.id}`}
                              type="text"
                              value={edu.gradYear}
                              placeholder="2021"
                              onChange={(e) => editEdu(edu.id, "gradYear", e.target.value)}
                              className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 tracking-wide">{t.description}</label>
                          <textarea 
                            id={`input-edu-desc-${edu.id}`}
                            rows={2.5}
                            value={edu.description}
                            onChange={(e) => editEdu(edu.id, "description", e.target.value)}
                            className="w-full border border-slate-200 bg-white rounded-lg p-1.5 text-xs mt-1"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* D. SKILLS & CERTIFICATIONS TAB */}
            {activeTab === "skills" && (
              <div className="space-y-4">
                
                {/* Skills add section */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">{t.skills}</label>
                  <div className="flex gap-2">
                    <input 
                      id="input-add-skill"
                      type="text" 
                      placeholder={t.skillsPlaceholder}
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && appendSkill()}
                      className="flex-1 border border-slate-250 rounded-lg p-2 text-xs"
                    />
                    <button 
                      id="btn-add-skill-confirm"
                      onClick={appendSkill}
                      className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold"
                    >
                      {t.add}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {resumeData.skills.map((sk) => (
                      <span key={sk} className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10px] font-bold rounded-lg border border-slate-200">
                        {sk}
                        <button onClick={() => removeSkill(sk)} className="text-slate-400 hover:text-red-500 transition-all">×</button>
                      </span>
                    ))}
                  </div>

                  {/* Categorized Common Skills presets */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3 mt-2 shadow-3xs">
                    <h5 className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      {lang === "uz" ? "Tavsiya etiladigan yumshoq ko'nikmalar" : lang === "ru" ? "Рекомендуемые гибкие навыки" : "Recommended Soft Skills"}
                    </h5>
                    
                    {/* Soft Skills category only */}
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap gap-1">
                        {softSkillsList.map((skill) => {
                          const exists = resumeData.skills.includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => {
                                if (!exists) {
                                  setResumeData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
                                } else {
                                  setResumeData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
                                }
                              }}
                              className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer select-none border ${
                                exists 
                                ? "bg-slate-900 border-slate-950 text-white shadow-2xs" 
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100 animate-fadeIn"
                              }`}
                            >
                              {exists ? `✓ ${skill}` : `+ ${skill}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* IT ko'nikmalar section */}
                <div className="border-t border-slate-150 pt-4 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">{t.computerSkills}</label>
                  <div className="flex gap-2">
                    <input 
                      id="input-add-it-skill"
                      type="text" 
                      placeholder={lang === "uz" ? "IT-ko'nikmani kiriting" : lang === "ru" ? "Введите IT-навык" : "Type IT skill and press enter"}
                      value={newITSkill}
                      onChange={(e) => setNewITSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && appendComputerSkill()}
                      className="flex-1 border border-slate-250 rounded-lg p-2 text-xs"
                    />
                    <button 
                      id="btn-add-it-skill-confirm"
                      onClick={appendComputerSkill}
                      className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold"
                    >
                      {t.add}
                    </button>
                  </div>

                  {/* Recommended Technical & IT Competency Presets */}
                  <div className="bg-sky-50/50 border border-sky-100 rounded-xl p-3.5 space-y-3 mt-1 shadow-3xs">
                    <h5 className="text-[10px] font-black uppercase tracking-wider text-sky-800">
                      {lang === "uz" ? "Tavsiya etiladigan texnik ko'nikmalar va IT-kompetensiyalar" : lang === "ru" ? "Рекомендуемые технические навыки" : "Recommended Technical Skills"}
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {techSkillsList.map((skill) => {
                        const exists = resumeData.computerSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => {
                              if (!exists) {
                                setResumeData(prev => ({ ...prev, computerSkills: [...prev.computerSkills, skill] }));
                              } else {
                                setResumeData(prev => ({ ...prev, computerSkills: prev.computerSkills.filter(s => s !== skill) }));
                              }
                            }}
                            className={`px-2 py-1 text-[10px] font-bold rounded-md transition-all cursor-pointer select-none border ${
                              exists 
                              ? "bg-slate-900 border-slate-950 text-white shadow-2xs" 
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100 animate-fadeIn"
                            }`}
                          >
                            {exists ? `✓ ${skill}` : `+ ${skill}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {resumeData.computerSkills.map((sk) => (
                      <span key={sk} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-sky-50 text-[10px] font-bold text-sky-850 rounded-lg border border-sky-100 animate-fadeIn">
                        {sk}
                        <button onClick={() => removeComputerSkill(sk)} className="text-sky-400 hover:text-red-500 transition-all ml-1 font-bold">×</button>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* STEP 8: CERTIFICATIONS & COURSES SCREEN */}
            {activeTab === "certifications" && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-amber-50/45 border border-amber-100 p-4 rounded-xl space-y-1.5 select-none animate-fadeIn">
                  <div className="flex items-center gap-2 text-amber-800 font-black text-xs">
                    <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{lang === "uz" ? "SERTIFIKATLAR SIZNING USTUNLIGINGIZ" : lang === "ru" ? "СЕРТИФИКАТЫ И КУРСЫ" : "ADD YOUR CERTIFICATIONS"}</span>
                  </div>
                  <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                    {lang === "uz" ? "Sertifikatlar va tugatilgan kurslar o'z sohangiz ustida doimiy ishlayotganligingizni bildiradi. Quyidagi tezkor tugmalardan foydalanishingiz yoki o'zingiznikini yozishingiz mumkin." : lang === "ru" ? "Сертификаты доказывают ваш профессионализм и непрерывное обучение. Используйте быстрые теги рекомендаций или добавьте свои курсы." : "Certifications showcase your continuous development and professional drive. Enter any courses, certifications, or diplomas below."}
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">{t.certifications}</label>
                  <div className="flex gap-2">
                    <input 
                      id="input-add-cert-custom"
                      type="text" 
                      placeholder={t.certPlaceholder}
                      value={newCert}
                      onChange={(e) => setNewCert(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && appendCert()}
                      className="flex-1 border border-slate-250 rounded-lg p-2 text-xs"
                    />
                    <button 
                      id="btn-add-cert-custom-confirm"
                      onClick={appendCert}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all"
                    >
                      {t.add}
                    </button>
                  </div>
                  
                  {/* Quick suggestion tags like IELTS */}
                  <div className="flex flex-wrap gap-1.5 items-center pt-2 pb-1.5 select-none">
                    <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">{lang === "uz" ? "Tezkor Tanlovlar" : lang === "ru" ? "Рекомендации" : "Quick Tags"}:</span>
                    {[
                      "IELTS 7.5", "IELTS 7.0", "IELTS 6.5", "CEFR B2", "Google IT Support Professional",
                      lang === "uz" ? "IT Park Frontend Kursi" : lang === "ru" ? "Курс Full Stack от IT-Park" : "Full Stack Web Bootcamp",
                      "CEFR C1", "PMI Project Management (PMP)", "Udemy Certified", "Cisco CCNA Routing"
                    ].map((tag) => {
                      const exists = resumeData.certifications.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            if (!exists) {
                              setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, tag] }));
                            } else {
                              setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter(c => c !== tag) }));
                            }
                          }}
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition-all cursor-pointer border ${
                            exists
                            ? "bg-slate-900 border-slate-950 text-white shadow-2xs"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-150"
                          }`}
                        >
                          {exists ? `✓ ${tag}` : `+ ${tag}`}
                        </button>
                      );
                    })}
                  </div>

                  {/* List of existing certifications */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {resumeData.certifications.map((cert) => (
                      <span key={cert} className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-[10px] font-extrabold text-amber-800 rounded-lg border border-amber-100 animate-fadeIn shadow-3xs">
                        <Award className="w-3.5 h-3.5 text-amber-650" />
                        {cert}
                        <button onClick={() => removeCert(cert)} className="text-amber-400 hover:text-red-500 transition-all ml-1.5 font-bold">×</button>
                      </span>
                    ))}
                    {resumeData.certifications.length === 0 && (
                      <div className="text-[11px] text-slate-400 font-medium py-3 italic">
                        {lang === "uz" ? "Hozircha hech qanday sertifikat qo'shilmagan." : lang === "ru" ? "Вы еще не добавили ни одного сертификата." : "No certifications added yet."}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* E. LANGUAGES TAB */}
            {activeTab === "languages" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t.languages}</h4>
                  <button 
                    id="btn-add-lang"
                    onClick={appendLanguage}
                    className="inline-flex items-center gap-1 text-[10px] font-extrabold bg-sky-600 hover:bg-sky-500 transition-all text-white px-2.5 py-1 rounded-md"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {t.add}
                  </button>
                </div>

                {resumeData.languages.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-4">No entries added</p>
                ) : (
                  <div className="space-y-3">
                    {resumeData.languages.map((l) => (
                      <div key={l.id} className="flex gap-2 items-center bg-slate-50 border border-slate-200 rounded-lg p-2 relative">
                        <input 
                          id={`input-lang-name-${l.id}`}
                          type="text" 
                          value={l.language}
                          placeholder={t.languageName}
                          onChange={(e) => editLanguage(l.id, "language", e.target.value)}
                          className="flex-1 bg-white border border-slate-250 p-1 rounded text-xs mt-1"
                        />
                        <select 
                          id={`select-lang-level-${l.id}`}
                          value={l.level}
                          onChange={(e) => editLanguage(l.id, "level", e.target.value)}
                          className="border border-slate-250 bg-white p-1 rounded text-xs mt-1 tracking-tight"
                        >
                          <option value="native">{t.levelNative}</option>
                          <option value="fluent">{t.levelFluent}</option>
                          <option value="intermediate">{t.levelIntermediate}</option>
                          <option value="beginner">{t.levelBeginner}</option>
                        </select>
                        <button 
                          onClick={() => removeLanguage(l.id)}
                          className="text-slate-400 hover:text-red-500 transition-all ml-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 10: REVIEW RESUME WORKSPACE */}
            {activeTab === "review" && (
              <div className="space-y-5 animate-fadeIn">
                <div className="p-4 bg-sky-50/50 border border-sky-100 rounded-xl space-y-1 select-none">
                  <div className="flex items-center gap-1.5 text-sky-850 font-black text-xs">
                    <Sparkles className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{lang === "uz" ? "DIZAYN SOZLAMALARI" : lang === "ru" ? "НАСТРОЙКИ ФОРМАТИРОВАНИЯ" : "FINE-TUNE RESUME STYLE"}</span>
                  </div>
                  <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                    {lang === "uz" ? "Rezyumeingiz deyarli tayyor! Quyidagi professional slaydlar orqali hujjat o'lchamlarini, masofalarini va shablonni o'z xohishingizga ko'ra sozlang." : lang === "ru" ? "Ваше резюме почти готово! Сделайте его идеальным, используя профессиональные слайдеры масштаба и полей ниже." : "Adjust dimensions, fonts, profile picture spacing and document margins instantly in real-time below."}
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-3xs select-none">
                  {/* Density Adjuster */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">{t.density}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["compact", "standard", "spacious"] as const).map((dst) => (
                        <button
                          key={dst}
                          type="button"
                          onClick={() => setDensity(dst)}
                          className={`px-3 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all border ${
                            density === dst 
                              ? "bg-slate-900 border-slate-950 text-white shadow-2xs" 
                              : "bg-white border-slate-205 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {dst === "compact" ? t.compact : dst === "standard" ? t.standard : t.spacious}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Zoom Level */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                      <span>{lang === "uz" ? "Hujjat Masshtabi" : lang === "ru" ? "Масштаб страницы" : "Page Zoom Level"}</span>
                      <span className="text-sky-600 font-extrabold">{zoom}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="40" 
                      max="115" 
                      step="5"
                      value={zoom} 
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                    />
                  </div>

                  {/* Avatar Photo Fit Settings */}
                  {resumeData.personalDetails.photo && (
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="block text-[11px] text-slate-655 font-bold uppercase tracking-wider">
                        {lang === "uz" ? "Rasm moslashuvi" : lang === "ru" ? "Режим вставки фото" : "Photo Fill Mode"}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPhotoFit("cover")}
                          className={`flex-1 py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition-all ${
                            photoFit === "cover" 
                              ? "bg-slate-900 border-slate-950 text-white shadow-3xs" 
                              : "bg-white border-slate-200 text-slate-650 hover:bg-slate-50"
                          }`}
                        >
                          {lang === "uz" ? "Cover (To'liq qoplash)" : lang === "ru" ? "Заполнение (Cover)" : "Cover Fill"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhotoFit("contain")}
                          className={`flex-1 py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition-all ${
                            photoFit === "contain" 
                              ? "bg-slate-900 border-slate-950 text-white shadow-3xs" 
                              : "bg-white border-slate-200 text-slate-650 hover:bg-slate-50"
                          }`}
                        >
                          {lang === "uz" ? "Contain (Asl nisbat)" : lang === "ru" ? "Вписать (Contain)" : "Contain Fit"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Preview Assist Trigger */}
                <div className="lg:hidden bg-slate-50 border border-slate-200 rounded-xl p-3 text-center space-y-2 select-none">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-relaxed">
                    {lang === "uz" ? "📱 Rezyume qanday ko'rinishini tekshirish" : lang === "ru" ? "📱 Как выглядит готовый файл" : "📱 Verify what your file looks like"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileMode("preview")}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-lg shadow-2xs cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 animate-pulse" />
                    <span>{lang === "uz" ? "Rezyumeni Ko'rish" : lang === "ru" ? "Посмотреть превью" : "Show Resume Preview"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 11: DOWNLOAD PDF CLIENT SCREEN */}
            {activeTab === "download" && (
              <div className="space-y-6 text-center py-6 px-4 animate-fadeIn select-none">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-2xs animate-bounce animate-duration-1000">
                  <Check className="w-8 h-8 stroke-[3.5]" />
                </div>
                
                <div className="space-y-1.5 max-w-sm mx-auto">
                  <h3 className="text-base font-black text-slate-800 tracking-tight">
                    {lang === "uz" ? "Tabriklaymiz! Rezyume Tayyor" : lang === "ru" ? "Поздравляем! Резюме создано" : "Congratulations! Resume Finished"}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    {lang === "uz" ? "Siz barcha bosqichlarni muvaffaqiyatli tugatdingiz. Quyidagi asosiy tugma orqali oliy sifatli PDF shaklda yuklab oling!" : 
                     lang === "ru" ? "Вы успешно завершили все шаги создания резюме. Скачайте файл высокого разрешения в профессиональном PDF!" : 
                     "You have successfully populated all criteria. Generate and download a pristine high-fidelity paper PDF below!"}
                  </p>
                </div>

                {/* Large Central CTA Download Button */}
                <div className="pt-2">
                  <button 
                    type="button"
                    id="finish-step-download-btn"
                    onClick={handlePrint}
                    className="w-full max-w-xs mx-auto inline-flex items-center justify-center gap-2 py-3 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-98 border-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4 animate-pulse shrink-0" />
                    <span>{lang === "uz" ? "Yuklab olish (PDF)" : lang === "ru" ? "Скачать PDF резюме" : "Download PDF Resume"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Simple Inline Step Continuation Buttons inside full-scroll area */}
            <div className="border-t border-slate-150 pt-4 mt-6 flex justify-between items-center no-print pb-4">
              {prevTab ? (
                <button
                  type="button"
                  onClick={() => setActiveTab(prevTab)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black bg-slate-100 hover:bg-slate-200 transition-all rounded-xl cursor-pointer border-0 active:scale-98"
                  style={{ color: '#334155' }}
                >
                  <ArrowLeft className="w-4 h-4" style={{ color: '#64748b' }} />
                  <span className="font-extrabold" style={{ color: '#334155' }}>{lang === "uz" ? "Orqaga" : lang === "ru" ? "Назад" : "Back"}</span>
                </button>
              ) : (
                <div />
              )}

              {/* Step count indicator */}
              <span className="text-[10px] font-black tracking-widest uppercase text-slate-400">
                {lang === "uz" ? `BOSQICH ${currentIndex + 1} / ${STEP_ORDER.length}` : lang === "ru" ? `ШАГ ${currentIndex + 1} / ${STEP_ORDER.length}` : `STEP ${currentIndex + 1} / ${STEP_ORDER.length}`}
              </span>

              {nextTab ? (
                <button
                  type="button"
                  onClick={() => setActiveTab(nextTab)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black bg-sky-600 hover:bg-sky-700 shadow-sm transition-all rounded-xl cursor-pointer border-0 active:scale-98"
                  style={{ color: '#ffffff' }}
                >
                  <span className="font-extrabold" style={{ color: '#ffffff' }}>{lang === "uz" ? "Keyingisi" : lang === "ru" ? "Далее" : "Next"}</span>
                  <ArrowRight className="w-4 h-4" style={{ color: '#ffffff' }} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black bg-red-50 hover:bg-red-100 transition-all rounded-xl cursor-pointer border-0"
                  style={{ color: '#dc2626' }}
                >
                  <span className="font-extrabold" style={{ color: '#dc2626' }}>{lang === "uz" ? "Tozalash" : lang === "ru" ? "Очистить" : "Reset"}</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: HIGH-FIDELITY LIVE A4 CANVAS */}
        <section 
          className={`lg:col-span-7 flex flex-col justify-start ${
            mobileMode === "preview" ? "block" : "hidden lg:block"
          }`}
        >
          
          {/* Mobile Back to Editor Header */}
          {mobileMode === "preview" && (
            <div className="lg:hidden bg-white border border-slate-200/80 p-3.5 rounded-2xl flex items-center justify-between shadow-2xs mb-4 no-print select-none">
              <div className="flex items-center gap-2">
                <span className="p-2 bg-sky-50 text-sky-600 rounded-xl block">
                  <Layout className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">REZYUME KO'RISH REJIMIDA</p>
                  <p className="text-xs font-black text-slate-800 tracking-tight mt-1">
                    {lang === "uz" ? "Ko'rish tartibi" : lang === "ru" ? "Режим просмотра" : "Preview Mode"}
                  </p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setMobileMode("edit")}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow-3xs cursor-pointer border-0 active:scale-98 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === "uz" ? "Tahrirlashga Qaytish" : lang === "ru" ? "Назад в редактор" : "Back to Editor"}</span>
              </button>
            </div>
          )}
          
          {/* Quick Informative Banner (No Printing) */}
          <div className="bg-slate-900 border border-slate-800 text-slate-300 p-3.5 rounded-2xl shadow-sm text-xs space-y-1.5 mb-4 select-none relative overflow-hidden">
            <div className="absolute right-[-10px] top-[-10px] opacity-[0.035] select-none pointer-events-none">
              <Download className="w-24 h-24 text-white" />
            </div>
            <div className="flex items-center gap-2 text-white font-extrabold">
              <Info className="w-4 h-4 text-sky-400" />
              <span>{t.pdfBannerTitle}</span>
            </div>
            <p className="leading-relaxed text-slate-405 font-medium">{t.previewInstruction}</p>
          </div>

          {/* Interactive Scalable Frame Sheet */}
          <div 
            ref={containerRef} 
            className="w-full flex justify-center bg-slate-200/55 border border-slate-250 rounded-2xl p-4 sm:p-6 lg:p-8 xl:p-10 overflow-hidden relative shadow-inner transition-all duration-300"
            style={{ 
              height: isGeneratingPdf ? "auto" : `${(canvasHeight * responsiveScale) + (containerWidth < 640 ? 32 : 64)}px` 
            }}
          >
            <div 
              id="resume-print-wrapper" 
              className="origin-top flex justify-center" 
              style={{ 
                transform: `scale(${responsiveScale})`, 
                transformOrigin: "top center", 
                width: "794px",
                height: isGeneratingPdf ? "auto" : `${canvasHeight}px`
              }}
            >
              
              {/* THE LIVING CANVAS COMPONENT */}
              <div ref={canvasRef} id="resume-preview-canvas" className="bg-white select-text shrink-0" style={{ width: "794px", minWidth: "794px" }}>
                
                {/* 1. THE SWISS TECH & OBSIDIAN LAYOUT (theme === "modern") */}
                {theme === "modern" && (
                  <div className={`flex flex-col min-h-[650px] bg-white font-sans text-slate-800 animate-fadeIn w-full ${isGeneratingPdf ? "border-0 rounded-none shadow-none" : "border border-slate-200 rounded-2xl overflow-hidden shadow-xs"}`}>
                    
                    {/* Modern High-Contrast Header */}
                    <div className="bg-[#0f172a] p-8 text-white relative">
                      <div className="flex flex-row justify-between items-center gap-6 text-left">
                        <div className="space-y-2 flex-1 w-full">
                          <h3 id="preview-modern-name" className="text-3xl font-black uppercase tracking-wider text-white">
                            {resumeData.personalDetails.fullName || (lang === "uz" ? "To'liq ismingiz" : lang === "ru" ? "Полное имя" : "Full Name")}
                          </h3>
                          <p className="text-base font-black uppercase tracking-widest text-[#38bdf8]">
                            {resumeData.personalDetails.jobTitle || (lang === "uz" ? "Soha / Lavozim" : lang === "ru" ? "Должность" : "Job Title")}
                          </p>
                          <div className="flex flex-wrap justify-start gap-x-4 gap-y-1.5 text-[11px] text-slate-300 font-medium pt-1.5">
                            {resumeData.personalDetails.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-[#38bdf8] shrink-0" /> {resumeData.personalDetails.phone}</span>}
                            {resumeData.personalDetails.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-[#38bdf8] shrink-0" /> {resumeData.personalDetails.email}</span>}
                            {resumeData.personalDetails.address && <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#38bdf8] shrink-0" /> {resumeData.personalDetails.address}</span>}
                          </div>
                        </div>

                        {/* Double Border Circular Photo */}
                        {resumeData.personalDetails.photo && (
                          <div className="shrink-0">
                            <div className={`${d.avatarSize} rounded-2xl border-2 border-slate-700/80 p-1.5 bg-[#1e293b] overflow-hidden flex items-center justify-center shadow-lg transition-all hover:scale-102`}>
                              <div className="w-full h-full rounded-xl border border-sky-400 overflow-hidden relative bg-[#0f172a]">
                                <img 
                                  src={resumeData.personalDetails.photo} 
                                  alt="Avatar" 
                                  className={`w-full h-full rounded-xl ${photoFit === "contain" ? "object-contain bg-white p-1" : "object-cover"}`}
                                  referrerPolicy="no-referrer"
                                  crossOrigin="anonymous"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Columns Grid (Guaranteed Height Matchup) */}
                    <div className="flex flex-row items-stretch flex-1 animate-fadeIn w-full">
                      
                      {/* Left Sidebar block */}
                      <div className={`w-1/3 bg-[#f8fafc] ${d.paddingLeftCol} border-r border-[#f1f5f9] ${d.spacingClass} flex flex-col justify-start shrink-0`}>
                        
                        {/* Shaxsiy Ma'lumotlar metadata panel */}
                        {(resumeData.personalDetails.age || resumeData.personalDetails.military || resumeData.personalDetails.driverLicense || resumeData.personalDetails.monthlySalary || resumeData.personalDetails.educationLevel || resumeData.personalDetails.telegram) && (
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] border-b-2 border-[#38bdf8] pb-1.5">
                              {t.personalDetailsTitle}
                            </h4>
                            <div className="space-y-2 text-[11px] text-slate-700 font-bold font-sans">
                              {resumeData.personalDetails.age && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">{t.age}:</span>
                                  <span className="text-slate-900">{resumeData.personalDetails.age}</span>
                                </div>
                              )}
                              {resumeData.personalDetails.educationLevel && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">{t.educationLevel}:</span>
                                  <span className="text-slate-900 text-right">{resumeData.personalDetails.educationLevel}</span>
                                </div>
                              )}
                              {resumeData.personalDetails.military && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">{t.military}:</span>
                                  <span className="text-slate-900 text-right">{resumeData.personalDetails.military}</span>
                                </div>
                              )}
                              {resumeData.personalDetails.driverLicense && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">{t.driverLicense}:</span>
                                  <span className="text-slate-900">{resumeData.personalDetails.driverLicense}</span>
                                </div>
                              )}
                              {resumeData.personalDetails.monthlySalary && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">{t.monthlySalary}:</span>
                                  <span className="text-slate-900 font-black">{resumeData.personalDetails.monthlySalary}</span>
                                </div>
                              )}
                              {resumeData.personalDetails.telegram && (
                                <div className="flex justify-between border-b border-slate-100 pb-1">
                                  <span className="text-slate-550 font-medium">Telegram:</span>
                                  <span className="text-[#0369a1]">{resumeData.personalDetails.telegram}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Skills Block */}
                        {resumeData.skills.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] border-b-2 border-[#38bdf8] pb-1.5">
                              {t.skills}
                            </h4>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {resumeData.skills.map((skill) => (
                                <span key={skill} className="text-[10px] font-extrabold bg-white text-slate-800 border border-slate-205 shadow-2xs rounded-md px-2 py-0.5 hover:border-slate-350 transition-all">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Computer Skills and Professional Certs */}
                        {resumeData.computerSkills.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] border-b-2 border-[#38bdf8] pb-1.5">
                              {t.computerSkills}
                            </h4>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {resumeData.computerSkills.map((cSkill) => (
                                <span key={cSkill} className="text-[10px] font-extrabold bg-[#f0f9ff] text-[#0369a1] border border-[#bae6fd] shadow-3xs rounded-md px-2 py-0.5">
                                  {cSkill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Certifications Block */}
                        {resumeData.certifications && resumeData.certifications.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] border-b-2 border-[#38bdf8] pb-1.5">
                              {t.certifications}
                            </h4>
                            <div className="flex flex-col gap-1.5 pt-1">
                              {resumeData.certifications.map((cert) => (
                                <div key={cert} className="flex items-start gap-1.5 text-[10px] font-bold text-slate-700 bg-amber-50/50 border border-amber-100 rounded-md p-1.5 animate-fadeIn">
                                  <Award className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                  <span>{cert}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Languages with Level progress bars */}
                        {resumeData.languages.length > 0 && (
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0f172a] border-b-2 border-[#38bdf8] pb-1.5">
                              {t.languages}
                            </h4>
                            <div className="space-y-2.5">
                              {resumeData.languages.map((l) => (
                                <div key={l.id} className="text-[10px] space-y-1 font-sans">
                                  <div className="flex justify-between font-bold">
                                    <span className="text-slate-800">{l.language}</span>
                                    <span className="text-[#0284c7] text-[9px] uppercase tracking-wider">{getLocalizedLanguageLevel(l.level, lang)}</span>
                                  </div>
                                  <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-sky-500 rounded-full transition-all duration-300" 
                                      style={{ width: getNormalizedLanguageLevel(l.level) === "native" || getNormalizedLanguageLevel(l.level) === "fluent" ? "95%" : getNormalizedLanguageLevel(l.level) === "intermediate" ? "70%" : "40%" }}
                                    ></div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right Main Panel */}
                      <div className={`flex-1 ${d.paddingRightCol} ${d.spacingClass} bg-white flex flex-col justify-start`}>
                        
                        {/* Summary Section */}
                        {resumeData.personalDetails.summary && (
                          <div className="space-y-1.5">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              {t.aboutMe}
                            </h4>
                            <p className="text-xs text-slate-700 leading-relaxed font-medium whitespace-pre-line text-justify pl-3 border-l-2 border-sky-500">
                              {resumeData.personalDetails.summary}
                            </p>
                          </div>
                        )}

                        {/* Experience block */}
                        {resumeData.workExperience.length > 0 && (
                          <div className="space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-widest text-[#0f172a] flex items-center gap-2">
                              <span className="w-2 h-3.5 bg-sky-505 rounded-xs"></span>
                              {t.workExperience}
                            </h4>
                            <div className={`relative border-l-2 border-slate-150 ml-2 pl-4 ${d.itemSpacing}`}>
                              {resumeData.workExperience.map((job) => (
                                <div key={job.id} className="relative space-y-1 text-xs">
                                  {/* timeline dot */}
                                  <div className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-sky-500 border-2 border-white shadow-xs"></div>
                                  <div className="flex flex-row justify-between items-baseline gap-1">
                                    <span className="font-extrabold text-[#0f172a] text-sm">
                                      {job.position} <span className="text-slate-500 font-medium">— {job.company}</span>
                                    </span>
                                    <span className="text-slate-400 text-[10px] font-bold tracking-wider shrink-0 uppercase">
                                      {job.startDate} — {job.current ? t.current : job.endDate}
                                    </span>
                                  </div>
                                  {job.description && (
                                    <p className="text-slate-650 leading-relaxed text-[11px] whitespace-pre-line text-justify pl-1">
                                      {job.description}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Education block */}
                        {resumeData.education.length > 0 && (
                          <div className="space-y-4">
                            <h4 className="text-xs font-black uppercase tracking-widest text-[#0f172a] flex items-center gap-2">
                              <span className="w-2 h-3.5 bg-sky-505 rounded-xs"></span>
                              {t.education}
                            </h4>
                            <div className={`relative border-l-2 border-slate-150 ml-2 pl-4 ${d.itemSpacing}`}>
                              {resumeData.education.map((edu) => (
                                <div key={edu.id} className="relative space-y-1 text-xs">
                                  {/* timeline dot */}
                                  <div className="absolute -left-[22px] top-1 w-2.5 h-2.5 rounded-full bg-sky-500 border-2 border-white shadow-xs"></div>
                                  <div className="flex flex-row justify-between items-baseline gap-1">
                                    <span className="font-extrabold text-[#0f172a]">{edu.degree}</span>
                                    <span className="text-slate-400 text-[10px] font-bold shrink-0">{edu.gradYear}</span>
                                  </div>
                                  <p className="text-slate-600 font-medium">{edu.school} {edu.fieldOfStudy ? `| ${edu.fieldOfStudy}` : ""}</p>
                                  {edu.description && (
                                    <p className="text-slate-550 text-[11px] pl-1 leading-normal italic">{edu.description}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. THE MINIMALIST INK LAYOUT (theme === "minimal") */}
                {theme === "minimal" && (
                  <div className={`${d.paddingClass} ${d.spacingClass} bg-white font-serif text-stone-900 animate-fadeIn w-full ${isGeneratingPdf ? "border-0 rounded-none shadow-none" : "border border-stone-200 rounded-2xl"}`}>
                    
                    {/* Centered Classical Editorial Header */}
                    <div className="text-center space-y-4 pb-5 border-b-2 border-stone-900 animate-fadeIn">
                      <div className="flex flex-col items-center gap-4">
                        {resumeData.personalDetails.photo && (
                          <div className={`${d.avatarSize} rounded-full border-2 border-stone-900 p-1 bg-white overflow-hidden flex items-center justify-center shadow-md transition-all hover:scale-102`}>
                            <img 
                              src={resumeData.personalDetails.photo} 
                              className={`w-full h-full rounded-full ${photoFit === "contain" ? "object-contain bg-white p-1" : "object-cover"}`} 
                              alt="Minimalist avatar" 
                              referrerPolicy="no-referrer"
                              crossOrigin="anonymous"
                            />
                          </div>
                        )}
                        <h3 className="text-3xl font-black uppercase tracking-[0.18em] text-stone-950">
                          {resumeData.personalDetails.fullName || (lang === "uz" ? "Ism Familiya" : lang === "ru" ? "Имя Фамилия" : "Full Name")}
                        </h3>
                      </div>
                      <p className="text-xs font-sans font-black uppercase tracking-[0.28em] text-stone-500">
                        {resumeData.personalDetails.jobTitle || (lang === "uz" ? "Mutaxassis lavozimi" : lang === "ru" ? "Должность" : "Job Title")}
                      </p>
                      
                      {/* Compact horizontal list contact row */}
                      <div className="flex flex-wrap items-center justify-center gap-x-2 text-[10px] font-sans font-semibold text-stone-600">
                        {resumeData.personalDetails.phone && <span>{resumeData.personalDetails.phone}</span>}
                        {resumeData.personalDetails.email && (
                          <>
                            <span className="text-stone-300">•</span>
                            <span>{resumeData.personalDetails.email}</span>
                          </>
                        )}
                        {resumeData.personalDetails.address && (
                          <>
                            <span className="text-stone-300">•</span>
                            <span>{resumeData.personalDetails.address}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Summary */}
                    {resumeData.personalDetails.summary && (
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center">{t.summary.toUpperCase()}</h4>
                        <p className="text-[12px] text-stone-800 leading-relaxed font-normal whitespace-pre-line text-justify max-w-2xl mx-auto pl-1 pr-1 font-serif">
                          {resumeData.personalDetails.summary}
                        </p>
                      </div>
                    )}

                    {/* Left & Right columns in center line partition */}
                    <div className={`${d.spacingClass} max-w-3xl mx-auto`}>
                      
                      {/* Experience Block */}
                      {resumeData.workExperience.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.workExperience.toUpperCase()}</h4>
                          <div className={d.itemSpacing}>
                            {resumeData.workExperience.map((job) => (
                              <div key={job.id} className="space-y-1 text-xs">
                                <div className="flex flex-row justify-between items-baseline gap-1">
                                  <span className="font-extrabold text-stone-950 text-sm font-sans">
                                    {job.position} <span className="font-serif font-medium text-stone-700 italic">— {job.company}</span>
                                  </span>
                                  <span className="font-sans text-stone-500 text-[10px] font-bold tracking-wider shrink-0 uppercase">
                                    {job.startDate} — {job.current ? t.current : job.endDate}
                                  </span>
                                </div>
                                {job.description && (
                                  <p className="text-stone-700 font-serif leading-relaxed text-[11px] whitespace-pre-line pl-2.5 border-l border-stone-250 text-justify">
                                    {job.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Education Block */}
                      {resumeData.education.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.education.toUpperCase()}</h4>
                          <div className={d.itemSpacing}>
                            {resumeData.education.map((edu) => (
                              <div key={edu.id} className="space-y-1 text-xs">
                                <div className="flex flex-row justify-between items-baseline gap-1">
                                  <span className="font-extrabold text-stone-950 font-sans">
                                    {edu.degree} <span className="font-serif font-medium text-stone-700 italic">— {edu.school}</span>
                                  </span>
                                  <span className="font-sans text-stone-500 text-[10px] font-bold tracking-wider shrink-0 uppercase">
                                    {edu.gradYear}
                                  </span>
                                </div>
                                {edu.description && (
                                  <p className="text-stone-600 pl-2.5 border-l border-stone-250 font-serif text-[11px]">{edu.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Particulars list */}
                      {(resumeData.personalDetails.age || resumeData.personalDetails.military || resumeData.personalDetails.driverLicense || resumeData.personalDetails.monthlySalary || resumeData.personalDetails.educationLevel || resumeData.personalDetails.telegram) && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.personalDetailsTitle.toUpperCase()}</h4>
                          <div className="grid grid-cols-3 gap-x-6 gap-y-2 text-[11px] font-sans font-bold text-stone-700">
                            {resumeData.personalDetails.age && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">{t.age}:</span>
                                <span className="text-stone-950">{resumeData.personalDetails.age}</span>
                              </div>
                            )}
                            {resumeData.personalDetails.educationLevel && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">{t.educationLevel}:</span>
                                <span className="text-stone-950">{resumeData.personalDetails.educationLevel}</span>
                              </div>
                            )}
                            {resumeData.personalDetails.military && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">{t.military}:</span>
                                <span className="text-stone-950">{resumeData.personalDetails.military}</span>
                              </div>
                            )}
                            {resumeData.personalDetails.driverLicense && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">{t.driverLicense}:</span>
                                <span className="text-stone-950">{resumeData.personalDetails.driverLicense}</span>
                              </div>
                            )}
                            {resumeData.personalDetails.monthlySalary && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">{t.monthlySalary}:</span>
                                <span className="text-stone-900 font-black">{resumeData.personalDetails.monthlySalary}</span>
                              </div>
                            )}
                            {resumeData.personalDetails.telegram && (
                              <div className="flex justify-between border-b border-stone-150 pb-1">
                                <span className="text-stone-500 font-medium">Telegram:</span>
                                <span className="text-stone-900">{resumeData.personalDetails.telegram}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Skills & Certs under compact font */}
                      {resumeData.skills.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.skills.toUpperCase()}</h4>
                          <div className="flex flex-wrap justify-center gap-1.5 pt-1 select-none font-sans">
                            {resumeData.skills.map((skill) => (
                              <span key={skill} className="text-[10px] font-bold bg-[#faf9f6] text-stone-900 border border-stone-250 rounded-md px-2 py-0.5 select-none hover:border-stone-400 transition-all">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Computer Skills and Certifications for minimal layout */}
                      {resumeData.computerSkills.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.computerSkills.toUpperCase()}</h4>
                          <div className="flex flex-wrap justify-center gap-1.5 pt-1 select-none font-sans">
                            {resumeData.computerSkills.map((cSkill) => (
                              <span key={cSkill} className="text-[10px] font-bold bg-[#fcfcfc] text-slate-800 border border-stone-200 rounded-md px-2 py-0.5 select-none hover:border-stone-400 transition-all">
                                {cSkill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Certifications for minimal layout */}
                      {resumeData.certifications && resumeData.certifications.length > 0 && (
                        <div className="space-y-3 animate-fadeIn">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.2em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.certifications.toUpperCase()}</h4>
                          <div className="flex flex-wrap justify-center gap-1.5 pt-1 select-none font-sans">
                            {resumeData.certifications.map((cert) => (
                              <span key={cert} className="text-[10px] font-bold bg-[#fdfaf2] text-amber-900 border border-amber-150 rounded-md px-2 py-0.5 select-none hover:border-amber-300 transition-all">
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Languages */}
                      {resumeData.languages.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-sans font-extrabold uppercase tracking-[0.25em] text-stone-950 text-center border-b border-stone-200 pb-1.5">{t.languages.toUpperCase()}</h4>
                          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 pt-1 font-sans text-xs text-stone-850 select-none">
                            {resumeData.languages.map((l) => (
                              <span key={l.id} className="font-bold border-r last:border-r-0 border-stone-200 pr-4 shrink-0">
                                {l.language} <span className="font-medium text-stone-500 italic text-[10.5px]">({getLocalizedLanguageLevel(l.level, lang)})</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. THE TRADITIONAL PROFESSIONAL EXECUTIVE LAYOUT (theme === "professional") */}
                {theme === "professional" && (
                  <div className={`flex flex-col min-h-[650px] bg-white font-sans text-slate-800 animate-fadeIn w-full ${isGeneratingPdf ? "border-t-[8px] border-[#1e3a8a] border-x-0 border-b-0 rounded-none shadow-none" : "border-t-[8px] border-[#1e3a8a] border-x border-b border-slate-200 rounded-2xl overflow-hidden shadow-xs"}`}>
                    
                    {/* Compact elegant Header Row */}
                    <div className="p-8 border-b border-slate-100 flex flex-row justify-between items-center gap-6 bg-slate-50/50 text-left transition-all">
                      <div className="space-y-2 flex-1 w-full">
                        <h3 className="text-3xl font-extrabold text-[#1e3a8a] tracking-tight">
                          {resumeData.personalDetails.fullName || (lang === "uz" ? "Ism Familiya" : lang === "ru" ? "Имя Фамилия" : "Full Name")}
                        </h3>
                        <div className="h-0.5 bg-[#1e3a8a] w-12 mx-0"></div>
                        <p className="text-xs font-black text-slate-600 uppercase tracking-widest leading-none">
                          {resumeData.personalDetails.jobTitle || (lang === "uz" ? "Mutaxassis lavozimi" : lang === "ru" ? "Должность" : "Job Title")}
                        </p>
                        <div className="flex flex-wrap justify-start gap-x-4 gap-y-1.5 text-[11px] text-slate-500 pt-1">
                          {resumeData.personalDetails.phone && <span className="font-semibold">Tel: {resumeData.personalDetails.phone}</span>}
                          {resumeData.personalDetails.email && <span className="font-semibold">Email: {resumeData.personalDetails.email}</span>}
                          {resumeData.personalDetails.address && <span className="font-semibold">{resumeData.personalDetails.address}</span>}
                        </div>
                      </div>
                      
                      {/* Round border traditional photo - dynamically scaled */}
                      {resumeData.personalDetails.photo && (
                        <div className="shrink-0 animate-fadeIn">
                          <div className={`${d.avatarSize} rounded-full border-2 border-[#1e3a8a]/20 p-1 flex items-center justify-center bg-white shadow-md hover:scale-102 transition-all`}>
                            <img 
                              src={resumeData.personalDetails.photo} 
                              alt="Professional" 
                              className={`w-full h-full rounded-full ${photoFit === "contain" ? "object-contain bg-white p-1" : "object-cover"}`}
                              referrerPolicy="no-referrer"
                              crossOrigin="anonymous"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Dual Sidebar-Body template layout */}
                    <div className="flex flex-row flex-1 items-stretch w-full">
                      
                      {/* Left sidebar container */}
                      <div className="w-1/3 bg-slate-50 p-5 border-r border-slate-150 space-y-5">
                        
                        {/* Shaxsiy detail block */}
                        <div className="space-y-2">
                          <h4 className="text-[11px] font-black uppercase tracking-wider text-[#1e3a8a] border-b border-slate-200 pb-1">{t.personal.toUpperCase()}</h4>
                          <div className="space-y-1.5 text-xs text-slate-650 font-medium">
                            {resumeData.personalDetails.age && <p><span className="text-slate-450 font-normal">{t.age}:</span> {resumeData.personalDetails.age}</p>}
                            {resumeData.personalDetails.educationLevel && <p><span className="text-slate-450 font-normal">{t.educationLevel}:</span> {resumeData.personalDetails.educationLevel}</p>}
                            {resumeData.personalDetails.military && <p><span className="text-slate-450 font-normal">{t.military}:</span> {resumeData.personalDetails.military}</p>}
                            {resumeData.personalDetails.driverLicense && <p><span className="text-slate-450 font-normal">{t.driverLicense}:</span> {resumeData.personalDetails.driverLicense}</p>}
                            {resumeData.personalDetails.monthlySalary && <p><span className="text-slate-450 font-black">{t.monthlySalary}:</span> {resumeData.personalDetails.monthlySalary}</p>}
                          </div>
                        </div>

                        {/* Traditional Skills Badge List */}
                        {resumeData.skills.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-[#1e3a8a] border-b border-slate-200 pb-1">{t.skills.toUpperCase()}</h4>
                            <div className="flex flex-wrap gap-1">
                              {resumeData.skills.map(sk => (
                                <span key={sk} className="text-[10px] bg-white text-slate-800 border border-slate-200 px-2 py-0.5 rounded font-bold shadow-3xs">{sk}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Certs and IT Competence */}
                        {resumeData.computerSkills.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-[#1e3a8a] border-b border-slate-200 pb-1">{t.computerSkills.toUpperCase()}</h4>
                            <div className="space-y-1.5">
                              {resumeData.computerSkills.map(cSkill => (
                                <div key={cSkill} className="text-[10px] font-bold text-slate-750 flex items-start gap-1">
                                  <Check className="w-3.5 h-3.5 text-[#1e3a8a] shrink-0 mt-0.5" />
                                  <span>{cSkill}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Certifications Block */}
                        {resumeData.certifications && resumeData.certifications.length > 0 && (
                          <div className="space-y-2 animate-fadeIn">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-[#1e3a8a] border-b border-slate-200 pb-1">{t.certifications.toUpperCase()}</h4>
                            <div className="space-y-1.5">
                              {resumeData.certifications.map(cert => (
                                <div key={cert} className="text-[10px] font-bold text-slate-750 flex items-start gap-1">
                                  <Award className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                  <span>{cert}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Languages list */}
                        {resumeData.languages.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-[#1e3a8a] border-b border-slate-200 pb-1">{t.languages.toUpperCase()}</h4>
                            <div className="space-y-1 bg-white p-2 rounded border border-slate-200 shadow-3xs">
                              {resumeData.languages.map(l => (
                                <div key={l.id} className="text-[10.5px] flex justify-between font-bold border-b last:border-b-0 border-slate-100 py-1 text-slate-800">
                                  <span>{l.language}</span>
                                  <span className="text-slate-450 text-[9.5px] italic font-normal">({getLocalizedLanguageLevel(l.level, lang)})</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right core text column */}
                      <div className={`flex-1 ${d.paddingRightCol} ${d.spacingClass} bg-white flex flex-col justify-start`}>
                        
                        {/* Summary profile */}
                        {resumeData.personalDetails.summary && (
                          <div className="space-y-1">
                            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#1e3a8a]">{t.summary.toUpperCase()}</h4>
                            <div className="h-0.5 bg-[#1e3a8a] w-12 mb-2"></div>
                            <p className="text-xs text-slate-700 leading-relaxed text-justify whitespace-pre-line">
                              {resumeData.personalDetails.summary}
                            </p>
                          </div>
                        )}

                        {/* Experience */}
                        {resumeData.workExperience.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#1e3a8a]">{t.workExperience.toUpperCase()}</h4>
                            <div className="h-0.5 bg-[#1e3a8a] w-12 mb-3"></div>
                            <div className={`space-y-4 ${d.itemSpacing}`}>
                              {resumeData.workExperience.map(job => (
                                <div key={job.id} className="space-y-1 text-xs">
                                  <div className="flex justify-between items-baseline">
                                    <span className="font-extrabold text-slate-900 text-[13px]">{job.position}</span>
                                    <span className="text-slate-500 text-[10px] font-semibold">{job.startDate} — {job.current ? t.current : job.endDate}</span>
                                  </div>
                                  <p className="text-slate-700 font-bold italic text-[11px]">{job.company}</p>
                                  {job.description && (
                                    <p className="text-slate-650 text-[11px] leading-relaxed whitespace-pre-line text-justify pl-2 border-l border-slate-200">
                                      {job.description}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Education */}
                        {resumeData.education.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#1e3a8a]">{t.education.toUpperCase()}</h4>
                            <div className="h-0.5 bg-[#1e3a8a] w-12 mb-3"></div>
                            <div className={d.itemSpacing}>
                              {resumeData.education.map(edu => (
                                <div key={edu.id} className="space-y-0.5 text-xs">
                                  <div className="flex justify-between items-baseline font-bold">
                                    <span className="text-slate-850">{edu.degree}</span>
                                    <span className="text-slate-400 text-[10px]">{edu.gradYear}</span>
                                  </div>
                                  <p className="text-slate-600 text-[11px] font-medium">{edu.school} {edu.fieldOfStudy ? `(${edu.fieldOfStudy})` : ""}</p>
                                  {edu.description && <p className="text-slate-500 text-[10.5px] italic pl-2 border-l border-slate-150">{edu.description}</p>}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. THE LUXURIOUS GEOMETRIC PREMIUM LAYOUT (theme === "premium") */}
                {theme === "premium" && (
                  <div className={`flex flex-col min-h-[700px] text-slate-850 bg-[#f8fafc] animate-fadeIn w-full ${isGeneratingPdf ? "border-0 rounded-none shadow-none" : "border border-slate-200 rounded-2xl overflow-hidden shadow-xs"}`}>
                    
                    {/* Dark Premium Banner Block */}
                    <div className="bg-[#1e293b] p-8 text-white relative overflow-hidden shrink-0">
                      <div className="absolute right-[-100px] top-[-50px] w-52 h-52 bg-slate-800 rounded-full opacity-[0.25] pointer-events-none"></div>
                      <div className="flex flex-row justify-between items-center gap-4 relative z-10">
                        <div className="space-y-1.5 flex-1">
                          <h3 className="text-2xl font-black uppercase tracking-wider text-white">
                            {resumeData.personalDetails.fullName || (lang === "uz" ? "Ism Familiya" : lang === "ru" ? "Имя Фамилия" : "Full Name")}
                          </h3>
                          <div className="h-0.5 bg-amber-500 w-16 mb-2"></div>
                          <p className="text-sm font-bold uppercase tracking-widest text-slate-300">
                            {resumeData.personalDetails.jobTitle || (lang === "uz" ? "Mutaxassis lavozimi" : lang === "ru" ? "Должность" : "Job Title")}
                          </p>
                        </div>
                        <div className="text-[11px] text-slate-300 space-y-1 font-sans text-right max-w-xs">
                          {resumeData.personalDetails.email && <p className="flex items-center justify-end gap-1.5">{resumeData.personalDetails.email} <Mail className="w-3 h-3 text-amber-400" /></p>}
                          {resumeData.personalDetails.phone && <p className="flex items-center justify-end gap-1.5">{resumeData.personalDetails.phone} <Phone className="w-3 h-3 text-amber-400" /></p>}
                          {resumeData.personalDetails.address && <p className="flex items-center justify-end gap-1.5">{resumeData.personalDetails.address} <MapPin className="w-3 h-3 text-amber-400" /></p>}
                        </div>
                      </div>
                    </div>

                    {/* Dual Column Layout Body */}
                    <div className="flex flex-row items-stretch flex-1 w-full">
                      
                      {/* Left Sidebar and Photo */}
                      <div className={`w-1/3 bg-[#1e293b] text-slate-100 ${d.paddingLeftCol} ${d.spacingClass} flex flex-col justify-start shrink-0 border-r border-[#1e293b]`}>
                        
                        {/* Premium custom oval/rectangular picture */}
                        {resumeData.personalDetails.photo && (
                          <div className="flex flex-col items-center pb-4">
                            <div className={`${d.avatarSize} border-2 border-slate-500 overflow-hidden shadow-2xl relative bg-slate-800 shrink-0 rounded-2xl hover:scale-102 transition-all duration-300`}>
                              <img 
                                src={resumeData.personalDetails.photo} 
                                alt="Profile Avatar" 
                                className={`w-full h-full rounded-2xl ${photoFit === "contain" ? "object-contain bg-white p-1" : "object-cover"}`}
                                referrerPolicy="no-referrer"
                                crossOrigin="anonymous"
                              />
                            </div>
                          </div>
                        )}

                        {/* Personal Highlights List in Side Panel */}
                        <div className="space-y-3 border-t border-slate-700/60 pt-4 text-[11px] font-sans">
                          {resumeData.personalDetails.age && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">{t.age}</span>
                              <span className="text-slate-100 font-bold">{resumeData.personalDetails.age}</span>
                            </div>
                          )}
                          {resumeData.personalDetails.educationLevel && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">{t.educationLevel}</span>
                              <span className="text-slate-100 font-bold">{resumeData.personalDetails.educationLevel}</span>
                            </div>
                          )}
                          {resumeData.personalDetails.military && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">{t.military}</span>
                              <span className="text-slate-100 font-bold">{resumeData.personalDetails.military}</span>
                            </div>
                          )}
                          {resumeData.personalDetails.driverLicense && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">{t.driverLicense}</span>
                              <span className="text-slate-100 font-bold">{resumeData.personalDetails.driverLicense}</span>
                            </div>
                          )}
                          {resumeData.personalDetails.monthlySalary && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">{t.monthlySalary}</span>
                              <span className="text-amber-400 font-black text-xs">{resumeData.personalDetails.monthlySalary}</span>
                            </div>
                          )}
                          {resumeData.personalDetails.telegram && (
                            <div className="flex flex-col leading-snug">
                              <span className="font-extrabold uppercase tracking-widest text-[#94a3b8] text-[9px]">Telegram</span>
                              <span className="text-sky-350 font-bold">{resumeData.personalDetails.telegram}</span>
                            </div>
                          )}
                        </div>

                        {/* Education lists in Gold Header styles */}
                        {resumeData.education.length > 0 && (
                          <div className="space-y-3 border-t border-slate-700/60 pt-4">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-amber-450 pb-0.5 flex items-center gap-1">
                              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                              {t.education}
                            </h4>
                            <div className="space-y-3 font-sans">
                              {resumeData.education.map((edu) => (
                                <div key={edu.id} className="space-y-0.5">
                                  <p className="text-[11px] font-extrabold text-white leading-snug">{edu.degree}</p>
                                  <p className="text-[10px] font-bold text-slate-300">{edu.school}</p>
                                  <p className="text-[10px] text-slate-400 font-medium italic">
                                    {edu.gradYear}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Skills in Side items list */}
                        {resumeData.skills.length > 0 && (
                          <div className="space-y-3 border-t border-slate-700/60 pt-4">
                            <h4 className="text-[11px] font-black uppercase tracking-wider text-amber-405 pb-0.5">{t.skills}</h4>
                            <div className="flex flex-wrap gap-1">
                              {resumeData.skills.map((skill) => (
                                <span key={skill} className="text-[10px] bg-slate-800 text-slate-200 px-2 py-0.5 font-bold rounded-md tracking-wider border border-slate-700">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right Main Column content */}
                      <div className={`flex-1 ${d.paddingRightCol} ${d.spacingClass} bg-white relative`}>
                        
                        {/* Pattern watermark */}
                        <div className="absolute inset-0 opacity-[0.012] pointer-events-none select-none z-0">
                          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="2"/>
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                          </svg>
                        </div>

                        <div className="relative z-10 space-y-6">
                          
                          {/* Summary Profile block */}
                          {resumeData.personalDetails.summary && (
                            <div className="space-y-1.5 flex flex-col justify-start">
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1e293b] border-b border-slate-200 pb-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-3 bg-amber-500 rounded-xs"></span>
                                {t.aboutMe}
                              </h4>
                              <p className="text-xs text-slate-650 leading-relaxed font-normal whitespace-pre-line text-justify">
                                {resumeData.personalDetails.summary}
                              </p>
                            </div>
                          )}

                          {/* Work Experience */}
                          {resumeData.workExperience.length > 0 && (
                            <div className="space-y-4">
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1e293b] border-b border-slate-200 pb-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-3 bg-amber-500 rounded-sm"></span>
                                {t.workExperience}
                              </h4>
                              <div className={d.itemSpacing}>
                                {resumeData.workExperience.map((job) => (
                                  <div key={job.id} className="space-y-1 text-xs">
                                    <div className="flex flex-col sm:flex-row justify-between sm:items-baseline gap-1">
                                      <span className="font-extrabold text-[#111827] text-[13px] font-sans">
                                        {job.position} <span className="font-medium text-slate-500 italic">— {job.company}</span>
                                      </span>
                                      <span className="italic text-slate-400 text-[10px] font-bold shrink-0">
                                        {job.startDate} — {job.current ? t.current : job.endDate}
                                      </span>
                                    </div>
                                    {job.description && (
                                      <p className="text-slate-600 leading-relaxed text-[11px] whitespace-pre-line pl-3 border-l-2 border-slate-200 text-justify">
                                        {job.description}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Tech certifications and computer skills info list in gold container */}
                          {resumeData.computerSkills.length > 0 && (
                            <div className="space-y-1.5">
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1e293b] border-b border-slate-200 pb-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-3 bg-amber-500 rounded-sm"></span>
                                {t.computerSkills}
                              </h4>
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                {resumeData.computerSkills.map((cSkill) => (
                                  <div key={cSkill} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-150 text-[10.5px] font-bold text-slate-700">
                                    <Award className="w-4 h-4 text-amber-500 shrink-0" />
                                    <span>{cSkill}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Certifications Block in gold container */}
                          {resumeData.certifications && resumeData.certifications.length > 0 && (
                            <div className="space-y-1.5 animate-fadeIn">
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1e293b] border-b border-slate-200 pb-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-3 bg-amber-500 rounded-sm"></span>
                                {t.certifications}
                              </h4>
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                {resumeData.certifications.map((cert) => (
                                  <div key={cert} className="flex items-center gap-2 p-2 bg-amber-50/30 rounded-lg border border-amber-100 text-[10.5px] font-bold text-slate-700">
                                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                                    <span>{cert}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Languages display list */}
                          {resumeData.languages.length > 0 && (
                            <div className="space-y-1.5 pt-1">
                              <h4 className="text-[11px] font-black uppercase tracking-widest text-[#1e293b] border-b border-slate-200 pb-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-3 bg-amber-500 rounded-sm"></span>
                                {t.languages}
                              </h4>
                              <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-800">
                                {resumeData.languages.map((l) => (
                                  <span key={l.id} className="bg-amber-50/50 border border-amber-100 text-amber-900 px-2.5 py-1 rounded-md text-[10px]">
                                    {l.language}: <span className="font-extrabold text-amber-600">{getLocalizedLanguageLevel(l.level, lang)}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-bold tracking-wider">
                            <span>{t.generatedBy}</span>
                            <span>★★★★★</span>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
      </section>

      </div>

      {/* Decorative footer label (No Printing) */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-400 font-bold tracking-wider no-print">
        {t.generatedBy} • © 2026 Resyume AI Engine.
      </footer>

      {/* ========================================== */}
      {/* OVERLAY MODALS FOR UTILITIES AND PAYMENT  */}
      {/* ========================================== */}



      {/* 3. Image Zoom / Lightbox Modal Overlay */}
      {zoomImage && (
        <div id="screenshot-zoomer" className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-55 p-4 cursor-zoom-out no-print" onClick={() => setZoomImage(null)}>
          <div className="relative max-w-4xl max-h-[85vh] overflow-auto rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={zoomImage} className="w-full h-auto object-contain max-h-[80vh] bg-white border border-slate-200" alt="expanded receipt overlay" />
            <button 
              type="button"
              onClick={() => setZoomImage(null)}
              className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 transition-all cursor-pointer border-0 shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 4. Beautiful HD PDF Generation Loading Overlay */}
      <AnimatePresence>
        {isGeneratingPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md flex items-center justify-center z-[200] no-print p-4 pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="bg-white rounded-3xl shadow-2xl p-6 xs:p-8 max-w-sm w-full border border-slate-100 flex flex-col items-center text-center relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {pdfError ? (
                <div className="w-full text-center">
                  {/* Top orange line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 to-rose-500 animate-pulse" />
                  
                  {/* Alert Icon */}
                  <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-4 mx-auto shadow-xs">
                    <X className="w-8 h-8 text-rose-500 stroke-[3px]" />
                  </div>

                  <h3 className="text-base font-black text-rose-600 tracking-tight leading-tight select-none">
                    {lang === "uz" ? "PDF yaratishda xatolik yuz berdi" : lang === "ru" ? "Ошибка создания PDF" : "PDF Generation Failed"}
                  </h3>
                  
                  <p className="text-[11px] text-slate-500 font-semibold mt-1.5 max-w-[270px] mx-auto leading-relaxed select-none">
                    {lang === "uz" ? "Brauzeringizda rezyume sahifasini rasmga o'tkazish muvaffaqiyatsiz bo'ldi. Lekin xavotirlanmang, quyidagi variantlar yordamida yuklashingiz mumkin:" :
                     lang === "ru" ? "Не удалось преобразовать страницу резюме в картинку. Пожалуйста, воспользуйтесь альтернативой:" :
                     "The browser experienced an issue rendering the PDF image. Don't worry, you can easily save using these options:"}
                  </p>

                  {/* Tech details panel with expandable diagnostics */}
                  <details className="w-full text-left my-4 select-none bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
                    <summary className="px-3.5 py-2 text-[10px] font-bold text-slate-550 cursor-pointer hover:bg-slate-100 transition-colors flex items-center justify-between">
                      <span>{lang === "uz" ? "📋 Texnik tafsilotlar (Logs)" : lang === "ru" ? "📋 Технические детали (Логи)" : "📋 Technical Details (Logs)"}</span>
                    </summary>
                    <div className="p-3 border-t border-slate-100 bg-slate-950 text-slate-200 font-mono text-[9px] max-h-36 overflow-y-auto leading-normal whitespace-pre-wrap text-left select-text">
                      <div className="text-rose-400 font-bold mb-1">Error: {pdfError}</div>
                      {pdfDebugLog.map((logLine, idx) => (
                        <div key={idx} className="border-b border-slate-900/40 pb-0.5 last:border-0">{logLine}</div>
                      ))}
                    </div>
                  </details>

                  {/* Actions Block */}
                  <div className="space-y-2.5 w-full">
                    {/* 1. Retry Button */}
                    <button
                      type="button"
                      onClick={() => handlePrint()}
                      className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black tracking-tight rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-indigo-600/10 active:scale-[0.98]"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span>{lang === "uz" ? "Qayta urinib ko'rish" : lang === "ru" ? "Повторить попытку" : "Retry Generation"}</span>
                    </button>

                    {/* 2. Print driver Fallback */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsGeneratingPdf(false);
                        setTimeout(() => {
                          window.print();
                        }, 300);
                      }}
                      className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-black tracking-tight rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-emerald-500/10 active:scale-[0.98]"
                    >
                      <Layout className="w-4 h-4" />
                      <span>{lang === "uz" ? "Tahrirdan saqlash (Browser Print) 🖨️" : lang === "ru" ? "Сохранить вручную (Печать) 🖨️" : "Save via Browser Print 🖨️"}</span>
                    </button>

                    {/* 3. Give manual Close */}
                    <button
                      type="button"
                      onClick={() => setIsGeneratingPdf(false)}
                      className="w-full py-2 border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-600 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                    >
                      {lang === "uz" ? "Yopish" : lang === "ru" ? "Закрыть" : "Close"}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 animate-pulse" />

              {/* Dynamic Icon Ring */}
              <div className="relative w-20 h-20 mb-6 flex items-center justify-center select-none">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                {pdfGenerationStep < 4 && (
                  <motion.div 
                    className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-600 border-l-indigo-600"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  />
                )}

                {/* Outer pulsing ring */}
                {pdfGenerationStep < 4 && (
                  <div className="absolute w-14 h-14 bg-indigo-50 rounded-full animate-ping animate-duration-1500 opacity-50" />
                )}

                {/* Center Icon circle */}
                <div className={`relative w-14 h-14 ${pdfGenerationStep === 4 ? "bg-emerald-50" : "bg-indigo-50"} rounded-full flex items-center justify-center shadow-xs`}>
                  <AnimatePresence mode="wait">
                    {pdfGenerationStep === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Layout className="w-5 h-5 text-indigo-600 animate-pulse" />
                      </motion.div>
                    )}
                    {pdfGenerationStep === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Sparkles className="w-5 h-5 text-indigo-600 animate-spin animate-duration-3000" />
                      </motion.div>
                    )}
                    {pdfGenerationStep === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Download className="w-5 h-5 text-indigo-600 animate-bounce" />
                      </motion.div>
                    )}
                    {pdfGenerationStep === 4 && (
                      <motion.div
                        key="step-4"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1.1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 420, damping: 14 }}
                        className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-md shadow-emerald-500/20"
                      >
                        <Check className="w-5 h-5 stroke-[3.5]" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Step title and interactive sub-details */}
              <div className="min-h-[80px] flex flex-col justify-center mb-5 select-none">
                <h3 className="text-base font-black text-slate-800 tracking-tight leading-tight">
                  {lang === "uz" ? (
                    pdfGenerationStep === 1 ? "Rezyume tayyorlanmoqda..." :
                    pdfGenerationStep === 2 ? "HD rasm tayyorlanmoqda..." :
                    pdfGenerationStep === 3 ? "PDF hujjat shakllantirilmoqda..." :
                    "Rezyume muvaffaqiyatli saqlandi!"
                  ) : lang === "ru" ? (
                    pdfGenerationStep === 1 ? "Подготовка разметки..." :
                    pdfGenerationStep === 2 ? "Генерация HD изображения..." :
                    pdfGenerationStep === 3 ? "Формирование структуры PDF..." :
                    "Файл сохранен успешно!"
                  ) : (
                    pdfGenerationStep === 1 ? "Preparing layout..." :
                    pdfGenerationStep === 2 ? "Rendering HD image segments..." :
                    pdfGenerationStep === 3 ? "Assembling PDF document..." :
                    "Downloaded successfully!"
                  )}
                </h3>
                <p className="text-[11px] text-slate-450 font-semibold tracking-tight mt-1.5 max-w-[270px] leading-relaxed">
                  {lang === "uz" ? (
                    pdfGenerationStep === 1 ? "Hujjat chetlari, shrift va soyali ramkalar optimal ko'rinishga keltirilmoqda" :
                    pdfGenerationStep === 2 ? "Sahifa yuqori pikselli tiniq rasm formatiga o'tkazilmoqda" :
                    pdfGenerationStep === 3 ? "A4 varoq o'lchami bo'yicha yakuniy PDF yozilmoqda" :
                    "Tabriklaymiz, professional rezyume faylingiz yuklab olindi!"
                  ) : lang === "ru" ? (
                    pdfGenerationStep === 1 ? "Корректировка отступов, шрифтов и убирание рамок редактора" :
                    pdfGenerationStep === 2 ? "Отрисовка всех блоков резюме в сверхчеткие пиксели" :
                    pdfGenerationStep === 3 ? "Размещение скриншота на векторных границах листа A4" :
                    "Ваш качественный файл резюме готов к печати и отправке!"
                  ) : (
                    pdfGenerationStep === 1 ? "Adjusting document dimensions, margins, and disabling editor bounds" :
                    pdfGenerationStep === 2 ? "Pixel-perfect rasterization of your personalized CV elements" :
                    pdfGenerationStep === 3 ? "Fitting capture precisely to A4 guidelines and saving file" :
                    "Pristine vector-wrapped PDF resume download started!"
                  )}
                </p>
              </div>

              {/* Progress track */}
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-6 relative">
                <motion.div 
                  className={`h-full rounded-full ${pdfGenerationStep === 4 ? "bg-emerald-500" : "bg-indigo-600"}`}
                  initial={{ width: "10%" }}
                  animate={{ 
                    width: pdfGenerationStep === 1 ? "25%" :
                           pdfGenerationStep === 2 ? "60%" :
                           pdfGenerationStep === 3 ? "85%" : "100%"
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>

              {/* Steps Progress Check list */}
              <div className="w-full text-left bg-slate-50 border border-slate-100/80 rounded-2xl p-4 space-y-3.5 select-none">
                {/* Step 1 */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center">
                      {pdfGenerationStep > 1 ? (
                        <div className="w-4.5 h-4.5 bg-emerald-500 text-white rounded-full flex items-center justify-center scale-100">
                          <Check className="w-3.5 h-3.5 stroke-[4.0]" />
                        </div>
                      ) : pdfGenerationStep === 1 ? (
                        <div className="w-4.5 h-4.5 rounded-full border-2 border-indigo-600 animate-pulse flex items-center justify-center">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
                        </div>
                      ) : (
                        <div className="w-4.5 h-4.5 rounded-full border border-slate-300 bg-white" />
                      )}
                    </div>
                    <span className={pdfGenerationStep > 1 ? "text-slate-400 line-through" : pdfGenerationStep === 1 ? "text-slate-800" : "text-slate-400"}>
                      {lang === "uz" ? "Shablonni to'g'rilash" : lang === "ru" ? "Форматирование" : "Layout fitting"}
                    </span>
                  </div>
                  {pdfGenerationStep > 1 && <span className="text-[9px] text-emerald-600 font-extrabold uppercase bg-emerald-50 px-1.5 py-0.5 rounded-md">{lang === "uz" ? "Tayyor" : lang === "ru" ? "Готово" : "OK"}</span>}
                </div>

                {/* Step 2 */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center">
                      {pdfGenerationStep > 2 ? (
                        <div className="w-4.5 h-4.5 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[4.0]" />
                        </div>
                      ) : pdfGenerationStep === 2 ? (
                        <div className="w-4.5 h-4.5 rounded-full border-2 border-indigo-600 animate-pulse flex items-center justify-center">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
                        </div>
                      ) : (
                        <div className="w-4.5 h-4.5 rounded-full border border-slate-300 bg-white" />
                      )}
                    </div>
                    <span className={pdfGenerationStep > 2 ? "text-slate-400 line-through" : pdfGenerationStep === 2 ? "text-slate-800" : "text-slate-400"}>
                      {lang === "uz" ? "HD rasm segmenti" : lang === "ru" ? "Генерация графики" : "Rasterizing design"}
                    </span>
                  </div>
                  {pdfGenerationStep > 2 && <span className="text-[9px] text-emerald-600 font-extrabold uppercase bg-emerald-50 px-1.5 py-0.5 rounded-md">{lang === "uz" ? "Tayyor" : lang === "ru" ? "Готово" : "OK"}</span>}
                </div>

                {/* Step 3 */}
                <div className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center">
                      {pdfGenerationStep > 3 ? (
                        <div className="w-4.5 h-4.5 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[4.0]" />
                        </div>
                      ) : pdfGenerationStep === 3 ? (
                        <div className="w-4.5 h-4.5 rounded-full border-2 border-indigo-600 animate-pulse flex items-center justify-center">
                          <div className="w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
                        </div>
                      ) : (
                        <div className="w-4.5 h-4.5 rounded-full border border-slate-300 bg-white" />
                      )}
                    </div>
                    <span className={pdfGenerationStep > 3 ? "text-slate-400 line-through" : pdfGenerationStep === 3 ? "text-slate-800" : "text-slate-400"}>
                      {lang === "uz" ? "Vector PDF yaratish" : lang === "ru" ? "Сборка PDF файла" : "A4 Compilation"}
                    </span>
                  </div>
                  {pdfGenerationStep > 3 && <span className="text-[9px] text-emerald-600 font-extrabold uppercase bg-emerald-50 px-1.5 py-0.5 rounded-md">{lang === "uz" ? "Tayyor" : lang === "ru" ? "Готово" : "OK"}</span>}
                </div>
              </div>

              {/* Telegram Delivery Status / Push Notification */}
              {pdfGenerationStep === 4 && sentToTelegram && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full mt-4 p-3 bg-indigo-50 border border-indigo-100/50 rounded-2xl flex items-center gap-3 text-left"
                >
                  <div className="w-7 h-7 bg-indigo-600 text-white rounded-full flex items-center justify-center flex-shrink-0 animate-bounce">
                    <Send className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-indigo-950">
                      {lang === "uz" ? "Telegram Botga yuborildi!" : lang === "ru" ? "Отправлено боту!" : "Sent via Telegram!"}
                    </h5>
                    <p className="text-[9px] text-indigo-700/85 font-semibold leading-snug mt-0.5">
                      {lang === "uz" ? "PDF fayl Telegram botimiz chatiga yuborildi. O'sha yerdan ham olishingiz mumkin." : 
                       lang === "ru" ? "Файл PDF успешно отправлен в наш чат-бот. Вы также найдете его там." : 
                       "The PDF was sent to our Telegram Bot chat. You can access it directly there."}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* SHARING & DOWNLOAD OPTIONS FOR DESKTOP & MOBILE DEVICES */}
              {pdfGenerationStep === 4 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full mt-4 space-y-2 select-none"
                >
                  {/* Share alert notification block */}
                  <AnimatePresence>
                    {shareNotification && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="w-full p-2.5 text-[11px] font-bold text-center text-emerald-850 bg-emerald-50 border border-emerald-100 rounded-2xl"
                      >
                        {shareNotification}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 1. Primary Download Handler using direct Real Server URL (failsafe in all webviews) */}
                  <a
                    href={tempPdfId ? `/api/download-temp-pdf/${tempPdfId}` : pdfBlobUrl || "#"}
                    download={`${resumeData.personalDetails.fullName ? resumeData.personalDetails.fullName.replace(/[^a-zA-Z0-9]/g, "_") : "rezyume"}_ai.pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white text-xs font-black tracking-tight rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/10 cursor-pointer text-center"
                  >
                    <Download className="w-4 h-4 animate-bounce" />
                    <span>
                      {lang === "uz" ? "Telefonga yuklab olish" : 
                       lang === "ru" ? "Скачать на телефон" : 
                       "Download to Phone"}
                    </span>
                  </a>

                  {/* 2. System Native Share Action (for iPhone / Android Share Sheets) */}
                  <button
                    type="button"
                    onClick={() => handleNativeShare()}
                    className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs font-black tracking-tight rounded-2xl flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-600/10 cursor-pointer text-center"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>
                      {lang === "uz" ? "Tizim orqali ulashish (Share)" : 
                       lang === "ru" ? "Поделиться файлом (Share)" : 
                       "Share PDF File (Share)"}
                    </span>
                  </button>

                  {/* 3. Copy Link directly for WebView escape (Telegram Mini App special hack) */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyLink()}
                      className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-slate-200"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === "uz" ? "Havolani nusxalash" : lang === "ru" ? "Копировать ссылку" : "Copy Link"}</span>
                    </button>

                    <a
                      href={tempPdfId ? `/api/download-temp-pdf/${tempPdfId}` : pdfBlobUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-extrabold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-slate-200 text-center"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{lang === "uz" ? "Faylni ochish" : lang === "ru" ? "Открыть PDF" : "Open PDF"}</span>
                    </a>
                  </div>
                </motion.div>
              )}

              {/* Close restriction warnings */}
              {pdfGenerationStep < 4 && (
                <p className="text-[10px] text-slate-450 font-extrabold mt-4 leading-normal max-w-[260px] select-none">
                  {lang === "uz" ? "⚠️ Sahifani yopmang yoki yuklashni to'xtatmang!" : 
                   lang === "ru" ? "⚠️ Не перезагружайте и не закрывайте эту вкладку!" : 
                   "⚠️ Please keep this window open and active!"}
                </p>
              )}

              {/* Close action overlay button when ready */}
              {pdfGenerationStep === 4 && (
                <button
                  type="button"
                  onClick={() => setIsGeneratingPdf(false)}
                  className="mt-4 px-4 py-1.5 border border-slate-200 hover:border-slate-300 text-slate-400 hover:text-slate-600 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  {lang === "uz" ? "Yopish" : lang === "ru" ? "Закрыть" : "Close"}
                </button>
              )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>





    </div>
  );
}
