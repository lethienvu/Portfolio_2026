import bestEmp2024 from '../assets/bestEmployee/bestEmp2024.webp';
import bestEmpBanner from '../assets/bestEmployee/bestEmp_Banner.webp';

const en = {
  // Navbar
  nav: {
    home: "About Me",
    experience: "Experience",
    technical: "Technical Skills",
    projects: "Projects",
    contact: "Contact",
    hire: "Save vCard",
  },

  // Footer
  footer: {
    built: "Built with React + Vite.",
    aiNote: "Designed and built by Lê Thiên Vũ."
  },

  // Clients & Products
  clientsProducts: {
    title: 'Clients',
    subtitle: 'Businesses I have had the opportunity to work with.',
    clients: 'Featured Clients',
    products: 'Products Developed',
  },

  // Hero
  hero: {
    badge: "#OpenToWork",
    role: "Software Engineer | ERP Implementation Specialist",
    roleSubtitle: "Full-stack Development & Delivery · HR/ERP Implementation · UI/UX Design · Frontend Development · Backend Development · Business Analysis · ERP Consulting",
    desc: "With nearly four years of experience in software, I have worked on both the development and implementation of ERP/HRM systems. My work includes interface design, business logic development, system performance optimization, requirements analysis, and collaborating with clients to implement solutions tailored to their organizations.\n\nI value accountability, initiative, and continuous improvement. I regularly refine my workflows and apply AI to improve productivity and work quality.\n\nI am looking for a workplace with a compatible culture and direction for growth, where I can apply my skills, make meaningful contributions, and build a long-term career.",
    stats: {
      exp: "years of experience",
      users: "users",
      faster: "productivity gains through AI agents and AI-powered workflows",
    },
    cta: {
      cv: "Download CV",
      projects: "View Case Studies",
    },
    card: {
      title: "Software Engineer | ERP Implementation Specialist",
      contactBtn: "Save vCard",
      about: "I am open to new opportunities and conversations about a suitable way to work together.",
    },
  },

  // Experience
  experience: {
    sectionLabel: "Work Experience",
    title: "Career History",
    subtitle: "Experience at two software product companies specializing in ERP solutions for businesses.",
    clientsLabel: "Key Clients",
    jobs: [
      {
        period: "06/2026 – 10/2026",
        role: "Project Advisory & Delivery Specialist",
        company: "ASOFT Joint Stock Company",
        companyDesc: "ERP consulting and delivery for manufacturing businesses.",
        current: false,
        highlights: [
          "<strong>Saigon Wicker</strong> project (export furniture manufacturing): conducted requirements discovery and business analysis, advised on and aligned ERP solutions for CRM, sales, inventory, procurement, manufacturing, accounting, and HRM.",
          "<strong>Việt Úc</strong> project (aluminum door manufacturing and tailored protection solutions): conducted requirements discovery and business analysis, advised on and aligned ERP solutions for CRM, sales, inventory, procurement, manufacturing, and accounting.",
          "Supported implementation, consulting, and on-site training for <strong>GENEPA, DBW, TRUNG THÀNH SILLWELL</strong> and other client projects.",
        ],
        kpis: [],
        tags: ["ERP Consulting", "Project Delivery", "Business Analysis", "CRM", "Sales", "Inventory", "Procurement", "Manufacturing", "Accounting", "HRM"],
      },
      {
        period: "07/2024 – 05/2026",
        role: "Project Development & Implementation Team Lead",
        company: "VIET TIN SOFTWARE SOLUTION COMPANY LIMITED",
        companyDesc: "Developer of the Paradise HR ecosystem, serving tens of thousands of employees.",
        current: false,
        highlights: [
          "Implementation Coordination: Coordinated the full implementation lifecycle of Paradise HR for <strong>10+ major enterprises</strong> (Lotte ~3,000 employees, Nidec ~4,000, Detmold ~3,000, Tripod ~4,000, etc.), managing systems serving a combined total of <strong>14,000+ end users</strong>.",
          "Business Analysis: Translated <strong>150+ complex HR processes</strong> (core HR, time and attendance, payroll, social insurance, employee self-service, training, KPIs, recruitment, etc.) into technical specifications, reducing gaps between requirements and solutions by <strong>20–30%</strong>.",
          "Project Management & Delivery: Optimized resource allocation to maintain a <strong>90% project success rate</strong>. Delivered complex modules in <strong>15–20 days</strong> (compared with the 20–25-day standard), within <strong>±5%</strong> of budget.",
          "Quality Assurance & Client Support: Collaborated on monitoring and resolving operational issues during peak payroll periods, helping reduce manual work by approximately <strong>50%</strong> in implemented workflows and maintain relationships with directly supported clients.",
        ],
        kpis: [
          { value: "14,000+", label: "End-Users" },
          { value: "90%", label: "Success Rate" },
          { value: "10+", label: "Enterprise Implementations" },
        ],
        tags: ["Vanilla JavaScript", "SPA Framework", "SQL Server", "HTML/CSS", "Java", "PWA", "UI/UX", "Design System", "Business Analysis", "Agile/Scrum"],
      },
      {
        period: "2024",
        role: "Employee of the Year 2024",
        company: "VIET TIN SOFTWARE SOLUTION COMPANY LIMITED",
        current: false,
        highlights: ["Recognized as Employee of the Year 2024 for outstanding contributions to the successful implementation of Paradise HR for major partners, improvements to workflows, and enhancements to the quality of the product ecosystem."],
        kpis: [],
        tags: ["Employee of the Year", "2024", "Award"],
        images: [bestEmp2024, bestEmpBanner],
      },
      {
        period: "08/2023 – 06/2024",
        role: "Software Implementation & Development Specialist",
        company: "VIET TIN SOFTWARE SOLUTION COMPANY LIMITED",
        current: false,
        highlights: [
          "Custom SPA Framework Development: Built a single-page application (SPA) framework using vanilla JavaScript, removing heavy dependencies to achieve sub-second initial load times and a <strong>40% reduction in bundle size</strong>.",
          "UI Performance Optimization: Built complex components such as virtual scrolling and recursive tree views, capable of rendering <strong>10,000+ nodes smoothly at 60 FPS</strong> with low memory usage.",
          "Product Ecosystem Development: Led the development of Paradise HR and the Vào Ca mobile web application. Optimized shift management logic for high-concurrency requests, with input and state validation to maintain data consistency across implemented workflows.",
          "Database Architecture & Optimization: Designed SQL Server schemas to manage millions of audit log records. Optimized T-SQL queries and stored procedures, reducing complex report generation time <strong>from minutes to seconds</strong>.",
        ],
        kpis: [],
        tags: ["Vanilla JavaScript", "SQL Server", "Performance Optimization", "Design System", "PWA", "Java"],
      },
      {
        period: "06/2023 – 07/2023",
        role: "Software Engineering Intern",
        company: "VIET TIN SOFTWARE SOLUTION COMPANY LIMITED",
        current: false,
        highlights: ["Learned about enterprise system architecture and software development processes.", "Assisted in developing basic features and fixing bugs for the Paradise HR system."],
        kpis: [],
        tags: ["JavaScript", "Java", "SQL", "HTML/CSS"],
      },
      {
        period: "06/2019 – 11/2024",
        role: "Software Engineering Student",
        company: "Saigon University (SGU)",
        companyDesc: "Software Engineering",
        current: false,
        highlights: ["Built a foundation in computer science, data structures, and algorithms.", "Completed specialized projects in web, mobile, and distributed systems."],
        kpis: [],
        tags: ["Computer Science", "Software Engineering", "Algorithms"],
      },
    ],
  },

  // Tech Deep-Dive
  tech: {
    sectionLabel: "Engineering Expertise",
    title: "Technical Expertise",
    subtitle: "Techniques and architectures applied in real-world projects.",
    cards: [
      {
        icon: "frontend",
        title: "Frontend Development",
        desc: "Built a custom SPA framework using vanilla JavaScript, achieving sub-second initial load times and a <strong>40%</strong> reduction in bundle size. Designed virtual scrolling to handle <strong>10,000+</strong> nodes smoothly at <strong>60 FPS</strong>.",
        skills: ["Vanilla JavaScript", "React", "SPA Architecture", "HTML/CSS", "State Management"],
        logos: [
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        ],
        metrics: [
          { value: "60 FPS", label: "Rendering Performance" },
          { value: "-40%", label: "Bundle size" },
          { value: "10,000+", label: "Nodes Handled" },
        ],
      },
      {
        icon: "backend",
        title: "Backend Development",
          desc: "Optimized SQL Server audit log tables containing millions of records using table partitioning and covering indexes. Designed REST APIs and complex business logic with appropriate transaction controls and data validation.",
        skills: ["Java", "SQL Server", "REST API", "Database Optimization", "High Concurrency"],
        logos: ["https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-original.svg", "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg"],
        metrics: [
          { value: "T-SQL", label: "Query optimization" },
          { value: "1,000,000+", label: "Audit Rows" },
            { value: "ACID", label: "Data Controls" },
        ],
      },
      {
        icon: "uiux",
        title: "UI/UX Design",
        desc: "Designed modern interfaces and optimized the user experience for complex ERP systems, focusing on usability, logical workflows, and PWA standards for mobile web applications.",
        skills: ["Figma", "User Flow", "Responsive Design", "Wireframing", "PWA"],
        logos: ["https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"],
        metrics: [
          { value: "Responsive", label: "Responsive design" },
          { value: "PWA", label: "Offline Mode" },
          { value: "3+", label: "Major Systems" },
        ],
      },
      {
        icon: "techlead",
        title: "Technical Leadership & Project Management",
        desc: "Led the team implementing Paradise HR for <strong>10+</strong> major enterprises with <strong>14,000+</strong> users. Managed requirements, translated complex business processes into technical specifications, and delivered ahead of schedule.",
        skills: ["Agile/Scrum", "System Architecture", "Requirement Analysis", "Team Leadership"],
        logos: ["https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg", "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/confluence/confluence-original.svg"],
        metrics: [
          { value: "14,000+", label: "End Users" },
          { value: "15–20%", label: "Ahead of Schedule" },
          { value: "5+", label: "Multinational Corporations" },
        ],
      },
      {
        icon: "ai",
        title: "AI Integration & Workflow Optimization",
          desc: "Applied large language models (LLMs) to requirements analysis, technical documentation drafting, and test case standardization, with human review before incorporating outputs into workflows.",
          skills: ["AI Integration", "AI Agent Workflows", "Prompt Engineering", "Workflow Automation", "Claude/Gemini API"],
        logos: [
          'https://cdn.simpleicons.org/googlegemini',
          'https://cdn.simpleicons.org/githubcopilot'
        ],
        metrics: [
            { value: "HITL", label: "Human Review" },
            { value: "LLM", label: "Task Support" },
          { value: "AI-Native", label: "AI-Native Mindset" },
        ],
      },
    ],
    demo: {
      title: "Live Demo — Virtual Scrolling Employee List",
      desc: "A list of 10,000 employees renders approximately <strong>20</strong> DOM nodes at any given time. Scroll to experience the performance; the DOM node count does not grow with the number of records.",
      badge: "10,000 records · Live",
    },
    table: {
      id: "Employee ID",
      name: "Full Name",
      department: "Department",
      status: "Status",
      joined: "Join Date",
      rowsOf: "Rows",
      of: "of",
      domNodes: "DOM nodes",
      rerenders: "Re-renders",
      statusLabels: { active: "Active", inactive: "Left Company", leave: "On Leave" },
    },
  },

  // Projects
  projects: {
    sectionLabel: "Partners & Products",
    title: "Clients & Products",
    subtitle: "Businesses I have supported in solution implementation and software products I have helped develop.",
    clientTitle: "Implementation Clients",
    productTitle: "Products Developed",
    items: [
      {
        featured: true,
        label: "Enterprise HR Management Platform",
        title: "Paradise HR",
        emoji: "🏢",
        bgColor: "linear-gradient(135deg, #dbeafe, #ede9fe)",
        desc: "An HR management platform for <strong>10+</strong> major enterprises with <strong>14,000+</strong> users, covering core HR, time and attendance, payroll, shift scheduling, social insurance, and KPIs.",
        bullets: [
          "Built a SPA framework using vanilla JavaScript: sub-second initial load times and a <strong>40%</strong> reduction in bundle size.",
          "Optimized virtual scrolling for <strong>10,000+</strong> nodes at <strong>60 FPS</strong> with low memory usage.",
          "Optimized SQL Server audit logs using table partitioning and covering indexes: sub-second queries.",
          "Featured clients: Lotte, Nidec Advanced Motor, Tripod Vietnam, Detmold Packaging, and Haiphong Steel Flower. Modules delivered in <strong>15–20 days</strong>, 15–20% ahead of schedule and within <strong>±5%</strong> of budget.",
        ],
        tags: ["Vanilla JavaScript", "SPA Framework", "SQL Server", "Java", "PWA", "UI/UX"],
      },
      {
        featured: false,
        label: "Mobile Web Application",
        title: "Vào Ca",
        emoji: "📱",
        bgColor: "linear-gradient(135deg, #d1fae5, #a7f3d0)",
        desc: "An app for employees to check in for shifts, view schedules, and track overtime (OT). I optimized shift management logic for high-concurrency requests.",
        bullets: ["PWA that can be installed like a native app and works offline using IndexedDB.", "Shift management logic supporting high concurrency with input and state validation.", "Push notifications reminding employees of upcoming shifts."],
        tags: ["PWA", "IndexedDB", "Service Worker", "Push API"],
      },
      {
        featured: false,
        label: "Analytics Dashboard",
        title: "HR Analytics",
        emoji: "📊",
        bgColor: "linear-gradient(135deg, #fef3c7, #fde68a)",
        desc: "A real-time HR analytics dashboard covering turnover, departmental performance, overtime costs, and quarterly headcount forecasts. Automation reduced manual processing time by <strong>50%</strong>.",
        bullets: ["Optimized chart rendering by reusing the Canvas context.", "Excel report export using XLS streaming.", "Automated workflows, reducing manual processing time by <strong>50%</strong>."],
        tags: ["Canvas API", "Chart.js", "Excel Export", "REST API"],
      },
      {
        featured: false,
        label: "Audit & Compliance",
        title: "Audit Log System",
        emoji: "🔍",
        bgColor: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
        desc: "An audit log system with full-text search, filtering by actor, action and entity, and a timeline view. The SQL Server schema is optimized to handle millions of records.",
        bullets: ["Monthly SQL Server table partitioning: queries under <strong>200ms</strong> across <strong>5,000,000+</strong> records.", "Infinite scrolling with cursor-based pagination.", "PDF audit report export to support compliance requirements."],
        tags: ["SQL Server", "Partitioning", "Cursor Pagination", "PDF Export"],
      },
    ],
  },

  // Product Images
  productImages: {
    sectionLabel: "Products",
    title: "Product Screenshots",
    subtitle: "Screenshots of real systems and applications I worked on directly, from initial ideas and requirements gathering through development, implementation, and delivery to users.",
  },

  // Contact
  contact: {
    sectionLabel: "Get in Touch",
    title: "Contact",
    subtitle: "I am open to discussing career and collaboration opportunities in technology.",
    editorialLabel: "LET’S CONNECT",
    editorialTitle: 'Let’s Discuss Collaboration Opportunities',
    editorialDescription: 'I welcome conversations about opportunities in software development, enterprise solution implementation, and practical applications of AI at work.',
    emailCta: 'Send email',
    linkedinCta: 'View LinkedIn',
    channelEmail: 'Email',
    channelPhone: 'Phone / Zalo',
    portfolio: 'Portfolio',
    qrLabel: 'Connect via Zalo',
    copy: 'Copy',
    copied: 'Copied',
    copyFeedback: 'copied.',
    formTitle: "Send a message",
    fields: {
      name: "Full Name",
      namePlaceholder: "John Doe",
      email: "Email",
      emailPlaceholder: "email@company.com",
      message: "Message",
      messagePlaceholder: "I'd like to discuss a collaboration opportunity...",
      submit: "Send Message",
    },
    success: "✅ Thank you! I will get back to you as soon as possible.",
  },
};

export default en;
