import { Lightbulb, TrendingUp, Rocket } from 'lucide-react';

/* ---------- Startup Stages ---------- */
export const STARTUP_STAGES = [
    {
        id: 'idea-mvp',
        icon: Lightbulb,
        title: 'Idea / MVP',
        problems: [
            'No clear technical direction',
            'Choosing the wrong stack',
            'Over-engineering before validation',
        ],
        howWeHelp: [
            'Architecture design session',
            'Stack recommendation',
            'MVP scope definition',
        ],
    },
    {
        id: 'early-traction',
        icon: TrendingUp,
        title: 'Early Traction',
        problems: [
            'Tech debt slowing features',
            'Security and compliance gaps',
            'No monitoring or alerting',
        ],
        howWeHelp: [
            'Architecture review & risk report',
            'Security audit basics',
            'Observability setup',
        ],
    },
    {
        id: 'scaling',
        icon: Rocket,
        title: 'Scaling',
        problems: [
            'System cannot handle 10× load',
      'Cloud costs spiraling',
            'Team needs senior guidance',
        ],
        howWeHelp: [
            'Scalability redesign',
            'Cost optimization audit',
            'Fractional CTO advisory',
        ],
    },
];

/* ---------- What You Get Checklist ---------- */
export const WHAT_YOU_GET = [
    { label: 'Clear direction', description: 'Know exactly what to build and what to skip.' },
    { label: 'Lower cost', description: 'Avoid overspending on infra, tools, and AI tokens.' },
    { label: 'Faster delivery', description: 'Ship the right thing sooner with proven patterns.' },
    { label: 'Less rework', description: 'Get it right the first time — no costly rewrites.' },
];

/* ---------- Engagement Timeline ---------- */
export const ENGAGEMENT_TIMELINE = [
    { week: 'Week 1', title: 'Review', description: 'Deep dive into your current system and goals.' },
    { week: 'Week 2', title: 'Plan', description: 'Deliver architecture plan, risk report, and recommendations.' },
    { week: 'Week 3–4', title: 'Implement', description: 'Hands-on build, migration, or optimization work.' },
];

/* ---------- About Page Data ---------- */
export const ABOUT_VALUES = [
    {
        title: 'Engineering-first', description: 'We are engineers, not salespeople.Every recommendation is rooted in real technical experience.' },
  {
            title: 'Honest advice', description: 'We will tell you what you need to hear — even if it means less work for us.' },
  { title: 'No vendor lock-in', description: 'We recommend tools based on your needs, not our partnerships.' },
  { title: 'Long-term thinking', description: 'We design systems that work today and scale tomorrow.' },
];

export const TEAM_SKILLS = [
    { area: 'Backend & Systems', tags: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'Redis', 'Kafka'] },
    { area: 'AI & GenAI', tags: ['OpenAI', 'LangChain', 'LangGraph', 'RAG', 'Vector DBs', 'Fine-tuning'] },
    { area: 'Cloud & DevOps', tags: ['AWS', 'GCP', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD'] },
    { area: 'IoT', tags: ['MQTT', 'Edge Computing', 'Streaming', 'TimescaleDB', 'TensorFlow Lite'] },
];

/* ---------- Free Review Details ---------- */
export const FREE_REVIEW_ITEMS = [
    'Understand your product and goals',
    'Review your current tech setup',
    'Identify architectural risks',
    'Suggest clear next steps',
];

export const STARTUP_STAGE_OPTIONS = [
    'Idea / Pre-MVP',
    'Building MVP',
    'Launched, early traction',
    'Scaling / Growth',
    'Other',
];
