import { Bot, Sparkles, Cloud, Cpu, Server } from 'lucide-react';

/* ---------- Case Study Categories ---------- */
export const CASE_STUDY_CATEGORIES = [
    { id: 'ai-agents', icon: Bot, title: 'AI Agents', slug: 'ai-agents' },
    { id: 'genai', icon: Sparkles, title: 'GenAI', slug: 'genai' },
    { id: 'cloud-optimization', icon: Cloud, title: 'Cloud Optimization', slug: 'cloud-optimization' },
    { id: 'iot-ai', icon: Cpu, title: 'IoT + AI', slug: 'iot-ai' },
    { id: 'backend-scalability', icon: Server, title: 'Backend Scalability', slug: 'backend-scalability' },
];

/* ---------- Full Case Studies ---------- */
export const CASE_STUDIES = [
    {
        slug: 'ai-agents',
        title: 'AI Agents for Customer Support Automation',
        category: 'AI Agents',
        problemContext:
            'Startups are adopting AI agents to handle customer queries, but most implementations are fragile — they hallucinate, cant hand off to humans gracefully, and cost more than expected.',
        whyTrending:
            'AI agents promise 24/7 support at a fraction of human cost. With frameworks like LangGraph and CrewAI maturing, multi-agent orchestration is finally practical.',
        toolsUsed: ['LangGraph', 'OpenAI GPT-4', 'FastAPI', 'Redis', 'Pinecone'],
        commonMistakes: [
            'No fallback when the agent is uncertain',
            'Single-agent bottleneck instead of specialized agents',
            'Ignoring latency budgets for real-time use cases',
            'Not tracking token usage per conversation',
        ],
        whenNotToUse: [
            'When queries are simple enough for a rule-based FAQ bot',
            'When you have fewer than 100 support tickets per month',
            'When compliance requires deterministic responses',
        ],
        recommendation:
            'Start with a single agent + RAG for your most common query type. Add agents incrementally. Always include a human escalation path.',
    },
    {
        slug: 'genai',
        title: 'GenAI-Powered Content & Search Systems',
        category: 'GenAI',
        problemContext:
            'Startups are integrating GenAI for search, content generation, and summarization — but struggle with accuracy, cost, and latency.',
        whyTrending:
            'RAG (Retrieval-Augmented Generation) has become the standard pattern for grounding LLM responses in real data, reducing hallucination dramatically.',
        toolsUsed: ['OpenAI', 'LangChain', 'Pinecone', 'Weaviate', 'AWS Bedrock'],
        commonMistakes: [
            'Indexing too much irrelevant content in the vector DB',
            'Not chunking documents properly',
            'Using the most expensive model for every query',
            'Skipping evaluation and testing entirely',
        ],
        whenNotToUse: [
            'When keyword search solves the problem',
            'When data changes faster than you can re-index',
            'When your dataset is too small for meaningful retrieval',
        ],
        recommendation:
            'Build a simple RAG pipeline first. Measure retrieval quality before optimizing the generation model. Use tiered models (cheap for simple, expensive for complex).',
    },
    {
        slug: 'cloud-optimization',
        title: 'Cloud Cost Optimization for Startups',
        category: 'Cloud Optimization',
        problemContext:
            'Most startups over-provision resources, use wrong instance types, and dont set budgets — burning 30–50% more than necessary.',
        whyTrending:
            'With tighter funding, every dollar of runway matters. FinOps practices are becoming standard even for early-stage companies.',
        toolsUsed: ['AWS Cost Explorer', 'GCP Billing', 'Terraform', 'Infracost', 'Spot Instances'],
        commonMistakes: [
            'Running dev environments 24/7',
            'Not using reserved instances or savings plans',
            'Ignoring data transfer costs',
            'No tagging strategy for cost attribution',
        ],
        whenNotToUse: [
            'When your total cloud bill is under $500/month — focus on building instead',
            'When premature optimization delays your launch',
        ],
        recommendation:
            'Set up billing alerts on day one. Right-size instances monthly. Use spot/preemptible for non-critical workloads. Review costs quarterly.',
    },
    {
        slug: 'iot-ai',
        title: 'IoT + AI: Smart Device Pipelines',
        category: 'IoT + AI',
        problemContext:
            'Connecting devices to the cloud is deceptively simple. Making the data pipeline reliable, scalable, and useful for AI is where startups struggle.',
        whyTrending:
            'Edge computing + AI inference is enabling real-time decision-making on devices — from fleet tracking to industrial monitoring.',
        toolsUsed: ['MQTT', 'Kafka', 'AWS IoT Core', 'TensorFlow Lite', 'TimescaleDB'],
        commonMistakes: [
            'No offline buffering when connectivity drops',
            'Sending raw data to cloud instead of edge-processing first',
            'Not planning for OTA firmware updates',
            'Ignoring device authentication and security',
        ],
        whenNotToUse: [
            'When you have fewer than 10 devices (use simple REST APIs)',
            'When real-time isnt actually required',
        ],
        recommendation:
            'Design for intermittent connectivity from day one. Buffer at the edge. Use MQTT for telemetry. Batch non-critical data.',
    },
    {
        slug: 'backend-scalability',
        title: 'Backend Scalability Patterns for Growing Startups',
        category: 'Backend Scalability',
        problemContext:
            'The monolith that worked for 100 users breaks at 10,000. Startups need to scale without rewriting everything.',
        whyTrending:
            'Event-driven architectures, CQRS, and managed services make it easier than ever to scale incrementally without a full rewrite.',
        toolsUsed: ['Node.js', 'Kafka', 'PostgreSQL', 'Redis', 'Docker', 'AWS ECS'],
        commonMistakes: [
            'Premature microservices before product-market fit',
            'No caching strategy',
            'Synchronous calls everywhere',
            'Not load-testing before launch',
        ],
        whenNotToUse: [
            'When youre pre - PMF — keep the monolith simple',
            'When your team is too small to manage distributed systems',
        ],
        recommendation:
            'Start monolith, extract services at pain points. Add caching (Redis) first. Use async messaging (Kafka/SQS) for decoupling. Load-test early.',
    },
];
