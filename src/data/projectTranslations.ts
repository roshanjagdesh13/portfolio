import type { Language } from "./languages";
import type { ProjectItem } from "./projects";

const summaries: Record<string, string> = {
  work: "Python-Übungen zu Ausreißern, Modellbewertung und Graphsuche.|Exercices Python sur les valeurs aberrantes, l’évaluation des modèles et la recherche dans les graphes.|Ejercicios de Python sobre valores atípicos, evaluación de modelos y búsqueda en grafos.|涵盖异常值分析、模型评估和图搜索的 Python 练习。|تمارين Python لتحليل القيم الشاذة وتقييم النماذج والبحث في الرسوم البيانية.|آؤٹ لائرز، ماڈل کی جانچ اور گراف سرچ کی Python مشقیں۔|आउटलायर विश्लेषण, मॉडल मूल्यांकन और ग्राफ़ खोज के Python अभ्यास।",
  finomaly:
    "Bewertet Banktransaktionen anhand von Regeln und ML-Modellen und erklärt Warnsignale für Analysten.|Évalue le risque des transactions bancaires par règles et modèles ML et explique les alertes aux analystes.|Evalúa el riesgo de transacciones con reglas y modelos de ML y explica las alertas a los analistas.|结合规则与机器学习评估银行交易风险，并向分析人员解释告警。|يقيّم مخاطر المعاملات المصرفية بالقواعد والنماذج ويوضّح التنبيهات للمحللين.|قواعد اور مشین لرننگ سے بینک لین دین کا خطرہ جانچتا اور تجزیہ کاروں کو انتباہ کی وجہ بتاتا ہے۔|नियमों और मशीन लर्निंग से बैंक लेनदेन का जोखिम आँकता है और विश्लेषकों को चेतावनी का कारण बताता है।",
  "ai-lab-magic":
    "Klassifiziert Teleskopereignisse und vergleicht ML-Modelle in einer Streamlit-Anwendung.|Classe les événements du télescope et compare les modèles dans une application Streamlit.|Clasifica eventos del telescopio y compara modelos en una aplicación Streamlit.|分类望远镜观测事件，并在 Streamlit 应用中比较模型。|يصنّف أحداث التلسكوب ويقارن النماذج في تطبيق Streamlit.|دوربین کے واقعات کی درجہ بندی اور Streamlit میں ماڈلز کا موازنہ کرتا ہے۔|दूरबीन की घटनाओं को वर्गीकृत करता है और Streamlit में मॉडल की तुलना करता है।",
  "pakistan-transparent-web":
    "Macht öffentliche Projektbudgets und Fortschritte per Weboberfläche und QR-Suche sichtbar.|Présente les budgets et l’avancement des projets publics avec recherche par QR.|Muestra presupuestos y avances de obras públicas con búsqueda mediante QR.|通过网页和二维码查询公共工程预算与进度。|يعرض ميزانيات المشاريع العامة وتقدّمها عبر الويب والبحث برمز QR.|ویب اور QR تلاش کے ذریعے عوامی منصوبوں کے بجٹ اور پیش رفت دکھاتا ہے۔|वेब और QR खोज से सार्वजनिक परियोजनाओं के बजट और प्रगति दिखाता है।",
  "3d-cube-puzzle-webxr":
    "Interaktives 3D-Farbrätsel mit drehbarem Würfel und WebXR-Unterstützung.|Puzzle de couleurs en 3D avec cube orientable et prise en charge de WebXR.|Rompecabezas de colores en 3D con cubo giratorio y compatibilidad con WebXR.|可旋转立方体的 3D 颜色谜题，支持 WebXR。|لغز ألوان ثلاثي الأبعاد بمكعّب قابل للدوران ودعم WebXR.|گھومنے والے مکعب اور WebXR سپورٹ کے ساتھ تھری ڈی رنگوں کی پہیلی۔|घूमने वाले घन और WebXR समर्थन वाली 3D रंग पहेली।",
  "paktransparent-app":
    "Flutter-Entwicklungskit mit Diensten, Zustandsmodulen und Entwürfen für Bürger- und Prüfoberflächen.|Kit Flutter avec services, gestion d’état et maquettes pour citoyens et auditeurs.|Kit Flutter con servicios, gestión de estado y diseños para ciudadanos y auditores.|Flutter 开发套件，包含服务、状态管理及市民和审计界面参考。|حزمة تطوير Flutter تشمل الخدمات وإدارة الحالة وتصاميم للمواطنين والمدققين.|Flutter کٹ جس میں سروسز، اسٹیٹ ماڈیولز اور شہری و آڈٹ اسکرینوں کے نمونے ہیں۔|सेवाओं, स्टेट मॉड्यूल और नागरिक व ऑडिट स्क्रीन के डिज़ाइन वाला Flutter किट।",
  feedbackhub:
    "MySQL-Portal für Feedback, Bewertungen und Bearbeitung durch Administratoren.|Portail MySQL pour les retours, les notes et le suivi par les administrateurs.|Portal MySQL para comentarios, valoraciones y gestión administrativa.|使用 MySQL 管理反馈、评分和管理员处理流程。|بوابة MySQL للتعليقات والتقييمات ومتابعة المشرفين.|فیڈبیک، ریٹنگ اور انتظامی کارروائی کے لیے MySQL پورٹل۔|फ़ीडबैक, रेटिंग और प्रशासनिक समीक्षा के लिए MySQL पोर्टल।",
  "fyp-management-system":
    "Java-Swing-Anwendung für Abschlussprojekte mit Rollen und Versionsverwaltung.|Application Java Swing de gestion des projets de fin d’études avec rôles et versions.|Aplicación Java Swing para proyectos de fin de carrera con roles y control de versiones.|用于毕业项目管理的 Java Swing 应用，支持角色与版本管理。|تطبيق Java Swing لإدارة مشاريع التخرّج والأدوار والإصدارات.|فائنل ایئر منصوبوں، کرداروں اور ورژنز کے لیے Java Swing ایپ۔|अंतिम वर्ष के प्रोजेक्ट, भूमिकाओं और संस्करणों के लिए Java Swing ऐप।",
  "ttech-collab":
    "Gemeinsam entwickelte Agenturwebsite mit Projektkalkulation und Anfrageformular.|Site d’agence développé en collaboration avec estimation de projet et formulaire de demande.|Web de agencia creada en colaboración, con estimación de proyectos y captura de consultas.|协作开发的代理机构网站，支持项目估算和咨询收集。|موقع وكالة طُوّر بالتعاون، ويشمل تقدير المشاريع واستقبال الاستفسارات.|مشترکہ طور پر بنائی گئی ایجنسی ویب سائٹ جس میں تخمینہ اور استفسار کا نظام ہے۔|सहयोग से बनी एजेंसी वेबसाइट, जिसमें प्रोजेक्ट अनुमान और पूछताछ की सुविधा है।",
  "ttechsolutionz-website":
    "Privates TypeScript-Projekt für die responsive Darstellung von Agenturleistungen.|Projet TypeScript privé pour présenter les services d’une agence sur différents écrans.|Proyecto privado en TypeScript para presentar servicios de agencia en distintos dispositivos.|用于响应式展示机构服务的私有 TypeScript 项目。|مشروع TypeScript خاص لعرض خدمات الوكالة على شاشات مختلفة.|ایجنسی کی خدمات پیش کرنے کا نجی ریسپانسیو TypeScript منصوبہ۔|एजेंसी की सेवाओं को अलग-अलग स्क्रीन पर दिखाने वाला निजी TypeScript प्रोजेक्ट।",
  "solve-it":
    "Privates Python-Repository für Problemlösung und Skripte unter MIT-Lizenz.|Dépôt Python privé consacré à la résolution de problèmes et aux scripts sous licence MIT.|Repositorio privado de Python para resolver problemas y crear scripts con licencia MIT.|采用 MIT 许可证的私有 Python 解题和脚本仓库。|مستودع Python خاص لحل المشكلات وكتابة النصوص البرمجية بترخيص MIT.|MIT لائسنس کے تحت مسئلہ حل کرنے اور اسکرپٹس کے لیے نجی Python ریپوزٹری۔|समस्या समाधान और स्क्रिप्ट के लिए MIT लाइसेंस वाला निजी Python भंडार।",
  "solved-codeforce":
    "Öffentliches Archiv von Codeforces-Lösungen in C++.|Archive publique de solutions Codeforces en C++. |Archivo público de soluciones de Codeforces en C++. |公开的 C++ Codeforces 题解合集。|أرشيف عام لحلول Codeforces بلغة C++. |Codeforces کے C++ حلوں کا عوامی ذخیرہ۔|C++ में Codeforces समाधानों का सार्वजनिक संग्रह।",
  "solve-leetcode":
    "Privates Archiv für C++-Interviewaufgaben, synchronisiert über LeetHub v2.|Archive privée d’exercices d’entretien en C++, synchronisée avec LeetHub v2.|Archivo privado de ejercicios de entrevista en C++, sincronizado mediante LeetHub v2.|通过 LeetHub v2 同步的私有 C++ 面试练习合集。|أرشيف خاص لتمارين المقابلات بلغة C++، تتم مزامنته عبر LeetHub v2.|LeetHub v2 سے ہم آہنگ C++ انٹرویو مشقوں کا نجی ذخیرہ۔|LeetHub v2 से सिंक होने वाला C++ इंटरव्यू अभ्यास का निजी संग्रह।",
};
const order: Language[] = ["de", "fr", "es", "zh", "ar", "ur", "hi"];
export function projectSummary(project: ProjectItem, language: Language) {
  return (
    summaries[project.id]?.split("|")[order.indexOf(language)]?.trim() ||
    project.description
  );
}
