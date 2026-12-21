/* ==========================================================================
   PORTFOLIO CONFIGURATION — js/config.js
   --------------------------------------------------------------------------
   EDIT THIS ONE FILE to personalize the entire portfolio!
   Update your name, role, bio, photo path, GitHub username, project folder
   links, skills, timeline, testimonials, social links, and contact email.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: 'Gaurav Wararkar',
    shortName: 'Gaurav',
    monogram: 'GW',
    tagline: 'Software Engineer & Creative Developer',
    availability: 'Open to Internships & Collaborations',
    location: 'India · Maharashtra, Nagpur',
    timezone: 'Asia/Maharashtra',
    email: 'gauravwararkar2004@gmail.com',
    phone: '+91 87671 67043',
    responseTime: 'Usually replies within 24 hours',
    // Replace assets/profile.jpg with your own photo (or click "Swap Photo" on hover!)
    photo: 'assets/mypic.jpeg',
    githubUsername: 'your-github-username',
    githubUrl: 'https://github.com/Gaurav-Wararkar2025',
    linkedinUrl: 'https://www.linkedin.com/in/gaurav-wararkar-a482b1324?utm_source=share_via&utm_content=profile&utm_medium=member_android',

    // Optional: Add a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxxx') for real email delivery
    formEndpoint: '',
    roles: [
      'Full-Stack Web Developer',
      'JavaScript & UI Craftsman',
      'Software Engineering Student',
      'Open-Source Builder',
      'Problem Solver'
    ],
    heroSummary:
      'I engineer fast, accessible, and deeply interactive web experiences using clean fundamentals — turning complex ideas into refined software, shipped openly on GitHub.',
    heroMetrics: [
      { value: '10+', label: 'GitHub Repos' },
      { value: '3+', label: 'Years Coding' },
      { value: '100%', label: 'Pure Craft' }
    ]
  },

  marqueeRowOne: [
    'HTML5 Semantics',
    'Modern CSS3',
    'JavaScript',
    'Git & GitHub',
    'Responsive Design',
    'Web Accessibility',
    'UI Motion Design'
  ],
  marqueeRowTwo: [
    'Data Structures',
    'Algorithms',
    'Software Design',
    'REST APIs',
    'Performance Tuning',
    'Problem Solving',
    'Clean Architecture',
    'Open Source'
  ],

  stats: [
    { value: 4, suffix: '+', label: 'GitHub Projects', note: 'Organized by repo folders' },
    { value: 100, suffix: '+', label: 'Yearly Commits', note: 'Consistent shipping habit' },
    { value: 1, suffix: '+', label: 'Years Building', note: 'Web, systems & coursework' },
    { value: 98, suffix: '%', label: 'Core Web Score', note: 'Fast zero-bloat builds' }
  ],

  
aboutTabs: {
  background: {
    paragraphs: [
      'I am a Computer Science Engineering student with a strong interest in web development and software engineering. I enjoy transforming ideas into functional web applications using Python, Flask, Django, HTML, CSS, JavaScript, and MySQL. My focus is on building practical solutions that combine clean interfaces with reliable backend functionality.',
      'Through hands-on projects like Hostel Management System and Digital Notice Board System, I have gained experience in database design, backend development, user authentication, CRUD operations, and application development. I believe in learning by building, improving through practice, and sharing my work through GitHub.'
    ],
    principles: [
      {
        num: '01',
        title: 'Strong Foundations',
        text: 'Building a solid understanding of Python, Java, OOP, DBMS, and core web technologies.'
      },
      {
        num: '02',
        title: 'Full Stack Development',
        text: 'Connecting responsive frontend interfaces with reliable backend logic and databases.'
      },
      {
        num: '03',
        title: 'Practical Problem Solving',
        text: 'Turning real-world requirements into useful applications through structured development.'
      },
      {
        num: '04',
        title: 'Continuous Learning',
        text: 'Exploring new technologies, improving coding skills, and consistently building projects.'
      }
    ]
  },

  philosophy: {
    paragraphs: [
      'I believe good web development is about more than making a website look attractive. A successful application should be easy to use, responsive, secure, and efficient. I focus on writing understandable code, organizing project structures properly, and creating interfaces that make everyday tasks simpler.',
      'My development approach starts with understanding the problem, planning the application structure, designing the database, and implementing features step by step. I value clean code, reusable components, proper validation, and testing because small engineering decisions make a big difference in the final product.'
    ],
    principles: [
      {
        num: '01',
        title: 'User-Centered Design',
        text: 'Creating simple, responsive, and intuitive interfaces that improve the overall user experience.'
      },
      {
        num: '02',
        title: 'Clean Code',
        text: 'Writing readable, organized, and maintainable code with meaningful structure and naming.'
      },
      {
        num: '03',
        title: 'Reliable Backend',
        text: 'Developing structured backend functionality with proper database operations and validation.'
      },
      {
        num: '04',
        title: 'Build with Purpose',
        text: 'Developing applications that solve practical problems instead of building projects just for appearance.'
      }
    ]
  },

  exploring: {
    paragraphs: [
      'I am continuously expanding my knowledge of full stack development, software engineering practices, database management, and modern web technologies. Currently, I am strengthening my skills in Python, Django, Flask, JavaScript, MySQL, and application architecture while working on practical development projects.',
      'I am interested in exploring advanced backend development, REST APIs, database optimization, authentication systems, and modern frontend techniques. I look forward to collaborating with developers, contributing to meaningful projects, and gaining industry experience through internships and professional opportunities.'
    ],
    principles: [
      {
        num: '01',
        title: 'Backend Engineering',
        text: 'Deepening my knowledge of Flask, Django, REST APIs, authentication, and server-side development.'
      },
      {
        num: '02',
        title: 'Database Management',
        text: 'Exploring relational database design, SQL optimization, normalization, and efficient data handling.'
      },
      {
        num: '03',
        title: 'Modern Web Technologies',
        text: 'Improving JavaScript skills and exploring modern approaches to responsive and interactive web development.'
      },
      {
        num: '04',
        title: 'Career Growth',
        text: 'Seeking internship opportunities, collaborating on real-world projects, and growing as a software developer.'
      }
    ]
  }
},


  skills: [
    { name: 'HTML5 & CSS', category: 'Frontend', level: 90, years: '3+ yrs', note: 'ARIA, SEO, Forms' },
    { name: 'JavaScript', category: 'Frontend', level: 70, years: '3+ yrs', note: 'Async, Modules, APIs' },
    { name: 'Canvas 2D & Interactive UI', category: 'Frontend', level: 82, years: '2+ yrs', note: 'Particles, Charts' },
    { name: 'Data Structures & Algorithms', category: 'Core CS', level: 50, years: '2+ yrs', note: 'Problem Solving' },
    { name: 'Software Design & OOP', category: 'Core CS', level: 50, years: '2+ yrs', note: 'UML, Patterns, SDM' },
    { name: 'REST APIs & Async Fetch', category: 'Core CS', level: 80, years: '2+ yrs', note: 'JSON, Error Handling' },
    { name: 'Git & GitHub Workflows', category: 'Tools', level: 90, years: '3+ yrs', note: 'Branches, PRs, Pages' },
    { name: 'SQL', category: 'Tools', level: 93, years: '3+ yrs', note: 'MySQL, Databases Handling' },
    { name: 'Java and Python', category: 'Tools', level: 85, years: '2+ yrs', note: 'Programs, OOPs Concepts' }
  ],

  radarAxes: [
    { label: 'HTML / CSS', value: 0.95 },
    { label: 'JavaScript', value: 0.92 },
    { label: 'DSA / Git', value: 0.90 },
    { label: 'OOPs Concepts', value: 0.84 },
    { label: 'SQL', value: 0.86 },
    { label: 'Java / Python', value: 0.90 }
  ],

  /* ------------------------------------------------------------------------
     PROJECTS — Replace `folderUrl`, `repoUrl`, and `demoUrl` with your real
     GitHub folder links! Example format:
     https://github.com/YOUR_USERNAME/REPO_NAME/tree/main/PROJECT_FOLDER
     ------------------------------------------------------------------------ */



  projects: [
    {
  id: 'hostel-management-system',
  title: 'Hostel Management System',
  category: 'Full Stack Development',
  year: '2026',
  status: 'Live',
  featured: true,
  palette: ['#d4a574', '#4f9d8f', '#171923'],
  shortDesc:
    'A full-stack Hostel Management System built with Python Flask and MySQL, featuring resident management, hostel and room administration, room allocation, fee tracking, room availability monitoring, and a read-only web SQL Workbench.',
  fullDesc:
    'Developed using Python, Flask, MySQL, HTML5, CSS3, and Vanilla JavaScript. The application provides a centralized platform for managing hostel operations, including resident records, hostel information, room capacity, room allocations, checkouts, and fee payments. Features automated room occupancy tracking, duplicate allocation prevention, database-driven dashboard statistics, and an integrated read-only SQL Workbench for database exploration.',
  tech: [
    'Python',
    'Flask',
    'MySQL',
    'HTML5',
    'CSS3',
    'JavaScript',
    'MySQL Workbench',
    'Font Awesome',
    'Jinja2',
    'Git & GitHub'
  ],
  folderPath: 'Hostel-Management-System',
  folderUrl: 'https://github.com/Gaurav-Wararkar2025/Hostel-Management-System',
  repoUrl: 'https://github.com/Gaurav-Wararkar2025/Hostel-Management-System',
  demoUrl: '#hero',
  highlights: [
    'Complete resident management with student registration, profile editing, detailed records, and checkout functionality',
    'Hostel and room administration with automatic occupancy tracking, bed capacity monitoring, and real-time room availability',
    'Smart room allocation system that prevents duplicate active allocations and blocks assignments to fully occupied rooms',
    'Fee management with payment records, due amount calculation, payment status, and payment method tracking',
    'Integrated read-only Web SQL Workbench supporting SELECT, SHOW, DESCRIBE, DESC, and EXPLAIN queries with tabular results',
    'Database-driven dashboard displaying hostel statistics, resident records, room occupancy, allocations, and fee information'
  ],
  tree: `Hostel-Management-System/
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── static/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── ...
│   └── images/
│
├── templates/
│   ├── base.html
│   ├── dashboard.html
│   ├── residents.html
│   ├── add_resident.html
│   ├── edit_resident.html
│   ├── resident_details.html
│   ├── hostels.html
│   ├── add_hostel.html
│   ├── edit_hostel.html
│   ├── rooms.html
│   ├── manage_rooms.html
│   ├── add_room.html
│   ├── edit_room.html
│   ├── room_details.html
│   ├── room_allocation.html
│   ├── fees.html
│   ├── add_fee.html
│   ├── edit_fee.html
│   └── sql_workbench.html
│
└── database/
    └── hostel_management.sql`
},
    
    {
  id: 'digital-notice-board',
  title: 'Digital Notice Board System',
  category: 'Full Stack Development',
  year: '2026',
  status: 'Live',
  featured: true,
  palette: ['#6366f1', '#38bdf8', '#111827'],


  image: 'assets/DNB.jpeg',


  shortDesc:
    'A full-stack digital notice board built with Python and Django, featuring role-based authentication, notice management, category filtering, search, likes, pinned announcements, and interactive analytics.',
  fullDesc:
    'Developed using Python, Django 6.0, SQLite, HTML5, CSS3, Bootstrap 5, and JavaScript. The application provides a centralized platform for publishing, browsing, searching, and managing institutional notices. Features three user roles — Normal Users, Staff, and Administrators — with secure authentication, permission-based access control, notice engagement tracking, staff dashboards, analytics, and administrator-controlled user management.',
  tech: [
    'Python',
    'Django 6.0',
    'SQLite',
    'HTML5',
    'CSS3',
    'Bootstrap 5',
    'JavaScript',
    'Django ORM',
    'Font Awesome',
    'WhiteNoise'
  ],
  folderPath: 'DigitalNoticeBoard',
  folderUrl: 'https://github.com/Gaurav-Wararkar2025/College-Project',
  repoUrl: 'https://github.com/Gaurav-Wararkar2025/College-Project',
  demoUrl: '#hero',
  highlights: [
    'Role-based authentication and authorization for Normal Users, Staff, and Administrators',
    'Complete notice management with create, edit, delete, categories, attachments, expiry dates, pinning, and priority levels',
    'Interactive user engagement through notice likes, unlike functionality, and view tracking',
    'Staff dashboard with notice statistics, category-wise analytics, engagement metrics, and monthly trends',
    'Administrator-controlled user management with account creation, role assignment, and account activation/deactivation',
    'Responsive dark-themed interface with sidebar navigation, search, category filtering, and Bootstrap 5 components'
  ],
  tree: `DigitalNoticeBoard/
├── config/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── noticeboard/
│   ├── migrations/
│   ├── static/
│   │   ├── css/
│   │   └── images/
│   ├── templates/
│   │   └── noticeboard/
│   │       ├── base.html
│   │       ├── home.html
│   │       ├── dashboard.html
│   │       ├── login.html
│   │       ├── notice_form.html
│   │       ├── notice_detail.html
│   │       ├── confirm_delete.html
│   │       ├── add_user.html
│   │       └── user_list.html
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── forms.py
│   ├── models.py
│   ├── signals.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
│
├── media/
├── db.sqlite3
├── manage.py
├── requirements.txt
└── README.md`
},

{
  id: 'interactive-portfolio',
  title: 'Personal Developer Portfolio',
  category: 'Web Development & UI Design',
  year: '2026',
  status: 'Ready to Deploy',
  featured: true,
  palette: ['#e5b869', '#d48c59', '#181410'],

  shortDesc:
    'A modern, responsive personal portfolio built with HTML, CSS, and Vanilla JavaScript to showcase my skills, projects, education, and development journey.',

  fullDesc:
    'Developed using HTML5, CSS3, and Vanilla JavaScript without frontend frameworks. Features an interactive user interface, animated Canvas particle background, 3D portrait effects, dark/light theme switching, keyboard command palette, GitHub API integration, dedicated contact and resume pages, and responsive layouts.',

  tech: [
    'HTML5',
    'CSS3',
    'Vanilla JavaScript',
    'Canvas 2D',
    'Git',
    'GitHub'
  ],

  folderPath: 'My-PortfolioSite',

  folderUrl:
    'https://github.com/Gaurav-Wararkar2025/My-PortfolioSite',

  repoUrl:
    'https://github.com/Gaurav-Wararkar2025/My-PortfolioSite',

  demoUrl:
    'https://gaurav-wararkar2025.github.io/My-PortfolioSite/',

  highlights: [
    'Modern responsive portfolio with dedicated Home, Contact, and Resume pages',
    'Interactive Canvas particle background and animated 3D portrait effects',
    'Dark and light theme switching with keyboard shortcut command palette (Ctrl + K)',
    'GitHub REST API integration to display public repository information',
    'Dynamic skills, projects, timeline, services, and profile sections',
    'Dedicated contact page with interactive user interface',
    'Resume page with print and Save as PDF functionality'
  ],

  tree: `My-PortfolioSite/
├── index.html
├── contact.html
├── resume.html
├── README.md
├── assets/
│   └── mypic.jpg
├── css/
│   ├── styles.css
│   ├── sections.css
│   └── animations.css
└── js/
    ├── config.js
    ├── effects.js
    ├── github.js
    └── main.js`
},


  ],





  timeline: [
    {
      date: '2026 — Present',
      title: 'Personal Portfolio & Open-Source Archive',
      org: 'GitHub · Independent Engineering',
      desc: 'Building and documenting full web applications, algorithm visualizers, and reusable UI experiments with structured repository folders and live demos.'
    },
    {
      date: '2025 — 2026',
      title: 'Software Design Methodology Lab Projects',
      org: 'University Coursework',
      desc: 'Designed modular software solutions, UML documentation, architecture patterns, and responsive web prototypes emphasizing maintainability and clean code.'
    },
    {
      date: '2024 — 2025',
      title: 'Frontend Engineering & JavaScript Deep Dive',
      org: 'Self-Directed Learning & Hackathons',
      desc: 'Mastered semantic HTML5, modern CSS Grid/Flex/Animations, ES6+ JavaScript, Canvas 2D graphics, asynchronous REST APIs, and Git workflows.'
    },
    {
      date: '2023 — 2024',
      title: 'Computer Science Foundations',
      org: 'B.Tech / Undergraduate Program',
      desc: 'Built core grounding in programming logic, data structures, object-oriented design, databases, and collaborative software development.'
    }
  ],

  services: [
    {
      num: '01',
      title: 'Responsive Web Engineering',
      desc: 'Clean, mobile-first websites crafted with semantic HTML5 and scalable CSS token systems that look razor-sharp across phones, tablets, and wide displays.'
    },
    {
      num: '02',
      title: 'Interactive UI & Motion Craft',
      desc: 'Custom micro-interactions, Canvas 2D graphics, 3D tilt cards, command palettes, and smooth scroll choreography without heavy third-party libraries.'
    },
    {
      num: '03',
      title: 'GitHub-Ready Codebases',
      desc: 'Modular folder architecture, readable documentation, Git version control hygiene, and fast static deployments ready for teams to extend.'
    }
  ],

  testimonials: [
    {
      text: 'Consistently turns rough lab concepts into polished, fast, and remarkably intuitive interfaces — with clean GitHub folders that make code reviews effortless.',
      author: 'Project Teammate',
      role: 'Academic Software Team'
    },
    {
      text: 'Strong eye for visual hierarchy and smooth interaction details. Every project works reliably across screens without bloating the page with unnecessary libraries.',
      author: 'Faculty Mentor',
      role: 'Software Engineering Lab'
    },
    {
      text: 'Thoughtful communicator and dependable builder. Ships clean, well-structured commits and always cares about the final user experience.',
      author: 'Hackathon Collaborator',
      role: 'Full-Stack Developer'
    }
  ],

  faqs: [
    {
      q: 'Are you available for internships, freelance projects, or collaborations?',
      a: 'Yes! I am open to software engineering internships, frontend/web collaborations, and interesting open-source projects. Feel free to send a note using the form above.'
    },
    {
      q: 'Where can I inspect the source code and folder structure of your projects?',
      a: 'Every project card on the portfolio page links directly to its exact GitHub folder URL (using /tree/main/... paths). You can also enter your GitHub username in the live sync panel to browse public repositories directly.'
    },
    {
      q: 'What technologies was this portfolio built with?',
      a: 'Strictly pure HTML5, CSS3, and Vanilla JavaScript (ES6+) — zero frameworks, zero CSS libraries, and zero build tools. That keeps it lightning-fast, portable, and easy to customize.'
    },
    {
      q: 'How quickly do you respond to messages?',
      a: 'I typically reply within 24 hours. For urgent opportunities, feel free to copy my email address directly from the contact card.'
    }
  ]
};
