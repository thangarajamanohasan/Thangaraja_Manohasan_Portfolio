type KnowledgeItem = {
  keywords: string[];
  answer: string;
};

const knowledge: KnowledgeItem[] = [
  // ==========================================
  // 1. ABOUT MANO
  // ==========================================
  {
    keywords: [
      "who is mano",
      "who is thangaraja manohasan",
      "about mano",
      "about thangaraja",
      "introduce mano",
      "introduce yourself",
      "tell me about mano",
      "tell me about yourself",
      "who are you",
      "portfolio owner",
      "who owns this portfolio",
      "who created this portfolio",
      "who developed this portfolio",
      "developer information",
      "personal information",
      "professional introduction",
      "give me an introduction",
      "can you introduce mano",
      "i want to know about mano",
      "tell me about this developer",
    ],
    answer:
      "Thangaraja Manohasan, known as Mano, is a Web Developer and IT Professional from Sri Lanka. He is also an HND IT student at SLIATE. He focuses on web development, database-driven applications, user-friendly interfaces and practical digital solutions. He has experience in web development, IT support and technical training.",
  },

  {
    keywords: [
      "where is mano",
      "where does mano live",
      "where is mano from",
      "mano location",
      "mano country",
      "which country is mano from",
      "where is he based",
      "location",
      "country",
      "based in",
      "nationality",
    ],
    answer: "Mano is based in Sri Lanka.",
  },

  {
    keywords: [
      "what does mano do",
      "what is his profession",
      "what is his occupation",
      "what is mano's job",
      "is mano a developer",
      "is he a web developer",
      "is he an it professional",
      "what kind of developer is he",
      "professional role",
      "career role",
    ],
    answer:
      "Mano works in web development and IT-related fields. His skills include frontend development, backend development, database-driven applications, UI/UX design and IT support. He is also pursuing his HND in Information Technology at SLIATE.",
  },

  // ==========================================
  // 2. SKILLS AND TECHNOLOGIES
  // ==========================================
  {
    keywords: [
      "skills",
      "technical skills",
      "what are your skills",
      "what skills does mano have",
      "what can mano do",
      "technologies",
      "technology stack",
      "tech stack",
      "programming languages",
      "coding languages",
      "software skills",
      "development skills",
      "what technologies does he know",
      "what programming languages does he use",
      "list his technical abilities",
    ],
    answer:
      "Mano works with HTML, CSS, JavaScript, TypeScript, React, PHP, Laravel, MySQL, MariaDB, SQL Server, C#, Bootstrap and Tailwind CSS. He also uses Git, GitHub, VS Code, Visual Studio, Figma, Photoshop, XAMPP, Composer, npm and Postman.",
  },

  {
    keywords: [
      "frontend",
      "frontend development",
      "frontend developer",
      "frontend technologies",
      "react",
      "typescript",
      "javascript",
      "html",
      "css",
      "bootstrap",
      "tailwind",
      "vite",
      "what frontend technologies does he use",
      "does mano know react",
      "does he know javascript",
      "what does he use for frontend",
    ],
    answer:
      "Mano uses HTML, CSS, JavaScript, TypeScript, React, Vite, Bootstrap and Tailwind CSS for frontend development. He focuses on responsive layouts, interactive components and user-friendly interfaces.",
  },

  {
    keywords: [
      "backend",
      "backend development",
      "backend developer",
      "backend technologies",
      "php",
      "core php",
      "laravel",
      "blade",
      "server side",
      "server side development",
      "what backend technologies does he use",
      "does mano know php",
      "does he know laravel",
      "what does he use for backend",
    ],
    answer:
      "Mano works with PHP, Core PHP and Laravel for backend development. He also uses Laravel Blade, database integration, authentication, CRUD operations and role-based access control when developing web applications.",
  },

  {
    keywords: [
      "database",
      "databases",
      "database technologies",
      "mysql",
      "mariadb",
      "sql server",
      "database management",
      "database development",
      "what database does he use",
      "does mano know mysql",
      "which database technologies does he know",
      "how does he manage data",
    ],
    answer:
      "Mano works with MySQL, MariaDB and Microsoft SQL Server. He uses databases to build data-driven applications, manage records, create relationships between tables and support application workflows.",
  },

  {
    keywords: [
      "ui",
      "ux",
      "ui ux",
      "ui design",
      "ux design",
      "user interface",
      "user experience",
      "figma",
      "photoshop",
      "graphic design",
      "website design",
      "does mano design websites",
      "designing skills",
      "what design tools does he use",
    ],
    answer:
      "Mano works with UI/UX design using Figma and uses Photoshop for graphic design tasks. He focuses on clean layouts, visual consistency, responsive interfaces and user-friendly experiences.",
  },

  {
    keywords: [
      "git",
      "github",
      "version control",
      "source code management",
      "code repository",
      "github experience",
      "does mano use github",
      "how does he manage source code",
      "development tools",
      "software tools",
    ],
    answer:
      "Mano uses Git and GitHub for version control and source code management. His development tools include VS Code, Visual Studio, XAMPP, Composer, npm and Postman.",
  },

  {
    keywords: [
      "c sharp",
      "c#",
      "c sharp development",
      "windows forms",
      "winforms",
      "desktop application",
      "desktop development",
      "sql server application",
      "does mano know c sharp",
    ],
    answer:
      "Mano has experience with C# and Windows Forms development. He has also worked with SQL Server in desktop application projects.",
  },

  // ==========================================
  // 3. EDUCATION
  // ==========================================
  {
    keywords: [
      "education",
      "educational background",
      "academic background",
      "academic qualification",
      "qualification",
      "qualifications",
      "study",
      "studies",
      "what did he study",
      "what is mano studying",
      "where does he study",
      "college",
      "university",
      "hnd",
      "hnd it",
      "sliate",
      "ati",
      "higher national diploma",
    ],
    answer:
      "Mano is studying for a Higher National Diploma in Information Technology at SLIATE. His educational background also includes G.C.E. Ordinary Level and Advanced Level studies.",
  },

  {
    keywords: [
      "nvq",
      "nvq level 4",
      "nvq level four",
      "ict technician",
      "ict technician course",
      "thondaman vocational training centre",
      "thondaman vtc",
      "vocational training",
      "technical qualification",
      "does he have an nvq qualification",
      "tell me about his nvq",
    ],
    answer:
      "Mano completed NVQ Level 04 ICT Technician training at Thondaman Vocational Training Centre, from February 2024 to August 2024.",
  },

  {
    keywords: [
      "orion",
      "orion international campus",
      "web development certificate",
      "web development course",
      "web development certification",
      "four month course",
      "4 month course",
      "web development training",
      "does he have a web development certificate",
      "where did he learn web development",
    ],
    answer:
      "Mano completed a four-month Web Development course at Orion International Campus.",
  },

  // ==========================================
  // 4. WORK EXPERIENCE
  // ==========================================
  {
    keywords: [
      "experience",
      "work experience",
      "professional experience",
      "employment history",
      "previous jobs",
      "career history",
      "job experience",
      "what experience does mano have",
      "has he worked before",
      "tell me about his experience",
      "work background",
    ],
    answer:
      "Mano has experience in web development, IT support and technical training. He has worked as an IT Support Trainee at Rechal Printers in Talawakelle and as a Technical Workshop Trainer at Thondaman Vocational Training Centre. He is also involved in web development through WebCraft Creations.",
  },

  {
    keywords: [
      "rechal printers",
      "rechal",
      "it support trainee",
      "it support experience",
      "printer experience",
      "technical support experience",
      "what did he do at rechal printers",
      "where did he work as an it trainee",
      "tell me about his it support job",
    ],
    answer:
      "Mano worked as an IT Support Trainee at Rechal Printers in Talawakelle for six months. His experience included hardware troubleshooting, printer-related support, software assistance and customer support.",
  },

  {
    keywords: [
      "workshop trainer",
      "technical trainer",
      "training experience",
      "tvtc",
      "thondaman vocational training centre",
      "teaching experience",
      "technical workshop",
      "what did he teach",
      "has he conducted workshops",
      "tell me about his training experience",
      "batch training",
    ],
    answer:
      "Mano has worked as a Technical Workshop Trainer at Thondaman Vocational Training Centre. He conducted one-day technical workshops for the last six batches, sharing practical IT knowledge and technical guidance.",
  },

  {
    keywords: [
      "webcraft experience",
      "webcraft creations experience",
      "web developer partner",
      "business experience",
      "freelance experience",
      "client projects",
      "real world projects",
      "has he worked with clients",
      "web development work",
    ],
    answer:
      "Mano is involved in WebCraft Creations as a Web Developer and Partner. Through this work, he focuses on website development, web applications, UI/UX design and digital solutions.",
  },

  // ==========================================
  // 5. PROJECTS
  // ==========================================
  {
    keywords: [
      "projects",
      "project list",
      "portfolio projects",
      "his projects",
      "what projects has he developed",
      "what has mano built",
      "what has he created",
      "show me his work",
      "show projects",
      "previous projects",
      "developed applications",
      "applications he created",
      "software projects",
    ],
    answer:
      "Mano has worked on WebCraft Creations, PiriShine, CleanFlow CRM, Tea Trail Community Tours, Autocare Hub, Visual Grid Academy Attendance System, Skills International Student System, Student QR Attendance System, TVTC Registration System, OGWave and his personal portfolio. He has also created the GourmetDash UI/UX wireframe. You can explore the Projects section of his portfolio.",
  },

  {
    keywords: [
      "best project",
      "favorite project",
      "favourite project",
      "most successful project",
      "most important project",
      "which project are you proud of",
      "which is your strongest project",
      "which project do you like most",
    ],
    answer:
      "Mano has worked on several projects covering business websites, CRM systems, booking platforms, attendance systems and desktop applications. You can explore the Projects section to compare their features and technologies. He can explain the project that best matches your interests.",
  },

  {
    keywords: [
      "webcraft",
      "web craft",
      "webcraft creations",
      "webcraft agency",
      "agency",
      "web development agency",
      "digital solutions brand",
      "what is webcraft",
      "tell me about webcraft creations",
      "webcraft website",
    ],
    answer:
      "WebCraft Creations is Mano's web development and digital solutions brand. It presents services such as website development, UI/UX design and business application development. Website: https://web-craft-creations-z6vr.vercel.app/",
  },

  {
    keywords: [
      "pirishine",
      "piri shine",
      "facility management",
      "facility management website",
      "what is pirishine",
      "tell me about pirishine",
      "pirishine project",
    ],
    answer:
      "PiriShine is a facility management project. It includes a public website and an administrative application. It is part of Mano's practical web development experience.",
  },

  {
    keywords: [
      "cleanflow",
      "clean flow",
      "cleanflow crm",
      "cleaning crm",
      "cleaning management system",
      "cleaning services crm",
      "what is cleanflow",
      "tell me about cleanflow",
      "cleanflow features",
      "cleanflow technology",
    ],
    answer:
      "CleanFlow CRM is a Laravel-based cleaning-services management system developed using PHP, MySQL and Blade. It covers customers, employees, leads, quotations, contracts, invoices, inventory and operational workflows.",
  },

  {
    keywords: [
      "tea trail",
      "tea trail community tours",
      "tourism website",
      "tourism project",
      "tour booking",
      "travel booking",
      "booking platform",
      "what is tea trail",
      "tell me about tea trail",
      "tea trail features",
      "tea trail payment",
    ],
    answer:
      "Tea Trail Community Tours is a tourism booking platform developed using PHP, MySQL and JavaScript. It includes booking features, availability checks, Stripe checkout, reviews, WhatsApp confirmations and an admin dashboard.",
  },

  {
    keywords: [
      "autocare",
      "auto care",
      "autocare hub",
      "vehicle booking",
      "garage management",
      "automotive system",
      "car service booking",
      "vehicle service management",
      "what is autocare hub",
      "tell me about autocare",
      "autocare features",
    ],
    answer:
      "Autocare Hub is a vehicle and garage service management application developed using PHP and MySQL. It supports vehicle-related bookings, garage services, payments, invoices and dashboards.",
  },

  {
    keywords: [
      "visual grid",
      "visual grid academy",
      "visual grid attendance",
      "academy attendance",
      "qr attendance",
      "student attendance",
      "attendance system",
      "attendance management",
      "what is visual grid",
      "tell me about visual grid",
    ],
    answer:
      "Visual Grid Academy Attendance is a PHP and MySQL-based attendance management system that uses QR code technology. It supports student and class attendance, QR-based attendance and teacher/class management.",
  },

  {
    keywords: [
      "skills international",
      "skills international student system",
      "student management desktop",
      "c sharp project",
      "windows forms project",
      "sql server project",
      "what is skills international",
      "tell me about skills international",
    ],
    answer:
      "Skills International Student System is a desktop application project developed using C#, Windows Forms and SQL Server.",
  },

  {
    keywords: [
      "student qr",
      "student qr attendance",
      "qr code attendance project",
      "qr attendance project",
      "qr code system",
      "student attendance project",
      "what is student qr attendance",
      "tell me about student qr system",
    ],
    answer:
      "Student QR Attendance System is a web-based project developed using HTML, CSS, JavaScript and QR code technology. It focuses on QR-based student attendance.",
  },

  {
    keywords: [
      "tvtc registration",
      "tvtc registration system",
      "student registration system",
      "registration project",
      "php registration system",
      "what is tvtc registration",
      "tell me about tvtc registration",
    ],
    answer:
      "TVTC Registration System is a web-based registration project developed using PHP, MySQL, HTML and CSS.",
  },

  {
    keywords: [
      "ogwave",
      "og wave",
      "ogwave login",
      "ogwave project",
      "user portal",
      "login portal",
      "what is ogwave",
      "tell me about ogwave",
    ],
    answer:
      "OGWave is one of the web application projects included in Mano's portfolio. It includes a login and user portal. You can explore its project link through the portfolio.",
  },

  {
    keywords: [
      "gourmetdash",
      "gourmet dash",
      "food ordering design",
      "food ordering wireframe",
      "figma wireframe",
      "food app design",
      "what is gourmetdash",
      "tell me about gourmetdash",
    ],
    answer:
      "GourmetDash is a food ordering UI/UX wireframe project created using Figma. It focuses on the visual design and user experience of a food ordering application.",
  },

  {
    keywords: [
      "personal portfolio",
      "portfolio website",
      "mano portfolio",
      "portfolio project",
      "what technologies used in portfolio",
      "how was portfolio developed",
      "portfolio development",
      "tell me about your portfolio",
      "what is this website",
    ],
    answer:
      "Mano's personal portfolio is a web application built using React, TypeScript, Tailwind CSS and Vite. It presents his professional profile, skills, education, experience, projects and contact information.",
  },

  // ==========================================
  // 6. PROJECT TECHNOLOGIES AND FEATURES
  // ==========================================
  {
    keywords: [
      "which project uses laravel",
      "laravel projects",
      "projects developed using laravel",
      "which projects use php",
      "php projects",
      "which project uses mysql",
      "mysql projects",
      "technology used in projects",
      "project technology stack",
      "what technologies are used in his projects",
    ],
    answer:
      "Mano has used different technologies across his projects. CleanFlow CRM uses Laravel, PHP, MySQL and Blade. Tea Trail Community Tours and Autocare Hub use PHP and MySQL. Skills International Student System uses C# and SQL Server. His personal portfolio uses React, TypeScript, Tailwind CSS and Vite.",
  },

  {
    keywords: [
      "stripe",
      "stripe payment",
      "payment gateway",
      "online payment",
      "payment integration",
      "which project uses stripe",
      "does he know stripe",
      "how does payment work",
      "payment system project",
    ],
    answer:
      "Mano has worked with Stripe payment integration in projects such as Tea Trail Community Tours and Autocare Hub. These projects include payment-related functionality.",
  },

  {
    keywords: [
      "qr code",
      "qr technology",
      "qr code projects",
      "which project uses qr",
      "qr attendance",
      "qr based system",
      "how does qr attendance work",
      "qr code attendance technology",
    ],
    answer:
      "Mano has worked with QR code technology in attendance-related projects, including Visual Grid Academy Attendance and Student QR Attendance System.",
  },

  {
    keywords: [
      "admin dashboard",
      "admin panel",
      "administrator dashboard",
      "management dashboard",
      "which projects have admin dashboard",
      "does he develop admin panels",
      "dashboard development",
    ],
    answer:
      "Mano has experience developing admin dashboards and management interfaces. For example, Tea Trail Community Tours includes an admin dashboard, while CleanFlow CRM supports business management workflows.",
  },

  {
    keywords: [
      "crud",
      "crud operations",
      "create read update delete",
      "data management",
      "how does he manage records",
      "database operations",
      "record management",
    ],
    answer:
      "Mano works with CRUD operations, which allow applications to create, read, update and delete records. He uses these operations when building database-driven systems using PHP, Laravel and SQL databases.",
  },

  // ==========================================
  // 7. SERVICES
  // ==========================================
  {
    keywords: [
      "services",
      "service",
      "what services do you offer",
      "what services does mano provide",
      "what can you provide",
      "what does he offer",
      "business services",
      "development services",
      "available services",
      "how can mano help me",
      "what kind of work does he do",
    ],
    answer:
      "Mano offers website development, web application development, database-driven management systems, UI/UX design, website improvements and IT support and technical solutions.",
  },

  {
    keywords: [
      "website development",
      "website",
      "business website",
      "company website",
      "business web page",
      "create a website",
      "build a website",
      "develop a website",
      "need a website",
      "can he make a website",
      "can you create a website",
      "website for my business",
    ],
    answer:
      "Yes. Mano provides website development services for businesses and other requirements. He works with modern frontend and backend technologies to create responsive and functional websites. You can contact him to discuss your requirements and request a quotation.",
  },

  {
    keywords: [
      "ecommerce",
      "e commerce",
      "online store",
      "online shopping",
      "shopping website",
      "online shop",
      "clothing website",
      "textile website",
      "sell products online",
      "can he create an online store",
      "online selling platform",
    ],
    answer:
      "Mano has experience developing web applications with product management, database functionality and payment integration. An e-commerce website can be planned according to your products, payment requirements and business needs. Contact Mano for a project quotation.",
  },

  {
    keywords: [
      "booking system",
      "reservation system",
      "appointment system",
      "online booking",
      "booking website",
      "booking application",
      "can he develop a booking system",
      "need a booking website",
      "service booking",
    ],
    answer:
      "Mano has experience developing booking-related applications. His Tea Trail Community Tours and Autocare Hub projects include booking-related functionality. A new booking system can be customized according to your business requirements.",
  },

  {
    keywords: [
      "management system",
      "business management system",
      "crm",
      "customer management",
      "employee management",
      "inventory management",
      "student management system",
      "custom software",
      "custom application",
      "can he develop a management system",
      "need a management application",
    ],
    answer:
      "Mano can develop database-driven management applications based on business requirements. His project experience includes CRM, customer management, employee management, inventory, attendance and student-related systems.",
  },

  {
    keywords: [
      "redesign",
      "redesign website",
      "update website",
      "improve website",
      "existing website",
      "website modification",
      "website changes",
      "fix my website",
      "can he update my website",
      "website maintenance",
    ],
    answer:
      "Mano can help with website improvements, interface updates and web development changes. The required work depends on the existing website, its technology and the requested features. Contact him to discuss the details.",
  },

  {
    keywords: [
      "it support",
      "technical support",
      "computer support",
      "hardware support",
      "software support",
      "troubleshooting service",
      "printer support",
      "network support",
      "does he provide it support",
      "can he fix computer problems",
    ],
    answer:
      "Mano has experience in IT support and technical troubleshooting, including hardware-related issues, printer support and software assistance. You can contact him to discuss the technical issue.",
  },

  // ==========================================
  // 8. PRICING AND AVAILABILITY
  // ==========================================
  {
    keywords: [
      "price",
      "pricing",
      "cost",
      "how much",
      "how much does a website cost",
      "website development price",
      "website development cost",
      "website charges",
      "development charges",
      "project budget",
      "quotation",
      "quote",
      "how much do you charge",
      "what is your rate",
      "service fee",
    ],
    answer:
      "Project pricing depends on the required features, design, complexity, integrations and development time. Mano's portfolio does not specify fixed prices. Please contact him with your project requirements to request a quotation.",
  },

  {
    keywords: [
      "free consultation",
      "consultation",
      "discuss project",
      "project discussion",
      "project requirements",
      "how to start a project",
      "request quotation",
      "get a quote",
      "how can i request a quote",
      "talk about my project",
    ],
    answer:
      "You can contact Mano through the Contact section of his portfolio or WhatsApp to discuss your project requirements. The project scope and quotation can then be discussed.",
  },

  {
    keywords: [
      "available",
      "availability",
      "are you available",
      "is mano available",
      "freelance",
      "freelancer",
      "freelance projects",
      "freelance work",
      "remote work",
      "international clients",
      "work with international clients",
      "can i hire him",
      "hire mano",
    ],
    answer:
      "Mano is involved in web development and IT-related work. For current availability, freelance opportunities or project collaboration, please contact him directly using the Contact section of his portfolio.",
  },

  {
    keywords: [
      "how long",
      "development time",
      "project duration",
      "website completion time",
      "how many days",
      "how many weeks",
      "when will my website be ready",
      "delivery time",
      "project deadline",
    ],
    answer:
      "Development time depends on the project's size, features, integrations and complexity. Mano can provide a more accurate timeline after understanding your requirements.",
  },

  {
    keywords: [
      "maintenance",
      "website maintenance service",
      "ongoing support",
      "after development support",
      "technical maintenance",
      "website updates",
      "post development support",
      "does he maintain websites",
    ],
    answer:
      "Mano works in web development and IT support. Website maintenance and ongoing support requirements can be discussed directly with him based on the project scope.",
  },

  // ==========================================
  // 9. HR AND INTERVIEW QUESTIONS
  // ==========================================
  {
    keywords: [
      "strengths",
      "strong points",
      "what are your strengths",
      "mano strengths",
      "personal strengths",
      "best qualities",
      "professional strengths",
      "what are his strong areas",
    ],
    answer:
      "Mano's strengths include practical web development experience, database-driven application development, problem-solving, technical troubleshooting and the ability to explain technical concepts through training and guidance.",
  },

  {
    keywords: [
      "weakness",
      "weaknesses",
      "what are your weaknesses",
      "professional weakness",
      "areas to improve",
      "what should he improve",
      "personal weakness",
    ],
    answer:
      "Mano is continuously developing his technical and professional skills. As a growing IT professional, he focuses on improving his knowledge, learning new technologies and gaining more practical experience.",
  },

  {
    keywords: [
      "why hire",
      "why should we hire you",
      "why should we select you",
      "why choose mano",
      "why should we choose him",
      "reason to hire",
      "what makes him suitable",
      "why are you suitable for this job",
    ],
    answer:
      "Mano brings practical experience in web development, IT support and technical training. He has worked with multiple programming languages, frameworks and databases, and has experience building real-world applications. He is also willing to learn, improve and contribute to a professional team.",
  },

  {
    keywords: [
      "career goal",
      "career goals",
      "future goals",
      "future plans",
      "five years",
      "where do you see yourself",
      "where do you see yourself in five years",
      "ambition",
      "professional ambition",
      "future career",
    ],
    answer:
      "Mano aims to continue developing his skills in software and web development, gain more professional experience, contribute to meaningful IT projects and grow as a skilled IT professional.",
  },

  {
    keywords: [
      "why it",
      "why choose it",
      "why did you choose it",
      "why information technology",
      "why software development",
      "why web development",
      "interest in technology",
      "passion for programming",
      "what motivates you",
    ],
    answer:
      "Mano chose Information Technology because he is interested in technology, problem-solving and building practical digital solutions. Web and software development allow him to turn ideas and requirements into useful applications.",
  },

  {
    keywords: [
      "teamwork",
      "team work",
      "team member",
      "work in a team",
      "team collaboration",
      "team experience",
      "can you work in a team",
      "how do you work with others",
    ],
    answer:
      "Mano has experience working in technical and development-related environments. He values communication, collaboration, sharing knowledge and understanding team responsibilities when working on projects.",
  },

  {
    keywords: [
      "pressure",
      "work under pressure",
      "handle pressure",
      "stress",
      "tight deadline",
      "difficult deadline",
      "how do you handle pressure",
      "how does he manage deadlines",
    ],
    answer:
      "Mano approaches challenging tasks by understanding the problem, identifying priorities, dividing work into manageable steps and focusing on completing the most important tasks first.",
  },

  {
    keywords: [
      "internship",
      "job opportunity",
      "looking for a job",
      "looking for employment",
      "job search",
      "junior developer job",
      "junior software developer",
      "php developer job",
      "web developer job",
      "career opportunity",
      "employment opportunity",
    ],
    answer:
      "Mano is building his career in web development and IT. He is interested in opportunities related to software development, web development, PHP development and other relevant IT roles. Please contact him directly to discuss current opportunities.",
  },

  {
    keywords: [
      "salary",
      "salary expectation",
      "expected salary",
      "salary requirements",
      "how much salary",
      "monthly salary",
      "salary details",
    ],
    answer:
      "Mano's salary expectations are not published in his portfolio. Please contact him directly to discuss employment opportunities and salary-related details.",
  },

  // ==========================================
  // 10. SOFTWARE DEVELOPMENT KNOWLEDGE
  // ==========================================
  {
    keywords: [
      "what is html",
      "explain html",
      "html meaning",
      "define html",
      "html basics",
    ],
    answer:
      "HTML stands for HyperText Markup Language. It is used to structure the content of web pages, such as headings, paragraphs, images, links and forms.",
  },

  {
    keywords: [
      "what is css",
      "explain css",
      "css meaning",
      "define css",
      "css basics",
    ],
    answer:
      "CSS stands for Cascading Style Sheets. It controls the visual presentation of web pages, including colours, fonts, spacing, layouts and responsive designs.",
  },

  {
    keywords: [
      "what is javascript",
      "explain javascript",
      "javascript meaning",
      "define javascript",
      "js meaning",
    ],
    answer:
      "JavaScript is a programming language commonly used to make websites interactive. It supports features such as form validation, dynamic content, event handling and communication with APIs.",
  },

  {
    keywords: [
      "what is react",
      "explain react",
      "react meaning",
      "why use react",
      "react framework",
      "react library",
    ],
    answer:
      "React is a JavaScript library used to build user interfaces. It allows developers to create reusable components and manage dynamic application interfaces.",
  },

  {
    keywords: [
      "what is typescript",
      "explain typescript",
      "typescript meaning",
      "javascript vs typescript",
      "difference between javascript and typescript",
    ],
    answer:
      "TypeScript is a programming language built on JavaScript that adds static typing. It helps developers identify certain errors during development and organize larger applications more effectively.",
  },

  {
    keywords: [
      "what is php",
      "explain php",
      "php meaning",
      "what is core php",
      "php programming",
    ],
    answer:
      "PHP is a server-side scripting language commonly used for web development. It can process form data, communicate with databases, manage sessions and generate dynamic web pages.",
  },

  {
    keywords: [
      "what is laravel",
      "explain laravel",
      "laravel meaning",
      "why use laravel",
      "laravel framework",
    ],
    answer:
      "Laravel is a PHP web application framework. It provides features such as routing, controllers, migrations, Eloquent ORM, middleware, authentication and validation to support structured web application development.",
  },

  {
    keywords: [
      "core php vs laravel",
      "difference between php and laravel",
      "difference between core php and laravel",
      "php or laravel",
      "which is better php or laravel",
    ],
    answer:
      "Core PHP involves writing server-side application logic directly using PHP. Laravel is a PHP framework that provides an organized structure and built-in tools for developing web applications. Both can be used for backend development.",
  },

  {
    keywords: [
      "what is mysql",
      "explain mysql",
      "mysql meaning",
      "what is mariadb",
      "database meaning",
      "what is a database",
    ],
    answer:
      "MySQL is a relational database management system used to store and manage structured data. MariaDB is another relational database management system with compatibility with many MySQL applications.",
  },

  {
    keywords: [
      "what is api",
      "what is an api",
      "explain api",
      "api meaning",
      "what is rest api",
      "rest api meaning",
      "explain rest api",
    ],
    answer:
      "An API, or Application Programming Interface, allows different software applications to communicate with each other. A REST API commonly uses HTTP methods such as GET, POST, PUT and DELETE to exchange data.",
  },

  {
    keywords: [
      "what is crud",
      "explain crud",
      "crud meaning",
      "what are crud operations",
      "create read update delete meaning",
    ],
    answer:
      "CRUD stands for Create, Read, Update and Delete. These are the four basic operations used to manage records in an application or database.",
  },

  {
    keywords: [
      "what is mvc",
      "mvc architecture",
      "explain mvc",
      "model view controller",
      "mvc meaning",
    ],
    answer:
      "MVC stands for Model-View-Controller. It is a software architectural pattern that separates application data, user interface and request-handling logic into different parts.",
  },

  {
    keywords: [
      "what is sql injection",
      "sql injection",
      "prevent sql injection",
      "how to prevent sql injection",
      "database security",
    ],
    answer:
      "SQL injection is a security vulnerability where malicious SQL input can affect database queries. Developers can reduce this risk by using prepared statements, parameterized queries, input validation and secure database access practices.",
  },

  {
    keywords: [
      "what is authentication",
      "user authentication",
      "login authentication",
      "what is authorization",
      "authentication vs authorization",
      "difference between authentication and authorization",
    ],
    answer:
      "Authentication verifies who a user is, usually through login credentials or another verification method. Authorization determines what an authenticated user is allowed to access or perform.",
  },

  {
    keywords: [
      "what is role based access control",
      "rbac",
      "role based access",
      "user roles",
      "permissions",
      "access control",
      "role permissions",
    ],
    answer:
      "Role-Based Access Control, or RBAC, is a security approach where permissions are assigned to roles. Users receive access based on their assigned roles, such as administrator, developer or regular user.",
  },

  {
    keywords: [
      "what is git",
      "explain git",
      "git meaning",
      "what is github",
      "explain github",
      "git vs github",
      "difference between git and github",
    ],
    answer:
      "Git is a version control system used to track changes in source code. GitHub is an online platform that hosts Git repositories and supports collaboration, code reviews and project management.",
  },

  {
    keywords: [
      "what is responsive design",
      "responsive web design",
      "mobile friendly website",
      "mobile responsive",
      "website on mobile",
      "how to make website responsive",
    ],
    answer:
      "Responsive web design is an approach that allows a website to adapt to different screen sizes and devices, including mobile phones, tablets and desktop computers.",
  },

  {
    keywords: [
      "what is mvc laravel",
      "what is eloquent",
      "eloquent orm",
      "what is middleware",
      "what is migration",
      "laravel migration",
      "laravel controller",
      "laravel model",
    ],
    answer:
      "Laravel provides several development tools. Models represent application data, controllers handle application logic, migrations manage database structure, Eloquent ORM works with database records, and middleware processes requests before they reach the application.",
  },

  // ==========================================
  // 11. API, PAYMENT AND TESTING
  // ==========================================
  {
    keywords: [
      "what is json",
      "json meaning",
      "what is get request",
      "what is post request",
      "get vs post",
      "difference between get and post",
      "http methods",
      "http status codes",
      "what is cors",
      "cross origin resource sharing",
    ],
    answer:
      "JSON is a lightweight data format commonly used to exchange information between applications. GET requests are generally used to retrieve data, while POST requests are commonly used to submit data. CORS is a browser security mechanism that controls cross-origin requests.",
  },

  {
    keywords: [
      "what is postman",
      "postman api testing",
      "api testing",
      "how to test api",
      "test rest api",
      "api debugging",
    ],
    answer:
      "Postman is a tool used to send API requests, inspect responses and test API endpoints. It helps developers check request methods, headers, parameters, response data and status codes.",
  },

  {
    keywords: [
      "what is stripe",
      "stripe integration",
      "how does stripe work",
      "online payment integration",
      "payment gateway integration",
      "how to integrate payment",
    ],
    answer:
      "Stripe is an online payment processing platform that developers can integrate into applications to support payment workflows. Mano has used Stripe in projects such as Tea Trail Community Tours and Autocare Hub.",
  },

  // ==========================================
  // 12. IT SUPPORT AND NETWORKING
  // ==========================================
  {
    keywords: [
      "it support",
      "what is it support",
      "technical support meaning",
      "computer troubleshooting",
      "hardware troubleshooting",
      "software troubleshooting",
      "what is troubleshooting",
    ],
    answer:
      "IT support involves helping users resolve computer, software, hardware, printer and network-related problems. Troubleshooting usually involves identifying the issue, checking possible causes and applying an appropriate solution.",
  },

  {
    keywords: [
      "slow computer",
      "computer is slow",
      "pc running slowly",
      "computer performance problem",
      "how to fix slow computer",
      "laptop is slow",
    ],
    answer:
      "A slow computer can be caused by limited memory, too many startup applications, low storage space, background processes or software issues. Basic troubleshooting includes checking Task Manager, reviewing startup applications, freeing storage and checking for updates or malware.",
  },

  {
    keywords: [
      "internet not working",
      "internet connection problem",
      "wifi not working",
      "network problem",
      "no internet",
      "how to fix wifi",
      "network troubleshooting",
    ],
    answer:
      "For an internet connection issue, first check the router and device connections. Restarting the router, checking Wi-Fi settings, testing another device and verifying network configuration can help identify the problem.",
  },

  {
    keywords: [
      "what is ip address",
      "ip address meaning",
      "what is router",
      "router meaning",
      "what is switch",
      "network switch",
      "what is lan",
      "what is wan",
      "lan vs wan",
      "difference between lan and wan",
      "what is dns",
    ],
    answer:
      "An IP address identifies a device on a network. A router connects different networks and directs traffic, while a network switch connects devices within a local network. LAN means Local Area Network, WAN means Wide Area Network, and DNS translates domain names into IP addresses.",
  },

  {
    keywords: [
      "what is xampp",
      "xampp meaning",
      "what is composer",
      "composer php",
      "what is npm",
      "npm meaning",
      "what is cpanel",
      "cpanel meaning",
      "what is hosting",
      "web hosting meaning",
      "what is ssh",
      "ssh meaning",
      "what is vercel",
      "vercel deployment",
    ],
    answer:
      "XAMPP provides a local development environment for PHP and MySQL applications. Composer manages PHP dependencies, npm manages JavaScript packages, cPanel provides web hosting management tools, SSH enables secure remote access, and Vercel is a platform used to deploy web applications.",
  },

  // ==========================================
  // 13. UI AND UX
  // ==========================================
  {
    keywords: [
      "what is ui",
      "what is ux",
      "what is ui ux",
      "ui vs ux",
      "difference between ui and ux",
      "user interface meaning",
      "user experience meaning",
    ],
    answer:
      "UI stands for User Interface and focuses on the visual and interactive elements of an application. UX stands for User Experience and focuses on how easy, useful and effective the application is for users.",
  },

  {
    keywords: [
      "what is figma",
      "figma meaning",
      "what is wireframe",
      "wireframe meaning",
      "what is prototype",
      "prototype meaning",
      "mobile first design",
      "accessibility in web design",
    ],
    answer:
      "Figma is a design tool used to create user interfaces, wireframes and prototypes. A wireframe represents the basic structure of a design, while a prototype demonstrates how users may interact with the interface.",
  },

  // ==========================================
  // 14. CONTACT AND SOCIAL MEDIA
  // ==========================================
  {
    keywords: [
      "contact",
      "contact mano",
      "how to contact mano",
      "contact details",
      "contact information",
      "email",
      "email address",
      "mano email",
      "what is his email",
      "phone",
      "phone number",
      "whatsapp",
      "whatsapp number",
      "how can i reach him",
      "reach mano",
      "get in touch",
      "contact developer",
    ],
    answer:
      "You can contact Mano using these details:\nEmail: donalmano2743@gmail.com\nWhatsApp: +94 75 562 7129\nGitHub: https://github.com/thangarajamanohasan\nLinkedIn: https://linkedin.com/in/thangaraja-manohasan-973871312/\nYou can also use the Contact section of his portfolio.",
  },

  {
    keywords: [
      "linkedin",
      "linkedin profile",
      "mano linkedin",
      "professional profile",
      "linkedin account",
      "does he have linkedin",
    ],
    answer:
      "You can visit Mano's LinkedIn profile here: https://linkedin.com/in/thangaraja-manohasan-973871312/",
  },

  {
    keywords: [
      "github",
      "github profile",
      "mano github",
      "github repository",
      "source code",
      "github projects",
      "does he have github",
      "where can i see his code",
    ],
    answer:
      "You can explore Mano's GitHub profile and repositories here: https://github.com/thangarajamanohasan",
  },

  {
    keywords: [
      "whatsapp",
      "whatsapp contact",
      "whatsapp number",
      "message mano",
      "call mano",
      "phone number",
      "mobile number",
    ],
    answer: "You can contact Mano through WhatsApp at +94 75 562 7129.",
  },

  // ==========================================
  // 15. RESUME AND CV
  // ==========================================
  {
    keywords: [
      "resume",
      "cv",
      "curriculum vitae",
      "download cv",
      "download resume",
      "mano resume",
      "mano cv",
      "view resume",
      "professional resume",
      "can i see his resume",
      "where can i download his cv",
    ],
    answer:
      "You can view or download Mano's resume from the Resume section of his portfolio.",
  },

  // ==========================================
  // 16. GENERAL CONVERSATION
  // ==========================================
  {
    keywords: [
      "what can you do",
      "what can this chatbot do",
      "what can i ask",
      "how can you help me",
      "help me",
      "your purpose",
      "what is your purpose",
      "who are you chatbot",
      "are you an ai assistant",
      "portfolio assistant",
    ],
    answer:
      "I am Mano's Portfolio AI Assistant. I can answer questions about Mano's professional background, skills, education, experience, projects, services and contact information. You can also ask me general IT and software development questions.",
  },

  {
    keywords: [
      "explain in simple english",
      "simple explanation",
      "explain simply",
      "explain in easy words",
      "make it simple",
      "explain for beginners",
      "beginner explanation",
    ],
    answer:
      "Of course. I can explain technical topics using simple English and easy-to-understand examples. Please tell me which topic you would like me to explain.",
  },

  {
    keywords: [
      "explain technically",
      "technical explanation",
      "advanced explanation",
      "explain in detail",
      "deep explanation",
      "technical details",
      "professional explanation",
    ],
    answer:
      "I can provide a more technical explanation, including relevant concepts, technologies, architecture and examples. Please specify the topic you want to explore.",
  },

  {
    keywords: [
      "explain step by step",
      "step by step",
      "steps",
      "give me an example",
      "show an example",
      "practical example",
      "example please",
      "how does it work",
    ],
    answer:
      "I can explain the topic step by step and include a practical example. Please tell me which technology, project or concept you want to understand.",
  },

  {
    keywords: [
      "what should i learn",
      "what should i learn next",
      "learn programming",
      "learn web development",
      "how to become a developer",
      "become a web developer",
      "programming roadmap",
      "web development roadmap",
      "learning path",
    ],
    answer:
      "A good web development learning path is to start with HTML, CSS and JavaScript, then learn a frontend framework such as React. After that, explore backend development using PHP or Laravel, database management with MySQL, Git and GitHub, API integration and application deployment. Practice by building real projects.",
  },

  {
    keywords: [
      "recommend technology",
      "which technology should i use",
      "best programming language",
      "best framework",
      "technology recommendation",
      "choose a technology",
      "which database should i use",
      "technology for my project",
    ],
    answer:
      "The best technology depends on your project's requirements, complexity, budget and future maintenance needs. For example, PHP and Laravel with MySQL can be suitable for database-driven web applications, while React can be used to build interactive frontend interfaces. Share your project requirements for a more relevant recommendation.",
  },

  // ==========================================
  // 17. GREETINGS AND THANKS
  // ==========================================
  {
    keywords: [
      "hello",
      "hi",
      "hey",
      "good morning",
      "good afternoon",
      "good evening",
      "how are you",
      "how are you doing",
      "nice to meet you",
      "greetings",
    ],
    answer:
      "Hello! Welcome to Mano's portfolio. I am Mano's AI Assistant. You can ask me about his skills, projects, education, experience, services or contact details. How can I help you?",
  },

  {
    keywords: [
      "thank you",
      "thanks",
      "thank you so much",
      "thanks a lot",
      "thank you for helping",
      "appreciate it",
      "that's helpful",
      "great thanks",
    ],
    answer:
      "You're welcome! Feel free to ask me anything about Mano's portfolio, projects or IT-related topics.",
  },

  {
    keywords: [
      "goodbye",
      "bye",
      "see you",
      "see you later",
      "have a nice day",
      "talk to you later",
      "that's all",
    ],
    answer: "Thank you for visiting Mano's portfolio. Have a great day!",
  },
];

// ==========================================
// 18. QUESTION NORMALIZATION
// ==========================================

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// ==========================================
// 19. PORTFOLIO ANSWER MATCHING
// ==========================================

export function getPortfolioAnswer(question: string): string {
  const normalizedQuestion = normalize(question);

  if (!normalizedQuestion) {
    return "Please ask me a question about Mano's portfolio or an IT-related topic.";
  }

  // Greeting and thanks are checked first.
  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(
      normalizedQuestion
    )
  ) {
    return knowledge.find(item =>
      item.keywords.some(keyword =>
        ["hello", "hi", "hey", "good morning"].includes(keyword)
      )
    )!.answer;
  }

  if (/\b(thank|thanks|thank you|appreciate)\b/.test(normalizedQuestion)) {
    return "You're welcome! Feel free to ask me anything about Mano's portfolio, projects or IT-related topics.";
  }

  if (/^(bye|goodbye|see you|that's all)\b/.test(normalizedQuestion)) {
    return "Thank you for visiting Mano's portfolio. Have a great day!";
  }

  // Score every knowledge item.
  const scored = knowledge.map((item, index) => {
    let score = 0;

    for (const keyword of item.keywords) {
      const normalizedKeyword = normalize(keyword);

      if (!normalizedKeyword) continue;

      // Exact phrase match receives a higher score.
      if (normalizedQuestion === normalizedKeyword) {
        score += 100 + normalizedKeyword.length;
      } else if (normalizedQuestion.includes(normalizedKeyword)) {
        score += 20 + normalizedKeyword.split(" ").length * 5;
      }
    }

    return { item, score, index };
  });

  // Find the highest scoring answer.
  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.index - b.index;
  });

  const bestMatch = scored[0];

  if (bestMatch && bestMatch.score > 0) {
    return bestMatch.item.answer;
  }

  // Unknown question fallback.
  return "I can help you with information about Mano's professional background, skills, education, experience, projects, services and contact details. I can also explain general IT and software development topics. Could you please rephrase your question?";
}
