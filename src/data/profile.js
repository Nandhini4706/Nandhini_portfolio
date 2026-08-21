// Central data file — single source of truth for portfolio content.
// Sourced directly from Nandhini M's resume. Update here to update the site.

export const profile = {
  name: 'Nandhini M',
  role: 'Java Full Stack Developer',
  subRole: 'Java · Spring Boot · ReactJS',
  headline: 'Building scalable applications with Java, Spring Boot, React & AI',
  description:
    'Java Full Stack Developer building end-to-end applications with Java, Spring Boot, REST APIs, MySQL, ReactJS and AI-powered technologies.',
  email: 'nandhinimm4706@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nandhini-m-833b25294/',
  github: 'https://github.com/Nandhini4706/',
  leetcode: 'https://leetcode.com/u/shine_07/',
  resumePath: '/resume/Nandhini-M-Resume.html',
  photo: '/images/nandhini-profile.jpg',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'AI Integration', href: '#ai-integration' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const highlights = [
  { value: '250+', label: 'LeetCode Problems' },
  { value: '250+', label: 'CodeChef Problems' },
  { value: '6+', label: 'Java Console Projects' },
  { value: 'Java Full Stack', label: 'Development Focus' },
]

export const aboutPoints = [
  'Final-year Biomedical Engineering student focused on software development.',
  'Build backend applications with Java and Spring Boot.',
  'Build frontend applications with ReactJS.',
  'Design and consume REST APIs, tested with Postman.',
  'Work with MySQL for relational data storage.',
  'Integrate AI capabilities into full-stack applications.',
  'Practice problem-solving through consistent DSA practice.',
]

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'SQL'],
  },
  {
    title: 'Core',
    skills: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'DBMS'],
  },
  {
    title: 'Backend',
    skills: ['Spring Boot', 'REST API Development', 'Hibernate', 'ORM'],
  },
  {
    title: 'Frontend',
    skills: ['HTML', 'Tailwind CSS', 'ReactJS'],
  },
  {
    title: 'Database',
    skills: ['MySQL'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman', 'AWS'],
  },
]

export const aiIntegration = {
  title: 'Personalized AI-Powered Thyroid Health Platform',
  description:
    'A full-stack health platform where AI does real work in the product: reading uploaded reports, generating tailored guidance, and answering user questions in plain language.',
  capabilities: [
    'OCR analysis of uploaded thyroid reports',
    'Personalized diet plans',
    'AI Health Assistant chatbot',
    'Thyroid-related query assistance',
    'Assessment result explanation',
    'JWT authentication',
    'REST API communication',
  ],
  flow: ['User', 'ReactJS', 'Spring Boot', 'AI / OCR', 'Personalized Output'],
}

export const projects = [
  {
    id: 'thyroscan',
    featured: true,
    title: 'Personalized AI-Powered Thyroid Health Platform',
    description:
      'A full-stack health platform that reads uploaded thyroid reports via OCR, generates personalized diet plans, and answers thyroid-related questions through an AI health assistant — secured end-to-end with JWT authentication.',
    tech: ['Java', 'Spring Boot', 'ReactJS', 'MySQL', 'REST APIs'],
    features: [
      'OCR analysis of uploaded thyroid reports',
      'Personalized diet plans',
      'AI Health Assistant chatbot',
      'Thyroid-related query assistance',
      'Assessment result explanation',
      'JWT authentication',
      'REST API communication',
    ],
    live: 'https://thyroscan-ai-prediction-app.vercel.app/',
    github: 'https://github.com/Nandhini4706/ThyroScan-AI-Prediction-App',
    caseStudy: {
      overview:
        'ThyroScan is a personalized thyroid health platform built to turn a lab report into something a person can actually act on — a diet plan, a plain-language explanation, and a place to ask follow-up questions.',
      problem:
        'Thyroid lab reports are hard for most people to interpret without a clinician, and generic diet advice rarely accounts for the specific report in front of them.',
      solution:
        'The platform lets a user upload their thyroid report, extracts the relevant values with OCR, and uses that data to generate a personalized diet plan alongside an AI assistant that can explain the results and answer follow-up questions.',
      stack: {
        frontend: 'ReactJS',
        backend: 'Java, Spring Boot',
        database: 'MySQL',
        aiOcr: 'OCR-based report analysis feeding personalized diet and chatbot responses',
        auth: 'JWT authentication',
        api: 'REST APIs for frontend–backend communication',
      },
    },
  },
  {
    id: 'ecommerce-console',
    featured: false,
    title: 'E-Commerce Web Console App',
    description:
      'A console-based e-commerce application built in Core Java, applying OOP principles across authentication, product browsing, and billing.',
    tech: ['Core Java', 'OOP', 'Collections'],
    features: [
      'User authentication',
      'Category-wise product catalogs',
      'ArrayList-driven navigation',
      'Billing module with formatted invoice generation',
      'Modular Model/Service structure for reusability',
    ],
    github: 'https://github.com/Nandhini4706/E-Commerce_Web_Console',
  },
  {
    id: 'login-auth-springboot',
    featured: false,
    title: 'Login Authentication System — Spring Boot',
    description:
      'A backend authentication system built with Spring Boot, using Spring Data JPA for persistence and MySQL for storage, exposed through REST endpoints.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL'],
    features: [
      'User authentication backend',
      'Spring Data JPA for persistence',
      'MySQL database integration',
      'REST endpoints via Spring Web',
    ],
    github: 'https://github.com/Nandhini4706/Login_Authentication_System---SpringBoot',
  },
]

export const achievements = [
  {
    value: '250+',
    label: 'LeetCode problems solved',
    detail: '50 Days Badge · 100 Days Badge',
    link: 'https://leetcode.com/u/shine_07/',
  },
  {
    value: '250+',
    label: 'CodeChef problems solved',
    detail: 'CodeChef Silver Badge',
  },
  {
    value: '6+',
    label: 'Console-based Java projects built',
    link: 'https://github.com/Nandhini4706/',
  },
]

export const education = [
  {
    institution: 'Sri Shakthi Institute of Engineering and Technology',
    program: 'B.E. Biomedical Engineering',
    period: 'September 2024 – May 2027',
    detail: 'CGPA: 7.4',
  },
  {
    institution: 'Sri Ramakrishna Vidyalaya Matriculation Higher Secondary School',
    program: 'HSC — Biomaths',
    period: 'June 2022 – April 2023',
    detail: 'Percentage: 71.5%',
  },
]

export const certifications = [
  {
    title: 'Java Programming',
    issuer: 'Great Learning',
    period: 'September 2024 – November 2024',
  },
  {
    title: 'Java OOP: Object Oriented Programming',
    issuer: 'Udemy',
    period: 'February 2026 – March 2026',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'Simplilearn',
    period: 'December 2025 – January 2026',
  },
]
