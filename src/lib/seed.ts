import type { SiteContent } from './schema';
// Verified source content: updated CV and HongBunpheng/Portfolio. See docs/CONTENT_SOURCES.md.
export const seedContent: SiteContent = {
  "settings": {
    "name": "Hong Bunpheng",
    "wordmark": "BUNPHENG",
    "email": "hongbunpheng89@gmail.com",
    "availability": "Based in Phnom Penh, Cambodia",
    "description": "I connect business needs with technology, turning client challenges into practical digital solutions.",
    "seoTitle": "Hong Bunpheng — Business, design & digital possibility",
    "seoDescription": "Business Analyst at Codingate Technology. Explore Hong Bunpheng’s work in business analysis, solution consulting, project coordination and full-stack development.",
    "accent": "#dfd6ae",
    "palette": {
      "lightBackground": "#f6f4ea",
      "lightText": "#274245",
      "darkBackground": "#1b3032",
      "darkText": "#f1edda",
      "olive": "#274245"
    },
    "portrait": "",
    "portraitAlt": "Hong Bunpheng, Business Analyst",
    "radius": "soft",
    "font": "sans",
    "theme": "light",
    "spacing": "comfortable",
    "buttonStyle": "pill",
    "cv": "/documents/hong-bunpheng-cv.pdf",
    "socials": [
      {
        "label": "Instagram",
        "url": "https://www.instagram.com/_zacc______/"
      },
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/hong-bunpheng-851557280"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/HongBunpheng"
      },
      {
        "label": "+855 86 962 566",
        "url": "tel:+85586962566"
      }
    ],
    "navigation": [
      {
        "label": "Work",
        "url": "/#work"
      },
      {
        "label": "Expertise",
        "url": "/#expertise"
      },
      {
        "label": "About",
        "url": "/#about"
      },
      {
        "label": "Experience",
        "url": "/#experience"
      }
    ],
    "footer": "Thoughtfully built. Always evolving.",
    "copy": {
      "heroHello": "A little understanding. A world of possibility.",
      "heroContact": "Start a conversation",
      "heroEyebrow": "BUSINESS ANALYST · SOLUTION THINKER",
      "heroCta": "Explore my work",
      "heroLabel": "BUSINESS / DESIGN / TECHNOLOGY",
      "scrollLabel": "SCROLL TO DISCOVER",
      "talk": "Let’s connect",
      "aboutArt": "Curiosity is where good work begins.",
      "aboutPhilosophy": "I enjoy understanding client challenges, learning continuously and helping people move from an idea to a practical solution.",
      "aboutCta": "Start a conversation",
      "contactEyebrow": "A GOOD CONVERSATION IS A GOOD START",
      "contactName": "Your name",
      "contactEmail": "Email address",
      "contactMessage": "What do you have in mind?",
      "contactSubmit": "Send message",
      "expandExpertise": "What this involves",
      "collapseExpertise": "Close details",
      "heroRole": "Business Analyst",
      "heroNote": "A technical foundation. A business perspective. A human approach.",
      "educationTitle": "Built on a technical foundation.",
      "location": "Phnom Penh, Cambodia",
      "contactPhone": "(+855) 86 962 566"
    }
  },
  "sections": [
    {
      "id": "hero",
      "kind": "hero",
      "title": "Business clarity. Digital possibility.",
      "subtitle": "I’m Hong Bunpheng. A Business Analyst with a software engineering foundation, connecting business challenges with thoughtful digital solutions.",
      "hidden": false,
      "layout": "editorial",
      "background": "olive",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "work",
      "kind": "work",
      "title": "From understanding to making.",
      "subtitle": "Selected work across real client engagements, academic products and the connections between them.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "expertise",
      "kind": "expertise",
      "title": "One perspective. Many ways to contribute.",
      "subtitle": "Business understanding, thoughtful experiences and technical fluency, brought together with care.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "approach",
      "kind": "approach",
      "title": "Good questions. Clear direction.",
      "subtitle": "A considered approach to understanding a challenge and helping the right solution take shape.",
      "hidden": false,
      "layout": "editorial",
      "background": "olive",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "about",
      "kind": "about",
      "title": "A builder’s mind. A people-first perspective.",
      "subtitle": "I’m a software engineering graduate and Business Analyst based in Phnom Penh. My path through development, project coordination and pre-sales consulting gives me a practical view of how digital products come together.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "experience",
      "kind": "experience",
      "title": "An evolving practice.",
      "subtitle": "From writing features to coordinating delivery and understanding the business behind the brief.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "skills",
      "kind": "skills",
      "title": "The toolkit behind the thinking.",
      "subtitle": "Technical fluency, practical business skills and a collaborative mindset.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "education",
      "kind": "custom",
      "title": "Built on a technical foundation.",
      "subtitle": "Learning that continues beyond the classroom.",
      "hidden": false,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "insights",
      "kind": "insights",
      "title": "Notes from the process.",
      "subtitle": "A future home for ideas and learning notes.",
      "hidden": true,
      "layout": "editorial",
      "background": "default",
      "spacing": "normal",
      "blocks": []
    },
    {
      "id": "contact",
      "kind": "contact",
      "title": "Let’s turn a good conversation into something meaningful.",
      "subtitle": "Have a business challenge, a digital project, or an idea worth exploring? I’d love to hear about it.",
      "hidden": false,
      "layout": "editorial",
      "background": "yellow",
      "spacing": "normal",
      "blocks": []
    }
  ],
  "expertise": [
    {
      "id": "ba",
      "title": "Business Analysis",
      "lead": "Understand what really matters.",
      "summary": "Explore business processes, identify pain points and translate client needs into clear functional requirements.",
      "items": [
        "Requirements analysis",
        "Business process discovery",
        "Functional specifications",
        "Client workshops",
        "Scope definition"
      ]
    },
    {
      "id": "design",
      "title": "UX/UI Design",
      "lead": "Think through the experience.",
      "summary": "A design-aware approach informed by mobile and web development, wireframing and work with Figma.",
      "items": [
        "Figma",
        "Wireframes",
        "Design systems",
        "Web and mobile interfaces",
        "Product thinking"
      ]
    },
    {
      "id": "solution",
      "title": "Solution Consulting",
      "lead": "Connect needs with possibilities.",
      "summary": "Pre-sales research, solution exploration, cost estimation and proposals grounded in business context.",
      "items": [
        "Pre-sales research",
        "Solution consulting",
        "ERP requirements",
        "Proposal development",
        "Business–technical alignment"
      ]
    },
    {
      "id": "delivery",
      "title": "Project Coordination",
      "lead": "Keep people and priorities aligned.",
      "summary": "Coordinate planning, development activities, task assignments and client–team communication.",
      "items": [
        "Project planning",
        "Task coordination",
        "Deliverable follow-up",
        "Stakeholder communication",
        "Team collaboration"
      ]
    }
  ],
  "process": [
    {
      "id": "understand",
      "title": "Understand",
      "purpose": "Start with the business.",
      "body": "Listen to the people closest to the challenge. Explore their goals, processes and pain points before proposing a solution.",
      "deliverable": "Shared context and a clearer problem"
    },
    {
      "id": "define",
      "title": "Define",
      "purpose": "Make the scope understandable.",
      "body": "Translate business needs into functional requirements, define the scope and establish a common language with the technical team.",
      "deliverable": "Requirements and functional specifications"
    },
    {
      "id": "shape",
      "title": "Shape",
      "purpose": "Explore a practical direction.",
      "body": "Research possible solutions and connect business priorities with technical considerations, estimates and a considered proposal.",
      "deliverable": "Solution direction and proposal"
    },
    {
      "id": "coordinate",
      "title": "Coordinate",
      "purpose": "Bring people along.",
      "body": "Help align development activities, responsibilities and deliverables while maintaining communication between the client and team.",
      "deliverable": "Coordinated tasks and shared progress"
    },
    {
      "id": "learn",
      "title": "Learn",
      "purpose": "Keep the practice moving.",
      "body": "Reflect on the work, deepen technical and business understanding, and bring that learning into the next challenge.",
      "deliverable": "A more informed next step"
    }
  ],
  "experiences": [
    {
      "id": "codingate-ba",
      "title": "Business Analyst",
      "company": "Codingate Technology",
      "period": "Sep 2026 — Present",
      "body": "Analyze requirements for ERP systems and customized mobile, web and website solutions. Work with clients to understand processes and pain points. Conduct pre-sales research, solution consulting, scope definition, cost estimation and proposal development. Translate requirements into functional specifications and collaborate with technical teams."
    },
    {
      "id": "codingate-pc",
      "title": "Project Coordinator",
      "company": "Codingate Technology",
      "period": "Jan — Sep 2026",
      "body": "Coordinated planning, development activities, task assignments and deliverables. Facilitated communication between clients and technical teams. Project engagements: Toyota Cambodia mobile application (Jan–May) and Hang Meas Play digital streaming platform (May–Sep)."
    },
    {
      "id": "codingate-intern",
      "title": "Full-stack Developer Intern",
      "company": "Codingate Technology",
      "period": "Jan 2026",
      "body": "Developed frontend and backend features for Toyota Cambodia’s service-booking module and CMS platform."
    },
    {
      "id": "smis-intern",
      "title": "Mobile Frontend Developer Intern",
      "company": "SMIS — EFI, ITC",
      "period": "Jul — Oct 2025",
      "body": "Developed mobile application features with Flutter and integrated Laravel APIs to support a centralized, paperless academic management process."
    }
  ],
  "education": [
    {
      "id": "itc",
      "title": "Bachelor of Engineering",
      "institution": "Institute of Technology of Cambodia",
      "period": "2021 — 2026",
      "description": "Information Technology and Communication"
    },
    {
      "id": "highschool",
      "title": "High School Diploma",
      "institution": "Chea Sim Samaki High School",
      "period": "2017 — 2021",
      "description": "Secondary education"
    }
  ],
  "skills": [
    {
      "id": "s0",
      "group": "Business & consulting",
      "name": "Requirements analysis"
    },
    {
      "id": "s1",
      "group": "Business & consulting",
      "name": "Scope & functional specifications"
    },
    {
      "id": "s2",
      "group": "Business & consulting",
      "name": "Pre-sales & proposals"
    },
    {
      "id": "s3",
      "group": "Business & consulting",
      "name": "Cost estimation"
    },
    {
      "id": "s4",
      "group": "Design & development",
      "name": "Figma & wireframing"
    },
    {
      "id": "s5",
      "group": "Design & development",
      "name": "Flutter"
    },
    {
      "id": "s6",
      "group": "Design & development",
      "name": "Vue.js & Laravel"
    },
    {
      "id": "s7",
      "group": "Design & development",
      "name": "REST API integration"
    },
    {
      "id": "s8",
      "group": "People & delivery",
      "name": "Project coordination"
    },
    {
      "id": "s9",
      "group": "People & delivery",
      "name": "Presentation & communication"
    },
    {
      "id": "s10",
      "group": "People & delivery",
      "name": "Problem-solving"
    },
    {
      "id": "s11",
      "group": "People & delivery",
      "name": "Time & team management"
    },
    {
      "id": "s12",
      "group": "Languages",
      "name": "Khmer · Native"
    },
    {
      "id": "s13",
      "group": "Languages",
      "name": "English · Proficient"
    }
  ],
  "projects": [
    {
      "id": "toyota-cambodia",
      "slug": "toyota-cambodia",
      "title": "Toyota Cambodia",
      "description": "From service-booking development to coordinating a connected mobile experience.",
      "category": "Project Management",
      "industry": "Automotive · Codingate",
      "year": "2026",
      "roles": [
        "Project Coordination",
        "Full-stack Development"
      ],
      "tools": [
        "Service booking",
        "CMS",
        "Client communication"
      ],
      "color": "#efece6",
      "cover": "",
      "alt": "Toyota Cambodia — editorial project overview",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-context",
          "type": "text",
          "title": "The context",
          "body": "A mobile application engagement for Toyota Cambodia, completed through Codingate Technology. My updated CV records work on the service-booking module and CMS, followed by project coordination from January to May 2026."
        },
        {
          "id": "my-contribution",
          "type": "text",
          "title": "My contribution",
          "body": "As a Full-stack Developer Intern in January, I developed frontend and backend features for the service-booking module and CMS platform. As a Project Coordinator, I helped plan development activities, coordinate task assignments and track deliverables."
        },
        {
          "id": "connecting-people-and-delivery",
          "type": "text",
          "title": "Connecting people and delivery",
          "body": "I facilitated communication between the client and technical team to keep business requirements and project objectives aligned."
        },
        {
          "id": "a-considered-presentation",
          "type": "text",
          "title": "A considered presentation",
          "body": "This overview describes my documented responsibilities. Internal screens, client documents and implementation details are not included. The editorial cover is a visual summary, not a screenshot of the client application."
        }
      ],
      "links": [],
      "featured": true,
      "confidential": false,
      "example": false
    },
    {
      "id": "triptrek",
      "slug": "triptrek",
      "title": "TripTrek",
      "description": "A travel-planning experience spanning discovery, journals, budgets, web and mobile.",
      "category": "Development",
      "industry": "Travel · Academic project",
      "year": "2025",
      "roles": [
        "Full-stack Development",
        "Mobile Development"
      ],
      "tools": [
        "Vue.js",
        "Laravel",
        "Flutter",
        "REST APIs"
      ],
      "color": "#dce6d5",
      "cover": "/images/projects/triptrek-web/tw1.png",
      "alt": "TripTrek — original project screenshot",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-idea",
          "type": "text",
          "title": "The idea",
          "body": "TripTrek is an academic travel-planning platform built between March and June 2025. The web and mobile experiences bring together destination discovery, travel journals and budget features. The original mobile screens also show place details and ratings, while the web experience includes a game page."
        },
        {
          "id": "my-contribution",
          "type": "text",
          "title": "My contribution",
          "body": "As a Full-stack Web & App Developer, I developed the platform using Vue.js and Laravel, including REST APIs, authentication, dashboards and core travel-planning features. The mobile application is included in my original portfolio with a Flutter repository."
        },
        {
          "id": "a-journey-across-screens",
          "type": "workflow",
          "title": "A journey across screens",
          "body": "Explore destinations → Plan a trip → Capture a journal → Track a budget"
        },
        {
          "id": "the-original-web-experience",
          "type": "image",
          "title": "The original web experience",
          "body": "",
          "image": "/images/projects/triptrek-web/tw1.png",
          "alt": "TripTrek homepage showing waterfall, Angkor temple and sea imagery"
        },
        {
          "id": "web-product-gallery",
          "type": "gallery",
          "title": "Web product gallery",
          "body": "/images/projects/triptrek-web/tw6.png\n/images/projects/triptrek-web/tw7.png\n/images/projects/triptrek-web/tw8.png",
          "alt": "Original TripTrek web application screens"
        },
        {
          "id": "the-mobile-companion",
          "type": "gallery",
          "title": "The mobile companion",
          "body": "/images/projects/triptrek-mobile/1tm.png\n/images/projects/triptrek-mobile/4tm.png\n/images/projects/triptrek-mobile/7tm.png\n/images/projects/triptrek-mobile/8tm.png",
          "alt": "Original TripTrek mobile screens"
        },
        {
          "id": "what-this-work-represents",
          "type": "text",
          "title": "What this work represents",
          "body": "A practical foundation in connecting frontend experiences with backend APIs. The screenshots and repositories are from my original portfolio; no adoption figures or commercial outcomes are claimed."
        }
      ],
      "links": [
        {
          "label": "Web frontend",
          "url": "https://github.com/HongBunpheng/IP-II-project"
        },
        {
          "label": "Laravel backend",
          "url": "https://github.com/HongBunpheng/IP-II-project-Backend"
        },
        {
          "label": "Mobile application",
          "url": "https://github.com/HongBunpheng/Trip-Trek-mobile-"
        }
      ],
      "featured": true,
      "confidential": false,
      "example": false
    },
    {
      "id": "hang-meas-play",
      "slug": "hang-meas-play",
      "title": "Hang Meas Play",
      "description": "Coordinating people, priorities and delivery for a digital streaming platform.",
      "category": "Project Management",
      "industry": "Media & entertainment · Codingate",
      "year": "2026",
      "roles": [
        "Project Coordination"
      ],
      "tools": [
        "Project planning",
        "Task coordination",
        "Stakeholder communication"
      ],
      "color": "#d8dfd7",
      "cover": "",
      "alt": "Hang Meas Play — editorial project overview",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-context",
          "type": "text",
          "title": "The context",
          "body": "Hang Meas Play is a digital streaming platform engagement listed in my updated CV. I worked on the project as a Project Coordinator at Codingate Technology from May to September 2026."
        },
        {
          "id": "my-contribution",
          "type": "text",
          "title": "My contribution",
          "body": "I coordinated project planning, development activities, task assignments and deliverables. My role connected day-to-day follow-up with client communication, helping the technical team stay aligned with business requirements and project objectives."
        },
        {
          "id": "a-focus-on-alignment",
          "type": "workflow",
          "title": "A focus on alignment",
          "body": "Understand objectives → Coordinate activities → Follow up on deliverables → Communicate progress"
        },
        {
          "id": "scope-of-this-overview",
          "type": "text",
          "title": "Scope of this overview",
          "body": "This page documents my role and responsibilities. No internal product screens, private project materials, delivery metrics or unverified outcomes are published. The cover is an editorial visualization of the engagement."
        }
      ],
      "links": [],
      "featured": true,
      "confidential": false,
      "example": false
    },
    {
      "id": "smis-academic-management",
      "slug": "smis-academic-management",
      "title": "SMIS — EFI, ITC",
      "description": "A mobile frontend supporting a centralized, paperless academic management process.",
      "category": "Development",
      "industry": "Education · Internship",
      "year": "2025",
      "roles": [
        "Mobile Frontend Development"
      ],
      "tools": [
        "Flutter",
        "Laravel APIs",
        "API integration"
      ],
      "color": "#dceaf0",
      "cover": "/images/projects/efi/timetables.jpg",
      "alt": "EFI mobile app showing the timetables screen",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-context",
          "type": "text",
          "title": "The context",
          "body": "From July to October 2025, I worked as a Mobile Frontend Developer Intern on SMIS — EFI, ITC, an academic management system."
        },
        {
          "id": "my-contribution",
          "type": "text",
          "title": "My contribution",
          "body": "I developed mobile application features using Flutter and integrated Laravel APIs to support a centralized and paperless academic management process."
        },
        {
          "id": "connecting-the-mobile-experience",
          "type": "text",
          "title": "Connecting the mobile experience",
          "body": "The role connected a Flutter frontend to an existing API layer. My contribution focused on mobile application features and integration rather than ownership of the entire academic management platform."
        },
        {
          "id": "scheduling-screens",
          "type": "gallery",
          "title": "Scheduling on mobile",
          "body": "/images/projects/efi/timetables.jpg\n/images/projects/efi/schedule.jpg\n/images/projects/efi/add-timetable.jpg\n/images/projects/efi/add-timeslot.jpg",
          "alt": "EFI mobile scheduling screen"
        },
        {
          "id": "program-screens",
          "type": "gallery",
          "title": "Programs and generations",
          "body": "/images/projects/efi/assign-programs.jpg\n/images/projects/efi/add-generation.jpg",
          "alt": "EFI mobile program administration screen"
        },
        {
          "id": "dashboard-screens",
          "type": "gallery",
          "title": "Welcome and dashboard",
          "body": "/images/projects/efi/welcome.jpg\n/images/projects/efi/dashboard.jpg",
          "alt": "EFI mobile app screen"
        }
      ],
      "links": [],
      "featured": true,
      "confidential": false,
      "example": false
    },
    {
      "id": "erp-solution-consulting",
      "slug": "erp-solution-consulting",
      "title": "ERP & solution consulting",
      "description": "Understanding business processes and shaping practical digital transformation proposals.",
      "category": "Business Analysis",
      "industry": "Enterprise systems · Codingate",
      "year": "2026–present",
      "roles": [
        "Business Analysis",
        "Pre-sales Consulting"
      ],
      "tools": [
        "Requirements analysis",
        "Functional specifications",
        "Scope definition",
        "Cost estimation"
      ],
      "color": "#e1e5d9",
      "cover": "",
      "alt": "ERP & solution consulting — editorial project overview",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-practice",
          "type": "text",
          "title": "The practice",
          "body": "As a Business Analyst at Codingate Technology since September 2026, I work on requirements for ERP systems and customized solutions, including mobile applications, websites and web applications."
        },
        {
          "id": "understanding-before-proposing",
          "type": "text",
          "title": "Understanding before proposing",
          "body": "I work closely with clients to understand business processes, identify pain points and propose digital transformation solutions."
        },
        {
          "id": "from-research-to-a-shared-scope",
          "type": "text",
          "title": "From research to a shared scope",
          "body": "My responsibilities include pre-sales research, solution consulting, scope definition, cost estimation and proposal development."
        },
        {
          "id": "business-and-technical-alignment",
          "type": "text",
          "title": "Business and technical alignment",
          "body": "I translate business requirements into functional specifications and collaborate with technical teams. The work spans ERP and custom digital solutions, connecting client discussions, scope definition, estimates and proposals with technical delivery."
        }
      ],
      "links": [],
      "featured": false,
      "confidential": false,
      "example": false
    },
    {
      "id": "jai-adventure",
      "slug": "jai-adventure",
      "title": "Jai Adventure",
      "description": "Exploring 2D game development through Java and object-oriented programming.",
      "category": "Development",
      "industry": "Game development · Learning project",
      "year": "Portfolio archive",
      "roles": [
        "Development"
      ],
      "tools": [
        "Java",
        "Object-oriented programming"
      ],
      "color": "#e1e8d5",
      "cover": "/images/projects/jai-adventure-game/jai1.png",
      "alt": "Jai Adventure — original project screenshot",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-project",
          "type": "text",
          "title": "The project",
          "body": "A 2D adventure game built with Java and object-oriented programming, carried forward from my original portfolio."
        },
        {
          "id": "original-game-screens",
          "type": "gallery",
          "title": "Original game screens",
          "body": "/images/projects/jai-adventure-game/jai1.png\n/images/projects/jai-adventure-game/jai2.png\n/images/projects/jai-adventure-game/jai3.png\n/images/projects/jai-adventure-game/jai4.png",
          "alt": "Original Jai Adventure game screenshots"
        }
      ],
      "links": [
        {
          "label": "View repository",
          "url": "https://github.com/HongBunpheng/Jai-Advanture"
        }
      ],
      "featured": false,
      "confidential": false,
      "example": false
    },
    {
      "id": "product-crud-mobile",
      "slug": "product-crud-mobile",
      "title": "Product management, on mobile",
      "description": "A Flutter application for creating, browsing, updating and deleting products.",
      "category": "Development",
      "industry": "Mobile · Learning project",
      "year": "Portfolio archive",
      "roles": [
        "Mobile Development"
      ],
      "tools": [
        "Flutter",
        "CRUD"
      ],
      "color": "#e4e8e6",
      "cover": "/images/projects/product-crud-mobile/1pcm.png",
      "alt": "Product management, on mobile — original project screenshot",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-project",
          "type": "text",
          "title": "The project",
          "body": "A product CRUD mobile application from my original portfolio. It includes product creation, editing, sorting, pull-to-refresh and delete confirmation screens."
        },
        {
          "id": "original-mobile-screens",
          "type": "gallery",
          "title": "Original mobile screens",
          "body": "/images/projects/product-crud-mobile/1pcm.png\n/images/projects/product-crud-mobile/2pcm.png\n/images/projects/product-crud-mobile/3pcm.png\n/images/projects/product-crud-mobile/4pcm.png\n/images/projects/product-crud-mobile/5pcm.png\n/images/projects/product-crud-mobile/6pcm.png",
          "alt": "Original Flutter product management screens"
        }
      ],
      "links": [
        {
          "label": "View repository",
          "url": "https://github.com/HongBunpheng/Flutter-Product-CRUD"
        }
      ],
      "featured": false,
      "confidential": false,
      "example": false
    },
    {
      "id": "skincare-store",
      "slug": "skincare-store",
      "title": "A storefront for clothing",
      "description": "An early e-commerce interface exploring layout, presentation and frontend fundamentals.",
      "category": "Development",
      "industry": "E-commerce · Learning project",
      "year": "Portfolio archive",
      "roles": [
        "Frontend Development"
      ],
      "tools": [
        "HTML",
        "CSS"
      ],
      "color": "#eaddd5",
      "cover": "/images/projects/e-commerce-web/1ecw.png",
      "alt": "A storefront for clothing — original project screenshot",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-project",
          "type": "text",
          "title": "The project",
          "body": "An online clothing store interface built with HTML and CSS, documented in my original portfolio."
        },
        {
          "id": "original-storefront-screens",
          "type": "gallery",
          "title": "Original storefront screens",
          "body": "/images/projects/e-commerce-web/1ecw.png\n/images/projects/e-commerce-web/2ecw.png",
          "alt": "Original clothing storefront interface"
        }
      ],
      "links": [
        {
          "label": "View repository",
          "url": "https://github.com/HongBunpheng/E-commerce"
        }
      ],
      "featured": false,
      "confidential": false,
      "example": false
    },
    {
      "id": "the-text-board",
      "slug": "the-text-board",
      "title": "The Text-Board",
      "description": "An auto-scrolling text experiment inspired by an LED display.",
      "category": "Development",
      "industry": "Creative coding · Learning project",
      "year": "Portfolio archive",
      "roles": [
        "Development"
      ],
      "tools": [
        "Creative coding",
        "Scrolling text"
      ],
      "color": "#dce2d6",
      "cover": "/images/projects/text-board-cover.jpg",
      "alt": "The Text-Board interface with a scrolling LED text display",
      "position": 50,
      "visual": "dashboard",
      "blocks": [
        {
          "id": "the-project",
          "type": "text",
          "title": "The project",
          "body": "A scrolling text-board project from my original portfolio, accompanied by its original demonstration video."
        },
        {
          "id": "watch-the-original-demo",
          "type": "video",
          "title": "Watch the original demo",
          "body": "",
          "image": "/images/projects/text-board.mp4",
          "alt": "Original Text-Board demonstration"
        }
      ],
      "links": [
        {
          "label": "View repository",
          "url": "https://github.com/HongBunpheng/The-Text-Board"
        }
      ],
      "featured": false,
      "confidential": false,
      "example": false
    }
  ],
  "articles": []
};
