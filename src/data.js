// ---------------------------------------------------------------------------
// All site content lives here — edit this file to update the site.
//
// Wording: factual — what was done and with which tools, no self-assessment.
// Employment: One Code Solution is the employer; the work is outsourced to the
// client PT Sigma Cipta Utama (SCU). The role is Fullstack Developer.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Selly Bintang Melananda',
  role: 'Fullstack .NET Developer',
  location: 'South Tangerang, Indonesia',
  email: 'melanand4@gmail.com',
  github: 'https://github.com/sellybintang',
  linkedin: 'https://www.linkedin.com/in/selly-bintang-38b65a1b2',
  // The public copy of the CV leaves the phone number out.
  resume: '/CV_SellyBintang_FullstackDeveloper.pdf',
  // Shows the "Open to new opportunities" badge in the hero.
  available: true,
  intro:
    'I build and maintain web applications with C#, .NET, React, JavaScript, and SQL Server — currently for PT Sigma Cipta Utama (SCU), a Pertamina Group subsidiary, through One Code Solution.',
}

export const current = {
  role: 'Fullstack Developer',
  employer: 'One Code Solution',
  client: 'PT Sigma Cipta Utama (SCU)',
  clientNote: 'ICT and data management subsidiary of the Pertamina Group',
  since: 'Dec 2023',
  stack: ['C#', '.NET', 'React', 'SQL Server', 'JavaScript'],
}

export const stats = [
  { value: '3+ years', label: 'building .NET web applications' },
  { value: 'Pertamina Group', label: 'client, through One Code Solution' },
  { value: 'B.Sc. Physics', label: 'Jember University · GPA 3.66' },
]

export const caseStudies = [
  {
    id: 'workflow',
    kind: 'Client work',
    year: '2024',
    title: 'Enterprise Workflow Management System',
    client: 'PT Sigma Cipta Utama (SCU)',
    via: 'One Code Solution',
    role: 'Fullstack Developer',
    summary:
      'An internal web application at SCU for workflow automation and data processing, built on .NET and SQL Server.',
    did: [
      'Designed and implemented RESTful APIs using .NET and C#.',
      'Developed backend services for data processing and workflow automation.',
      'Optimised database queries using LINQ and SQL Server.',
      'Built responsive user interfaces using JavaScript, jQuery, and Bootstrap.',
    ],
    stack: ['C#', '.NET', 'ASP.NET MVC', 'Entity Framework', 'LINQ', 'SQL Server', 'jQuery', 'Bootstrap'],
    diagram: 'architecture',
    caption: 'Simplified architecture of the application. No client data is shown.',
    note: 'Source code and screenshots are not published because the system is internal to the client.',
  },
  {
    id: 'services',
    kind: 'Internship',
    year: '2023',
    title: 'Payment, Wallet & Messaging Services',
    client: 'PT Andalan Solusi Cemerlang',
    role: 'Backend Developer (Intern)',
    summary:
      'Backend services built with Node.js and Express.js for payment transactions, a virtual wallet, URL shortening, real-time chat, notifications, and email.',
    did: [
      'Developed backend services with Node.js and Express.js using OOP and MVC principles.',
      'Designed and implemented RESTful APIs.',
      'Used PostgreSQL (via ORM) and MongoDB (via ODM) for data storage.',
      'Integrated Firebase services.',
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Firebase', 'Socket.IO', 'RabbitMQ'],
    diagram: 'services',
    caption: 'Map of the services (simplified).',
    repos: [
      { name: 'transaction-service', description: 'Transactions between users, with admin oversight.' },
      { name: 'wallet-service', description: 'Debit and credit transactions for user wallets.' },
      { name: 'realtime-chat', description: 'Real-time chat with Socket.IO and Express.js.' },
      { name: 'notification-service', description: 'Notifications with RabbitMQ and MongoDB.' },
      { name: 'email-API', description: 'Email notifications with Nodemailer and Google OAuth.' },
      { name: 'shorten-links', description: 'URL shortener.' },
    ].map((r) => ({ ...r, href: `https://github.com/sellybintang/${r.name}` })),
  },
]

export const otherWork =
  'I also work on other internal applications at SCU for business operations and data management. Details are available on request.'

export const experience = [
  {
    role: 'Fullstack Developer',
    company: 'One Code Solution',
    client: 'Outsourced to PT Sigma Cipta Utama (SCU), Pertamina Group',
    period: 'Dec 2023 — Present',
    current: true,
    points: [
      'Develop and maintain internal web applications for SCU covering business operations, workflow automation, and data management.',
      'Design and implement RESTful APIs on an MVC architecture.',
      'Implement data access with Entity Framework, LINQ, and lambda expressions, and optimise SQL Server queries, API structures, and backend processing logic.',
      'Build responsive web interfaces with React, JavaScript, jQuery, and Bootstrap.',
      'Design and implement the architecture of application modules.',
      'Collaborate regularly with the system analyst team on the analysis of business and system requirements.',
      'Work in an Agile team using Azure DevOps for version control, task tracking, and CI/CD pipelines.',
    ],
    stack: ['.NET Framework', 'C#', 'React', 'SQL Server', 'JavaScript', 'Azure DevOps'],
  },
  {
    role: 'Backend Developer (Intern)',
    company: 'PT Andalan Solusi Cemerlang',
    period: 'Jul 2023 — Oct 2023',
    points: [
      'Developed backend services with Node.js and Express.js using OOP and MVC principles.',
      'Designed and implemented RESTful APIs.',
      'Used PostgreSQL (via ORM) and MongoDB (via ODM) for data storage.',
      'Built backend modules for payment transaction processing, real-time chat, URL shortening, notification and email services, virtual wallet management, and Firebase integration.',
    ],
    stack: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    role: 'Laboratory Assistant — Computation',
    company: 'Jember University',
    period: 'Feb 2023 — Jul 2023',
    points: [
      'Assisted in laboratory sessions on Python programming fundamentals.',
      'Guided students through programming concepts and practical assignments.',
      'Provided troubleshooting support for coding and technical issues during lab sessions.',
    ],
    stack: ['Python'],
  },
]

export const skills = [
  { title: 'Languages', items: ['C#', 'JavaScript', 'SQL', 'Python'] },
  {
    title: 'Backend',
    items: ['.NET Framework', '.NET Core', 'RESTful API', 'MVC Architecture', 'Entity Framework', 'LINQ', 'Node.js', 'Express.js'],
  },
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'jQuery', 'Bootstrap', 'Razor Views'] },
  { title: 'Databases', items: ['SQL Server', 'PostgreSQL', 'MongoDB'] },
  { title: 'Tools & DevOps', items: ['Git', 'GitHub', 'GitLab', 'Azure DevOps', 'CI/CD Pipelines'] },
  { title: 'Methodology', items: ['Agile / Scrum'] },
]

export const about = [
  'I am a Fullstack .NET Developer based in South Tangerang. Since December 2023 I have worked for One Code Solution, outsourced to PT Sigma Cipta Utama (SCU), an ICT and data management subsidiary of the Pertamina Group.',
  'My work covers RESTful APIs, data access with Entity Framework and LINQ, and web interfaces for SCU’s internal applications. I collaborate regularly with the system analyst team on the analysis of business and system requirements.',
  'Before that, I built backend services with Node.js and Express.js as an intern at PT Andalan Solusi Cemerlang, and assisted in Python lab sessions at Jember University, where I earned a B.Sc. in Physics.',
]

export const education = {
  degree: 'B.Sc. Physics',
  school: 'Jember University',
  period: 'Graduated 2023',
  detail: 'GPA 3.66 / 4.00 · Concentration: Electrical and Computing Science',
}
