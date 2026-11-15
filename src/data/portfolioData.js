export const portfolioData = {
  personal: {
    fullName: "Madhushika Shehani",
    shortName: "Shehani Madhushika",
    githubUsername: "MShehani",
    avatarUrl: "https://github.com/MShehani.png",
    tagline: "Final-Year Industrial Information Technology Undergraduate | Aspiring Data Analyst",
    subTagline: "Turning data into meaningful insights.",
    university: "Uva Wellassa University, Sri Lanka",
    degree: "B.Sc. (Hons) in Industrial Information Technology",
    location: "Sri Lanka",
    bio: "Final-Year Industrial Information Technology undergraduate at Uva Wellassa University with a passion for Data Analytics, Business Intelligence, and Data Visualization. Skilled in transforming complex datasets into actionable insights using SQL, Python, Excel, and Power BI, alongside hands-on full-stack system development experience.",
    statusBadge: "Final-Year Undergraduate • Open for Internships & Opportunities",
    email: "madhushika.shehani@gmail.com", // Shehani can customize or use direct email
    linkedin: "https://www.linkedin.com/in/madhushika-shehani", 
    github: "https://github.com/MShehani",
    cvUrl: "#", // Can place resume.pdf in public folder
  },

  about: {
    motto: "Turning data into meaningful insights.",
    story: [
      "I am a final-year undergraduate pursuing a B.Sc. (Hons) in Industrial Information Technology at Uva Wellassa University, Sri Lanka. My degree bridges computing technologies with industrial processes, giving me a strong analytical foundation.",
      "My core passion is Data Analytics, Business Intelligence, and Data Visualization. I actively work on data cleaning & analysis, exploratory data analysis (EDA), and building analytical solutions using Python (Pandas, NumPy, Seaborn), SQL, Microsoft Excel, and Power BI.",
      "Additionally, having built systems like the Smart Eye Care Management System (Nethmini Opticals) and user portal frontend interfaces with React, I have practical software engineering experience that complements my data analytical skills."
    ],
    highlights: [
      { label: "University", value: "Uva Wellassa University", desc: "Final-Year IIT Undergraduate" },
      { label: "Specialization", value: "Data & BI Analytics", desc: "EDA, Cleaning & Visualization" },
      { label: "Core Stack", value: "Power BI, SQL, Python", desc: "Excel, React, Java & Git" },
      { label: "Motto", value: "Meaningful Insights", desc: "Turning raw data into smart decisions" }
    ]
  },

  skills: {
    categories: [
      {
        id: "data-analytics",
        name: "Data Analytics & Business Intelligence",
        skills: [
          { name: "Power BI", level: "Proficient", desc: "Interactive Dashboards, DAX measures, KPI Tracking & Visual Reports", highlight: true },
          { name: "SQL", level: "Advanced", desc: "Relational Queries, Joins, Aggregations, Data Extraction & Modeling", highlight: true },
          { name: "Python", level: "Proficient", desc: "Data Cleaning, Pandas, NumPy, Seaborn, Matplotlib, Exploratory Data Analysis", highlight: true },
          { name: "Microsoft Excel", level: "Advanced", desc: "Data Modeling, VLOOKUP/XLOOKUP, Pivot Tables, Statistical Functions", highlight: true },
          { name: "Data Cleaning & Preprocessing", level: "Advanced", desc: "Handling missing values, outlier detection, normalization & formatting", highlight: true }
        ]
      },
      {
        id: "programming-web",
        name: "Software & Web Development",
        skills: [
          { name: "React", level: "Proficient", desc: "Component Architecture, State Management, Responsive UI for User Portals", highlight: true },
          { name: "Python (Backend)", level: "Proficient", desc: "Backend API development, Data pipelines, Scripting", highlight: true },
          { name: "Java", level: "Intermediate", desc: "Object-Oriented Programming (OOP), Data Structures & Logic", highlight: false },
          { name: "HTML5 & CSS3", level: "Advanced", desc: "Modern Responsive UI, Flexbox, CSS Grid, Interactive Styling", highlight: false }
        ]
      },
      {
        id: "tools-workflow",
        name: "Tools, Platforms & Version Control",
        skills: [
          { name: "Git & GitHub", level: "Proficient", desc: "Repository management, commits, branching, open-source workflow (@MShehani)", highlight: true },
          { name: "Jupyter Notebook", level: "Proficient", desc: "Data science workflows, statistical analysis & exploratory documentation", highlight: true },
          { name: "Database Management", level: "Proficient", desc: "Relational Database Design, MySQL, Schema Architecture", highlight: false },
          { name: "VS Code", level: "Advanced", desc: "Primary IDE for Frontend, Python & Data workflows", highlight: false }
        ]
      }
    ]
  },

  projects: [
    {
      id: "data-analyst-portfolio",
      title: "Data Analyst Project Portfolio & Learning Journey",
      category: "Data Analytics",
      description: "A comprehensive public repository documenting practical data analytics projects, exploratory data analysis (EDA), cleaning scripts, and business intelligence dashboards using Python, SQL, and Power BI.",
      technologies: ["Python", "SQL", "Power BI", "Excel", "Data Cleaning", "EDA"],
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio",
      demoUrl: "",
      featured: true,
      stats: "Public Repository • Data Analytics • EDA & Cleaning"
    },
    {
      id: "nethmini-opticals-system",
      title: "Smart Eye Care Management System (Nethmini Opticals)",
      category: "Full-Stack Development",
      description: "Engineered a specialized management system for optical healthcare services. Built with a responsive frontend and a robust Python backend to streamline patient records, appointments, inventory, and order tracking.",
      technologies: ["Python", "Frontend CSS/JS", "Backend APIs", "Database Design"],
      githubUrl: "https://github.com/MShehani",
      demoUrl: "",
      featured: true,
      stats: "Healthcare Management • Python Backend • User Portal"
    },
    {
      id: "sales-kpi-powerbi",
      title: "Interactive Business Sales & Customer Insights Dashboard",
      category: "Business Intelligence",
      description: "Designed a dynamic Power BI report analyzing sales trends, profit margins, and regional distributions with DAX measures, automated slicers, and executive KPI cards.",
      technologies: ["Power BI", "DAX", "Power Query", "Excel Modeling"],
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio",
      demoUrl: "",
      featured: true,
      stats: "Dynamic DAX • Executive KPIs • Interactive Slicers"
    },
    {
      id: "event-management-system",
      title: "Automated Event Management System",
      category: "Software Development",
      description: "Developed an event scheduling and participant tracking system managing venue bookings, attendee registration, schedule coordination, and reporting.",
      technologies: ["Python / Java", "SQL Database", "System Architecture"],
      githubUrl: "https://github.com/MShehani",
      demoUrl: "",
      featured: false,
      stats: "Registration Workflow • Database Schema • Event Tracking"
    }
  ],

  education: [
    {
      degree: "Bachelor of Science Honours in Industrial Information Technology (B.Sc. Hons)",
      institution: "Uva Wellassa University, Sri Lanka",
      period: "Final-Year Undergraduate",
      details: "Specialized undergraduate program integrating Enterprise Information Systems, Business Intelligence, Data Mining, Database Management Systems, Applied Statistics, Software Engineering, and Modern Web Architectures."
    }
  ]
};
