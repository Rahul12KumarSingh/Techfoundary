import {
    Bot,
    Server,
    Cloud,
    Layout,
    AlertTriangle,
    DollarSign,
    HelpCircle,
    Layers,
} from 'lucide-react';

/* ---------- Startup Problems (Home Frame 2) ---------- */
export const STARTUP_PROBLEMS = [
    {
        id: 'scale',
        icon: AlertTriangle,
        title: 'Built fast, does not scale',
        description:
            'Your MVP got traction, but the architecture buckles under real load.',
    },
    {
        id: 'cost',
        icon: DollarSign,
        title: 'AI costs are out of control',
        description:
            'Token bills, GPU hours, and infra spend are eating your runway.',
    },
    {
        id: 'architecture',
        icon: HelpCircle,
        title: 'Unsure if architecture is correct',
        description:
            'No senior architect on the team and too many unknowns about what is right.',
    },
    {
        id: 'direction',
        icon: Layers,
        title: 'Too many tools, no direction',
        description:
            'Overwhelmed by options — frameworks, cloud services, AI models — with no clear path.',
    },
];

/* ---------- Services Summary (Home Page) ---------- */
export const SERVICES_SUMMARY = [
    {
        id: 'ai-genai',
        icon: Bot,
        title: 'AI & GenAI Systems',
        description:
            'Production-ready chatbots, RAG pipelines, and AI agent workflows designed for reliability, latency, and cost control.',
        link: '/services#ai-genai',
    },
    {
        id: 'cloud',
        icon: Cloud,
        title: 'Cloud Infrastructure (AWS / GCP)',
        description:
            'Secure and scalable cloud foundations with clean IAM, networking, CI/CD, and cost optimization.',
        link: '/services#cloud',
    },
    {
        id: 'backend',
        icon: Server,
        title: 'Backend Systems',
        description:
            'Well-structured backend architectures with scalable APIs, databases, and long-term maintainability in mind.',
        link: '/services#backend',
    },
    {
        id: 'frontend',
        icon: Layout,
        title: 'Frontend Systems',
        description:
            'Fast, usable web and dashboard interfaces optimized for performance, UX, and real user workflows.',
        link: '/services#frontend',
    },
];

/* ---------- How We Work Steps (Home Frame 4) ---------- */
export const HOW_WE_WORK_STEPS = [
    {
        step: 1,
        title: 'Understand Your Product and Goals',
        description:
            'We begin by understanding your product vision, current stage, constraints, and success criteria.',
    },
    {
        step: 2,
        title: 'Assess or Design the System Architecture',
        description:
            'We review your existing setup or design a clean, scalable architecture aligned with your needs.',
    },
    {
        step: 3,
        title: 'Define a Focused, Practical Plan',
        description:
            'We recommend only what is necessary — prioritizing simplicity, cost efficiency, and long-term clarity.',
    },
    {
        step: 4,
        title: 'Support Implementation',
        description:
            'We provide hands-on engineering support to implement, fix, or validate critical parts of the system.',
    },
    {
        step: 5,
        title: 'Advise and Support as You Scale',
        description:
            'We remain available for ongoing advisory, architectural reviews, and scaling decisions as you grow.',
    },
];

/* ---------- Tech Trends (Home Frame 6) ---------- */
export const TECH_TRENDS = [
    {
        name: 'AI Agents',
        status: 'Actively Growing',
        color: 'green',
        description:
            'Useful for multi-step workflows that involve decision-making, tool usage, and human-in-the-loop automation.',
        bestFor:
            'Customer support, internal tooling, operations automation',
    },
    {
        name: 'RAG (Retrieval-Augmented Generation)',
        status: 'Strong & Proven',
        color: 'blue',
        description:
            'The most reliable way to ground LLMs in company-specific data such as documents, policies, and product knowledge.',
        bestFor:
            'Chatbots, internal search, knowledge assistants',
    },
    {
        name: 'Vector Databases',
        status: 'Strong & Mature',
        color: 'blue',
        description:
            'Core infrastructure for semantic search and RAG pipelines, enabling fast and relevant retrieval at scale.',
        bestFor:
            'Search, recommendations, AI knowledge systems',
    },
    {
        name: 'Cloud Cost Optimization',
        status: 'Critical for Startups',
        color: 'green',
        description:
            'Optimizing compute, storage, and AI inference costs is essential as usage scales and workloads become unpredictable.',
        bestFor:
            'AI-heavy products, early-stage and scaling startups',
    },
    {
        name: 'Backend Scalability',
        status: 'Foundational',
        color: 'blue',
        description:
            'Clean backend architecture prevents bottlenecks, outages, and costly rewrites as traffic and features grow.',
        bestFor:
            'APIs, data pipelines, system reliability',
    },
    {
        name: 'Frontend Performance & UX',
        status: 'High Impact',
        color: 'blue',
        description:
            'Fast, intuitive interfaces directly affect user adoption, engagement, and retention.',
        bestFor:
            'Dashboards, SaaS products, internal tools',
    },
    {
        name: 'Fine-Tuning',
        status: 'Use Selectively',
        color: 'amber',
        description:
            'Effective for narrow, repetitive tasks, but often avoidable with strong prompts and RAG-based approaches.',
        bestFor:
            'Classification, extraction, controlled generation',
    },
    {
        name: 'Serverless Architectures',
        status: 'Context-Dependent',
        color: 'gray',
        description:
            'Works well for event-driven workloads, but can introduce complexity for stateful or long-running systems.',
        bestFor:
            'Event processing, background jobs, lightweight APIs',
    },
];
