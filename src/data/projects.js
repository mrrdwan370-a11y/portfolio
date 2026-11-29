import { asset } from './profile'

// Three projects that are deployed and running right now, with their real links.
export const featuredProjects = [
  {
    id: 'deepguard',
    video: 'deepguard',
    title: 'DEEPGUARD AI',
    tagline: {
      en: 'Deepfake & synthetic media detection',
      ar: 'كشف التزييف العميق والوسائط الاصطناعية',
    },
    description: {
      en: 'A detection platform for deepfakes and AI-generated media, running real pretrained ONNX models with a bilingual Arabic/English interface and forensic PDF reports.',
      ar: 'منصة لكشف التزييف العميق والوسائط المولّدة بالذكاء الاصطناعي، تعمل بنماذج ONNX حقيقية، بواجهة عربية وإنجليزية كاملة وتقارير تحقيق PDF.',
    },
    stack: ['Django', 'DRF', 'ONNX Runtime', 'i18n'],
    image: asset('img/project-deepguard.webp'),
    imageAlt: {
      en: 'DEEPGUARD AI dashboard showing analysis charts and detection results',
      ar: 'لوحة تحكم DEEPGUARD AI تعرض مخططات التحليل ونتائج الكشف',
    },
    links: {
      live: 'https://deepguardai.pythonanywhere.com',
      code: 'https://github.com/mrrdwan370-a11y/deepguard-ai',
      models: 'https://huggingface.co/omar-99/deepguard-onnx',
    },
    accent: 'from-violet-500/40 via-indigo-500/25 to-cyan-400/25',
  },
  {
    id: 'edumind',
    video: 'edumind',
    title: 'EduMind AI',
    tagline: { en: 'Adaptive AI learning platform', ar: 'منصة تعلم تكيفية بالذكاء الاصطناعي' },
    description: {
      en: 'A learning platform with an AI tutor chat, quiz generation and mistake analysis that turns weak spots into a daily study plan.',
      ar: 'منصة تعلم تضم محادثة مع مدرّس ذكي، وتوليد اختبارات، وتحليل الأخطاء لتحويل نقاط الضعف إلى خطة مذاكرة يومية.',
    },
    stack: ['Django', 'React', 'REST API', 'Railway'],
    image: asset('img/project-edumind.webp'),
    imageAlt: {
      en: 'EduMind AI landing page with feature cards for tutor, knowledge model and quiz generator',
      ar: 'الصفحة الرئيسية لمنصة EduMind AI مع بطاقات المدرّس الذكي وتوليد الاختبارات',
    },
    links: {
      live: 'https://edumind-ai-production-1a1ed644.up.railway.app',
      code: 'https://github.com/mrrdwan370-a11y/edumind-ai',
    },
    accent: 'from-sky-500/35 via-indigo-500/25 to-violet-500/25',
  },
  {
    id: 'careerpilot',
    video: 'careerpilot',
    title: 'CareerPilot AI',
    tagline: { en: 'AI career assistant', ar: 'مساعد مهني بالذكاء الاصطناعي' },
    description: {
      en: 'A career assistant that scores a CV against a real job description, coaches interviews with instant feedback and builds a personal roadmap.',
      ar: 'مساعد مهني يقيّم السيرة الذاتية مقابل وصف وظيفة حقيقي، ويدرّبك على المقابلات بتغذية راجعة فورية، ويبني خطة تطوير شخصية.',
    },
    stack: ['Django', 'OpenRouter', 'AI'],
    image: asset('img/project-careerpilot.webp'),
    imageAlt: {
      en: 'CareerPilot AI landing page with a sample CV score of 86 out of 100',
      ar: 'الصفحة الرئيسية لـ CareerPilot AI مع نموذج تقييم سيرة ذاتية 86 من 100',
    },
    links: {
      live: 'https://cpilotomar.pythonanywhere.com',
      code: null,
    },
    accent: 'from-purple-500/40 via-fuchsia-500/20 to-blue-500/25',
  },
]

// Ideas from his own plan. No public code or demo exists, so no links are rendered.
export const conceptProjects = [
  {
    id: 'quiz',
    title: { en: 'AI Quiz Generator', ar: 'مولّد الاختبارات بالذكاء الاصطناعي' },
    description: {
      en: 'A web application that generates interactive quizzes using AI.',
      ar: 'تطبيق ويب يولّد اختبارات تفاعلية باستخدام الذكاء الاصطناعي.',
    },
    icon: 'ListChecks',
  },
  {
    id: 'studyhub',
    title: { en: 'AI Study Hub', ar: 'مركز المذاكرة الذكي' },
    description: {
      en: 'An intelligent learning platform that helps students organize and improve their learning experience.',
      ar: 'منصة تعلم ذكية تساعد الطلاب على تنظيم تجربة المذاكرة وتحسينها.',
    },
    icon: 'GraduationCap',
  },
  {
    id: 'emergency',
    title: { en: 'Emergency Reporting System', ar: 'نظام بلاغات الطوارئ' },
    description: {
      en: 'A Django-based emergency reporting platform with AI-powered report analysis and department assignment.',
      ar: 'منصة بلاغات طوارئ مبنية على Django مع تحليل البلاغات بالذكاء الاصطناعي وتوجيهها للأقسام المختصة.',
    },
    icon: 'Siren',
  },
  {
    id: 'netcontrol',
    title: { en: 'NetControl', ar: 'NetControl' },
    description: {
      en: 'A web-based network management concept for monitoring connected devices and internet usage.',
      ar: 'فكرة لإدارة الشبكات عبر الويب: مراقبة الأجهزة المتصلة واستهلاك الإنترنت.',
    },
    icon: 'Network',
  },
]
