import { createContext, useContext } from "react";
import { languages, type Language } from "./data/languages";

const keys =
  "home projects skills about contact available role view download talk filter featured all education research toolbox portfolio background email name message draft send cv overview workflow features technology challenge next source site back private collaboration public matches none demo preview projectUnavailable contactIntro intro availabilityText aboutIntro language skip".split(
    " ",
  );
const rows: Record<Language, string> = {
  en: "Home|Projects|Skills|About|Contact|Open to Internships & Remote Opportunities|Software Developer|View projects|Download CV|Let’s talk|Filter projects|Featured|All|Education|Experience & research|Toolbox|Selected projects|Background|Email|Name|Message|Open email draft|Send message|Preview CV|Overview|Architecture|Capabilities|Technology|Engineering challenge|Possible next step|View repository|Project website|Back to projects|Private project|Collaboration|Public repository|Related projects|No matching projects|Interactive demonstration|Interface preview|Project unavailable|I welcome internship, remote software development and collaboration inquiries.|I study Computer Science at FAST-NUCES Peshawar and build full-stack applications and machine learning systems.|I’m open to internships, remote software roles and collaboration on meaningful projects.|My work spans software engineering, applied machine learning, databases and interactive 3D applications.|Language|Skip navigation",
  de: "Start|Projekte|Kenntnisse|Über mich|Kontakt|Offen für Praktika und Remote-Stellen|Softwareentwickler|Projekte ansehen|Lebenslauf herunterladen|Kontakt aufnehmen|Projekte filtern|Ausgewählt|Alle|Ausbildung|Erfahrung und Forschung|Werkzeuge|Ausgewählte Projekte|Werdegang|E-Mail|Name|Nachricht|E-Mail-Entwurf öffnen|Nachricht senden|Lebenslauf ansehen|Übersicht|Architektur|Funktionen|Technologien|Technische Herausforderung|Möglicher nächster Schritt|Repository ansehen|Projektwebsite|Zurück zu den Projekten|Privates Projekt|Zusammenarbeit|Öffentliches Repository|Verwandte Projekte|Keine passenden Projekte|Interaktive Demonstration|Oberflächenvorschau|Projekt nicht verfügbar|Ich freue mich über Anfragen zu Praktika, Remote-Stellen und Zusammenarbeit.|Ich studiere Informatik an der FAST-NUCES Peshawar und entwickle Full-Stack-Anwendungen sowie Machine-Learning-Systeme.|Ich bin offen für Praktika, Remote-Stellen und die Mitarbeit an sinnvollen Projekten.|Meine Arbeit umfasst Softwareentwicklung, angewandtes maschinelles Lernen, Datenbanken und interaktive 3D-Anwendungen.|Sprache|Navigation überspringen",
  fr: "Accueil|Projets|Compétences|À propos|Contact|Disponible pour des stages et des postes à distance|Développeur logiciel|Voir les projets|Télécharger le CV|Me contacter|Filtrer les projets|À la une|Tous|Formation|Expérience et recherche|Outils|Projets sélectionnés|Parcours|E-mail|Nom|Message|Ouvrir un brouillon|Envoyer le message|Aperçu du CV|Présentation|Architecture|Fonctionnalités|Technologies|Défi technique|Suite possible|Voir le dépôt|Site du projet|Retour aux projets|Projet privé|Collaboration|Dépôt public|Projets associés|Aucun projet correspondant|Démonstration interactive|Aperçu de l’interface|Projet indisponible|Je suis disponible pour des stages, des postes à distance et des collaborations en développement logiciel.|J’étudie l’informatique à FAST-NUCES Peshawar et je développe des applications full stack et des systèmes d’apprentissage automatique.|Je recherche un stage, un poste à distance ou une collaboration sur un projet utile.|Je travaille sur le génie logiciel, l’apprentissage automatique appliqué, les bases de données et les applications 3D interactives.|Langue|Ignorer la navigation",
  es: "Inicio|Proyectos|Habilidades|Sobre mí|Contacto|Disponible para prácticas y trabajo remoto|Desarrollador de software|Ver proyectos|Descargar CV|Hablemos|Filtrar proyectos|Destacados|Todos|Formación|Experiencia e investigación|Herramientas|Proyectos seleccionados|Trayectoria|Correo|Nombre|Mensaje|Abrir borrador de correo|Enviar mensaje|Vista previa del CV|Resumen|Arquitectura|Funciones|Tecnologías|Reto técnico|Posible siguiente paso|Ver repositorio|Web del proyecto|Volver a proyectos|Proyecto privado|Colaboración|Repositorio público|Proyectos relacionados|No hay proyectos que coincidan|Demostración interactiva|Vista previa de la interfaz|Proyecto no disponible|Estoy disponible para prácticas, puestos remotos y colaboraciones de desarrollo de software.|Estudio informática en FAST-NUCES Peshawar y desarrollo aplicaciones full stack y sistemas de aprendizaje automático.|Me interesan las prácticas, el trabajo remoto y la colaboración en proyectos útiles.|Trabajo en ingeniería de software, aprendizaje automático aplicado, bases de datos y aplicaciones 3D interactivas.|Idioma|Saltar la navegación",
  zh: "首页|项目|技能|关于|联系|欢迎实习及远程工作机会|软件开发者|查看项目|下载简历|联系我|筛选项目|精选|全部|教育|经验与研究|工具|精选项目|背景|电子邮件|姓名|留言|打开邮件草稿|发送留言|预览简历|概览|架构|功能|技术|工程挑战|后续方向|查看代码仓库|项目网站|返回项目|私有项目|协作项目|公开仓库|相关项目|没有匹配的项目|交互演示|界面预览|项目不可用|欢迎联系我讨论实习、远程软件开发岗位或项目合作。|我在 FAST-NUCES Peshawar 学习计算机科学，开发全栈应用和机器学习系统。|我正在寻找实习、远程软件岗位，并愿意参与有意义的项目合作。|我的工作涉及软件工程、应用机器学习、数据库和交互式 3D 应用。|语言|跳过导航",
  ar: "الرئيسية|المشاريع|المهارات|نبذة عني|التواصل|متاح للتدريب والعمل عن بُعد|مطوّر برمجيات|عرض المشاريع|تنزيل السيرة الذاتية|تواصل معي|تصفية المشاريع|المميّزة|الكل|التعليم|الخبرة والبحث|الأدوات|مشاريع مختارة|الخلفية|البريد الإلكتروني|الاسم|الرسالة|فتح مسودة بريد|إرسال الرسالة|معاينة السيرة الذاتية|نظرة عامة|البنية التقنية|الوظائف|التقنيات|التحدي التقني|خطوة تالية محتملة|عرض المستودع|موقع المشروع|العودة للمشاريع|مشروع خاص|مشروع تعاوني|مستودع عام|مشاريع ذات صلة|لا توجد مشاريع مطابقة|عرض تفاعلي|معاينة الواجهة|المشروع غير متاح|أرحّب بفرص التدريب والعمل عن بُعد والتعاون في تطوير البرمجيات.|أدرس علوم الحاسوب في FAST-NUCES Peshawar وأطوّر تطبيقات متكاملة وأنظمة تعلّم آلي.|أنا متاح للتدريب والعمل البرمجي عن بُعد والتعاون في مشاريع مفيدة.|يشمل عملي هندسة البرمجيات والتعلّم الآلي التطبيقي وقواعد البيانات وتطبيقات ثلاثية الأبعاد تفاعلية.|اللغة|تخطّي التنقّل",
  ur: "صفحۂ اول|منصوبے|مہارتیں|تعارف|رابطہ|انٹرن شپ اور ریموٹ مواقع کے لیے دستیاب|سافٹ ویئر ڈویلپر|منصوبے دیکھیں|سی وی ڈاؤن لوڈ کریں|رابطہ کریں|منصوبے چھانٹیں|نمایاں|تمام|تعلیم|تجربہ اور تحقیق|ٹولز|منتخب منصوبے|پس منظر|ای میل|نام|پیغام|ای میل کا مسودہ کھولیں|پیغام بھیجیں|سی وی دیکھیں|جائزہ|تکنیکی ساخت|خصوصیات|ٹیکنالوجی|تکنیکی چیلنج|ممکنہ اگلا قدم|ریپوزٹری دیکھیں|منصوبے کی ویب سائٹ|منصوبوں پر واپس جائیں|نجی منصوبہ|مشترکہ منصوبہ|عوامی ریپوزٹری|متعلقہ منصوبے|کوئی متعلقہ منصوبہ نہیں ملا|انٹرایکٹو مظاہرہ|انٹرفیس کا نمونہ|منصوبہ دستیاب نہیں|انٹرن شپ، ریموٹ سافٹ ویئر ملازمت اور تعاون کی پیشکشوں کا خیرمقدم ہے۔|میں FAST-NUCES پشاور میں کمپیوٹر سائنس پڑھتا ہوں اور فل اسٹیک ایپلی کیشنز اور مشین لرننگ سسٹمز بناتا ہوں۔|میں انٹرن شپ، ریموٹ سافٹ ویئر ملازمت اور بامقصد منصوبوں میں تعاون کے لیے دستیاب ہوں۔|میرا کام سافٹ ویئر انجینئرنگ، عملی مشین لرننگ، ڈیٹابیس اور انٹرایکٹو تھری ڈی ایپلی کیشنز پر مشتمل ہے۔|زبان|نیویگیشن چھوڑیں",
  hi: "मुखपृष्ठ|प्रोजेक्ट|कौशल|परिचय|संपर्क|इंटर्नशिप और रिमोट अवसरों के लिए उपलब्ध|सॉफ़्टवेयर डेवलपर|प्रोजेक्ट देखें|सीवी डाउनलोड करें|संपर्क करें|प्रोजेक्ट फ़िल्टर करें|चुनिंदा|सभी|शिक्षा|अनुभव और शोध|टूल|चुनिंदा प्रोजेक्ट|पृष्ठभूमि|ईमेल|नाम|संदेश|ईमेल का ड्राफ़्ट खोलें|संदेश भेजें|सीवी देखें|परिचय|आर्किटेक्चर|सुविधाएँ|तकनीक|तकनीकी चुनौती|संभावित अगला चरण|रिपॉज़िटरी देखें|प्रोजेक्ट वेबसाइट|प्रोजेक्ट पर वापस जाएँ|निजी प्रोजेक्ट|सहयोग|सार्वजनिक रिपॉज़िटरी|संबंधित प्रोजेक्ट|कोई प्रोजेक्ट नहीं मिला|इंटरैक्टिव प्रदर्शन|इंटरफ़ेस का पूर्वावलोकन|प्रोजेक्ट उपलब्ध नहीं है|इंटर्नशिप, रिमोट सॉफ़्टवेयर भूमिकाओं और सहयोग के प्रस्तावों का स्वागत है।|मैं FAST-NUCES पेशावर में कंप्यूटर विज्ञान पढ़ता हूँ और फ़ुल-स्टैक ऐप व मशीन लर्निंग सिस्टम बनाता हूँ।|मैं इंटर्नशिप, रिमोट सॉफ़्टवेयर भूमिकाओं और सार्थक प्रोजेक्ट में सहयोग के लिए उपलब्ध हूँ।|मेरा काम सॉफ़्टवेयर इंजीनियरिंग, अनुप्रयुक्त मशीन लर्निंग, डेटाबेस और इंटरैक्टिव 3D ऐप पर केंद्रित है।|भाषा|नेविगेशन छोड़ें",
};
const catalogs = Object.fromEntries(
  Object.entries(rows).map(([language, row]) => [
    language,
    Object.fromEntries(
      row.split("|").map((value, index) => [keys[index], value]),
    ),
  ]),
);
export const LocaleContext = createContext<{
  language: Language;
  t: (key: string) => string;
}>({ language: "en", t: (key) => catalogs.en[key] ?? key });
export function getLocale(language: Language) {
  return {
    language,
    t: (key: string) => catalogs[language][key] ?? catalogs.en[key] ?? key,
  };
}
export function useLocale() {
  return useContext(LocaleContext);
}
export function currentLanguage(): Language {
  const requested = new URLSearchParams(location.search).get("lang");
  const persisted = (() => {
    try {
      return localStorage.getItem("portfolio-language");
    } catch {
      return null;
    }
  })();
  const candidates = [
    requested,
    document.documentElement.dataset.locale === "en"
      ? null
      : document.documentElement.dataset.locale,
    persisted,
  ];
  return (candidates.find((code) => code && Object.hasOwn(languages, code)) ??
    "en") as Language;
}
