/* ===== Edit your content here. The page builds itself from this file. =====
   Replace the placeholders with your real details. Nothing else needs to change. */
const DATA = {
  profile: {
      "name": "Aditya Kumar Rajpoot",
      "role": "Aspiring Software Developer",
      "intro": "Final-year B.Tech Computer Science student.",
      "about": [
          "Final-year Computer Science undergraduate with strong fundamentals in Data Structures and Algorithms, Object-Oriented Programming, and DBMS. Hands-on experience designing and building full-stack, database-driven applications with secure REST APIs using Java, Spring Boot, and React.js."
      ],

  },
  skills: [
    /* [name, 1] = I use it often, [name, 0] = still learning (shown dashed).
       The logo is picked automatically from the name (e.g. "Spring Boot", "Docker", "React", "MongoDB").
       If a name has no logo, a neat initials badge is shown. */
    { group: "Languages & Frontend", items: [["Java",1],["SQL",1],["C",1],["Python",1],["Javascript",1],["ReactJs",1]]},
    { group: "Backend & Databases", items: [["Spring Boot",1],,["Spring Data JPA",1],["Hibernate",1],["MySQL",1]] },
    { group: "Tools", items: [["Git",1],["GitHub",1],["Visual Studio Code",1],["IntelliJ IDEA",1],["Maven",1]] }
  ],
  projects: [
    { title: "API SHIELD", desc: "This project is an intelligent behavioral security system designed to protect Web Application Programming Interfaces (APIs).", tech: ["Python", "PyTorch", "FastAPI", "Flask", "React", "SQLite"], points: [],image: "assets/images/API Shield.png", github: "https://github.com/Adi031/api-security-anomaly-detection", demo: "" },
    { title: "StockFlow ", desc: "A multi-seller platform ensuring accurate inventory, preventing duplicate orders and overselling, and handling payment failures reliably.",tech: ["Java", "Spring Boot", "JPA/Hibernate", "PostgreSQL", "Redis", "Flyway", "JWT", "React", "TypeScript", "Vite", "Docker"],image: "assets/images/StockFlow.png", github: "https://github.com/Adi031/stockflow", demo: "" },
    { title: "UniCart ", desc: "It's a web application where college students can buy and sell used items like books, electronics, and bicycles within their campus.", tech: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "React", "MySQL",], points: [],image: "assets/images/UniCart.png", github: "https://github.com/Adi031/UniCart", demo: "" },
    { title: "HireVerse", desc: "A full-stack Job and Internship Portal built using Spring Boot (backend) and React + Vite (frontend).", tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "React"],image: "assets/images/HireVerse.png", github: "https://github.com/Adi031/HireVerse", demo: "" },
    { title: "JobShield", desc: "JobShield is a full-stack web application designed to analyze job postings and detect potential scams or fraudulent listings.",image: "assets/images/JobShield.png", github: "https://github.com/Adi031/JobShield", demo: "" }
  ],
  contact: [
    {label:"Email",value:"meaditya031@gmail.com",href:"mailto:meaditya031@gmail.com",icon:"mail"},{label:"LinkedIn",value:"linkedin.com/in/your-handle",href:"https://www.linkedin.com/in/aditya-kumar-rajpoot/",icon:"in"},{label:"GitHub",value:"github.com/your-handle",href:"https://github.com/Adi031",icon:"gh"},{label:"Resume",value:"Download PDF",href:"#",icon:"file"}
  ]
};
/* ======================================================================== */
