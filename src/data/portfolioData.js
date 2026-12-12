export const portfolioData = {
  personal: {
    firstName: "Madhushika",
    lastName: "Shehani",
    fullName: "Madhushika Shehani",
    brandFirst: "Shehani's",
    brandSecond: "Portfolio",
    githubUsername: "MShehani",
    avatarUrl: "/profile.jpg",
    tagline: "Aspiring Data Analyst | Industrial Information Technology Undergraduate",
    bio: "Final-Year Industrial Information Technology undergraduate at Uva Wellassa University inspired by Data Analysis—turning raw data into meaningful insights using Python, SQL, Power BI, and Excel.",
    university: "Uva Wellassa University, Sri Lanka",
    degree: "B.Sc. (Hons) in Industrial Information Technology",
    location: "Sri Lanka",
    email: "madushikashehani824@gmail.com",
    linkedin: "https://www.linkedin.com/in/madhushika-shehani-b9531130b/",
    github: "https://github.com/MShehani",
    cvUrl: "/Madhushika_Shehani_Resume.pdf?v=2",
  },

  about: {
    summary:
      "I am a Final-Year B.Sc. (Hons) in Industrial Information Technology undergraduate at Uva Wellassa University, Sri Lanka. My primary inspiration lies in Data Analysis and Business Intelligence—transforming raw datasets into clear visual insights and data-driven decisions, complemented by my experience in academic software development.",
    cards: [
      {
        title: "Uva Wellassa University",
        subtitle: "B.Sc. (Hons) in Industrial Information Technology",
        detail: "Final-Year Undergraduate"
      },
      {
        title: "Data Analytics & BI",
        subtitle: "Power BI • MySQL • Python • Excel",
        detail: "EDA, RFM & Cohort Modeling"
      },
      {
        title: "Web & Systems Dev",
        subtitle: "React • PHP • Python • Java",
        detail: "Academic & Web Applications"
      }
    ]
  },

  skills: [
    {
      category: "Data Analytics & BI",
      items: [
        "Power BI",
        "SQL",
        "Python",
        "Excel"
      ]
    },
    {
      category: "Software & Web Dev",
      items: [
        "React",
        "JavaScript",
        "HTML",
        "GitHub"
      ]
    }
  ],

  dataProjects: [
    {
      id: "global-ecommerce-capstone",
      title: "Global E-Commerce Retail Analytics & RFM Segmentation",
      image: "/projects/global-ecommerce.png",
      tags: ["Python", "MySQL", "Power BI", "RFM Model"],
      description: "Cleaned 541K+ rows ($8.89M revenue), built an RFM 5-segment model, MoM LAG() & Cohort SQL queries, and a 3-page Star Schema Power BI dashboard.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/PowerBI/Global%20Ecommerce",
      demoUrl: ""
    },
    {
      id: "hr-analytics-powerbi",
      title: "HR Analytics & Employee Attrition Dashboard",
      image: "/projects/hr-analytics.png",
      tags: ["Power BI", "DAX", "KPI Reporting"],
      description: "Multi-page interactive Power BI dashboard tracking workforce demographics, attrition drivers, and department KPIs.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/PowerBI/HR_Analytics_PowerBI_Dashboard",
      demoUrl: ""
    },
    {
      id: "telecom-churn-eda",
      title: "Telecom Customer Churn EDA & Executive Dashboard",
      image: "/projects/telecom-churn.png",
      tags: ["Python", "Pandas", "Seaborn", "EDA"],
      description: "End-to-end exploratory data analysis identifying customer churn drivers across contract types, tenure, and monthly charges.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/Python/Telecom_Churn_Python_EDA",
      demoUrl: ""
    },
    {
      id: "northwind-powerbi",
      title: "Northwind Traders Sales & Logistics Dashboard",
      image: "/projects/northwind-powerbi.png",
      tags: ["Power BI", "DAX", "Logistics"],
      description: "Interactive BI dashboard analyzing sales trends, shipping efficiency, and top-performing product categories.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/PowerBI/Northwind_Traders_PowerBI_Dashboard",
      demoUrl: ""
    },
    {
      id: "northwind-sql-analysis",
      title: "Northwind Traders SQL Business Analysis",
      image: "/projects/sql-analytics.jpg",
      tags: ["MySQL", "CTEs", "Subqueries", "Joins"],
      description: "Business querying and performance reporting using Joins, Aggregations, Subqueries, and Common Table Expressions (CTEs).",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/SQL/Northwind_Traders_SQL_Analysis",
      demoUrl: ""
    },
    {
      id: "coffee-shop-excel",
      title: "Coffee Shop Sales Dashboard",
      image: "/projects/coffee-shop-excel.png",
      tags: ["Microsoft Excel", "Pivot Tables", "Slicers"],
      description: "Dynamic Excel dashboard with interactive Pivot Tables, slicers, and daily/hourly coffee shop sales trend analysis.",
      githubUrl: "https://github.com/MShehani/Data-analyst-portfolio/tree/main/Excel/Coffee%20Shop%20Sales%20Dasboard",
      demoUrl: ""
    }
  ],

  academicProjects: [
    {
      id: "smart-eye-care-system",
      title: "Smart Eye Care Management System (Nethmini Opticals)",
      image: "/projects/nethmini-opticals.jpg?v=2",
      tags: ["React", "Node.js", "PostgreSQL", "Prisma"],
      description: "Group academic project for an optical retail & clinic platform. Contributed to role-based authentication, dynamic product catalog filtering, and multi-step cart/checkout workflows.",
      githubUrl: "https://github.com/OshanNilushka/NETHMINIOPTICALS",
      demoUrl: "https://nethminiopticals.vercel.app"
    },
    {
      id: "event-management-system",
      title: "Event Management System",
      image: "/projects/event-management.jpg",
      tags: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
      description: "OOP web application for CST 226-2 featuring full CRUD operations, role-based admin & user dashboards, and MySQL database integration.",
      githubUrl: "https://github.com/MShehani/event-management-system",
      demoUrl: ""
    }
  ]
};
