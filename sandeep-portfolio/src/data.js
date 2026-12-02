export const profile = {
  name: "Sandeep Yadav",
  role: "Frontend Developer",
  location: "Mumbai, India",
  email: "sandeepyadav08y@gmail.com",
  phone: "+91 7620444374",
  linkedin: "https://www.linkedin.com/in/sandeep-yadav-6729a8254", // add your LinkedIn URL
  github: "https://github.com/Sandeepaba",   // add your GitHub URL
  summary:
    "I build responsive, fast and maintainable web apps with React.js, Redux Toolkit and Node.js. For the last 2+ years I've worked on InsurTech CRM platforms that handle 5,000+ leads every month.",
};

export const stats = [
  { value: 2, suffix: "+", label: "Years of experience" },
  { value: 5000, suffix: "+", label: "Leads handled monthly" },
  { value: 95, suffix: "+", label: "Lighthouse score" },
  { value: 80, suffix: "%", label: "Test coverage" },
  { value: 10, suffix: "+", label: "Fix Production Bug" },
  { value: 5, suffix: "+", label: "Project Delivery" },
];

export const skills = {
  Frontend: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design", "Cross-Browser"],
  Backend: ["Node.js", "Express.js", "REST APIs", "MongoDB (Mongoose)"],
  "State & Auth": ["Redux Toolkit", "Context API", "JWT", "Session Handling", "RBAC"],
  Testing: ["React Testing Library", "Unit Tests", "Integration Tests"],
  Performance: ["Code Splitting", "Lazy Loading", "Lighthouse", "Optimization"],
  Tools: ["Git", "GitHub", "CI/CD", "VS Code", "Cursor AI", "Agile / Scrum"],
};

export const marquee = ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "JavaScript", "Tailwind CSS", "Jest", "JWT", "REST APIs"];

export const experience = [
  {
    company: "Acko General Insurance",
    title: "UI Engineer I (Frontend Developer)",
    period: "2025 – 2026",
    points: [
      "Built 15+ scalable, responsive modules for a CRM insurance sales dashboard covering the lead-to-policy lifecycle.",
      "Integrated 10+ REST APIs and cut quote retrieval time by ~35% with API call batching.",
      "Created end-to-end quote workflows (customer mapping, proposal pre-fill, quote generation, payment sharing via Email/WhatsApp), reducing agent processing time by 40%.",
      "Shipped Excel bulk lead upload with auto-assignment: admins distribute 1,000+ leads in one go, saving 60% manual effort.",
      "Implemented JWT auth, session handling and RBAC for 3 roles, supporting 50+ agents and 200+ daily calls via a third-party dialer API.",
      "Maintained 80%+ unit and integration test coverage with Jest and React Testing Library.",
    ],
  },
  {
    company: "Viaansh Insurance Brokers (BookMyInsurance)",
    title: "SDE I — Frontend Developer",
    period: "2024 – 2025",
    points: [
      "Developed responsive web apps with React.js and Redux Toolkit; page load improved 30% via code splitting and lazy loading.",
      "Integrated insurer APIs (Shriram, Tata) for real-time quotes across 4 product lines and 3,000+ monthly users.",
      "Built quote workflows with KYC API integration and dynamic form validation, cutting onboarding time by 25%.",
      "Delivered 20+ reusable components, reducing new feature development time by ~35%.",
    ],
  },
   {
    company: "Mankrift Technologies",
    title: "Junior Frontend Developer (Internship)",
    period: "2023 – 2024",
    points: [
      "Worked on real-world React.js projects, where I gained hands-on experience in developing responsive web applications and enterprise-level dashboards. Contributed to the development of a Sales Dashboard by implementing reusable React components, integrating APIs, managing application state, and optimizing UI performance. This experience helped me understand industry best practices, team collaboration, and the complete frontend development workflow. "
    ],
  },
];

export const projects = [
  {
    name: "CodeClash Hackathon Management",
    type: "Full-Stack Event Management Platform",
    desc: "A full-stack platform for managing CodeClash hackathons. It brings the event experience together in one place with a responsive frontend and backend-powered workflows for participants and organizers.",
    tech: ["Full Stack", "Hackathon Management", "Event Platform", "Responsive Design"],
    live: "https://event-management-client-psi.vercel.app/",
    code: "https://github.com/Sandeepaba/CodeClash.git",
  },
  {
    name: "Crypto Dashboard",
    type: "Analytics Dashboard",
    desc: "A React-based cryptocurrency dashboard that displays live market data using the CoinGecko API. Users can check coin prices, track price changes, view historical charts, search for coins, and compare two cryptocurrencies.",
    tech: ["React.js", "JavaScript (ES6+)", "CSS3", "CoinGecko API", "React Chart.js", "Search & Compare Functionality", "Responsive Design"],
    live: "https://dashboard-ecru-chi-4oh5nm5jh1.vercel.app/",
    code: "https://github.com/Sandeepaba/Crypto-Dashboard.git",
  },
  {
    name: "DevPrep",
    type: "Full Stack Interview Prep Platform",
    desc: "A React-based interview preparation platform that provides 200+ categorized technical questions and answers. Users can explore topics, bookmark important questions, access cheat sheets, and prepare for frontend and full-stack interviews.",
    tech: ["React.js", "JavaScript (ES6+)", "CSS3", "Responsive Design", "Bookmarking & Cheat Sheets"," Categorized Questions", "Search feture"],
    live: "https://developer-interview-webapp-e93k.vercel.app/",
    code: "https://github.com/Sandeepaba/Developer_Interview_Webapp.git",
  },
  {
    name: "AI Expense Tracker",
    type: "Analytics Dashboard",
    desc: "A React-based expense tracking dashboard that helps users manage daily expenses and monitor spending habits. Users can track transactions, view expense analytics, explore interactive charts, and manage expenses by category.",
    tech: ["React.js", "JavaScript (ES6+)", "Responsive Design", "Data Visualization"],
    live: "https://ai-expens-trt.vercel.app/",
    code: "https://github.com/Sandeepaba/AI-EXP-TRACKER.git",
  },
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "Viva College, Mumbai (University of Mumbai)",
  period: "2021 – 2024",
  score: "CGPA 9.0 / 10",
  cert: "React.js & JavaScript Certification — KG Coding",
};
