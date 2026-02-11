import { Bot, Server, Cloud, Layout, RefreshCw, Clock, CalendarCheck } from 'lucide-react';

/* ---------- Full Service Details (Services Page) ---------- */
export const SERVICE_DETAILS = [
    {
        id: 'ai-genai',
        icon: Bot,
        title: 'AI & GenAI Systems',
        tagline: 'Design and ship AI systems that work reliably in real production.',
        includes: [
            'Chatbots and conversational systems',
            'RAG pipelines over internal data',
            'AI agent workflows and tool integration',
            'AI cost and latency optimization',
        ],
        deliverables: [
            'System architecture and data flow',
            'Working MVP or system fixes',
            'Production readiness checklist',
        ],
        color: 'primary',
    },
    {
        id: 'cloud',
        icon: Cloud,
        title: 'Cloud Infrastructure (AWS / GCP)',
        tagline: 'Secure, scalable cloud setups designed for startup growth — not waste.',
        includes: [
            'Cloud account and IAM setup',
            'Security and networking fundamentals',
            'Cost monitoring and optimization',
            'CI/CD and deployment pipelines',
        ],
        deliverables: [
            'Cloud architecture diagram',
            'Infrastructure baseline setup',
            'Cost and security recommendations',
        ],
        color: 'primary',
    },
    {
        id: 'backend',
        icon: Server,
        title: 'Backend Systems',
        tagline: 'Backend architectures that scale with your product and team.',
        includes: [
            'API and service design',
            'Database schema and data modeling',
            'Scalable and maintainable services',
            'Tech stack and framework guidance',
        ],
        deliverables: [
            'Backend architecture design',
            'Service and data model documentation',
            'Scalability and reliability checklist',
        ],
        color: 'primary',
    },
    {
        id: 'frontend',
        icon: Layout,
        title: 'Frontend Systems',
        tagline: 'Fast, usable interfaces that support real user workflows.',
        includes: [
            'Web and dashboard applications',
            'Performance and UX optimization',
            'SEO and accessibility basics',
            'Frontend tech stack recommendations',
        ],
        deliverables: [
            'Frontend architecture guidance',
            'Performance improvement plan',
            'Production deployment checklist',
        ],
        color: 'secondary',
    },
];

/* ---------- Engagement Models ---------- */
export const ENGAGEMENT_MODELS = [
    {
        id: 'one-time',
        icon: RefreshCw,
        title: 'One-Time Review',
        description: 'A single deep-dive into your architecture with actionable recommendations.',
        best: 'Quick sanity check before a major decision.',
    },
    {
        id: 'short-term',
        icon: Clock,
        title: 'Short-Term Build',
        description: '2–6 week engagement to design, build, or fix a specific system.',
        best: 'MVP launch, migration, or critical fix.',
    },
    {
        id: 'monthly',
        icon: CalendarCheck,
        title: 'Monthly Support',
        description: 'Ongoing advisory and engineering support as your product evolves.',
        best: 'Growing startups without a full-time architect.',
    },
];
