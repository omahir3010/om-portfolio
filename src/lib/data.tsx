import {
  BrainCircuit,
  Cloud,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Network,
  Twitter,
  Workflow,
} from 'lucide-react';

import LogoAllvue from '/public/images/logos/logo-allvue.png';
import LogoPersistent from '/public/images/logos/logo-persistent.svg';
import LogoPersistentLight from '/public/images/logos/logo-persistent-light.svg';
import LogoBiz2x from '/public/images/logos/b2c-logo.svg';
import LogoBiz2xLight from '/public/images/logos/b2c-logo-light.svg';
import EST from '/public/images/logos/cisco-est.png';
import U from '/public/images/logos/cisco-u.png';
import LogoDreamora from '/public/images/logos/dreamora-logo.png';
import LogoBlog from '/public/images/logos/blogs-logo.png';

import {
  ExperienceDetails,
  ProjectDetails,
  SkillGroup,
  TestimonialDetails,
} from '@/lib/types';

export const PROFILE = {
  role: 'Cloud & AI Engineer',
  currentTitle: 'Software Engineer III',
  currentCompany: 'Allvue Systems',
  location: 'Pune, India',
  experience: '4.5+ years',
  email: 'omahir2000@gmail.com',
  phone: '+91 7218510795',
  resume: '/Om_Ahir_Cloud_AI_Engineer.pdf',
};

export const EXTERNAL_LINKS = {
  GITHUB: 'https://github.com/omahir3010',
  GITHUB_REPO: 'https://github.com/omahir3010/om-portfolio',
  TWITTER: 'https://twitter.com/om_ahirr',
  FIGMA: '',
  INSTAGRAM: 'https://www.instagram.com/om_ahirr/',
  FIGMA_FILE: '',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#work' },
  { label: 'Sessions', href: '#sessions' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
  { label: 'Blog ↗', href: 'https://blog.omahir.com', external: true },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', icon: Github, url: 'https://github.com/omahir3010/' },
  { label: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/om-ahir-324618218/' },
  { label: 'Twitter', icon: Twitter, url: EXTERNAL_LINKS.TWITTER },
  { label: 'Instagram', icon: Instagram, url: EXTERNAL_LINKS.INSTAGRAM },
];

export const FOCUS_AREAS = [
  { icon: Code2, title: 'Software Development', text: 'Python, Node.js, TypeScript, Vue' },
  { icon: Cloud, title: 'Cloud', text: 'AWS serverless and containers' },
  { icon: BrainCircuit, title: 'Applied AI', text: 'Bedrock, SageMaker, RAG, agents' },
  { icon: Workflow, title: 'DevOps', text: 'Terraform and CI/CD' },
];

export const HIGHLIGHTS = [
  { icon: BrainCircuit, title: 'Generative AI', text: 'Bedrock, RAG, agentic workflows and human-in-the-loop review.' },
  { icon: Cloud, title: 'AWS Serverless', text: 'Event-driven services with Lambda, Step Functions and EventBridge.' },
  { icon: Workflow, title: 'DevOps & IaC', text: 'Terraform, Azure DevOps, GitHub Actions and AWS CI/CD.' },
  { icon: Code2, title: 'Full Stack', text: 'Python, Node.js, TypeScript and Vue 3, from API to interface.' },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'AI & ML',
    icon: BrainCircuit,
    summary: 'Intelligent document processing, retrieval and agent workflows that balance accuracy, cost and latency.',
    sets: [
      { title: 'AWS AI', skills: ['Amazon Bedrock', 'Bedrock Data Automation', 'SageMaker', 'Textract', 'Amazon Q Business'] },
      { title: 'Techniques', skills: ['RAG', 'AI Agents', 'LLM Orchestration', 'Vector Search', 'MLOps', 'IDP & OCR', 'Human-in-the-loop'] },
      { title: 'Ecosystem', skills: ['OpenSearch', 'S3 Vectors', 'MCP', 'OpenAI API', 'Google Gemini'] },
    ],
  },
  {
    category: 'AWS Cloud',
    icon: Cloud,
    summary: 'Serverless and container workloads on AWS, from networking and identity to delivery and monitoring.',
    sets: [
      { title: 'Compute', skills: ['Lambda', 'ECS / Fargate', 'EKS', 'EC2'] },
      { title: 'Integration', skills: ['Step Functions', 'EventBridge', 'API Gateway', 'SQS', 'SNS', 'SES'] },
      { title: 'Data & storage', skills: ['S3', 'DynamoDB', 'RDS', 'EFS', 'EBS', 'DMS', 'DataSync'] },
      { title: 'Network & security', skills: ['VPC', 'IAM', 'Cognito', 'ALB', 'CloudFront', 'ACM', 'Route 53', 'CloudWatch'] },
    ],
  },
  {
    category: 'DevOps',
    icon: Workflow,
    summary: 'Infrastructure as code and automated delivery.',
    sets: [
      { title: 'Infrastructure', skills: ['Terraform', 'Docker', 'Kubernetes'] },
      { title: 'CI/CD', skills: ['Azure DevOps', 'GitHub Actions', 'CircleCI', 'Jenkins', 'CodePipeline', 'CodeBuild', 'CodeDeploy'] },
      { title: 'Source control', skills: ['Git', 'GitHub', 'GitLab'] },
    ],
  },
  {
    category: 'Architecture',
    icon: Network,
    summary: 'Designing services that are decoupled, secure and safe to retry.',
    sets: [
      { title: 'Patterns', skills: ['Serverless', 'Event-driven Design', 'Microservices', 'REST APIs', 'Idempotent Processing'] },
      { title: 'Integration', skills: ['Kong API Gateway', 'Confluent Kafka', 'OAuth 2.0', 'Okta'] },
    ],
  },
  {
    category: 'Development',
    icon: Code2,
    summary: 'Full-stack applications, from APIs to accessible interfaces.',
    sets: [
      { title: 'Backend', skills: ['Python', 'Node.js', 'Express.js', 'MongoDB', 'MySQL'] },
      { title: 'Frontend', skills: ['TypeScript', 'JavaScript', 'Vue 3', 'AngularJS', 'Tailwind CSS', 'Bootstrap', 'PrimeVue'] },
      { title: 'Design', skills: ['Storybook', 'Figma'] },
    ],
  },
];

// Note: months are zero-based (0 = January).
export const EXPERIENCES: ExperienceDetails[] = [
  {
    company: 'Allvue Systems',
    logo: LogoAllvue,
    logoIsMark: true,
    position: 'Software Engineer III',
    startDate: new Date(2025, 11),
    currentlyWorkHere: true,
    projects: [
      {
        name: 'DIAL / DocIQ - Ingestion & Orchestration',
        summary: 'Enterprise document ingestion and classification platform for 28+ financial document types and subtypes, such as loan notices, bank statements and credit agreements.',
        description: [
          'Designed email and REST ingestion with event-driven orchestration (SES → S3 → EventBridge → Step Functions), with Lambda stages for MIME and security checks, format validation and attachment scanning.',
          'Ensured idempotent, duplicate-safe processing using idempotency keys and document hashing in DynamoDB.',
          'Secured API ingestion through Kong on ECS/Fargate and Cognito.',
          'Provisioned AWS infrastructure with Terraform and automated production deployments with Azure DevOps CI/CD.',
        ],
        technologies: ['SES', 'S3', 'EventBridge', 'Step Functions', 'Lambda', 'DynamoDB', 'Kong', 'ECS/Fargate', 'Cognito', 'Terraform', 'Azure DevOps'],
      },
      {
        name: 'Agentic Classification & MLOps',
        summary: 'A cost-aware cascade that escalates only when confidence is low, to limit LLM cost and latency.',
        description: [
          'Built the cascade: SageMaker XGBoost (≥0.90 confidence) → vector similarity search (Titan embeddings, S3 Vectors, OpenSearch) → RAG-style reasoning with Claude Haiku, then Claude Sonnet → human review.',
          'Built an MLOps feedback loop: confirmed documents are embedded into an S3 Vectors exemplar index.',
          'A Step Functions workflow (every 500-1000 documents or 6 hours) retrains XGBoost on SageMaker and releases a new model version, designed to reduce LLM and human-review fallbacks over time.',
        ],
        technologies: ['SageMaker', 'XGBoost', 'Amazon Bedrock', 'Titan Embeddings', 'S3 Vectors', 'OpenSearch', 'Claude'],
      },
      {
        name: 'Extraction, Schema Mapping & Delivery',
        summary: 'Turning classified documents into tenant and bank-specific data.',
        description: [
          'Built document type and subtype identification with dynamic workflow routing.',
          'Integrated Bedrock Data Automation, external OCR vendors (webhook and polling) and Amazon Textract, escalating low-confidence results to Textract Custom Queries (adapters) and product-team review.',
          'Used Amazon Bedrock to map raw extraction into tenant and bank-specific schemas.',
          'Developed Python services for vendor callbacks, validation, metadata processing, Kong-secured APIs and S3 storage.',
          'Delivered results to banks and product teams via Confluent Kafka, with status tracking in DynamoDB.',
        ],
        technologies: ['Python', 'Bedrock Data Automation', 'Textract', 'Amazon Bedrock', 'Confluent Kafka', 'DynamoDB'],
      },
    ],
  },
  {
    company: 'Biz2X',
    logo: LogoBiz2x,
    darkModeLogo: LogoBiz2xLight,
    position: 'Software Engineer',
    startDate: new Date(2024, 11),
    endDate: new Date(2025, 11),
    projects: [
      {
        name: 'SIDBI Lending Platform',
        summary: 'AI-enabled lending workflows with separate journeys for Anchor, Buyer and Seller users.',
        description: [
          'Developed the three user journeys with AngularJS, Node.js and MongoDB.',
          'Integrated KARZA GST APIs for buyer verification and fraud checks.',
          'Implemented user bank-statement processing and automated offer generation.',
          'Built CRM functionality to manage the lending lifecycle from application to approval.',
          'Contributed to Amazon Q Business RAG-based buyer support workflows.',
        ],
        technologies: ['AngularJS', 'Node.js', 'MongoDB', 'JavaScript', 'KARZA APIs', 'Amazon Q Business'],
      },
    ],
  },
  {
    company: 'Persistent Systems (Client: Cisco)',
    logo: LogoPersistentLight,
    darkModeLogo: LogoPersistent,
    position: 'Senior Software Engineer',
    positionHistory: 'Intern (Jan 2022) → Software Engineer (Jun 2022) → Senior Software Engineer (Jul 2024)',
    startDate: new Date(2022, 0),
    endDate: new Date(2024, 11),
    projects: [
      {
        name: 'Cisco E-Service Training (FieldX)',
        summary: 'Cloud-based learning services, job aids, COMPASS tools and field reference guides for third-party field engineers.',
        description: [
          'Migrated monolithic components to AWS serverless.',
          'Moved EFS content to S3 with DataSync and RDS data to DynamoDB with DMS.',
          'Migrated Jenkins pipelines to CodePipeline, CodeBuild and CodeDeploy, reducing deployment time by about 50%.',
          'Built REST APIs with Node.js, Express.js, API Gateway, Lambda and DynamoDB, including Recent Offerings and batch updates.',
          'Integrated Cognito with Cisco Okta for OAuth 2.0 authentication.',
          'Served learning assets globally through S3 and CloudFront.',
        ],
        technologies: ['Vue 3', 'TypeScript', 'Node.js', 'Express.js', 'Lambda', 'DynamoDB', 'API Gateway', 'Cognito', 'S3', 'CloudFront', 'CodePipeline'],
      },
      {
        name: 'Cisco U',
        summary: 'Personalized digital learning with progress tracking, community features and certification administration.',
        description: [
          'Implemented certification badge rule management with the Credly API.',
          'Built Manage Licenses and Manage Entitlements features for learners and admins.',
          'Developed learner and admin interfaces with Vue 3, TypeScript and Tailwind CSS.',
          'Maintained components in Storybook, worked from Figma designs and shipped through CircleCI in an Agile team.',
        ],
        technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Figma', 'CircleCI', 'Credly API'],
      },
      {
        name: 'E-Service Training Admin',
        summary: 'End-to-end admin application for FieldX.',
        description: [
          'Built tools to manage training categories, content and products.',
          'Added third-party vendor roles with Cognito authorization.',
          'Set up delivery with AWS CI/CD.',
        ],
        technologies: ['Vue 3', 'Node.js', 'Express.js', 'DynamoDB', 'S3', 'Cognito'],
      },
      {
        name: 'Cisco Learning Network Space',
        summary: 'Authentication, API security and documentation migration.',
        description: [
          'Migrated authentication to Okta/Cognito and secured APIs with Cognito authorizers.',
          'Exposed EKS services via API Gateway and ALB (99.9% uptime).',
          'Converted Cisco DevNet Markdown documentation to HTML for automated deployment.',
        ],
        technologies: ['Vue 3', 'Okta', 'Cognito', 'EKS', 'API Gateway', 'ALB', 'Markdown'],
      },
      {
        name: 'Cisco E-Reader',
        summary: 'Reading experience for technical documentation and training material.',
        description: [
          'Delivered highlight and annotation tools that improved content interaction by about 25%.',
          'Implemented text selection and note-taking with persistent storage.',
        ],
        technologies: ['Vue 3', 'JavaScript', 'CSS'],
      },
    ],
  },
];

export const PROJECTS: ProjectDetails[] = [
  {
    name: 'InfraAI',
    kind: 'Personal product',
    description:
      'Generates Terraform from a prompt or an image, using MCP and reusable AWS templates for EC2, VPC, S3 and IAM.',
    url: 'https://infraai.omahir.com',
    technologies: ['MCP', 'OpenAI API', 'Terraform', 'Vue 3', 'AWS Lambda', 'API Gateway', 'DynamoDB'],
  },
  {
    name: 'Dreamora - AI Dream Interpretation',
    kind: 'Personal product',
    description:
      'An AI-driven dream interpretation and journaling app that helps you explore the meaning behind your dreams.',
    url: 'https://dreamora.cloud',
    previewImage: LogoDreamora,
    technologies: ['Vue 3', 'Tailwind CSS', 'AWS Lambda', 'DynamoDB', 'Cognito', 'OpenAI API'],
  },
  {
    name: 'Cloud & AI Blog',
    kind: 'Technical writing',
    description:
      'Articles on Terraform modules, RAG with Amazon Q, OAuth 2.0, serverless and AI.',
    url: 'https://blog.omahir.com',
    previewImage: LogoBlog,
    technologies: ['AWS S3', 'CloudFront', 'GitHub Actions'],
  },
  {
    name: 'Cisco U',
    kind: 'Professional work',
    description:
      'Personalized digital learning with progress tracking, community features and certification administration. Built as part of my work at Persistent Systems.',
    url: 'https://u.cisco.com',
    previewImage: U,
    technologies: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Figma', 'CircleCI'],
  },
  {
    name: 'Cisco E-Service Training',
    kind: 'Professional work',
    description:
      'Learning services and job-aid tools for Cisco’s third-party field engineers. Built as part of my work at Persistent Systems.',
    url: 'https://est.cisco.com',
    previewImage: EST,
    technologies: ['Vue 3', 'Node.js', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'Cognito', 'CloudFront'],
  },
  {
    name: 'This Portfolio',
    kind: 'Personal site',
    description: 'Responsive portfolio built with Next.js, hosted on S3 and CloudFront with automated deployments.',
    url: 'https://github.com/omahir3010/om-portfolio',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'S3', 'CloudFront', 'GitHub Actions'],
  },
];

export const CERTIFICATIONS = [
  { name: 'AWS Certified Machine Learning Engineer - Associate', issuer: 'Amazon Web Services', date: 'Jan 2026', description: 'Building, deploying and operating ML workloads on AWS' },
  { name: 'AWS Certified AI Practitioner', issuer: 'Amazon Web Services', date: 'Jan 2025', description: 'AI, machine learning and generative AI on AWS' },
  { name: 'HashiCorp Certified: Terraform Associate', issuer: 'HashiCorp', date: 'May 2024', description: 'Infrastructure as Code with Terraform' },
  { name: 'AWS Certified Solutions Architect - Associate', issuer: 'Amazon Web Services', date: 'Jan 2024', description: 'Designing resilient, cost-effective AWS architectures' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Sep 2023', description: 'Foundational AWS cloud knowledge' },
  { name: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', date: 'Jun 2022', description: 'Azure cloud fundamentals and services' },
];

export const TRAINING = [
  'AWS Fundamentals: Building Serverless Applications (Aug 2023)',
  'The Complete JavaScript Course (Apr 2022)',
];

export const AWARDS = [
  { title: 'Top Talent FY24', detail: 'Persistent Systems', date: 'Apr 2024' },
  { title: 'Best Use of Azure OpenAI API', detail: 'Semicolons Global Hackathon, among 250+ teams', date: 'Feb 2024' },
  { title: 'High Five Individual Award', detail: 'For delivery commitment', date: 'May 2023' },
  { title: 'AWS Community Day', detail: 'Participant, Ahmedabad', date: 'Jan 2024' },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering, Computer Science and Engineering',
  school: 'Savitribai Phule Pune University',
  detail: 'Jun 2018 - Apr 2022 · CGPA 8.76',
};

export const TESTIMONIALS: TestimonialDetails[] = [];

// Talks and workshops. Edit titles and captions here, for example to add college names and dates.
export const SESSIONS = [
  {
    image: '/images/sessions/classroom-talk.webp',
    title: 'A full classroom',
    caption: 'Introducing cloud and AI to engineering students',
    focus: 'object-right',
  },
  {
    image: '/images/sessions/whiteboard-explain.webp',
    title: 'On the board',
    caption: 'Walking through how a system fits together',
    focus: '',
  },
  {
    image: '/images/sessions/slides-walkthrough.webp',
    title: 'Fundamentals first',
    caption: 'Explaining what a computer needs to do its work',
    focus: '',
  },
  {
    image: '/images/sessions/architecture-diagram.webp',
    title: 'Drawing the architecture',
    caption: 'From slides to a live diagram',
    focus: '',
  },
  {
    image: '/images/sessions/podium-address.webp',
    title: 'Opening address',
    caption: 'Speaking at a college event',
    focus: 'object-[70%_50%]',
  },
  {
    image: '/images/sessions/felicitation-stage.webp',
    title: 'Welcome on stage',
    caption: 'Being felicitated before a session',
    focus: '',
  },
  {
    image: '/images/sessions/memento.webp',
    title: 'A memento',
    caption: 'Received after presenting Infra AI',
    focus: 'object-[50%_70%]',
  },
  {
    image: '/images/sessions/token-of-thanks.webp',
    title: 'Token of thanks',
    caption: 'With students and faculty',
    focus: 'object-[50%_40%]',
  },
  {
    image: '/images/sessions/with-faculty.webp',
    title: 'With the faculty',
    caption: 'After a session',
    focus: '',
  },
];
