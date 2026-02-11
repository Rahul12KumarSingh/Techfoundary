/* ---------- Client Projects (NDA-Safe) ---------- */
export const CLIENT_PROJECTS = [
    {
        id: 'fintech-ai',
        industry: 'FinTech',
        challenge: 'Customer support chatbot hallucinating financial data, losing user trust.',
        whatWeDid: 'Rebuilt RAG pipeline with guardrails, source citations, and fallback routing.',
        result: '85% reduction in hallucinations, 40% fewer escalations to human agents.',
        tech: ['RAG', 'OpenAI', 'Pinecone', 'AWS Lambda'],
    },
    {
        id: 'healthtech-arch',
        industry: 'HealthTech',
        challenge: 'Monolith backend could not handle 10× user growth post- funding.',
        whatWeDid: 'Architecture review, domain decomposition, migration plan to event-driven microservices.',
        result: 'Smooth migration over 8 weeks with zero downtime, 3× throughput improvement.',
        tech: ['Node.js', 'Kafka', 'AWS ECS', 'PostgreSQL'],
    },
    {
        id: 'logistics-iot',
        industry: 'Logistics',
        challenge: 'IoT sensor data from 500+ trucks lost or delayed, no real-time visibility.',
        whatWeDid: 'Designed streaming pipeline with edge buffering and cloud aggregation.',
        result: 'Real-time fleet dashboard, 99.7% data delivery, 60% lower cloud costs.',
        tech: ['MQTT', 'Kafka', 'TimescaleDB', 'GCP'],
    },
];

/* ---------- Internal / Demo Projects ---------- */
export const INTERNAL_PROJECTS = [
    {
        id: 'multi-agent',
        title: 'Multi-Agent Support System',
        problem: 'Customer queries need routing across specialized AI agents without a central bottleneck.',
        solution: 'Built an orchestrator using LangGraph with intent classification and agent handoff.',
        tech: ['LangGraph', 'OpenAI', 'FastAPI', 'Redis'],
        outcome: 'Demonstrated 3-agent collaboration handling 12 intent categories with <2s latency.',
    },
    {
        id: 'cloud-cost',
        title: 'Startup Cloud Cost Analyzer',
        problem: 'Startups overspend on cloud because they do not know what to look for.',
        solution: 'Internal tool that ingests AWS Cost Explorer data and flags waste patterns.',
        tech: ['Python', 'AWS SDK', 'React', 'Tailwind'],
        outcome: 'Identified avg. 30% savings opportunity across 5 startup audits.',
    },
    {
        id: 'iot-monitor',
        title: 'IoT Monitoring Platform',
        problem: 'No lightweight, open-source platform for small-scale IoT monitoring.',
        solution: 'Built a real-time dashboard with device management, alerts, and time-series visualization.',
        tech: ['React', 'Node.js', 'InfluxDB', 'MQTT'],
        outcome: 'Used internally for 3 client PoCs; open-sourcing planned.',
    },
];
