import { Database, LineChart, Cpu, Network, Target, Zap } from 'lucide-react';

export const services = [
  {
    id: 1,
    title: 'Algorithmic SEO',
    description: 'Outrank competitors mathematically. We deploy ML models to analyze search volatility and optimize content at scale.',
    icon: Database,
  },
  {
    id: 2,
    title: 'Predictive Analytics',
    description: 'Stop reacting to market trends. Forecast consumer behavior and adjust your acquisition strategy proactively.',
    icon: LineChart,
  },
  {
    id: 3,
    title: 'Automated Workflows',
    description: 'Replace manual marketing tasks with intelligent infrastructure that scales infinitely without overhead.',
    icon: Cpu,
  },
  {
    id: 4,
    title: 'Semantic Intelligence',
    description: 'Optimize for intent, not just keywords. Build entity-based content clusters recognized by modern search engines.',
    icon: Network,
  },
  {
    id: 5,
    title: 'Precision Targeting',
    description: 'Eliminate ad spend waste. Use behavioral data points to target hyper-specific cohorts with perfect messaging.',
    icon: Target,
  },
  {
    id: 6,
    title: 'Real-time Infrastructure',
    description: 'Monitor your digital presence across all channels simultaneously with our unified data pipeline.',
    icon: Zap,
  },
];

export const statistics = [
  { id: 1, value: '99.9%', label: 'Uptime & Reliability' },
  { id: 2, value: '50ms', label: 'Query Latency' },
  { id: 3, value: '10x', label: 'Faster Optimization' },
  { id: 4, value: 'Zero', label: 'Manual Guesswork' },
];

export const testimonials = [
  {
    id: 1,
    content: "Exemptia completely rebuilt our acquisition pipeline. We're now capturing demand we didn't even know existed. Pure mathematical precision.",
    author: "Sarah Jenkins",
    role: "VP Marketing, TechNova",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80"
  },
  {
    id: 2,
    content: "We replaced three agencies with Exemptia's predictive models. The ROI is staggering, and the reporting is unparalleled.",
    author: "Marcus Chen",
    role: "Founder, GrowthStack",
    image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80"
  },
  {
    id: 3,
    content: "Their semantic clustering architecture allowed us to dominate organic search in a highly saturated enterprise market within months.",
    author: "Elena Rodriguez",
    role: "CMO, Lumina",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2.5&w=256&h=256&q=80"
  }
];

export const faqs = [
  {
    id: 1,
    question: "How is your infrastructure different from traditional agencies?",
    answer: "We don't use guesswork. Our proprietary ML models ingest billions of data points to forecast ranking potential, automating on-page optimizations and building a predictive roadmap tailored to your specific industry."
  },
  {
    id: 2,
    question: "What is the typical deployment timeline?",
    answer: "Initial data ingestion and baseline modeling take 48 hours. You will begin seeing algorithmic optimization deployments within the first week, with measurable ranking velocity by day 30."
  },
  {
    id: 3,
    question: "Do you integrate with our existing tech stack?",
    answer: "Yes. Our APIs connect seamlessly with HubSpot, Salesforce, Snowflake, and all major CMS platforms to ensure bidirectional data flow without disrupting your current operations."
  },
  {
    id: 4,
    question: "Is pricing based on retainer or performance?",
    answer: "We operate on a transparent tier-based infrastructure model based on data processing volume and the number of active predictive models deployed for your brand."
  }
];

const dummyContent = `
<h2>The Shift in Paradigm</h2>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
<p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

<h3>Core Principles of Predictive Architecture</h3>
<p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.</p>

<ul>
  <li><strong>Predictive Analytics</strong> allows you to see the future before it happens.</li>
  <li><strong>Machine Learning Models</strong> adapt in real-time to algorithmic volatility.</li>
  <li><strong>Scalability</strong> is limited only by your computational power and API limits.</li>
</ul>

<h3>Implementation & Execution</h3>
<p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.</p>
<p>Deploying these models requires a foundational shift in how engineering and marketing teams collaborate. The gap between data ingestion and on-page execution must be reduced to milliseconds.</p>
`;

export const blogPosts = [
  {
    id: 1,
    title: "Vector Search and the End of Keyword Dependency",
    excerpt: "How large language models evaluate entities, context, and intent to rank content mathematically.",
    content: dummyContent,
    category: "Architecture",
    author: "Dr. Alan Turing",
    date: "Oct 12, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 2,
    title: "Deploying Predictive Analytics for Enterprise E-Commerce",
    excerpt: "Forecast inventory demand and optimize ad spend simultaneously with unified data pipelines.",
    content: dummyContent,
    category: "Analytics",
    author: "Sarah Jenkins",
    date: "Oct 05, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 3,
    title: "Building Scalable Content Infrastructure",
    excerpt: "Automate your semantic clustering without sacrificing brand voice or editorial quality.",
    content: dummyContent,
    category: "Infrastructure",
    author: "Marcus Chen",
    date: "Sep 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 4,
    title: "The Shift from Heuristics to Machine Learning in SEO",
    excerpt: "Why traditional SEO best practices are failing in an era of dynamic algorithmic evaluation.",
    content: dummyContent,
    category: "Research",
    author: "Elena Rodriguez",
    date: "Sep 15, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 5,
    title: "Automated Bidding Strategies for B2B SaaS",
    excerpt: "Reduce CAC by utilizing our predictive cohort analysis to trigger bids at the exact point of highest intent.",
    content: dummyContent,
    category: "Growth",
    author: "David Kim",
    date: "Sep 02, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 6,
    title: "Zero-Latency API Rerouting for Global Campaigns",
    excerpt: "Technical deep-dive into how we maintain sub-50ms latency across our edge network deployments.",
    content: dummyContent,
    category: "Engineering",
    author: "Rachel Green",
    date: "Aug 20, 2026",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800&h=500"
  }
];

export const categories = ["All", "Architecture", "Analytics", "Infrastructure", "Research", "Growth", "Engineering"];
