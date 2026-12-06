import { asset } from './profile'

// Projects that are deployed and running right now, with their real links.
export const featuredProjects = [
  {
    id: 'aqarmind',
    title: 'AqarMind AI',
    tagline: {
      en: 'Egyptian residential property price estimator',
      ar: 'مُقدِّر أسعار العقارات السكنية في مصر',
    },
    description: {
      en: 'A LightGBM model trained on 15,217 real PropertyFinder Egypt listings, out of a cleaned set of 17,943, that estimates the asking price of a residential property from its governorate, district, property type, area, bedrooms and bathrooms. Every estimate comes with a 90% prediction interval, per-request SHAP contributions in Arabic, and a warning when the property falls outside the training distribution. On an independent held-out test set of 2,726 properties the model scores MAE 4,517,431 EGP, R² 0.752 and MAPE 31.4%. The training prices are asking prices from listings, not completed sale transactions.',
      ar: 'نموذج LightGBM مُدرَّب على 15,217 إعلانًا حقيقيًا من PropertyFinder مصر، من أصل 17,943 إعلانًا بعد التنظيف، ويقدّر سعر الطلب لعقار سكني من المحافظة والمنطقة ونوع العقار والمساحة وغرف النوم والحمامات. كل تقدير يأتي مع نطاق تنبؤ بنسبة 90%، وإسهامات SHAP لكل طلب بالعربية، وتنبيه عندما يقع العقار خارج نطاق بيانات التدريب. على مجموعة اختبار مستقلة محجوزة من 2,726 عقارًا يحقق النموذج MAE قدره 4,517,431 جنيهًا وR² 0.752 وMAPE 31.4%. أسعار التدريب هي أسعار طلب من الإعلانات وليست صفقات بيع مكتملة.',
    },
    stack: ['LightGBM', 'Python', 'Django', 'SHAP', 'In-browser inference'],
    image: asset('img/project-aqarmind.webp'),
    imageAlt: {
      en: 'AqarMind AI estimator showing a Cairo villa estimate of 26,859,164 EGP with its 90% prediction interval',
      ar: 'تطبيق AqarMind AI يعرض تقديرًا لفيلا في القاهرة بـ 26,859,164 جنيهًا مع نطاق التنبؤ 90%',
    },
    links: {
      live: 'https://mrrdwan370-a11y.github.io/aqarmind-ai/',
      code: 'https://github.com/mrrdwan370-a11y/aqarmind-ai',
    },
    accent: 'from-blue-500/40 via-indigo-500/25 to-sky-400/25',
  },
  {
    id: 'eyeclassifier',
    title: 'Eye Disease Classifier',
    badge: { en: 'Educational demo', ar: 'نسخة تعليمية' },
    tagline: {
      en: 'Fundus image classification with a fine-tuned ResNet18',
      ar: 'تصنيف صور قاع العين بنموذج ResNet18 مُدرَّب',
    },
    description: {
      en: 'A Gradio web app that takes an uploaded fundus (retina) image and returns the probability of four classes: cataract, diabetic retinopathy, glaucoma, or normal. The model is a ResNet18 fine-tuned in PyTorch, and the training project includes a Grad-CAM script that visualises which parts of the image the model looks at. A quick check on 20 exported test images gave 15 correct, a sample far too small to count as an evaluation. The app is an educational demo only, not a medical diagnosis tool.',
      ar: 'تطبيق ويب مبني بـ Gradio يستقبل صورة لقاع العين (الشبكية) ويعرض احتمالات أربع فئات: المياه البيضاء (الكتاراكت)، اعتلال الشبكية السكري، الجلوكوما، أو طبيعي. النموذج ResNet18 أُعيد تدريبه بـ PyTorch، ويضم مشروع التدريب سكربت Grad-CAM يوضّح أي أجزاء الصورة ينظر إليها النموذج. فحص سريع على 20 صورة اختبار مصدّرة أعطى 15 نتيجة صحيحة، وهي عينة أصغر بكثير من أن تُعد تقييمًا. التطبيق نسخة تعليمية فقط وليس أداة تشخيص طبي.',
    },
    stack: ['PyTorch', 'ResNet18', 'Gradio', 'Grad-CAM', 'Hugging Face Spaces'],
    image: asset('img/project-eyeclassifier.webp'),
    imageAlt: {
      en: 'Eye Disease Classifier Gradio app with a fundus image upload box and a prediction panel',
      ar: 'تطبيق Eye Disease Classifier المبني بـ Gradio مع مربع رفع صورة قاع العين ولوحة التنبؤ',
    },
    links: {
      live: 'https://omar-99-eye-disease-classifier.hf.space/',
      code: null,
    },
    accent: 'from-emerald-500/40 via-teal-500/25 to-sky-400/25',
  },
  {
    id: 'agrivision',
    title: 'AgriVision AI',
    badge: { en: 'Phase 1', ar: 'المرحلة الأولى' },
    tagline: {
      en: 'Farm management platform, first phase',
      ar: 'منصة لإدارة المزارع، المرحلة الأولى',
    },
    description: {
      en: 'Phase 1 of a larger plan: farm management, image validation, dashboard. AI models not trained yet.',
      ar: 'المرحلة الأولى من خطة أكبر: إدارة المزارع، والتحقق من الصور، ولوحة المتابعة. نماذج الذكاء الاصطناعي لم تُدرَّب بعد.',
    },
    stack: ['Gradio', 'Python', 'Hugging Face Spaces'],
    image: asset('img/project-agrivision.webp'),
    imageAlt: {
      en: 'AgriVision AI home page with sign-in and farm statistics',
      ar: 'الصفحة الرئيسية لـ AgriVision AI مع تسجيل الدخول وإحصاءات المزرعة',
    },
    links: {
      live: 'https://omar-99-agrivision-ai.hf.space/',
      code: 'https://huggingface.co/spaces/omar-99/agrivision-ai',
    },
    accent: 'from-lime-500/40 via-emerald-500/25 to-teal-400/25',
  },
  {
    id: 'nilecare',
    title: 'Nile Care Hospital Portal',
    badge: { en: 'Course project', ar: 'مشروع دراسي' },
    tagline: {
      en: 'A patient appointments portal, attacked and then secured',
      ar: 'بوابة حجز مواعيد مرضى، هُوجمت ثم أُمّنت',
    },
    description: {
      en: 'The Option 2 project for the Cybersecurity Basics course: a hospital appointments portal in Flask and SQLite with patient and staff roles, built vulnerable on purpose (SQL injection, IDOR, MD5 passwords), attacked in a local lab with sqlmap and OWASP ZAP, then rebuilt with parameterized queries, bcrypt, role and ownership checks, CSRF tokens, login lockout, secure cookies and HTTPS. The repository keeps both builds, the scan reports before and after, and the recorded attack session.',
      ar: 'مشروع اختيار ٢ لمادة أساسيات الأمن السيبراني: بوابة مواعيد لمستشفى مبنية بـ Flask وSQLite بصلاحيات مريض وموظف، بُنيت ضعيفة بشكل مقصود (حقن SQL، IDOR، تشفير MD5)، وهُوجمت في مختبر محلي بـ sqlmap وOWASP ZAP، ثم أُعيد بناؤها باستعلامات مُعاملة، وbcrypt، وفحص صلاحيات، ورموز CSRF، وقفل الحساب، وكوكيز آمنة، وHTTPS. المستودع يحتفظ بالنسختين وتقارير الفحص قبل وبعد وجلسة الهجوم المسجلة.',
    },
    stack: ['Flask', 'SQLite', 'sqlmap', 'OWASP ZAP', 'bcrypt'],
    image: asset('img/project-nilecare.webp'),
    imageAlt: {
      en: 'Cover of the Nile Care Hospital patient appointments portal project',
      ar: 'غلاف مشروع بوابة مواعيد مستشفى النيل',
    },
    links: {
      live: 'https://nilecare.pythonanywhere.com/',
      code: 'https://github.com/mrrdwan370-a11y/nile-care-hospital-portal',
    },
    accent: 'from-cyan-500/40 via-teal-500/25 to-emerald-400/25',
  },
  {
    id: 'edudub',
    title: 'EduDub AI',
    tagline: {
      en: 'AI video dubbing & learning ecosystem',
      ar: 'منظومة تعلّم ودبلجة فيديو بالذكاء الاصطناعي',
    },
    description: {
      en: 'An AI learning ecosystem built around live video dubbing: an English lecture goes in and comes out as an Arabic-dubbed MP4 through a real pipeline (Whisper transcription, LLM translation, Arabic TTS, FFmpeg muxing) running on a dedicated media service behind a Cloudflare Worker proxy. It also turns audio lessons into explainer videos, summarizes lectures, generates quizzes and exams, and coaches study with a personal AI plan. Bilingual Arabic/English with full RTL. Payments are simulated; the dubbing voice falls back to gTTS when Edge TTS is unreachable from the media host.',
      ar: 'منظومة تعلّم متكاملة حولها دبلجة فيديو حقيقية: المحاضرة الإنجليزية تدخل وتخرج فيديو مدبلجًا بالعربية عبر خط معالجة فعلي (تفريغ Whisper، ترجمة بنموذج لغوي، تحويل نص إلى كلام عربي، دمج FFmpeg) يعمل على خدمة وسائط مستقلة خلف وسيط Cloudflare Worker. وتحوّل أيضًا الدروس الصوتية إلى فيديوهات تعليمية، وتلخّص المحاضرات، وتولّد الاختبارات، وتدرّب المذاكرة بخطة شخصية. عربية وإنجليزية بالكامل مع دعم RTL. المدفوعات محاكاة، وصوت الدبلجة يرجع إلى gTTS عند تعذّر Edge TTS من مضيف الوسائط.',
    },
    stack: ['Django', 'DRF', 'Whisper', 'FFmpeg', 'Railway', 'Cloudflare Workers'],
    image: asset('img/project-edudub-dubbing.webp'),
    imageAlt: {
      en: 'EduDub AI dubbing project page with the original video, the dubbed Arabic result and an editable transcript',
      ar: 'صفحة مشروع دبلجة في EduDub AI تعرض الفيديو الأصلي والنتيجة المدبلجة بالعربية ونصًا قابلًا للتعديل',
    },
    shots: [
      {
        src: asset('img/project-edudub-dubbing.webp'),
        alt: {
          en: 'EduDub AI dubbing project page with the original video, the dubbed Arabic result and an editable transcript',
          ar: 'صفحة مشروع دبلجة في EduDub AI تعرض الفيديو الأصلي والنتيجة المدبلجة بالعربية ونصًا قابلًا للتعديل',
        },
        label: { en: 'Live dubbing result', ar: 'نتيجة دبلجة حقيقية' },
      },
      {
        src: asset('img/project-edudub-landing.webp'),
        alt: {
          en: 'EduDub AI landing page with the AI video dubbing feature card',
          ar: 'الصفحة الرئيسية لـ EduDub AI مع بطاقة دبلجة الفيديو بالذكاء الاصطناعي',
        },
        label: { en: 'Landing page', ar: 'الصفحة الرئيسية' },
      },
    ],
    links: {
      live: 'https://edudubai.pythonanywhere.com',
      code: 'https://github.com/mrrdwan370-a11y/edudub-ai',
    },
    accent: 'from-violet-500/40 via-indigo-500/25 to-cyan-400/25',
  },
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
  {
    id: 'omnireply',
    title: 'OmniReply AI',
    tagline: {
      en: 'Omnichannel customer communication platform',
      ar: 'منصة موحّدة لتواصل الشركات مع عملائها',
    },
    description: {
      en: 'A multi-tenant customer communication platform: unified inbox, AI reply suggestions and classification, CRM, sales pipeline, automations, a knowledge base with BM25 retrieval, team roles and billing. Bilingual Arabic/English with full RTL. The hosted demo runs on SQLite with sample data, channels show as not connected until credentials are added, and AI replies come from an offline rules engine unless an LLM key is configured.',
      ar: 'منصة متعددة المستأجرين لتواصل الشركات مع عملائها: صندوق وارد موحّد، اقتراحات ردود وتصنيف بالذكاء الاصطناعي، إدارة علاقات العملاء، خط مبيعات، أتمتة، قاعدة معرفة باسترجاع BM25، أدوار للفريق، وفواتير. عربية وإنجليزية بالكامل مع دعم RTL. النسخة التجريبية المستضافة تعمل على SQLite ببيانات تجريبية، والقنوات تظهر غير متصلة حتى تُضاف بيانات الاعتماد، والردود الذكية تأتي من محرك قواعد محلي ما لم يُضبط مفتاح نموذج لغوي.',
    },
    stack: ['Django', 'Multi-tenant', 'BM25 RAG', 'i18n'],
    image: asset('img/project-omnireply-dashboard.webp'),
    imageAlt: {
      en: 'OmniReply AI dashboard with conversation, satisfaction and conversion metrics, a messages chart and a channel breakdown',
      ar: 'لوحة تحكم OmniReply AI تعرض مؤشرات المحادثات والرضا والتحويل، ومخطط الرسائل وتوزيع القنوات',
    },
    shots: [
      {
        src: asset('img/project-omnireply-dashboard.webp'),
        alt: {
          en: 'OmniReply AI dashboard with conversation, satisfaction and conversion metrics, a messages chart and a channel breakdown',
          ar: 'لوحة تحكم OmniReply AI تعرض مؤشرات المحادثات والرضا والتحويل، ومخطط الرسائل وتوزيع القنوات',
        },
        label: { en: 'Dashboard', ar: 'لوحة التحكم' },
      },
      {
        src: asset('img/project-omnireply-inbox.webp'),
        alt: {
          en: 'OmniReply AI unified inbox with conversation list, message thread and an AI insights panel',
          ar: 'صندوق الوارد الموحّد في OmniReply AI مع قائمة المحادثات والمحادثة ولوحة رؤى الذكاء الاصطناعي',
        },
        label: { en: 'Unified inbox', ar: 'صندوق الوارد الموحّد' },
      },
    ],
    badge: { en: 'Hosted demo', ar: 'نسخة تجريبية مستضافة' },
    links: {
      live: 'https://omnireplyai.pythonanywhere.com',
      code: 'https://github.com/mrrdwan370-a11y/omnireply',
    },
    accent: 'from-indigo-500/40 via-sky-500/25 to-emerald-400/20',
  },
  {
    id: 'smartstudy',
    title: 'Smart Study AI',
    tagline: {
      en: 'AI-powered personalized learning platform',
      ar: 'منصة تعلّم شخصية بالذكاء الاصطناعي',
    },
    description: {
      en: 'An adaptive learning platform where an AI tutor explains in Arabic or English across six explanation modes, while diagnostic tests and a mastery engine track each topic. It adds a personalized study planner, AI quiz and exam generation, a learning library with retrieval over your uploads, spaced-repetition revision, and dashboards for students, teachers, parents, institutions and admins. Bilingual Arabic/English with full RTL. The hosted demo runs on SQLite with sample data and synchronous background tasks; Google sign-in, email delivery and payments are inactive without credentials, and AI answers use free LLM models with a labelled offline fallback.',
      ar: 'منصة تعلّم تكيفية يشرح فيها المدرّس الذكي بالعربية أو الإنجليزية عبر ستة أنماط شرح، مع اختبارات تشخيصية ومحرّك إتقان يتتبّع كل موضوع. وتضيف خطط مذاكرة شخصية، توليد اختبارات وأسئلة امتحانات بالذكاء الاصطناعي، مكتبة تعلّم تسترجع من ملفاتك المرفوعة، مراجعة بالتكرار المتباعد، ولوحات متابعة للطلاب والمعلّمين وأولياء الأمور والمؤسسات والإدارة. عربية وإنجليزية بالكامل مع دعم RTL. النسخة التجريبية المستضافة تعمل على SQLite ببيانات تجريبية ومهام خلفية متزامنة؛ تسجيل الدخول بجوجل والبريد والمدفوعات معطّلة بدون بيانات اعتماد، والردود الذكية تستخدم نماذج لغوية مجانية مع بديل محلي موسوم بوضوح.',
    },
    stack: ['Django', 'DRF', 'Adaptive mastery', 'RAG', 'i18n'],
    image: asset('img/project-smartstudy-tutor.webp'),
    imageAlt: {
      en: 'Smart Study AI tutor answering a linear equation question in English with a step-by-step table and explanation modes',
      ar: 'المدرّس الذكي في Smart Study AI يشرح حل معادلة خطية بالإنجليزية مع جدول خطوات وأنماط شرح',
    },
    shots: [
      {
        src: asset('img/project-smartstudy-tutor.webp'),
        alt: {
          en: 'Smart Study AI tutor answering a linear equation question in English with a step-by-step table and explanation modes',
          ar: 'المدرّس الذكي في Smart Study AI يشرح حل معادلة خطية بالإنجليزية مع جدول خطوات وأنماط شرح',
        },
        label: { en: 'AI tutor', ar: 'المدرّس الذكي' },
      },
      {
        src: asset('img/project-smartstudy-dashboard.webp'),
        alt: {
          en: 'Smart Study AI student dashboard with learning score, streak, study time, quiz scores and weekly progress',
          ar: 'لوحة الطالب في Smart Study AI تعرض درجة التعلّم والاستمرارية ووقت الدراسة ونتائج الاختبارات والتقدم الأسبوعي',
        },
        label: { en: 'Student dashboard', ar: 'لوحة الطالب' },
      },
      {
        src: asset('img/project-smartstudy-landing.webp'),
        alt: {
          en: 'Smart Study AI Arabic landing page with the mastery profile card and right-to-left layout',
          ar: 'الصفحة الرئيسية العربية لـ Smart Study AI مع بطاقة ملف الإتقان وتخطيط من اليمين إلى اليسار',
        },
        label: { en: 'Landing page (Arabic)', ar: 'الصفحة الرئيسية (عربي)' },
      },
      {
        src: asset('img/project-smartstudy-teacher.webp'),
        alt: {
          en: 'Smart Study AI teacher class view listing students with scores, levels and activity',
          ar: 'عرض صف المعلّم في Smart Study AI مع قائمة الطلاب ودرجاتهم ومستوياتهم ونشاطهم',
        },
        label: { en: 'Teacher class view', ar: 'عرض صف المعلّم' },
      },
    ],
    badge: { en: 'Hosted demo', ar: 'نسخة تجريبية مستضافة' },
    links: {
      live: 'https://smartstudyai.pythonanywhere.com',
      code: 'https://github.com/mrrdwan370-a11y/smartstudy-ai',
    },
    accent: 'from-teal-500/40 via-cyan-500/25 to-violet-400/20',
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
