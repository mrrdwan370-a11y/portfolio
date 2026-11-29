// Categories and items exactly as Omar listed them. No proficiency numbers.
// Each item id matches a file pair in public/videos (<id>.mp4 + <id>.jpg);
// items without a video still render, just without a player.
export const skillGroups = [
  {
    id: 'programming',
    icon: 'Code2',
    title: { en: 'Programming', ar: 'البرمجة' },
    items: [
      { id: 'python', label: 'Python' },
      { id: 'javascript', label: 'JavaScript' },
    ],
  },
  {
    id: 'backend',
    icon: 'Server',
    title: { en: 'Backend Development', ar: 'تطوير الباك-إند' },
    items: [
      { id: 'django', label: 'Django' },
      { id: 'rest-apis', label: 'REST APIs' },
    ],
  },
  {
    id: 'frontend',
    icon: 'LayoutDashboard',
    title: { en: 'Frontend Development', ar: 'تطوير الواجهات' },
    items: [
      { id: 'html5', label: 'HTML5' },
      { id: 'css3', label: 'CSS3' },
      { id: 'bootstrap', label: 'Bootstrap' },
      { id: 'responsive', label: 'Responsive Web Design' },
    ],
  },
  {
    id: 'databases',
    icon: 'Database',
    title: { en: 'Databases', ar: 'قواعد البيانات' },
    items: [
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'sqlite', label: 'SQLite' },
    ],
  },
  {
    id: 'ai',
    icon: 'BrainCircuit',
    title: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
    items: [
      { id: 'artificial-intelligence', label: 'Artificial Intelligence' },
      { id: 'generative-ai', label: 'Generative AI' },
      { id: 'ai-powered-applications', label: 'AI-powered Applications' },
    ],
  },
  {
    id: 'tools',
    icon: 'GitBranch',
    title: { en: 'Tools', ar: 'الأدوات' },
    items: [
      { id: 'git', label: 'Git' },
      { id: 'github', label: 'GitHub' },
    ],
  },
]
