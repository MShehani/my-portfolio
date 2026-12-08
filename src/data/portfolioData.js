export const portfolioData = {
  personal: {
    firstName: "Madhushika",
    lastName: "Shehani",
    fullName: "Madhushika Shehani",
    brandFirst: "Shehani's",
    brandSecond: "Portfolio",
    githubUsername: "MShehani",
    avatarUrl: "/profile.jpg",
    tagline: "Aspiring Data Analyst | Industrial IT Undergraduate",
    bio: "Final-Year Industrial IT undergraduate at Uva Wellassa University passionate about turning raw data into clear, actionable insights using SQL, Python, Excel, and Power BI.",
    university: "Uva Wellassa University, Sri Lanka",
    degree: "B.Sc. (Hons) in Industrial Information Technology",
    location: "Sri Lanka",
    email: "madhushikashehani824@gmail.com",
    whatsapp: "94715862793",
    linkedin: "https://www.linkedin.com/in/madhushika-shehani-b9531130b/",
    github: "https://github.com/MShehani",
    cvUrl: "#", // Place resume.pdf in public/ folder and update to "/resume.pdf"
  },

  about: {
    summary:
      "I am a Final-Year Industrial Information Technology undergraduate at Uva Wellassa University, Sri Lanka. I combine data analytics and software development skills to clean data, uncover patterns, and build clear dashboards and user-friendly web systems.",
    cards: [
      {
        title: "Uva Wellassa University",
        subtitle: "B.Sc. (Hons) in Industrial IT",
        detail: "Final-Year Undergraduate"
      },
      {
        title: "Data Analytics & BI",
        subtitle: "Power BI • SQL • Python • Excel",
        detail: "Cleaning, EDA & Dashboards"
      },
      {
        title: "Web & Systems Dev",
        subtitle: "React • Python • Java",
        detail: "User Portals & Management Systems"
      }
    ]
  },

  skills: [
    {
      category: "Data Analytics & BI",
      items: ["Power BI", "SQL", "Python", "Microsoft Excel", "Pandas & NumPy", "Data Cleaning", "EDA", "DAX"]
    },
    {
      category: "Academic & Software Dev",
      items: ["React", "JavaScript", "HTML5 & CSS3", "Java", "MySQL / PostgreSQL", "REST APIs", "Git & GitHub"]
    }
  ],

  dataProjects: [
    {
      id: "powerbi-sales-dashboard",
      title: "Sales & Customer Insights Dashboard",
      image: "/projects/powerbi-dashboard.jpg",
      tags: ["Power BI", "DAX", "Power Query", "Excel"],
      description: "Interactive BI dashboard tracking revenue KPIs, profit margins, and regional sales performance.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio",
      demoUrl: ""
    },
    {
      id: "python-eda-analysis",
      title: "Exploratory Data Analysis (EDA)",
      image: "/projects/python-eda.jpg",
      tags: ["Python", "Pandas", "Seaborn", "Jupyter"],
      description: "End-to-end data cleaning, outlier detection, and correlation visualizations on structured datasets.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio",
      demoUrl: ""
    },
    {
      id: "sql-data-cleaning",
      title: "SQL Data Cleaning & Query Analysis",
      image: "/projects/sql-analytics.jpg",
      tags: ["SQL", "MySQL", "Excel", "Data Modeling"],
      description: "Relational database normalization, data standardization, and analytical reporting queries.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio",
      demoUrl: ""
    }
  ],

  academicProjects: [
    {
      id: "nethmini-opticals",
      title: "Nethmini Opticals",
      image: "/projects/nethmini-opticals.jpg",
      tags: ["React", "CSS", "Python", "Database"],
      description: "Smart Eye Care Management System featuring appointment booking, patient records, and inventory tracking.",
      githubUrl: "https://github.com/MShehani",
      demoUrl: ""
    },
    {
      id: "event-management-system",
      title: "Event Management System",
      image: "/projects/event-management.jpg",
      tags: ["Python", "SQL", "HTML", "CSS"],
      description: "Academic event scheduling platform for managing registrations, venues, and timelines.",
      githubUrl: "https://github.com/MShehani",
      demoUrl: ""
    },
    {
      id: "user-portal-react",
      title: "User Portal Frontend UI",
      image: "/projects/user-portal.jpg",
      tags: ["React", "JavaScript", "CSS3", "UI Design"],
      description: "Responsive user portal components built with reusable cards, live filtering, and clean state management.",
      githubUrl: "https://github.com/MShehani",
      demoUrl: ""
    }
  ]
};
