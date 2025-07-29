import { Github, Twitter, Linkedin } from 'lucide-react';

import LogoJavascript from '/public/images/logos/icon-javascript.svg';
import LogoTypescript from '/public/images/logos/icon-typescript.svg';
import LogoVue from '/public/images/logos/icon-vuejs.svg';
import LogoReact from '/public/images/logos/icon-react.svg';
import LogoNextjs from '/public/images/logos/icon-nextjs.svg';
import LogoJenkins from '/public/images/logos/icon-jenkins.svg';
import LogoNodejs from '/public/images/logos/icon-nodejs.svg';
import LogoExpress from '/public/images/logos/icon-express.svg';
import LogoExpressLight from '/public/images/logos/icon-express-light.svg';
import LogoCursorDark from '/public/images/logos/icon-cursor-dark.svg'
import LogoCursorLight from '/public/images/logos/icon-cursor-light.svg'
import LogoBedrockAWSLIght from '/public/images/logos/bedrock-light.svg'
import LogoBedrockAWSDark from '/public/images/logos/bedrock-dark.svg'
import LogoKubernetes from '/public/images/logos/icon-kube.svg';
import LogoMongoDB from '/public/images/logos/icon-mongodb.svg';
import LogoSass from '/public/images/logos/icon-sass.svg';
import LogoTailwindcss from '/public/images/logos/icon-tailwindcss.svg';
import LogoDyanamoDB from '/public/images/logos/icon-dynamodb.svg';
import LogoAWS from '/public/images/logos/icon-aws.svg';
import LogoAWSLight from '/public/images/logos/icon-aws-light.svg';
import LogoStorybook from '/public/images/logos/icon-storybook.svg';
import LogoGit from '/public/images/logos/icon-git.svg';
import LogoPersistent from '/public/images/logos/logo-persistent.svg';
import LogoPersistentLight from '/public/images/logos/logo-persistent-light.svg';
import LogoTerraformLight from '/public/images/logos/icon-terraform-light.svg';
import LogoTerraformDark from '/public/images/logos/icon-terraform-dark.svg';
import LogoBiz2x from '/public/images/logos/b2c-logo.svg'
import LogoBiz2xLight from '/public/images/logos/b2c-logo-light.svg'
import EST from '/public/images/logos/cisco-est.png';
import U from '/public/images/logos/cisco-u.png';
import LogoDreamora from '/public/images/logos/dreamora-logo.png';
import LogoBlog from '/public/images/logos/blogs-logo.png';



import {
  ExperienceDetails,
  ProjectDetails,
  TechDetails,
  TestimonialDetails,
} from '@/lib/types';

export const EXTERNAL_LINKS = {
  GITHUB: 'https://github.com/omahir3010',
  GITHUB_REPO: 'https://github.com/omahir3010/om-portfolio',
  TWITTER: 'https://twitter.com/om_ahirr',
  FIGMA: '',
  INSTAGRAM: '',
  FIGMA_FILE: '',
};

export const NAV_LINKS = [
  {
    label: 'About',
    href: '#about',
  },
  {
    label: 'Experience',
    href: '#work',
  },
  {
    label: 'Certifications',
    href: '#certifications',
  },
  {
    label: 'Projects',
    href: '#work',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
];

export const SOCIAL_LINKS = [
  {
    icon: Github,
    url: 'https://github.com/omahir3010/',
  },
  {
    icon: Twitter,
    url: 'https://twitter.com/om_ahirr',
  },
  {
    icon: Linkedin,
    url: 'https://www.linkedin.com/in/om-ahir-324618218/',
  }

];

export const TECHNOLOGIES: TechDetails[] = [
  {
    label: 'Javascript',
    logo: LogoJavascript,
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    label: 'Typescript',
    logo: LogoTypescript,
    url: 'https://www.typescriptlang.org/',
  },
  {
    label: 'Vue.js/Vue3',
    logo: LogoVue,
    url: 'https://vuejs.org/',
  },
  {
    label: 'React',
    logo: LogoReact,
    url: 'https://reactjs.org/',
  },
  {
    label: 'Cursor',
    logo: LogoCursorDark,
    darkModeLogo: LogoCursorLight,
    url: 'https://cursor.sh/',
  },
  {
    label: 'AWS Bedrock',
    logo: LogoBedrockAWSDark,
    darkModeLogo: LogoBedrockAWSLIght,
    url: 'https://cursor.sh/',
  },
  {
    label: 'AWS',
    logo: LogoAWS,
    darkModeLogo: LogoAWSLight,
    url: 'https://aws.amazon.com/',
  },
  {
    label: 'Node.js',
    logo: LogoNodejs,
    url: 'https://nodejs.org/en',
  },
  {
    label: 'Next.js',
    logo: LogoNextjs,
    url: 'https://nextjs.org/',
  },

  {
    label: 'Express.js',
    logo: LogoExpress,
    darkModeLogo: LogoExpressLight,
    url: 'https://expressjs.com/',
  },
  {
    label: 'AWS DynamoDB',
    logo: LogoDyanamoDB,
    url: 'https://aws.amazon.com/dynamodb/',
  },
  {
    label: 'MongoDB',
    logo: LogoMongoDB,
    url: 'https://www.mongodb.com/',
  },
  {
    label: 'Sass/Scss',
    logo: LogoSass,
    url: 'https://sass-lang.com/',
  },
  {
    label: 'Tailwindcss',
    logo: LogoTailwindcss,
    url: 'https://tailwindcss.com/',
  },
  {
    label: 'Storybook',
    logo: LogoStorybook,
    url: 'https://storybook.js.org/',
  },
  {
    label: 'Git',
    logo: LogoGit,
    url: 'https://git-scm.com/',
  },
  {
    label: 'Jenkins',
    logo: LogoJenkins,
    url: 'https://www.jenkins.io/',
  },
  {
    label: 'Kubernetes',
    logo: LogoKubernetes,
    url: 'https://kubernetes.io/',
  },
  {
    label: 'Terraform',
    logo: LogoTerraformLight,
    darkModeLogo: LogoTerraformDark,
    url: 'https://www.terraform.io/',
  }
];

export const EXPERIENCES: ExperienceDetails[] = [
  {
    logo: LogoBiz2x, // You may want to add a biz2data logo later
    darkModeLogo: LogoBiz2xLight,
    logoAlt: 'biz2data',
    position: 'Software Engineer',
    startDate: new Date(2024, 12), // Adjust dates as needed
    currentlyWorkHere: true,
    summary: [
      'Built an Agentic AI lending CRM Application with comprehensive user journey management.',
      'Developed AI-driven lending platform serving three distinct user types: Anchor, Buyer, and Seller.',
      'Integrated third-party APIs for GST verification and implemented automated offer generation features.'
    ],
    projectdata: [
      {
        name: 'Agentic AI Lending CRM Application',
        description: [
          'Developed an AI-driven lending platform with three distinct user journeys: Anchor, Buyer, and Seller, utilizing AngularJS, Node.js, and MongoDB.',
          'Integrated KARZA APIs for Buyer GST verification and implemented User Bank Statement processing along with Offer Generation features to enhance the lending workflow.',
          'Built comprehensive CRM functionality to manage the entire lending lifecycle from application to approval.'
        ],
        technologies: ['AngularJS', 'Node.js', 'MongoDB', 'KARZA APIs', 'JavaScript']
      }
    ]
  },

  {
    logo: LogoPersistentLight,
    darkModeLogo: LogoPersistent,
    logoAlt: 'Persistent Systems',
    position: 'Senior Software Engineer (Cisco)',
    startDate: new Date(2022, 5),
    endDate: new Date(2024,12),
    summary: [
      'Full Stack DevOps Engineer with 2+ years of experience specializing in Vue.js, Node.js, and AWS cloud services.',
      'Led migration of monolithic applications to serverless architecture, reducing infrastructure costs by 40%.',
      'Implemented CI/CD pipelines using AWS CodeBuild and CodePipeline, improving deployment efficiency by 60%.'
    ],
    projectdata: [
      {
        name: 'CISCO U',
        description: [
          `Built Cisco's comprehensive digital learning platform using Vue.js and Tailwind CSS, serving thousands of learners worldwide and helping them identify the right career paths and solutions to accelerate business transformation.`,
          `Implemented critical features including License Management and Entitlements Management for both Cisco U and Cisco U Admin platforms, ensuring seamless user access control and subscription management.`,
          `Designed and developed a sophisticated table structure within the Cisco Admin application for managing Cisco Certification Badge rules through Credly API integration, streamlining the certification process for learners.`,
          `Collaborated with cross-functional teams using Agile methodologies, contributing to UI/UX improvements through Figma designs and maintaining component libraries with Storybook.`
        ],
        technologies: ['Vue3', 'TypeScript', 'JavaScript', 'TailwindCSS', 'Storybook', 'Figma', 'Circle CI', 'Git']
      },
      {
        name: `Cisco's E-Service Training (FieldX)`,
        description: [
          `Led the development of Cisco's E-Service Training platform (FieldX), a comprehensive resource hub serving Third-Party Maintainer Field Engineers with critical job aids, COMPASS tools, and field service reference guides.`,
          `Architected and executed a complete migration from monolithic to serverless architecture on AWS, achieving 40% cost reduction and 60% improvement in deployment efficiency through strategic use of AWS services.`,
          `Implemented robust authentication system using AWS Cognito with seamless OKTA integration, ensuring secure OAUTH2 compliance and streamlined user access management.`,
          `Designed and built scalable APIs using AWS API Gateway and Lambda functions, integrated with DynamoDB for efficient data retrieval and management of training categories and procedures.`,
          `Modernized CI/CD pipeline by migrating from Jenkins to AWS native tools (CodeBuild, CodePipeline, CodeDeploy), significantly improving deployment reliability and reducing manual intervention.`,
          `Optimized content delivery using AWS CloudFront and S3, resulting in improved global performance and reduced latency for field engineers accessing training materials.`,
          `Developed end-to-end Recent Offerings feature, enhancing user experience by showcasing newly added training categories and keeping field engineers updated with latest resources.`
        ],
        technologies: ['Vue3', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'AWS Lambda', 'AWS DynamoDB', 'AWS API Gateway', 'AWS CloudFront', 'AWS S3', 'AWS Cognito', 'AWS CodeBuild', 'AWS CodePipeline', 'OAUTH2', 'TailwindCSS']
      },
      {
        name: `Cisco's E-Service Training Admin`,
        description: [
          `Build a FieldX Admin “End-to-End” Application which will perform Operations for the management of E-
          Service Training Categories Contents and Products by Admin Users and Third Party Venders.`
        ],
        technologies: ['Vue3', 'JavaScript', 'TypeScript', 'Node.js', 'Express.js', 'AWS DynamoDB', 'AWS S3', 'TailwindCSS', 'Git']
      },
      {
        name: `Cisco's Learning Network Space`,
        description: [
          `Effectively migrated Cisco's Learning Space documentation page from Cisco's DevNet Site to
          Cisco's Learning Space Application, converting markdown files to HTML and deploying the updated
          version in a production environment.`
        ],
        technologies: ['Vue3', 'JavaScript', 'HTML', 'CSS', 'Markdown', 'AWS S3', 'AWS CloudFront', 'Git']
      },
      {
        name: `Cisco's E-Reader Application`,
        description: [
          `Engineered advanced annotation and highlighting features for Cisco's E-Reader Application, enhancing the learning experience for technical documentation and training materials.`,
          `Implemented real-time text selection, highlighting, and note-taking capabilities with persistent storage, allowing users to create personalized study materials.`,
          `Optimized performance for large technical documents while maintaining smooth user interactions and responsive design across different devices.`
        ],
        technologies: ['Vue3', 'JavaScript', 'CSS', 'Local Storage', 'PDF.js', 'TailwindCSS', 'Git']
      }
    ]
  },
  {
    logo: LogoPersistentLight,
    darkModeLogo: LogoPersistent,
    logoAlt: 'persistent logo',
    position: 'Intern',
    startDate: new Date(2022, 0),
    endDate: new Date(2022, 5),
    summary: [
      'Started as an intern focusing on frontend development with Vue.js and modern CSS frameworks.',
      'Gained hands-on experience with full-stack development using Node.js and Express.js.',
      'Contributed to proof-of-concept projects and learned industry best practices.'
    ],
    projectdata: [
      {
        name: 'Cisco POC Projects',
        description: [
          'Developed proof-of-concept applications using Vue.js, demonstrating modern frontend development capabilities and responsive design principles.',
          'Built RESTful APIs with Node.js and Express.js, gaining experience in backend development and database integration.',
          'Collaborated with senior developers to understand enterprise-level software development practices and coding standards.'
        ],
        technologies: ['Vue.js', 'JavaScript', 'Node.js', 'Express.js', 'TailwindCSS', 'HTML', 'CSS', 'Git']
      }
    ]
  },
];

export const PROJECTS: ProjectDetails[] = [
  {
    name: 'Cisco U',
    description:
      `Cisco's digital learning experience which can guide learners to the right role or solution, helping them grow their skills, to accelerate their business transformation.`,
    url: 'https://u.cisco.com',
    previewImage: U,
    technologies: [
      'Vue3', 'Typescript', 'TailwindCSS', 'Storybook', 'Figma', 'JavaScript', 'Circle CI'
    ],
  },
  {
    name: 'Cisco E-Service Training',
    description:
      'The E-Service Training site and resources support Cisco’s Third Party Maintainer Field Engineers. Quickly access Job Aid support tools like COMPASS, Mobility related Instructions, and Field Service Reference guides.',
    url: 'https://est.cisco.com',
    previewImage: EST,
    technologies: [
      'Vue3', 'PrimeVue Components', 'NodeJs', 'ExpressJs', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'AWS CloudFront', 'AWS EFS', 'AWS RDS', "AWS DataSync", "AWS VPC",
      'AWS S3', 'AWS Cognito', 'AWS Lambda', 'OAUTH2', 'AWS DynamoDB', 'AWS API Gateway', 'AWS CodeBuild', 'AWS CodePipeline'
    ],
  },
  {
    name: 'DevOps Blog',
    description:
      'Technical blog sharing insights about DevOps, AWS cloud services, Vue.js development, and Infrastructure as Code. Features articles on serverless architecture, CI/CD best practices, and cloud migration strategies.',
    url: 'https://blog.omahir.com',
    previewImage: LogoBlog,
    technologies: [
      'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Markdown', 'Vercel', 'Git'
    ],
  },
  {
    name: 'Dreamora - AI Dream Interpretation',
    description:
      'An AI-powered dream interpretation application that analyzes your dreams, tells their story, and symbolizes them in a sweet and meaningful way. Discover the hidden messages in your subconscious mind.',
    url: 'https://dreamora.cloud',
    previewImage: LogoDreamora,
    technologies: [
      'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'AWS Bedrock', 'OpenAI API', 'AWS', 'Git'
    ],
  }
];

export const CERTIFICATIONS = [
  {
    name: 'HashiCorp Certified: Terraform Associate',
    issuer: 'HashiCorp',
    date: '2024',
    credentialId: 'Valid until 2026',
    description: 'Infrastructure as Code and Terraform expertise',
  },
  {
    name: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'Valid until 2027',
    description: 'Cloud architecture and AWS services expertise',
  },
  {
    name: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'Valid until 2027',
    description: 'AI and machine learning services on AWS',
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2023',
    credentialId: 'Valid until 2026',
    description: 'Foundational AWS cloud knowledge',
  },
  {
    name: 'AZ-900: Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    date: '2023',
    credentialId: 'Valid until 2026',
    description: 'Azure cloud fundamentals and services',
  },
];

export const TESTIMONIALS: TestimonialDetails[] = [


];
