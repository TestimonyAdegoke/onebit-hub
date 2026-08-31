import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Search,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Clock,
  Layers,
  Code2,
  BarChart3,
  Bot,
  LineChart,
  Palette,
  ShieldCheck,
  Briefcase,
  SlidersHorizontal,
  Compass,
  Milestone
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { courseDetails } from '../../data/courseDetails.ts'

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'

export type PathwayStep = {
  stepNumber: number
  courseSlug: string
  stage: 'Foundation' | 'Core Specialization' | 'Advanced Capstone' | 'Recommended Companion'
  whyRecommended: string
}

export type LevelPathway = {
  pathwayTitle: string
  description: string
  totalDuration: string
  steps: PathwayStep[]
  targetRoles: string[]
  toolsMastered: string[]
  capstoneHighlight: string
}

export type CareerDomain = {
  id: string
  title: string
  subtitle: string
  icon: LucideIcon
  accent: string
  levels: Record<ExperienceLevel, LevelPathway>
}

export const CAREER_DOMAINS: CareerDomain[] = [
  {
    id: 'data-bi',
    title: 'Data Analytics & Business Intelligence',
    subtitle: 'Extract insights, query SQL databases, and build executive Power BI dashboards',
    icon: BarChart3,
    accent: '#13B97A',
    levels: {
      beginner: {
        pathwayTitle: 'Zero-to-Hero Data Analyst Pathway',
        description:
          'Start with core analytical frameworks and Excel/SQL data manipulation before mastering enterprise dashboarding in Power BI.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'data-analytics',
            stage: 'Foundation',
            whyRecommended: 'Master the end-to-end data lifecycle, cleaning, exploratory analysis, and foundational SQL.',
          },
          {
            stepNumber: 2,
            courseSlug: 'power-bi',
            stage: 'Core Specialization',
            whyRecommended: 'Build executive-grade dashboards, DAX measures, and cross-filtered business reports.',
          },
        ],
        targetRoles: ['Junior Data Analyst', 'BI Associate', 'Operations Analyst', 'Reporting Specialist'],
        toolsMastered: ['Microsoft Excel', 'SQL (PostgreSQL/MySQL)', 'Power BI', 'Tableau', 'DAX'],
        capstoneHighlight: 'Interactive Pan-African FMCG Sales & Operations BI Suite with automated data ingestion.',
      },
      intermediate: {
        pathwayTitle: 'Advanced Analytics & Data Automation Pathway',
        description:
          'For learners with basic spreadsheet experience who want to write production SQL and script data pipelines with Python.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'sql-for-analytics',
            stage: 'Core Specialization',
            whyRecommended: 'Deep dive into complex window functions, CTEs, indexing, and multi-table database joins.',
          },
          {
            stepNumber: 2,
            courseSlug: 'automation-with-python',
            stage: 'Advanced Capstone',
            whyRecommended: 'Automate repetitive reporting, ETL data ingestion, and web scraping scripts.',
          },
        ],
        targetRoles: ['Data Analyst II', 'Analytics Engineer', 'Database Reporting Specialist'],
        toolsMastered: ['Advanced SQL', 'Python Scripting', 'Pandas', 'ETL Pipelines', 'PostgreSQL'],
        capstoneHighlight: 'Automated Financial Underwriting & Database Pipeline syncing live market tables.',
      },
      advanced: {
        pathwayTitle: 'Enterprise Big Data & Analytics Engineering',
        description:
          'For technical professionals looking to manage terabyte-scale distributed data warehouses and cloud data platforms.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'big-data-engineering',
            stage: 'Core Specialization',
            whyRecommended: 'Deploy distributed data pipelines using Apache Hadoop, PySpark, and enterprise warehouses.',
          },
          {
            stepNumber: 2,
            courseSlug: 'data-science',
            stage: 'Advanced Capstone',
            whyRecommended: 'Bridge analytics into predictive machine learning and time-series forecasting algorithms.',
          },
        ],
        targetRoles: ['Lead Data Analyst', 'Big Data Engineer', 'Analytics Architect'],
        toolsMastered: ['Apache Spark', 'Hadoop', 'PySpark', 'AWS/GCP Data Lakes', 'Machine Learning'],
        capstoneHighlight: 'Distributed streaming data pipeline processing 100k+ events/sec on Apache Spark.',
      },
    },
  },
  {
    id: 'ai-ds',
    title: 'Data Science & Machine Learning',
    subtitle: 'Build predictive machine learning models, statistical algorithms, and AI workflows',
    icon: Bot,
    accent: '#5A4FE0',
    levels: {
      beginner: {
        pathwayTitle: 'Foundations of Data Science & Python Pathway',
        description:
          'Designed for newcomers: learn core Python programming and statistics before progressing into machine learning algorithms.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'python-programming',
            stage: 'Foundation',
            whyRecommended: 'Build rock-solid fluency in Python syntax, data structures, functions, and OOP logic.',
          },
          {
            stepNumber: 2,
            courseSlug: 'python-for-data-science',
            stage: 'Core Specialization',
            whyRecommended: 'Wrangle data, perform statistical tests, and visualize datasets with Pandas, NumPy and Matplotlib.',
          },
        ],
        targetRoles: ['Junior Data Scientist', 'Python Developer', 'Data Research Associate'],
        toolsMastered: ['Python 3', 'Pandas', 'NumPy', 'Jupyter', 'Matplotlib/Seaborn'],
        capstoneHighlight: 'Exploratory data analysis & statistical correlation report on African fintech demographics.',
      },
      intermediate: {
        pathwayTitle: 'Applied Machine Learning & Predictive Modeling Pathway',
        description:
          'For learners with Python familiarity ready to train, validate, and tune supervised and unsupervised ML models.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'data-science',
            stage: 'Core Specialization',
            whyRecommended: 'Train classification, regression, clustering, and decision tree models using Scikit-Learn.',
          },
          {
            stepNumber: 2,
            courseSlug: 'ai-prompt-engineering',
            stage: 'Recommended Companion',
            whyRecommended: 'Integrate LLMs, vector search, and structured generative AI workflows into production.',
          },
        ],
        targetRoles: ['Machine Learning Engineer', 'Data Scientist', 'AI Solutions Consultant'],
        toolsMastered: ['Scikit-Learn', 'Feature Engineering', 'Supervised Learning', 'Prompt Engineering', 'LangChain'],
        capstoneHighlight: 'Customer churn predictive scoring engine with real-time risk classification API.',
      },
      advanced: {
        pathwayTitle: 'Production AI & Scaled Data Engineering Pathway',
        description:
          'Architect end-to-end ML systems, distributed training pipelines, and deploy predictive models behind production APIs.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'data-science',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced model evaluation, hyperparameter tuning, and ensemble learning.',
          },
          {
            stepNumber: 2,
            courseSlug: 'api-development',
            stage: 'Advanced Capstone',
            whyRecommended: 'Containerize and expose ML models with high-throughput REST APIs and microservices.',
          },
        ],
        targetRoles: ['Senior Machine Learning Engineer', 'AI Systems Architect', 'Lead Data Scientist'],
        toolsMastered: ['MLOps', 'FastAPI/Node.js', 'PySpark', 'Model Serving', 'Docker'],
        capstoneHighlight: 'Real-time credit underwriting API serving sub-50ms inference for pan-African lenders.',
      },
    },
  },
  {
    id: 'fullstack',
    title: 'Software & Web Engineering',
    subtitle: 'Architect responsive web apps, backend microservices, and fullstack platforms',
    icon: Code2,
    accent: '#5A4FE0',
    levels: {
      beginner: {
        pathwayTitle: 'Fullstack Web Developer Starter Pathway',
        description:
          'Begin with modern web markup and React before connecting to backend APIs and databases.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'frontend-development',
            stage: 'Foundation',
            whyRecommended: 'Master HTML5, CSS3, JavaScript ES6+, React hooks, and responsive design systems.',
          },
          {
            stepNumber: 2,
            courseSlug: 'api-development',
            stage: 'Core Specialization',
            whyRecommended: 'Understand REST API consumption, CRUD operations, authentication tokens, and HTTP protocols.',
          },
        ],
        targetRoles: ['Frontend Developer', 'Junior React Engineer', 'Web Applications Associate'],
        toolsMastered: ['HTML5/CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'REST APIs', 'Git'],
        capstoneHighlight: 'Interactive SaaS dashboard with state management, dynamic charts, and live API feeds.',
      },
      intermediate: {
        pathwayTitle: 'Complete Fullstack Software Engineering Pathway',
        description:
          'For developers ready to connect frontend user interfaces with robust backend servers, databases, and authentication.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'backend-development',
            stage: 'Core Specialization',
            whyRecommended: 'Build scalable servers with Node.js/Python, relational & NoSQL databases, and JWT auth.',
          },
          {
            stepNumber: 2,
            courseSlug: 'fullstack-engineering',
            stage: 'Advanced Capstone',
            whyRecommended: 'Unify frontend and backend architectures into production-ready monolithic and microservice systems.',
          },
        ],
        targetRoles: ['Fullstack Engineer', 'Backend Developer', 'Software Engineer'],
        toolsMastered: ['React', 'Node.js / Express', 'Python / FastAPI', 'PostgreSQL', 'MongoDB', 'JWT Auth'],
        capstoneHighlight: 'Multi-tenant B2B talent marketplace with role-based access, payment integration, and real-time chat.',
      },
      advanced: {
        pathwayTitle: 'Enterprise Systems Architecture & DevOps Pathway',
        description:
          'For experienced engineers leveling up in distributed systems, CI/CD automation, and cloud deployments.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'fullstack-engineering',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced state orchestration, caching layers, and database optimization.',
          },
          {
            stepNumber: 2,
            courseSlug: 'devops-foundations',
            stage: 'Advanced Capstone',
            whyRecommended: 'Dockerize applications, automate CI/CD GitHub Actions, and deploy to cloud environments.',
          },
        ],
        targetRoles: ['Senior Fullstack Engineer', 'DevOps & Systems Engineer', 'Technical Lead'],
        toolsMastered: ['Docker', 'CI/CD Pipelines', 'Redis Caching', 'Cloud Containers', 'Architecture Design'],
        capstoneHighlight: 'Zero-downtime microservice ecosystem deployed with automated automated test & build pipelines.',
      },
    },
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Architecture & DevOps',
    subtitle: 'Deploy scalable infrastructure, CI/CD pipelines, and cloud containers on AWS & Azure',
    icon: Layers,
    accent: '#5A4FE0',
    levels: {
      beginner: {
        pathwayTitle: 'Cloud Practitioner & Infrastructure Pathway',
        description:
          'Start with cloud computing fundamentals across AWS and Azure before mastering containerization and automation.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'cloud-foundations',
            stage: 'Foundation',
            whyRecommended: 'Learn core cloud computing, VPCs, IAM policies, storage buckets, and virtual machines.',
          },
          {
            stepNumber: 2,
            courseSlug: 'devops-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Master containerization with Docker, Linux system management, and deployment pipelines.',
          },
        ],
        targetRoles: ['Cloud Support Associate', 'Junior DevOps Engineer', 'Infrastructure Technician'],
        toolsMastered: ['AWS (EC2, S3, RDS)', 'Azure Basics', 'Linux Bash', 'Docker', 'Git/GitHub'],
        capstoneHighlight: 'Multi-tier web application architecture deployed across high-availability cloud zones.',
      },
      intermediate: {
        pathwayTitle: 'DevOps Engineering & Automation Pathway',
        description:
          'For IT professionals and developers looking to automate build workflows and infrastructure as code.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'devops-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Build automated continuous integration and delivery pipelines with GitHub Actions and Docker.',
          },
          {
            stepNumber: 2,
            courseSlug: 'automation-with-python',
            stage: 'Advanced Capstone',
            whyRecommended: 'Write Python automation scripts for server monitoring, log parsing, and cloud provisioning.',
          },
        ],
        targetRoles: ['DevOps Engineer', 'Site Reliability Engineer (SRE)', 'Cloud Automation Engineer'],
        toolsMastered: ['Docker', 'CI/CD Automation', 'Python DevOps Scripting', 'Cloud Monitoring', 'Nginx'],
        capstoneHighlight: 'Automated deployment pipeline with automated rollback, health monitoring, and alert notifications.',
      },
      advanced: {
        pathwayTitle: 'Cloud Security & Enterprise Resilience Pathway',
        description:
          'Integrate defense-in-depth, compliance monitoring, and secure cloud networking for high-stakes enterprise systems.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'cloud-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced enterprise VPC design, IAM role federation, and multi-region failover.',
          },
          {
            stepNumber: 2,
            courseSlug: 'cybersecurity-foundations',
            stage: 'Advanced Capstone',
            whyRecommended: 'Implement cloud security posture management, encryption at rest, and vulnerability mitigation.',
          },
        ],
        targetRoles: ['Cloud Security Architect', 'Senior DevOps Lead', 'Enterprise Infrastructure Architect'],
        toolsMastered: ['AWS Security Tools', 'Threat Modeling', 'Infrastructure Hardening', 'Vulnerability Scanners'],
        capstoneHighlight: 'Enterprise SOC & Cloud Hardening Architecture compliant with ISO/SOC2 specifications.',
      },
    },
  },
  {
    id: 'product-design',
    title: 'Product Design & UI/UX',
    subtitle: 'Craft intuitive user interfaces, design systems, and design-to-code implementations',
    icon: Palette,
    accent: '#13B97A',
    levels: {
      beginner: {
        pathwayTitle: 'UI/UX Product Design Foundations Pathway',
        description:
          'Master Figma from the ground up, user research methodologies, wireframing, and interactive prototyping.',
        totalDuration: '8–14 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'product-design',
            stage: 'Foundation',
            whyRecommended: 'Master Figma components, Auto-Layout, typography hierarchy, user interviews, and wireframes.',
          },
          {
            stepNumber: 2,
            courseSlug: 'ai-prompt-engineering',
            stage: 'Recommended Companion',
            whyRecommended: 'Accelerate UX research, design copy, and visual asset generation using AI workflows.',
          },
        ],
        targetRoles: ['Junior UI/UX Designer', 'Product Design Associate', 'Interaction Designer'],
        toolsMastered: ['Figma', 'Auto-Layout', 'Design Systems', 'User Research', 'Generative AI Tools'],
        capstoneHighlight: 'Complete end-to-end mobile banking and fintech onboarding prototype with usability audit.',
      },
      intermediate: {
        pathwayTitle: 'Design Systems & Frontend Bridge Pathway',
        description:
          'For designers who want to bridge the gap to engineering by learning design systems and React UI implementations.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'product-design',
            stage: 'Core Specialization',
            whyRecommended: 'Build scalable enterprise design tokens, variable systems, and interactive micro-animations in Figma.',
          },
          {
            stepNumber: 2,
            courseSlug: 'frontend-development',
            stage: 'Core Specialization',
            whyRecommended: 'Translate Figma designs into real React components with Tailwind CSS and semantic markup.',
          },
        ],
        targetRoles: ['Product Designer (Design Systems)', 'Design Engineer', 'UI/UX Developer'],
        toolsMastered: ['Figma Tokens', 'React Basics', 'Tailwind CSS', 'Accessibility (a11y)', 'Design Systems'],
        capstoneHighlight: 'Production-ready design system tokenized in Figma and implemented in interactive React components.',
      },
      advanced: {
        pathwayTitle: 'Product Design Strategy & Architecture Pathway',
        description:
          'For experienced designers leading end-to-end product discovery, design systems governance, and design engineering.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'product-design',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced UX architecture, conversion rate optimization, and complex enterprise workflow design.',
          },
          {
            stepNumber: 2,
            courseSlug: 'frontend-development',
            stage: 'Advanced Capstone',
            whyRecommended: 'High-fidelity code prototypes, design token pipelines, and developer handoff automation.',
          },
        ],
        targetRoles: ['Lead Product Designer', 'Principal UX Architect', 'Head of Design'],
        toolsMastered: ['Enterprise Design Systems', 'Figma Variables', 'Design-to-Code Pipelines', 'Product Analytics'],
        capstoneHighlight: 'Enterprise SaaS design system powering desktop & mobile suites across multiple brand themes.',
      },
    },
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Systems Defense',
    subtitle: 'Safeguard networks, assess vulnerabilities, and automate cybersecurity operations',
    icon: ShieldCheck,
    accent: '#F5A623',
    levels: {
      beginner: {
        pathwayTitle: 'Cybersecurity Analyst Foundations Pathway',
        description:
          'Understand core network architecture, common threat vectors, vulnerability assessment, and defensive strategies.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'cybersecurity-foundations',
            stage: 'Foundation',
            whyRecommended: 'Learn threat intelligence, network protocols, firewalls, and security operations center (SOC) basics.',
          },
          {
            stepNumber: 2,
            courseSlug: 'cloud-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Understand how cloud infrastructure, IAM credentials, and storage policies are protected.',
          },
        ],
        targetRoles: ['Junior Security Analyst', 'SOC Tier 1 Analyst', 'Information Security Associate'],
        toolsMastered: ['Wireshark', 'Nmap', 'Security Policies', 'IAM Access Controls', 'Cloud Storage Security'],
        capstoneHighlight: 'Comprehensive organizational vulnerability audit and security remediation roadmap.',
      },
      intermediate: {
        pathwayTitle: 'Security Automation & Threat Scripting Pathway',
        description:
          'For tech-savvy analysts who want to write automated Python security scripts and vulnerability auditing tools.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'cybersecurity-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Hands-on incident response, log investigation, and penetration testing fundamentals.',
          },
          {
            stepNumber: 2,
            courseSlug: 'automation-with-python',
            stage: 'Advanced Capstone',
            whyRecommended: 'Automate network port scanning, anomaly detection alerts, and security log parsing in Python.',
          },
        ],
        targetRoles: ['Cybersecurity Engineer', 'Security Operations Specialist', 'Threat Intelligence Analyst'],
        toolsMastered: ['Python Security Scripting', 'Log Analysis', 'Vulnerability Assessment', 'Incident Response'],
        capstoneHighlight: 'Automated Python security watchdog scanning network endpoints and flagging unauthorized access.',
      },
      advanced: {
        pathwayTitle: 'DevSecOps & Cloud Security Architecture',
        description:
          'Embed security into the software development lifecycle, container pipelines, and enterprise cloud infrastructure.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'cybersecurity-foundations',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced enterprise threat modeling and compliance architecture.',
          },
          {
            stepNumber: 2,
            courseSlug: 'devops-foundations',
            stage: 'Advanced Capstone',
            whyRecommended: 'Implement automated vulnerability scanning in CI/CD pipelines, container hardening, and secret management.',
          },
        ],
        targetRoles: ['DevSecOps Engineer', 'Lead Security Architect', 'Information Security Officer'],
        toolsMastered: ['DevSecOps Tooling', 'Container Hardening', 'CI/CD Security Gates', 'Cloud Defense'],
        capstoneHighlight: 'Automated DevSecOps pipeline with static code analysis, container vulnerability scanning, and alert webhooks.',
      },
    },
  },
  {
    id: 'trading',
    title: 'Financial & Market Trading',
    subtitle: 'Master market mechanics, technical analysis, algorithmic modeling, and risk management',
    icon: LineChart,
    accent: '#F5A623',
    levels: {
      beginner: {
        pathwayTitle: 'Multi-Asset Trading Starter Pathway',
        description:
          'Learn candlestick analysis, support/resistance, market psychology, and portfolio risk management across Forex and Crypto.',
        totalDuration: '10–12 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'forex-trading',
            stage: 'Foundation',
            whyRecommended: 'Master fundamental and technical currency analysis, trade execution, and strict risk-to-reward ratios.',
          },
          {
            stepNumber: 2,
            courseSlug: 'crypto-trading',
            stage: 'Core Specialization',
            whyRecommended: 'Apply market principles to decentralized liquidity, crypto cycles, and on-chain metrics.',
          },
        ],
        targetRoles: ['Proprietary Trader', 'Independent Market Analyst', 'Trading Specialist'],
        toolsMastered: ['MetaTrader 4/5', 'TradingView', 'Risk Modeling', 'On-chain Analytics', 'Trade Journals'],
        capstoneHighlight: 'Simulated 60-day multi-asset trading portfolio demonstrating consistent risk-to-reward metrics.',
      },
      intermediate: {
        pathwayTitle: 'Algorithmic Trading & Market Data Pathway',
        description:
          'For traders looking to backtest indicators and build quantitative trading algorithms using Python data tools.',
        totalDuration: '12–16 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'forex-trading',
            stage: 'Core Specialization',
            whyRecommended: 'Advanced market structure, liquidity zones, and order block analysis.',
          },
          {
            stepNumber: 2,
            courseSlug: 'python-for-data-science',
            stage: 'Advanced Capstone',
            whyRecommended: 'Backtest technical indicators, compute Sharpe ratios, and chart price action in Python.',
          },
        ],
        targetRoles: ['Quantitative Analyst', 'Algorithmic Trader', 'Market Risk Analyst'],
        toolsMastered: ['Python Backtesting', 'Pandas', 'TradingView PineScript', 'Statistical Modeling'],
        capstoneHighlight: 'Automated Python trading strategy backtester with performance calibration and draw-down analysis.',
      },
      advanced: {
        pathwayTitle: 'Institutional Trading & Quantitative Analytics Pathway',
        description:
          'For seasoned traders seeking institutional risk models, automated algorithmic execution, and macro data intelligence.',
        totalDuration: '14–18 weeks (2 courses)',
        steps: [
          {
            stepNumber: 1,
            courseSlug: 'crypto-trading',
            stage: 'Core Specialization',
            whyRecommended: 'Institutional liquidity pools, derivatives, and automated hedging strategies.',
          },
          {
            stepNumber: 2,
            courseSlug: 'data-science',
            stage: 'Advanced Capstone',
            whyRecommended: 'Machine learning time-series models applied to macroeconomic indicators and asset correlation.',
          },
        ],
        targetRoles: ['Head of Trading Operations', 'Senior Quantitative Strategist', 'Portfolio Risk Director'],
        toolsMastered: ['Machine Learning for Finance', 'Time-series Forecasting', 'Derivatives Strategy', 'Algorithmic Execution'],
        capstoneHighlight: 'Predictive time-series asset allocation model backtested across 5-year historical macro cycles.',
      },
    },
  },
]

const EXPERIENCE_OPTIONS: { id: ExperienceLevel; label: string; desc: string; badge: string }[] = [
  {
    id: 'beginner',
    label: 'Beginner / Career Changer',
    badge: 'Beginner Track',
    desc: 'No prior coding or technical experience. Starts from the basics with guided hands-on mentorship.',
  },
  {
    id: 'intermediate',
    label: 'Some Technical Experience',
    badge: 'Intermediate Track',
    desc: 'Familiar with basic logic, spreadsheets, or coding basics. Focuses on practical specialization.',
  },
  {
    id: 'advanced',
    label: 'Practicing Professional',
    badge: 'Advanced Track',
    desc: 'Already working in tech. Skips introductory syntax to master enterprise systems and architecture.',
  },
]

const ALL_COURSES = Object.values(courseDetails)

export function CourseFinder() {
  const [activeTab, setActiveTab] = useState<'match' | 'browse'>('match')

  // Matcher state
  const [selectedGoalId, setSelectedGoalId] = useState<string>('data-bi')
  const [selectedLevel, setSelectedLevel] = useState<ExperienceLevel>('beginner')
  const [hasGenerated, setHasGenerated] = useState(false)

  // Directory filter state
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTrack, setSelectedTrack] = useState<string>('all')

  // Selected Domain
  const activeDomain = useMemo(() => {
    return CAREER_DOMAINS.find((d) => d.id === selectedGoalId) ?? CAREER_DOMAINS[0]
  }, [selectedGoalId])

  // Current Pathway based on Domain + Level
  const activePathway = useMemo(() => {
    return activeDomain.levels[selectedLevel]
  }, [activeDomain, selectedLevel])

  // Filtered Courses for Directory
  const filteredCourses = useMemo(() => {
    return ALL_COURSES.filter((course) => {
      const matchesTrack =
        selectedTrack === 'all' || course.track.toLowerCase().includes(selectedTrack.toLowerCase())

      const matchesSearch =
        searchQuery.trim() === '' ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.track.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesTrack && matchesSearch
    })
  }, [searchQuery, selectedTrack])

  return (
    <div className="relative overflow-hidden rounded-3xl border border-neutral-200/90 bg-white/95 p-6 shadow-soft dark:border-white/10 dark:bg-neutral-900/90 md:p-8">
      {/* Top Header & Navigation Mode Switcher */}
      <div className="flex flex-col gap-4 border-b border-neutral-100 pb-6 dark:border-white/5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            <Compass size={14} /> Program &amp; Career Roadmap Navigator
          </div>
          <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Personalized course pathways built for your career goals.
          </h2>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center rounded-2xl border border-neutral-200/80 bg-neutral-100/80 p-1 dark:border-white/10 dark:bg-white/5">
          <button
            type="button"
            onClick={() => setActiveTab('match')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'match'
                ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white'
                : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <Sparkles size={14} className="text-indigo-500" />
            Career Pathway Roadmap
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
              activeTab === 'browse'
                ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white'
                : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <SlidersHorizontal size={14} />
            Browse All ({ALL_COURSES.length})
          </button>
        </div>
      </div>

      {/* Mode 1: Smart Multi-Course Pathway Matcher */}
      {activeTab === 'match' && (
        <div className="mt-6">
          {!hasGenerated ? (
            <div className="space-y-8">
              {/* Step 1: Select Career Goal */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Step 1 · Choose Your Target Career Discipline
                  </p>
                  <span className="text-xs text-neutral-400">Select 1 discipline</span>
                </div>
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {CAREER_DOMAINS.map((domain) => {
                    const Icon = domain.icon
                    const isSelected = selectedGoalId === domain.id
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => setSelectedGoalId(domain.id)}
                        className={`group relative flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-200 ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50/50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/20 ring-1 ring-indigo-500/20'
                            : 'border-neutral-200/80 bg-white/60 hover:border-neutral-300 hover:bg-neutral-50/80 dark:border-white/10 dark:bg-neutral-900/40 dark:hover:border-white/20'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span
                            className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                            style={{
                              background: `${domain.accent}18`,
                              color: domain.accent,
                            }}
                          >
                            <Icon size={20} />
                          </span>
                          {isSelected && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
                              <CheckCircle2 size={13} />
                            </span>
                          )}
                        </div>

                        <div className="mt-4">
                          <h4 className="font-heading text-sm font-bold text-neutral-900 dark:text-white">
                            {domain.title}
                          </h4>
                          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                            {domain.subtitle}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Step 2: Experience Level Selection */}
              <div className="border-t border-neutral-100 pt-6 dark:border-white/5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                    Step 2 · Your Current Experience Level (Dynamically adapts starting courses)
                  </p>
                </div>
                <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                  {EXPERIENCE_OPTIONS.map((lvl) => {
                    const isSelected = selectedLevel === lvl.id
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSelectedLevel(lvl.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50/50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/20 ring-1 ring-indigo-500/20'
                            : 'border-neutral-200/80 bg-white/60 hover:border-neutral-300 hover:bg-neutral-50/80 dark:border-white/10 dark:bg-neutral-900/40 dark:hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-heading text-sm font-bold text-neutral-900 dark:text-white">
                            {lvl.label}
                          </p>
                          {isSelected && (
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white">
                              <CheckCircle2 size={11} />
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">{lvl.desc}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Action */}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setHasGenerated(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md"
                >
                  Generate My Multi-Course Roadmap
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            /* Multi-Course Pathway Output */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Pathway Banner & Quick Level Switcher */}
              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/[0.04] p-6 dark:border-indigo-500/20 sm:p-7">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        <Sparkles size={12} /> 98% Career Match
                      </span>
                      <span className="inline-flex items-center rounded-full bg-neutral-200/60 px-3 py-1 font-mono text-[11px] font-medium text-neutral-700 dark:bg-white/10 dark:text-neutral-300">
                        {activeDomain.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                        <Clock size={13} /> {activePathway.totalDuration}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
                      {activePathway.pathwayTitle}
                    </h3>

                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {activePathway.description}
                    </p>
                  </div>

                  {/* Level Switcher inside result */}
                  <div className="flex flex-col gap-2 rounded-2xl border border-neutral-200/80 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-neutral-800 lg:w-64 lg:flex-none">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                      Toggle Experience Level
                    </p>
                    <div className="grid grid-cols-3 gap-1">
                      {(['beginner', 'intermediate', 'advanced'] as ExperienceLevel[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setSelectedLevel(lvl)}
                          className={`rounded-lg py-1.5 text-center text-xs font-semibold capitalize transition-all ${
                            selectedLevel === lvl
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-700'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Recommended Course Roadmap */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Milestone size={18} className="text-indigo-600 dark:text-indigo-400" />
                    <h4 className="font-heading text-lg font-bold text-neutral-900 dark:text-white">
                      Recommended Course Sequence &amp; Milestones ({activePathway.steps.length} Courses)
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-neutral-400">Sequential Learning Journey</span>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {activePathway.steps.map((step, idx) => {
                    const course = courseDetails[step.courseSlug] ?? courseDetails['data-analytics']
                    return (
                      <div
                        key={step.courseSlug}
                        className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:border-indigo-400/50 hover:shadow-card dark:border-white/10 dark:bg-neutral-800/80 dark:hover:border-indigo-400/40"
                      >
                        {/* Top Step Pill & Stage */}
                        <div>
                          <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-3 dark:border-white/5">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 font-mono text-xs font-bold text-white">
                                {idx + 1}
                              </span>
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                                {step.stage}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                              <Clock size={12} /> {course.duration}
                            </span>
                          </div>

                          <h5 className="mt-4 font-heading text-xl font-bold text-neutral-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {course.title}
                          </h5>

                          <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                            {course.description}
                          </p>

                          {/* Why this course fits this step */}
                          <div className="mt-4 rounded-xl border border-neutral-100 bg-neutral-50 p-3 dark:border-white/5 dark:bg-white/[0.03]">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                              Why In This Pathway
                            </p>
                            <p className="mt-1 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                              {step.whyRecommended}
                            </p>
                          </div>

                          {/* Outcomes bullets */}
                          <div className="mt-4">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                              Key Outcomes
                            </p>
                            <ul className="mt-2 space-y-1.5">
                              {course.outcomes.slice(0, 2).map((outcome) => (
                                <li key={outcome} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                                  <CheckCircle2 size={13} className="text-emerald-500 flex-none mt-0.5" />
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Action Buttons for this Course */}
                        <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-white/5">
                          <Link
                            to={`/learn/course/${course.id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:gap-1.5 dark:text-indigo-400"
                          >
                            View Syllabus <ArrowRight size={13} />
                          </Link>

                          <Link
                            to={`/learn/enroll/${course.id}`}
                            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                          >
                            Enroll in Cohort
                          </Link>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Pathway Meta: Tools, Capstone & Target Roles */}
              <div className="grid gap-6 md:grid-cols-3">
                {/* Tools Mastered */}
                <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-800/60">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                    Combined Tools &amp; Tech Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activePathway.toolsMastered.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center rounded-lg border border-neutral-200/80 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 dark:border-white/10 dark:bg-neutral-800 dark:text-neutral-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Capstone Deliverable */}
                <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-800/60">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                    Pathway Capstone Deliverable
                  </p>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {activePathway.capstoneHighlight}
                  </p>
                </div>

                {/* Target Job Roles */}
                <div className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-800/60">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
                    Target Job Roles
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activePathway.targetRoles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300"
                      >
                        <Briefcase size={12} className="text-neutral-400" /> {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reset / Change Career Goal Action */}
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setHasGenerated(false)}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                >
                  <RotateCcw size={14} /> Select a different career pathway
                </button>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Mode 2: Browse All Courses Directory */}
      {activeTab === 'browse' && (
        <div className="mt-6 space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="relative max-w-sm flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by skill, topic, or keyword..."
                className="w-full rounded-xl border border-neutral-200/80 bg-neutral-50/80 py-2 pl-9 pr-4 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-white/10 dark:bg-neutral-800/80 dark:text-white dark:focus:bg-neutral-800"
              />
            </div>

            {/* Track Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'All Tracks' },
                { id: 'Tech & Data', label: 'Tech & Data' },
                { id: 'Software Engineering', label: 'Software Eng' },
                { id: 'Trading', label: 'Trading' },
              ].map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrack(track.id)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-all ${
                    selectedTrack === track.id
                      ? 'bg-indigo-600 text-white'
                      : 'border border-neutral-200/80 bg-neutral-50 text-neutral-600 hover:bg-neutral-100 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:hover:bg-white/10'
                  }`}
                >
                  {track.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-card dark:border-white/10 dark:bg-neutral-900/60 dark:hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-600 dark:bg-white/5 dark:text-neutral-300">
                      {course.track}
                    </span>
                    <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500">
                      {course.duration}
                    </span>
                  </div>

                  <h4 className="mt-3 font-heading text-base font-bold text-neutral-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {course.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-3 dark:border-white/5">
                  <Link
                    to={`/learn/course/${course.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:gap-1.5 dark:text-indigo-400"
                  >
                    View Syllabus <ArrowRight size={13} />
                  </Link>

                  <Link
                    to={`/learn/enroll/${course.id}`}
                    className="rounded-lg bg-neutral-100 px-3 py-1 text-[11px] font-semibold text-neutral-800 transition hover:bg-indigo-600 hover:text-white dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-indigo-600"
                  >
                    Enroll
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                No courses match your search. Try resetting filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedTrack('all')
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
              >
                <RotateCcw size={13} /> Reset search filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
