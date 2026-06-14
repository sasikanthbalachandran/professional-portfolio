import {
  BrainCircuit,
  BriefcaseBusiness,
  CloudCog,
  Code2,
  DatabaseZap,
  GitBranch,
  Github,
  Globe2,
  Landmark,
  Layers3,
  Linkedin,
  Link2,
  LineChart,
  Mail,
  MessageSquareText,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Zap,
  Workflow,
} from 'lucide-react';

export const profile = {
  name: 'Sasikanth Balachandran',
  role: 'Integration Architect | AI/ML & Data Engineering Professional',
  headline:
    '13+ years in enterprise integration, API platforms, automation, and delivery architecture. Building practical AI, ML, and data-driven solutions that fit real enterprise environments.',
  location: 'Coimbatore, Tamil Nadu',
  email: 'sasikanthbalachandran@hotmail.com',
  phone: '+91 84384 91235',
  linkedin: 'https://www.linkedin.com/in/sasikanthbalachandran',
  github: 'https://github.com/sasikanth-balachandran',
  resumePath: './Sasikanth_Balachandran_Resume.pdf',
  avatarPath: './assets/profile-photo.jpg',
  heroImage: './assets/architecture-hero.png',
  availability:
    'Open to roles in Integration Architecture, Solution Architecture, AI/ML, Data Engineering, and platform modernization.',
  summary:
    'Senior AI and Machine Learning Architect with 13+ years across enterprise integration, solution architecture, and technical delivery. I specialize in connecting ML platforms, APIs, ESBs, cloud automation, and modern MLOps so AI systems can operate reliably inside complex enterprise environments.',
  operatingModel:
    'My strongest lane is the space where AI initiatives meet real operating constraints: APIs, ESBs, deployment pipelines, data movement, monitoring, stakeholder governance, and platform reliability.',
  resumeBlurb:
    'AI/ML Integration Architect with enterprise architecture, MLOps, webMethods, Azure DevOps, and data engineering depth.',
  contactIntro:
    'Best fit conversations: integration architecture, applied AI/ML systems, generative AI enablement, DevOps automation, and platform modernization.',
  highlights: [
    { value: '13+', label: 'years in architecture and delivery' },
    { value: '$1.15M', label: 'annual revenue uplift delivered' },
    { value: '$500K+', label: 'annual cost savings through automation' },
    { value: '93%', label: 'release-cycle reduction' },
  ],
  focusAreas: [
    { icon: BrainCircuit, label: 'Applied AI and ML systems' },
    { icon: Network, label: 'Enterprise integration architecture' },
    { icon: CloudCog, label: 'Cloud, DevOps, and MLOps automation' },
    { icon: MessageSquareText, label: 'Generative AI and RAG platforms' },
  ],
};

export const coreSkills = [
  { label: 'webMethods', icon: Globe2 },
  { label: 'API Integration', icon: Link2 },
  { label: 'Python', icon: Code2 },
  { label: 'FastAPI', icon: Zap },
  { label: 'Machine Learning', icon: BrainCircuit },
  { label: 'LLMs and RAG', icon: Sparkles },
  { label: 'Azure DevOps', icon: Workflow },
  { label: 'CI/CD', icon: GitBranch },
  { label: 'Data Engineering', icon: DatabaseZap },
];

export const recruiterReasons = [
  {
    title: 'Best-fit roles',
    detail: 'Integration Architect, Solution Architect, AI/ML Architect, Data Engineering Lead, Platform Modernization Lead.',
  },
  {
    title: 'Enterprise AI bridge',
    detail: 'Connects ML platforms, APIs, ESB, cloud automation, observability, and delivery governance.',
  },
  {
    title: 'Production delivery record',
    detail: 'Reduced release cycles by 93%, saved $500K+ annually, and maintained 99.95% uptime.',
  },
  {
    title: 'Business impact language',
    detail: 'Frames technical work around revenue uplift, cost savings, reliability, latency, and adoption.',
  },
  {
    title: 'Leadership range',
    detail: 'Mentors engineers, runs design reviews, leads stakeholder workshops, and presents to executives.',
  },
  {
    title: 'Domain depth',
    detail: 'Banking, retail, e-commerce, logistics, payments, enterprise messaging, and API-led transformation.',
  },
];

export const experienceHighlights = [
  {
    title: 'Capgemini - Technical Delivery Architect',
    icon: BriefcaseBusiness,
    summary: 'Leading AI, API, and enterprise integration architecture for global clients with governance and delivery accountability.',
  },
  {
    title: 'Standard Chartered - Product Engineering',
    icon: Landmark,
    summary: 'Delivered enterprise integration automation and platform modernization for high-volume banking environments.',
  },
  {
    title: 'Integration and Automation Leadership',
    icon: UsersRound,
    summary: 'Built reusable frameworks, CI/CD practices, and deployment automation to improve quality, speed, and scalability.',
  },
];

export const socialLinks = [
  { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', href: profile.github, icon: Github },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    category: 'AI, ML, and GenAI',
    icon: BrainCircuit,
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'XGBoost',
      'Prophet',
      'NLP',
      'Transformers',
      'OpenCV',
      'MediaPipe',
      'LangChain',
      'RAG',
      'Vision Transformers',
      'Prompt Engineering',
      'OpenAI API',
      'Groq API',
    ],
  },
  {
    category: 'Integration Architecture',
    icon: Workflow,
    items: [
      'webMethods Integration Server',
      'Universal Messaging',
      'Trading Networks',
      'MFT',
      'webMethods.io iPaaS',
      'API Gateway',
      'ESB',
      'SOA',
      'Microservices',
      'Event-Driven Architecture',
    ],
  },
  {
    category: 'Data, APIs, and Messaging',
    icon: DatabaseZap,
    items: [
      'REST',
      'SOAP',
      'GraphQL',
      'XML',
      'JSON',
      'EDI',
      'JDBC',
      'SAP',
      'Salesforce',
      'JMS',
      'MQ',
      'SFTP',
      'Kafka',
      'Solace',
      'Redis',
      'Airflow',
    ],
  },
  {
    category: 'Cloud and Delivery',
    icon: GitBranch,
    items: [
      'Azure',
      'Azure DevOps',
      'Jenkins',
      'Git',
      'Ansible',
      'Terraform',
      'Docker',
      'Kubernetes',
      'Splunk',
      'Kibana',
      'Grafana',
      'MLflow',
    ],
  },
  {
    category: 'Programming and Databases',
    icon: Code2,
    items: ['Python', 'Java', 'Groovy', 'SQL', 'Bash', 'PostgreSQL', 'Oracle', 'SQL Server'],
  },
  {
    category: 'Domains',
    icon: Layers3,
    items: ['Banking and Financial Services', 'Retail and E-commerce', 'Supply Chain and Logistics'],
  },
];

export const experience = [
  {
    role: 'Senior Manager - Technical Delivery Architect',
    company: 'Capgemini Technology Services',
    location: 'Coimbatore',
    period: 'Mar 2025 - Present',
    bullets: [
      'Architect AI and enterprise integration solutions for 5+ Fortune 500 clients across banking, retail, and logistics.',
      'Engineered zero-downtime CI/CD for 20+ webMethods 10.15 applications, reducing release cycles from 4 weeks to 3 days.',
      'Automated large-scale deployments with Azure DevOps and Ansible, reaching 85% automation and $500K+ annual savings.',
      'Mentor 8+ engineers on ML architecture, MLOps practices, integration design, and architecture governance.',
      'Lead executive stakeholder workshops and architecture roadmaps with a 100% POC approval rate.',
    ],
  },
  {
    role: 'Manager - Product Engineering',
    company: 'Standard Chartered Global Business Services',
    location: 'Chennai',
    period: 'Oct 2022 - Feb 2025',
    bullets: [
      'Managed centralized CI/CD for 50+ enterprise integration applications across Dev, Test, and Production.',
      'Automated IBM webMethods installation and platform configuration using Azure DevOps pipelines and Ansible.',
      'Re-architected payments clearing during migration to webMethods 10.15, supporting 2x transaction volume.',
      'Optimized VM allocation by 35% while enabling zero-downtime deployment across multiple data centers.',
      'Led webMethods platform upgrades and hybrid integration patterns connecting on-premise services with Azure.',
    ],
  },
  {
    role: 'Senior Associate',
    company: 'Cognizant Technology Solutions',
    location: 'Chennai',
    period: 'Jun 2021 - Oct 2022',
    bullets: [
      'Built webMethods iPaaS workflows for an enterprise alerting platform processing 10M+ messages per month.',
      'Achieved 99.9% message delivery reliability and reduced MTTR from 4 hours to 45 minutes.',
      'Improved REST API response time by 35% with tuning, connection pooling, and distributed caching.',
    ],
  },
  {
    role: 'Senior webMethods Developer',
    company: 'Brightstar India Shared Services',
    location: 'Chennai',
    period: 'Aug 2020 - May 2021',
    bullets: [
      'Led 12 APAC and EMEA EAI programs with zero production defects.',
      'Improved delivery by 40% using reusable webMethods Flow Services, adapters, and integration frameworks.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Tech Mahindra',
    location: 'Chennai',
    period: 'Aug 2018 - Aug 2020',
    bullets: [
      'Built REST and SOAP integrations on webMethods 10.2 and 10.5.',
      'Scaled throughput from 50K to 250K daily transactions with XML, JSON, EDI, JMS, MQ, and SFTP integrations.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Larsen & Toubro Infotech',
    location: 'Chennai',
    period: 'Sep 2017 - Aug 2018',
    bullets: [
      'Architected multi-country payment confirmation solutions across 8 APAC markets.',
      'Configured HA messaging infrastructure across JMS, JDBC, MQ, and SFTP channels.',
    ],
  },
  {
    role: 'IT Analyst',
    company: 'Tata Consultancy Services',
    location: 'Chennai',
    period: 'Feb 2013 - Sep 2017',
    bullets: [
      'Developed B2B and EAI applications using webMethods Integration Cloud and webMethods 8.2.',
      'Resolved 200+ P1/L3 production incidents while maintaining 99.9% uptime.',
    ],
  },
];

export const projects = [
  {
    title: 'Integrated E-commerce Analytics Platform',
    subtitle: 'Intelligence and forecasting platform',
    period: '2025 - 2026',
    icon: LineChart,
    summary:
      'Architected a multi-level demand forecasting and predictive intelligence platform for distribution-center planning, inventory risk, and conversational business insights.',
    impact: [
      { value: '18%', label: 'forecast accuracy improvement' },
      { value: '40%', label: 'peak stockout reduction' },
      { value: '15', label: 'distribution centers enabled' },
    ],
    tags: ['Prophet', 'XGBoost', 'FastAPI', 'RAG', 'Scikit-learn', 'TensorFlow'],
  },
  {
    title: 'AI-Powered Fashion Recommendation Platform',
    subtitle: 'Production ML personalization system',
    period: '2025',
    icon: BrainCircuit,
    summary:
      'Designed a next-generation recommendation platform combining computer vision, collaborative filtering, LLM integration, and MLOps observability.',
    impact: [
      { value: '35%', label: 'recommendation accuracy gain' },
      { value: '$1.15M', label: 'annual revenue uplift' },
      { value: '60%', label: 'latency reduction' },
    ],
    tags: ['ViT', 'NCF', 'LLMs', 'OpenCV', 'MediaPipe', 'MLflow', 'Grafana'],
  },
  {
    title: 'Enterprise webMethods DevOps Factory',
    subtitle: 'CI/CD and platform automation',
    period: '2022 - 2025',
    icon: CloudCog,
    summary:
      'Built standardized release automation for integration packages, BPM processes, MFT assets, platform installations, and multi-environment deployments.',
    impact: [
      { value: '50+', label: 'applications governed' },
      { value: '65%', label: 'deployment-time reduction' },
      { value: '35%', label: 'VM allocation optimization' },
    ],
    tags: ['Azure DevOps', 'Ansible', 'webMethods', 'MFT', 'BPM', 'Hybrid Integration'],
  },
  {
    title: 'High-Volume Enterprise Alerting Platform',
    subtitle: 'Event-driven integration reliability',
    period: '2021 - 2022',
    icon: ShieldCheck,
    summary:
      'Implemented resilient webMethods iPaaS workflows and monitoring for a high-volume alerting platform with strict SLA expectations.',
    impact: [
      { value: '10M+', label: 'messages per month' },
      { value: '99.9%', label: 'delivery reliability' },
      { value: '45 min', label: 'MTTR after optimization' },
    ],
    tags: ['webMethods iPaaS', 'Universal Messaging', 'REST APIs', 'Caching', 'Monitoring'],
  },
  {
    title: 'Enterprise AI Integration Blueprint',
    subtitle: 'Architecture enablement model',
    period: '2025',
    icon: Rocket,
    summary:
      'Defined practical patterns for connecting AI services, integration middleware, API gateways, monitoring, and enterprise release governance.',
    impact: [
      { value: '100%', label: 'POC approval rate' },
      { value: '8+', label: 'engineers mentored' },
      { value: '5+', label: 'Fortune 500 clients supported' },
    ],
    tags: ['Architecture Governance', 'MLOps', 'API Gateway', 'Microservices', 'Stakeholder Workshops'],
  },
];

export const certifications = [
  'Google AI Professional Certificate',
  'Mathematics for Machine Learning and Data Science',
  'Boomi Integration Associate Architect',
  'Apache Kafka - Confluent Accredited Professional',
  'SoftwareAG - Certified webMethods.io Integration Associate',
];

export const education = {
  degree: 'Bachelor of Engineering in Mechanical Engineering',
  school: 'V.S.B Engineering College, Anna University',
  year: '2012',
  result: 'GPA: 9.05',
};

export const sectionCopy = {
  about: {
    eyebrow: 'Profile',
    title: 'Architecture depth with hands-on AI delivery.',
    intro:
      'Recruiters and technical leaders get the same story here: enterprise-scale judgment, modern AI execution, and a track record of measurable outcomes.',
  },
  skills: {
    eyebrow: 'Capabilities',
    title: 'A practical stack for AI-enabled enterprises.',
    intro:
      'Grouped by how the work gets delivered: models, integration platforms, data movement, automation, and domain context.',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'A timeline of enterprise delivery and platform modernization.',
    intro:
      'From integration engineering foundations to AI architecture leadership, each role adds delivery depth across regulated, high-volume environments.',
  },
  projects: {
    eyebrow: 'Selected Work',
    title: 'Projects framed around business impact.',
    intro:
      'Modern cards highlight the problem space, the architecture shape, the tools involved, and the metrics recruiters can scan quickly.',
  },
  certifications: {
    eyebrow: 'Credentials',
    title: 'Certifications and education.',
    intro: 'A concise view of AI, data science, integration, and messaging credentials.',
  },
  resume: {
    eyebrow: 'Resume',
    title: 'One-click resume access.',
    intro: 'The PDF is packaged with the static site so it works on GitHub Pages without a backend.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let us connect.',
  },
};
