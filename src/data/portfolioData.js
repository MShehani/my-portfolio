export const portfolioData = {
  personal: {
    fullName: "D.M. Madhushika Shehani",
    shortName: "Madhushika Shehani",
    tagline: "Aspiring Data Analyst | Industrial IT Undergraduate",
    university: "Uva Wellassa University of Sri Lanka",
    degree: "B.Sc. (Hons) in Industrial Information Technology",
    location: "Sri Lanka",
    bio: "Passionate Industrial Information Technology undergraduate with a deep focus on Data Analytics and Business Intelligence. Experienced in designing intuitive React frontend components, extracting insights using SQL and Python, and developing interactive Power BI dashboards to transform raw data into high-impact strategic decisions.",
    statusBadge: "Available for Internships & Opportunities",
    email: "madhushika.shehani@example.com", // User can replace with real email
    linkedin: "https://www.linkedin.com/in/madhushika-shehani", // User can replace with real link
    github: "https://github.com/madhushika-shehani", // User can replace with real link
    cvUrl: "#", // User can put their resume PDF path e.g. "/resume.pdf"
  },

  about: {
    story: [
      "I am an undergraduate reading for a B.Sc. (Hons) in Industrial Information Technology at Uva Wellassa University of Sri Lanka. My academic journey combines core computing concepts with industrial applications, providing me with a unique dual perspective on technology and data-driven problem solving.",
      "My passion lies at the intersection of data analysis and user-centric software solutions. From data wrangling with Python (Pandas) and relational querying with SQL to building interactive Power BI dashboards, I love discovering patterns that drive smart business choices.",
      "Additionally, having built frontend components for User Portals using React, I appreciate how clean data visualization and seamless UI design empower stakeholders to understand complex analytics effortlessly."
    ],
    highlights: [
      { label: "University", value: "Uva Wellassa University", desc: "Industrial Information Technology" },
      { label: "Focus Areas", value: "Data & BI Analytics", desc: "EDA, Visualization, Modeling" },
      { label: "Tech Stack", value: "SQL, Python, Power BI", desc: "Excel, React, Java & Git" },
      { label: "Mindset", value: "Problem Solver", desc: "Detail-oriented & Continuous Learner" }
    ]
  },

  skills: {
    categories: [
      {
        id: "data-analytics",
        name: "Data Analytics & Business Intelligence",
        skills: [
          { name: "Power BI", level: "Advanced", desc: "Interactive Dashboards, DAX, KPI Metrics, Power Query", highlight: true },
          { name: "SQL", level: "Advanced", desc: "Complex Joins, Aggregations, Subqueries, Relational Schema", highlight: true },
          { name: "Microsoft Excel", level: "Advanced", desc: "VLOOKUP/XLOOKUP, Pivot Tables, Statistical Modeling, Clean Formatting", highlight: true },
          { name: "Python", level: "Intermediate", desc: "Pandas, NumPy, Matplotlib, Seaborn for Exploratory Data Analysis (EDA)", highlight: true },
          { name: "Data Cleaning & Preprocessing", level: "Advanced", desc: "Handling missing values, outlier detection, normalization" }
        ]
      },
      {
        id: "programming-web",
        name: "Software & Web Development",
        skills: [
          { name: "React", level: "Proficient", desc: "Functional Components, Hooks, State Management, User Portal Frontend", highlight: true },
          { name: "Java", level: "Intermediate", desc: "Object-Oriented Programming (OOP), Data Structures & Algorithms", highlight: true },
          { name: "JavaScript (ES6+)", level: "Proficient", desc: "Modern syntax, Asynchronous operations, DOM manipulation" },
          { name: "HTML5 & CSS3", level: "Advanced", desc: "Semantic Markup, Responsive Design, Flexbox, CSS Grid" }
        ]
      },
      {
        id: "tools-workflow",
        name: "Tools, Platforms & Version Control",
        skills: [
          { name: "Git & GitHub", level: "Proficient", desc: "Branching, Pull Requests, Version Control, Open Source Workflows", highlight: true },
          { name: "Jupyter Notebook", level: "Proficient", desc: "Interactive data science research, documentation & visualization" },
          { name: "VS Code", level: "Advanced", desc: "Primary development IDE for React, Python & Web projects" },
          { name: "Database Systems", level: "Intermediate", desc: "MySQL, PostgreSQL relational database management" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "sales-kpi-powerbi",
      title: "Interactive Sales & Customer Insights Dashboard",
      category: "Data Analytics",
      description: "Designed a comprehensive Power BI business intelligence dashboard analyzing sales trends, customer segmentation, regional performance, and profit margins. Leveraged DAX measures to track year-over-year revenue growth and dynamic KPI cards.",
      technologies: ["Power BI", "DAX", "Power Query", "Excel", "Data Modeling"],
      githubUrl: "https://github.com",
      demoUrl: "",
      featured: true,
      stats: "Dynamic DAX • 5+ Key KPIs • Interactive Slicers"
    },
    {
      id: "eda-python-analytics",
      title: "Exploratory Data Analysis (EDA) on Industrial Datasets",
      category: "Data Science & Python",
      description: "Performed end-to-end data cleansing, statistical summary modeling, and visual correlation discovery on large industrial datasets. Identified key performance bottlenecks and data distribution anomalies using Pandas, Seaborn, and Matplotlib.",
      technologies: ["Python", "Pandas", "NumPy", "Seaborn", "Jupyter Notebook"],
      githubUrl: "https://github.com",
      demoUrl: "",
      featured: true,
      stats: "Data Cleaning • Outlier Detection • Visual Correlation"
    },
    {
      id: "user-portal-react",
      title: "User Portal Frontend & Management Dashboard",
      category: "Web Development",
      description: "Developed interactive, responsive frontend components for a modern User Portal in React. Included reusable UI cards, data tables with live search/filter, status indicators, and clean state management.",
      technologies: ["React", "JavaScript (ES6+)", "CSS3 / Modern UI", "Component Architecture"],
      githubUrl: "https://github.com",
      demoUrl: "",
      featured: true,
      stats: "Reusable Components • Responsive • State Management"
    },
    {
      id: "sql-inventory-db",
      title: "Relational Database Schema & Query Engine for Inventory",
      category: "Database & SQL",
      description: "Architected a normalized relational database schema (3NF) for an industrial inventory tracking system. Crafted optimized SQL queries, stored routines, indexes, and analytical joins for reporting on stock turnover and purchase patterns.",
      technologies: ["SQL", "MySQL", "Relational Schema Design", "Query Optimization"],
      githubUrl: "https://github.com",
      demoUrl: "",
      featured: false,
      stats: "3NF Normalization • Complex Joins • Stored Procedures"
    }
  ],

  education: [
    {
      degree: "Bachelor of Science Honours in Industrial Information Technology (B.Sc. Hons)",
      institution: "Uva Wellassa University of Sri Lanka",
      period: "Undergraduate",
      details: "Comprehensive degree program covering Industrial Information Systems, Business Intelligence & Data Mining, Database Management Systems, Software Engineering, Probability & Statistics, and Enterprise Application Development."
    }
  ]
};
