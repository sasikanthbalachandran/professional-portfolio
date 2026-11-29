export const profile = {
  name: 'Sasikanth Balachandran',
  role: 'AI Solution Architect',
  location: 'Coimbatore, India',
  email: 'sasikanthbalachandran@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/sasikanthbalachandran',
  github: 'https://github.com/sasikanthbalachandran',
  resumePath: `${import.meta.env.BASE_URL}Sasikanth_Balachandran_Resume.pdf`,
  portraitPath: `${import.meta.env.BASE_URL}assets/profile-photo.jpg`,
};

export const navItems = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const highlights = [
  { value: '13+', label: 'years in enterprise technology' },
  { value: '50+', label: 'applications on a shared release process at Standard Chartered' },
  { value: '20+', label: 'webMethods applications covered by a CI/CD design at Capgemini' },
];

export const platform = {
  title: 'Modular Enterprise AI Platform',
  context: 'Independent project · In development',
  description: 'I’m building an AWS platform that lets people ask questions about enterprise records and get cited answers grounded in the data they’re allowed to access.',
  architecture: [
    { title: 'Source', detail: 'ServiceNow records and events', icon: 'source' },
    { title: 'Ingestion', detail: 'AWS Lambda · SQS FIFO · Neon PostgreSQL', icon: 'ingestion' },
    { title: 'Access control', detail: 'Zitadel · source authorization', icon: 'access' },
    { title: 'Query & evaluation', detail: 'Hybrid retrieval · reranking · citations', icon: 'query', inDesign: true },
  ],
  details: [
    {
      title: 'Ingestion and recovery',
      description: 'ServiceNow events enter through Lambda and SQS FIFO. The pipeline checks for duplicates, tracks jobs in DynamoDB, and handles retries and failed messages. Incremental upserts and daily reconciliation keep PostgreSQL in sync without reprocessing unchanged records.',
    },
    {
      title: 'Authorization and retrieval',
      description: 'Zitadel protects ingestion and operational APIs, alongside source authorization checks. The query design uses access policy and PII metadata to guide retrieval. Hybrid search, reranking, cited answers, prompt injection controls and evaluation are part of that design.',
    },
  ],
};

export const projects = [
  {
    id: 'forecasting',
    title: 'Sales and Inventory Forecasting',
    context: 'Capgemini · Client demo prototype',
    description: 'A conversational interface for retail teams to ask sales and inventory forecast questions in plain language.',
    architecture: 'I designed five Python and FastAPI services covering analytics, sales forecasting, inventory forecasting, orchestration and LLM interaction. Configuration selects Prophet, XGBoost or both. Chainlit connects forecast outputs to the conversation.',
    tags: ['Python', 'FastAPI', 'Prophet', 'XGBoost', 'Chainlit'],
  },
  {
    id: 'recommendations',
    title: 'Personalized Fashion Recommendations',
    context: 'Capgemini · Client demo prototype',
    description: 'A conversational product discovery experience that uses purchase history, search behavior and style preferences.',
    architecture: 'The prototype combines collaborative filtering, content matching, visual similarity and sentiment signals. FastAPI exposes the models to an LLM interface, with service logging and monitoring.',
    tags: ['Python', 'FastAPI', 'LLM APIs', 'Collaborative filtering'],
  },
];

export const experience = [
  {
    role: 'Senior Manager',
    company: 'Capgemini Technology Services',
    location: 'Coimbatore',
    period: 'Mar 2025 – Present',
    summary: 'I lead solution design for a US retail and e-commerce client, define service boundaries and API flows, and run architecture reviews with delivery teams and client stakeholders.',
    highlight: 'Designed a shared Jenkins and GitHub CI/CD workflow covering 20+ webMethods applications, with selective packaging, approval gates and rollback controls. Delivered and presented AI prototypes for forecasting and product discovery.',
  },
  {
    role: 'Manager, Product Engineering',
    company: 'Standard Chartered Global Business Services',
    location: 'Chennai',
    period: 'Oct 2022 – Feb 2025',
    summary: 'Led the Global Clearing Gateway modernization, coordinating the webMethods 9.8 to 10.15 migration across Integration Server and Universal Messaging.',
    highlight: 'Standardized releases for 50+ integration applications with Azure DevOps and Ansible. Planned deployments and data centre migrations with failover and rollback provisions.',
  },
  {
    role: 'Senior Associate',
    company: 'Cognizant Technology Solutions',
    location: 'Chennai',
    period: 'Jun 2021 – Oct 2022',
    summary: 'Designed publish and subscribe flows for enterprise alerting, tuned REST API performance with connection pooling and caching, and helped diagnose and recover from production failures.',
  },
];

export const earlierExperience = [
  { company: 'Brightstar India Shared Services', role: 'Senior webMethods Developer', period: 'Aug 2020 – May 2021' },
  { company: 'Tech Mahindra', role: 'Senior Software Engineer', period: 'Aug 2018 – Aug 2020' },
  { company: 'Larsen & Toubro Infotech', role: 'Senior Software Engineer', period: 'Sep 2017 – Aug 2018' },
  { company: 'Tata Consultancy Services', role: 'IT Analyst', period: 'Feb 2013 – Sep 2017' },
];

export const skills = [
  {
    title: 'Applied AI and data',
    description: 'Forecasting, recommendations and conversational interfaces',
    items: ['Python', 'FastAPI', 'Prophet', 'XGBoost', 'Scikit-learn', 'Chainlit', 'LLM APIs', 'PostgreSQL'],
  },
  {
    title: 'AI architecture',
    description: 'Design focus for the independent platform',
    items: ['RAG', 'Hybrid retrieval', 'Reranking', 'Access policies', 'Agentic workflows', 'Evaluation'],
  },
  {
    title: 'Enterprise integration',
    description: 'APIs, event-driven systems and platform modernization',
    items: ['webMethods', 'Universal Messaging', 'API Gateway', 'Kafka', 'REST', 'MFT', 'EDI'],
  },
  {
    title: 'Cloud and delivery',
    description: 'Event ingestion, release automation and observability',
    items: ['AWS Lambda', 'SQS FIFO', 'DynamoDB', 'CloudFormation', 'Zitadel', 'Jenkins', 'Azure DevOps', 'Ansible', 'Grafana'],
  },
];

export const certifications = [
  'Google AI Professional Certificate',
  'Machine Learning Specialization · DeepLearning.AI and Stanford Online',
  'Mathematics for Machine Learning and Data Science · DeepLearning.AI',
  'Boomi Integration Associate Architect',
  'Confluent Accredited Professional',
  'Software AG Certified webMethods.io Integration Associate',
];

export const education = {
  degree: 'Bachelor of Engineering, Mechanical Engineering',
  school: 'V.S.B. Engineering College, Anna University',
  period: '2008 – 2012',
};
