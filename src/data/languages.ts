export const languages = {
  en: "English",
  ur: "اردو",
  hi: "हिन्दी",
  ar: "العربية",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  zh: "简体中文",
} as const;
export type Language = keyof typeof languages;
export const rtl = (language: Language) =>
  language === "ur" || language === "ar";
export const pageDescriptions: Record<Language, string> = {
  en: "Roshan Jagdesh builds full-stack applications and machine learning systems. Open to internships, remote roles, and software collaboration.",
  ur: "روشن جگدیش فل اسٹیک ایپلی کیشنز اور مشین لرننگ سسٹمز بناتے ہیں۔ انٹرن شپ، ریموٹ ملازمت اور سافٹ ویئر تعاون کے لیے دستیاب ہیں۔",
  hi: "रोशन जगदीश फ़ुल-स्टैक ऐप और मशीन लर्निंग सिस्टम बनाते हैं। इंटर्नशिप, रिमोट नौकरी और सॉफ़्टवेयर सहयोग के लिए उपलब्ध हैं।",
  ar: "يطوّر روشان جاغديش تطبيقات متكاملة وأنظمة تعلّم آلي. متاح للتدريب والعمل عن بُعد والتعاون في تطوير البرمجيات.",
  de: "Roshan Jagdesh entwickelt Full-Stack-Anwendungen und Machine-Learning-Systeme. Offen für Praktika, Remote-Stellen und Softwareprojekte.",
  fr: "Roshan Jagdesh crée des applications full stack et des systèmes d’apprentissage automatique. Disponible pour des stages, des postes à distance et des collaborations.",
  es: "Roshan Jagdesh desarrolla aplicaciones full stack y sistemas de aprendizaje automático. Disponible para prácticas, puestos en remoto y colaboraciones.",
  zh: "Roshan Jagdesh 开发全栈应用和机器学习系统，欢迎实习、远程工作及软件项目合作机会。",
};
