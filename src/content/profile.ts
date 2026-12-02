import type { Profile } from '@/lib/profile-types';

/** Everything the page shows. Edit the text here; `pnpm build` makes the page from it. */
export const profile: Profile = {
  displayName: 'Jannarong Panpetch',
  headline:
    'Full-Stack Web Developer · {years}+ years building and scaling web products in the public and private sectors',
  bio: 'A Full-Stack Web Developer with over {years} years of experience building and scaling web products in both public and private sectors. I combine strong technical skills with a product-oriented mindset, enabling me to turn business requirements into reliable, scalable solutions. I learn quickly, adapt easily to new technologies, and bring solid leadership, planning, and collaboration skills to fast-moving teams.',
  careerStart: '2019-08',
  companyName: 'Abbon Corporation Co., Ltd.',
  locationText: 'Phuket, Thailand',
  avatarUrl: '/images/avatar.jpg',
  preferredContactId: 'email',
  siteUrl: 'https://jaynmfs.github.io/',
  blocks: [
    {
      id: 'email',
      content: {
        type: 'contact',
        config: {
          title: 'Email me about full-stack or back-end work',
          url: 'mailto:work.jannarong.p@gmail.com',
        },
      },
    },
    {
      id: 'section-work-experience',
      content: { type: 'header', config: { title: 'Work experience', timeline: true } },
    },
    {
      id: 'work-abbon',
      content: {
        type: 'entry',
        config: {
          title: 'Back-end Developer',
          organization: 'Abbon Corporation (CPMatch / Axons)',
          start: '2025-05',
          // When the contract ends, add end: '2026-12' (and change companyName if it moves).
          meta: 'Outsourced contract until Dec 2026',
          description:
            '• Designed, implemented and maintained multiple TypeScript-based microservices on Node.js for an export–import platform at Axons together with CPMatch teams, aligning with microservices architecture and domain-based modules.\n• Designed and evolved relational database schemas, and authored Liquibase migration scripts to safely manage schema creation and versioned updates across environments.\n• Implemented automated unit tests for service-level logic, achieving 80–100% code coverage to ensure reliability, regression prevention and long-term maintainability.\n• Represented the team in Sprint Reviews and Demo Days, presenting completed features to internal stakeholders and demonstrating real-world workflows to end users, gathering feedback for continuous improvement.',
          tags: [
            'TypeScript',
            'Node.js',
            'NestJS',
            'Express',
            'Oracle SQL',
            'AWS (ECS/SES/S3)',
            'Liquibase',
            'SonarQube',
          ],
        },
      },
    },
    {
      id: 'work-fujitsu',
      content: {
        type: 'entry',
        config: {
          title: 'Back-end Developer',
          organization: 'Fujitsu (Thailand) (TMAP / TDEM)',
          start: '2024-03',
          end: '2024-08',
          meta: '6-month contract, Software Development Services',
          description:
            '• Modernized a legacy Java Struts batch processing system by re-architecting it into a cloud-native microservice batch using TypeScript and Node.js, enabling execution as a serverless function triggered by a cloud job scheduler.\n• Migrated a legacy Java-based front-end data service into a TypeScript/Node.js API, serving the new front-end while acting as a data producer for downstream back-end services in a microservices architecture.\n• Developed and maintained automated test suites for modernized services across TypeScript (Node.js) and Java Spring Boot, ensuring functional correctness and safe migration from legacy systems.',
          tags: [
            'TypeScript',
            'Node.js',
            'Express',
            'Spring Boot',
            'Struts',
            'MySQL',
            'Kubernetes',
            'AWS',
          ],
        },
      },
    },
    {
      id: 'work-finstable',
      content: {
        type: 'entry',
        config: {
          title: 'Full Stack Developer and Head Developer',
          organization: 'Finstable',
          start: '2022-03',
          end: '2023-10',
          meta: 'Full time · A blockchain-based technology solutions provider',
          description:
            '• Independently designed and developed a web portal for YES x Technology Lending (formerly Yuemmai), a DeFi lending platform, enabling clients to visualize platform statistics and leverage aggregated insights for strategic decision-making.\n• Led a cross-functional squad (3 engineers) for YES x Technology Lending, assuming full technical leadership after the previous product owner’s promotion to CTO, and delivered client-requested features to enhance platform utility and user adoption.\n• Led the front-end development team (3 engineers) for XTATUZ, a DeFi platform for NFT-based real estate pre-sales, focusing on market fit for Asia and ASEAN regions.\n• Directed a 24-member cross-functional team (developers, designers, QA) to build a new hybrid cross-platform digital wallet, combining custodial and non-custodial models, with on-chain (blockchain) and off-chain (API & microservices) infrastructure, laying the foundation for a future DeFi super app spanning regulated and non-regulated services.',
          tags: [
            'TypeScript',
            'Go',
            'AssemblyScript',
            'Next.js',
            'NestJS',
            'PostgreSQL',
            'Solidity',
            'AWS',
          ],
        },
      },
    },
    {
      id: 'work-psu',
      content: {
        type: 'entry',
        config: {
          title: 'Full Stack Developer',
          organization: 'Prince of Songkla University, Phuket (IT Department)',
          start: '2019-08',
          end: '2022-02',
          meta: 'Full time',
          description:
            '• Independently designed and developed a pilot online payment system for the Finance and Assets Office, enabling students to pay tuition via credit card (with self-managed installments) and QR code, introducing new payment channels and improving accessibility for international students.\n• Enabled the Asset Management Office to sell academic souvenirs online by building a customized e-commerce platform (Magento 2.4.x), branded as PSU Phuket Souvenir Shop, expanding revenue channels beyond physical sales.\n• Built a self-service account provisioning portal using CodeIgniter and Google Workspace APIs, allowing new students and staff to create their own accounts and reducing routine system administrator workload by approximately 2–3%.',
          tags: [
            'TypeScript',
            'Next.js',
            'NestJS',
            'PHP',
            'CodeIgniter',
            'Magento 2.4',
            'MySQL',
            'Redis',
          ],
        },
      },
    },
    {
      id: 'freelance-projects',
      content: {
        type: 'text',
        config: {
          title: 'Freelance projects',
          text: '• Independently designed and developed a small-scale e-commerce system for the public sector to sell academic seminar packages and manage multi-channel payment transactions, supporting at least two seminars after launch.\n• Developed RESTful APIs for an online e-book and book selling/rental platform, supporting core commerce and content delivery functionalities.\n• Built a web application portal for a small clinic management system, implementing client-requested features to improve operational efficiency and usability.',
        },
      },
    },
    { id: 'section-skills', content: { type: 'header', config: { title: 'Skills' } } },
    {
      id: 'technical-skills',
      content: {
        type: 'text',
        config: {
          title: 'Technical skills',
          text: '• Programming languages: TypeScript/JavaScript, Go, PHP, Java/Kotlin, Python, AssemblyScript\n• Web technologies and frameworks: React (Next.js v10–16, SPA), Angular, Node.js (NestJS, Express, Fastify v4), Laravel v10–12, CodeIgniter v3–4, Magento 2.4.x, Spring Boot, Echo, Go Fiber, Django\n• Database and ORM: MySQL, PostgreSQL, Oracle SQL, MongoDB, Redis, TypeORM, Mongoose, Prisma\n• Cloud/infrastructure: AWS, DigitalOcean, Google Cloud Platform\n• BaaS and SaaS: Supabase, Firebase, Novu, Casdoor, Keycloak\n• Application/web servers: Nginx, Apache HTTP Server (httpd), HAProxy\n• Versioning and other tools: Git, GitHub, GitLab, Jira, ClickUp, Monday, Trello\n• Deployment, methodologies and environment: GitHub Actions, Docker, Azure DevOps, Liquibase, Kubernetes, Agile/Scrum, Waterfall, OOP, SOLID, modular monoliths',
        },
      },
    },
    {
      id: 'managerial-skills',
      content: {
        type: 'text',
        config: {
          title: 'Managerial skills',
          text: '• Project management, with certificates from TUXSA, Thammasat University',
        },
      },
    },
    { id: 'section-education', content: { type: 'header', config: { title: 'Education' } } },
    {
      id: 'education-psu',
      content: {
        type: 'entry',
        config: {
          title: 'Bachelor of Engineering (International Program), Computer Engineering major',
          organization: 'Prince of Songkla University, Phuket',
          start: '2015',
          end: '2019',
          meta: 'GPAX 2.89/4.00',
          description:
            '• Owner of the TensorDroid / TFRetina project\n• Member of the team representing in a programming competition called ACM ICPC 2015 Asia Pacific Contest\n• Member of the Student Council',
        },
      },
    },
    {
      id: 'education-ammartpanichnukul',
      content: {
        type: 'entry',
        config: {
          title: 'Sciences and Mathematics Program',
          organization: 'Ammartpanichnukul, Krabi',
          start: '2009',
          end: '2015',
          meta: 'GPAX 3.16/4.00',
          description: '• Member of the team representing in many programming competitions',
        },
      },
    },
    {
      id: 'project-tensordroid',
      content: {
        type: 'entry',
        config: {
          title: 'TensorDroid / TFRetina',
          organization: 'Prince of Songkla University',
          meta: 'Project owner',
          description:
            'A mobile app integrated with an IoT device to create helper tools for visually impaired people, using image recognition (ML, TensorFlow Lite) and voice commands.\n1st Runner-Up, CoC Startup Pitch 2018 (Nov 2018)',
          tags: ['TensorFlow Lite', 'Machine learning', 'IoT', 'Mobile app'],
        },
      },
    },
    {
      id: 'more-about-me',
      content: {
        type: 'text',
        config: {
          title: 'More about me',
          text: '• Languages: Thai (native), English (proficient)\n• Computer skills: Gen AI (LLM, Claude Code, Codex), documentation, management and design software\n• Interests: business, economy, finance, technology (IoT, edge computing, FinTech)\n• Driving: car and motorcycle (licensed)',
        },
      },
    },
    {
      id: 'links',
      content: {
        type: 'social',
        config: {
          links: [
            { platform: 'linkedin', url: 'https://www.linkedin.com/in/jaynmfs' },
            { platform: 'github', url: 'https://github.com/jaynmfs' },
            { platform: 'website', url: 'https://medium.com/@jaynmfs', label: 'Medium' },
          ],
        },
      },
    },
  ],
};
