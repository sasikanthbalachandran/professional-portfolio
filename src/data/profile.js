export const profile = {
  name: 'Sasikanth Balachandran',
  role: 'AI Solution Architect | Enterprise Integration',
  location: 'Coimbatore, India',
  email: 'sasikanthbalachandran@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/sasikanthbalachandran',
  github: 'https://github.com/sasikanthbalachandran',
  resumePath: `${import.meta.env.BASE_URL}Sasikanth_Balachandran_Resume.pdf`,
  portraitPath: `${import.meta.env.BASE_URL}assets/profile-portrait.jpg`,
};

export const navItems = [
  { label: 'Case studies', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const highlights = [
  { value: '13+', label: 'years in enterprise technology' },
  { value: '50+', label: 'integration applications on a shared release process at Standard Chartered' },
  { value: '20+', label: 'webMethods applications covered by a CI/CD design at Capgemini' },
];

export const projects = [
  {
    id: 'enterprise-ai',
    title: 'Modular Enterprise AI Platform',
    context: 'Independent project',
    period: '2026 to present',
    status: 'In development',
    description: 'I am building a platform that lets employees ask questions about enterprise data and get cited answers based on the records they are allowed to see. ServiceNow is the first data source.',
    details: [
      {
        title: 'Architecture and extension points',
        description: 'I designed separate ingestion, query and evaluation workloads around shared contracts. Connectors, identity, retrieval, models and tools have their own extension points so each can change as the platform adds data sources and use cases.',
      },
      {
        title: 'Incremental ingestion and reconciliation',
        description: 'I built ServiceNow ingestion into Neon PostgreSQL with chunking, change detection and incremental upserts. Unchanged records skip reprocessing, and saved checkpoints let a scheduled daily job reconcile records with the source.',
      },
      {
        title: 'Event processing and recovery',
        description: 'ServiceNow events enter through AWS Lambda and an SQS FIFO queue provisioned with CloudFormation. The pipeline checks for duplicate events, retries recoverable failures, routes failed messages to a dead letter queue and records job activity in DynamoDB for troubleshooting.',
      },
      {
        title: 'Authentication and source authorization',
        description: 'I secured the ingestion and operational APIs with Zitadel authentication and source authorization checks. I designed access policy and personally identifiable information (PII) classification metadata for use during retrieval.',
      },
      {
        title: 'Retrieval, tools and evaluation',
        description: 'The query design uses policy checks, hybrid retrieval and reranking to support cited answers. Pluggable tools, agent workflows, prompt injection controls, response validation and systematic evaluation are areas of ongoing development.',
      },
    ],
    architecture: [
      { title: 'Enterprise source', detail: 'ServiceNow records and events' },
      { title: 'Event processing', detail: 'AWS Lambda, SQS FIFO and DynamoDB job tracking' },
      { title: 'Storage and identity', detail: 'Neon PostgreSQL, Zitadel and source authorization' },
      { title: 'Query and evaluation', detail: 'Policy checks, hybrid retrieval, reranking and citations' },
    ],
    tags: ['AWS Lambda', 'SQS FIFO', 'DynamoDB', 'CloudFormation', 'Neon PostgreSQL', 'Zitadel', 'ServiceNow'],
  },
  {
    id: 'forecasting',
    title: 'Sales and Inventory Forecasting',
    context: 'Capgemini',
    period: '2025 to 2026',
    status: 'Client demo prototype',
    description: 'A US retail and ecommerce client needed a way for business users to ask sales and inventory forecast questions in plain language. I designed and presented a prototype that connected a conversational interface to purpose built forecasting services.',
    details: [
      {
        title: 'Five service boundaries',
        description: 'I defined Python and FastAPI services for analytics, sales forecasting, inventory forecasting, orchestration and LLM interaction. The design covered data preparation, feature engineering and forecast output storage.',
      },
      {
        title: 'Configurable model execution',
        description: 'The same forecasting application can run Prophet, XGBoost or both through configuration. Prophet supports trend and seasonality modeling. XGBoost can learn nonlinear relationships from engineered features. This design allows both approaches to be compared without changing the application code.',
      },
      {
        title: 'Conversational interface and operations',
        description: 'I connected model outputs to a Chainlit interface so retail users could ask questions about the forecasts. The services included structured logging, health checks and error handling. I demonstrated the prototype and presented the architecture to client stakeholders.',
      },
    ],
    tags: ['Python', 'FastAPI', 'Prophet', 'XGBoost', 'Chainlit', 'LLM APIs'],
  },
  {
    id: 'recommendations',
    title: 'Personalized Fashion Recommendations',
    context: 'Capgemini',
    period: '2025',
    status: 'Client demo prototype',
    description: 'A prototype for conversational fashion discovery. It explored how shoppers could describe what they were looking for and receive recommendations informed by their behavior and style preferences.',
    details: [
      {
        title: 'Recommendation signals',
        description: 'I combined collaborative filtering with content matching, visual similarity and sentiment signals. The prototype used purchase history, search behavior, product attributes and style preferences as inputs.',
      },
      {
        title: 'Service and conversation design',
        description: 'I exposed the recommendation models through FastAPI so an LLM interface could use their results in the conversation. The service design included logging and monitoring.',
      },
      {
        title: 'Client demonstration',
        description: 'I presented the prototype and its architecture to client stakeholders as an example of how conversational product discovery could fit into the retail experience.',
      },
    ],
    tags: ['Python', 'FastAPI', 'LLM APIs', 'Collaborative filtering', 'Content matching', 'Visual similarity'],
  },
  {
    id: 'clearing-gateway',
    title: 'Global Clearing Gateway Modernization',
    context: 'Standard Chartered',
    period: '2022 to 2025',
    status: 'Enterprise delivery',
    description: 'I led the modernization of a bank payments integration platform, coordinating the move from webMethods 9.8 to 10.15 across Integration Server and Universal Messaging.',
    details: [
      {
        title: 'Migration and continuity planning',
        description: 'I coordinated the platform migration and developed deployment and rollback plans. The data centre migration plans covered availability, failover and recovery so teams could plan for operational continuity during the transition.',
      },
      {
        title: 'Release automation across 50+ applications',
        description: 'I standardized package, configuration and BPM deployments through a common Azure DevOps and Ansible process. The shared release process covered more than 50 integration applications.',
      },
      {
        title: 'Repeatable environment builds',
        description: 'I automated webMethods installation and platform configuration with Ansible so environments could be built through a repeatable process.',
      },
    ],
    tags: ['webMethods', 'Integration Server', 'Universal Messaging', 'Azure DevOps', 'Ansible', 'BPM'],
  },
];

export const experience = [
  {
    role: 'Senior Manager',
    company: 'Capgemini Technology Services',
    location: 'Coimbatore',
    period: 'Mar 2025 to present',
    responsibilities: [
      'Lead solution design for a US retail and ecommerce client. Define service boundaries, API flows and implementation plans, and run architecture reviews with delivery teams and client stakeholders.',
      'Build webMethods services and API flows that connect retail systems. Plan releases, resolve delivery issues and help troubleshoot production problems.',
      'Designed a common Jenkins and GitHub CI/CD workflow for 20+ webMethods applications, with selective packaging, approval gates and rollback controls for Integration Server and Managed File Transfer releases.',
      'Delivered sales forecasting, inventory forecasting and product discovery prototypes with LLM interfaces. Presented the architecture and used client demonstrations to support project acquisition.',
    ],
  },
  {
    role: 'Manager, Product Engineering',
    company: 'Standard Chartered Global Business Services',
    location: 'Chennai',
    period: 'Oct 2022 to Feb 2025',
    responsibilities: [
      'Led Global Clearing Gateway modernization and coordinated the webMethods 9.8 to 10.15 migration across Integration Server and Universal Messaging.',
      'Standardized package, configuration and BPM deployments across 50+ applications using Azure DevOps and Ansible. Automated platform installation and configuration for repeatable builds.',
      'Designed deployment and data centre migration plans with availability, failover and rollback provisions.',
    ],
  },
  {
    role: 'Senior Associate',
    company: 'Cognizant Technology Solutions',
    location: 'Chennai',
    period: 'Jun 2021 to Oct 2022',
    responsibilities: [
      'Designed webMethods alerting and publish and subscribe flows to decouple producers from consumers, using custom document models and planning for failover.',
      'Tuned REST API performance through connection pooling, caching and Integration Server configuration. Diagnosed production failures and restored service through monitoring and recovery work.',
    ],
  },
];

export const earlierExperience = [
  { company: 'Brightstar India Shared Services', role: 'Senior webMethods Developer', period: 'Aug 2020 to May 2021', summary: 'Delivered enterprise integration programs across APAC and EMEA using reusable webMethods Flow Services and adapters.' },
  { company: 'Tech Mahindra', role: 'Senior Software Engineer', period: 'Aug 2018 to Aug 2020', summary: 'Built REST and SOAP integrations with webMethods and implemented messaging and file flows using JMS, MQ, SFTP and EDI.' },
  { company: 'Larsen & Toubro Infotech', role: 'Senior Software Engineer', period: 'Sep 2017 to Aug 2018', summary: 'Designed multicountry payment confirmation integrations and configured messaging infrastructure for high availability.' },
  { company: 'Tata Consultancy Services', role: 'IT Analyst', period: 'Feb 2013 to Sep 2017', summary: 'Developed B2B and enterprise application integrations with webMethods and handled production incident resolution.' },
];

export const skills = [
  {
    title: 'Applied AI and data',
    description: 'Forecasting, recommendations and conversational interfaces',
    items: ['Python', 'FastAPI', 'Pandas', 'Scikit-learn', 'Prophet', 'XGBoost', 'Chainlit', 'LLM APIs', 'Claude', 'LangChain', 'FAISS', 'PostgreSQL'],
  },
  {
    title: 'AI architecture',
    description: 'Design and development for the independent AI platform',
    items: ['RAG', 'Hybrid retrieval', 'Vector search', 'pgvector', 'Reranking', 'Pluggable tools', 'Agent workflows', 'Access policies', 'PII classification', 'Evaluation'],
  },
  {
    title: 'Enterprise integration',
    description: 'API design, event driven architecture and platform modernization',
    items: ['webMethods Integration Server', 'Universal Messaging', 'Trading Networks', 'EDI', 'MFT', 'API Gateway', 'Kafka', 'REST', 'SOAP', 'JMS', 'JDBC', 'MQ', 'SFTP', 'XML', 'JSON'],
  },
  {
    title: 'Cloud and security',
    description: 'Event processing, infrastructure as code and identity',
    items: ['AWS Lambda', 'SQS FIFO', 'DynamoDB', 'CloudFormation', 'OAuth2', 'Zitadel', 'RHEL', 'Linux'],
  },
  {
    title: 'CI/CD and operations',
    description: 'Release engineering, monitoring and production support',
    items: ['Jenkins', 'GitHub', 'Azure DevOps', 'Ansible', 'Grafana', 'Loki', 'ServiceNow', 'Jira'],
  },
];

export const certifications = [
  {
    category: 'AI and machine learning',
    items: [
      'Google AI Professional Certificate',
      'Machine Learning Specialization (DeepLearning.AI and Stanford Online)',
      'Mathematics for Machine Learning and Data Science (DeepLearning.AI)',
    ],
  },
  {
    category: 'Integration and messaging',
    items: [
      'Boomi Integration Associate Architect',
      'Confluent Accredited Professional',
      'Software AG Certified webMethods.io Integration Associate',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Engineering, Mechanical Engineering',
  school: 'V.S.B. Engineering College, Anna University',
  period: '2008 to 2012',
};
