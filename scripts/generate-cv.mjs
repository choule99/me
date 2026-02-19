import { writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

// ── Variant Definitions ──

const variants = [
  {
    id: "FullStack",
    name: "Claude Houle",
    title: "Senior Full-Stack Developer",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",

    location: "Montreal, QC",
    phone: "450.723.3075",
    summary: "Senior hands-on software engineer with deep experience delivering production-ready software across the full stack — from Spring Boot backends and Angular frontends to native iOS and Android clients. Strong focus on stability, testing, and pragmatic architecture in both enterprise and product environments.",
    accomplishments: [
      "Led a production iOS app serving 200,000+ DAU with 99.999% crash-free rate across a 450K-line Swift codebase",
      "Architected full-stack solutions at Spiria: CAE's pilot training platform (Spring/Angular/iOS) and Acosta's retail analytics platform (Node.js/BackboneJS)",
      "Led end-to-end development of a visionOS-native app — 1st Connected Worker Solution on the visionOS App Store, securing an Apple Vision Pro Dev Kit",
      "Integrated CI/CD pipeline improving build speeds by 50% and increasing deployments from 1/week to 4/day through full App Store automation",
      "Doubled test coverage (30% → 60%) over four years through disciplined, incremental growth alongside codebase modernization",
    ],
    skills: [
      { section: "Technical Expertise" },
      { label: "Languages", items: ["Java", "Swift", "Kotlin", "TypeScript", "SQL", "Python"] },
      { label: "Backend", items: ["Spring Boot", "Hibernate", "Node.js", "PostgreSQL", "MySQL"] },
      { label: "Frontend", items: ["Angular", "React", "SwiftUI", "UIKit"] },
      { label: "Platforms", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Mobile", items: ["iOS SDK", "Android SDK", "Kotlin Multiplatform", "Combine"] },
      { label: "Architecture", items: ["REST API Design", "MVVM", "SOLID", "Microservices", "Clean Architecture"] },
      { section: "DevOps & Tools" },
      { label: "CI/CD", items: ["GitHub Actions", "Fastlane", "Jenkins", "Docker", "Kubernetes"] },
      { label: "Testing", items: ["JUnit", "Mockito", "XCTest", "Swift Testing", "Jest"] },
      { label: "Gen AI", items: ["Claude integration (code & test acceleration)"] },
      { section: "Leadership & Methodologies" },
      { label: "Methods", items: ["Agile (Scrum/Kanban)", "TDD", "Continuous Integration"] },
      { label: "Spoken", items: ["French and English (fully bilingual)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Senior iOS Developer",
        dates: "2026 — Present",
        description: "Senior iOS developer at North America's largest cooperative financial group. Building and evolving mobile solutions using Swift and Kotlin Multiplatform.",
        bullets: [
          "iOS Development: Building features with Swift and Kotlin Multiplatform (KMP) for cross-platform shared logic",
          "Architecture & Conception: Contributing to iOS architecture design, technical analysis, and application conception",
          "Quality & Documentation: Driving testing strategy and maintaining technical documentation",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead Developer, iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Senior developer on a connected worker platform serving 200,000+ DAU. Drove full-stack evolution across mobile clients and backend integrations while ensuring 99.999% stability.",
        bullets: [
          "Operational Excellence: Major refactoring of 450K-line codebase — raised stability to 99.999% crash-free and doubled test coverage (30% to 60%)",
          "CI/CD Performance: Migrated pipeline to MacStadium, accelerating builds by 50% and enabling 4 daily releases (up from 1/week)",
          "Technical Mentorship: Provided technical mentorship and code reviews for a growing distributed team of 20 developers across time zones — operational within 3 months",
          "AI Integration: Optimized workflows through adoption of generative AI tools (Claude, Warp), reducing development time by 10%",
        ],
      },
      {
        company: "Appcom",
        title: "Lead Mobile Developer",
        dates: "2019 — 2021",
        description: "Led technical delivery of mobile solutions for major clients in healthcare, media, and retail. Managed full development cycles for brands like Metro, Super C, and Le Devoir.",
        bullets: [
          "Technical Standardization: Designed shared iOS framework for 15+ client projects — reduced code duplication and development effort by 50%",
          "Major Deliveries: Technical leadership for flagship applications (Metro & Moi, Biodome de Montreal, AbbVie) from design to deployment",
          "Automation: Implemented CI/CD pipelines (MacStadium) for the entire client portfolio, industrializing release processes",
          "Mentorship: Coached junior developers and led knowledge-sharing sessions to raise overall technical proficiency",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Senior Software Developer",
        dates: "2013 — 2019",
        description: "Senior developer for custom software engagements spanning backend, frontend, and mobile. Led technical discovery, architecture design, and delivery for enterprise clients.",
        bullets: [
          "CAE PreStudy: Designed end-to-end architecture spanning Spring backend, Angular frontend, and native iOS for aviation pilot training",
          "Acosta SLTouch: Built hybrid mobile app and framework for retail analytics using BackboneJS/MarionetteJS and Node.js",
          "Skillable: Delivered Progressive Web App for micro-learning using Angular and TypeScript",
          "Solution Architecture: Translated business requirements into API contracts, data models, and integration strategies",
        ],
      },
      {
        company: "8D Technologies",
        title: "Back-End Java Developer → iOS Developer",
        dates: "2009 — 2013",
        description: "Pioneer in urban mobility software (Bixi) within a team combining hardware and software. Built backend systems and mobile clients for city-wide deployments.",
        bullets: [
          "Full-Stack Transition: Started on backend Java team for Solstice bike-sharing suite; transitioned to iOS bringing backend expertise",
          "International Deployment: Developed Spotcycle and Solstice apps, deployed successfully in London and New York City",
          "AR Innovation: Pioneered first-ever Augmented Reality bike-sharing finder combining live camera feed with Core Location data",
        ],
      },
      {
        company: "Accovia",
        title: "Senior Back-End Java Developer",
        dates: "2007 — 2009",
        bullets: [
          "Platform Recovery: Architecture Team member on Ibiza Project — rebuilt travel platform with Java/Spring/Hibernate after critical client recovery",
        ],
      },
      {
        company: "Compuware Montreal",
        title: "Java Consultant (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Mainframe Migration: Migrated legacy systems to Java services on Libra project; globally distributed team (NY, Budapest, Tokyo)",
        ],
      },
      {
        company: "Mediagrif",
        title: "Java Developer",
        dates: "2003 — 2005",
        bullets: [
          "Infrastructure Services: Built core services and reusable components on Software Infrastructure team for e-commerce products",
        ],
      },
    ],
  },
  {
    id: "iOS",
    name: "Claude Houle",
    title: "Senior iOS Developer",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",

    location: "Montreal, QC",
    phone: "450.723.3075",
    summary: "Senior hands-on iOS engineer with deep experience building reliable, scalable mobile products on Apple platforms. Passionate about code quality, CI/CD automation, and emerging technologies like visionOS, with a strong focus on stability, testing, and pragmatic architecture.",
    accomplishments: [
      "Stabilized a 450,000-line Swift codebase (200,000 DAU): Achieved 99.999% crash-free session rate and accelerated release cadence from 1/week to 4/day.",
      "Built and shipped a visionOS-native app selected by Apple for a Vision Pro Dev Kit; launched as the 1st Connected Worker Solution on the visionOS App Store.",
      "Automated App Store deployments end-to-end: Increased release cadence from 1/week to 4/day and accelerated CI build times by 50%.",
      "Provided technical mentorship and code reviews for 20 developers onboarded internationally — team operational within 3 months.",
      "Designed a shared iOS component library, standardizing practices and accelerating delivery across 15+ client projects.",
    ],
    skills: [
      { section: "iOS & Apple Expertise" },
      { label: "Languages", items: ["Swift (expert)", "SwiftUI", "Objective-C (legacy)"] },
      { label: "Platforms", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Frameworks", items: ["Combine", "Kotlin Multiplatform", "ARKit", "Core Data", "Core Location", "MapKit", "AVFoundation"] },
      { label: "Architecture", items: ["Modular Architecture", "MVVM", "Clean Architecture", "Design Patterns", "SOLID"] },
      { label: "Concurrency", items: ["Swift Concurrency (Async/Await)", "GCD"] },
      { section: "Tooling & DevOps" },
      { label: "CI/CD", items: ["Fastlane", "GitHub Actions", "Xcode Cloud", "MacStadium", "Jenkins"] },
      { label: "Tools", items: ["Xcode", "Instruments (Profiling)", "Firebase", "Sentry", "Git"] },
      { label: "Gen AI", items: ["Claude integration (code & test acceleration)"] },
      { section: "Leadership & Methodologies" },
      { label: "Leadership", items: ["Mentorship", "Code Review", "Code Standardization"] },
      { label: "Methods", items: ["Agile (Scrum/Kanban)", "TDD", "Continuous Integration"] },
      { label: "Spoken", items: ["French and English (fully bilingual)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Senior iOS Developer",
        dates: "2026 — Present",
        description: "Senior iOS developer at North America's largest cooperative financial group. Developing and architecting mobile solutions using Swift and Kotlin Multiplatform for millions of members.",
        bullets: [
          "iOS Development: Building native iOS features with Swift and shared business logic via Kotlin Multiplatform (KMP)",
          "iOS Architecture: Contributing to architecture design, ensuring scalability and maintainability of the mobile platform",
          "Quality Engineering: Driving testing strategy, technical analysis, and comprehensive documentation practices",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead Developer, iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Senior developer on a leading connected worker platform serving 200,000+ daily active users. Drove evolution toward modern architectures (SwiftUI, Combine) while maintaining legacy systems (Obj-C), ensuring critical stability at 99.999%.",
        bullets: [
          "visionOS Innovation: Led end-to-end development of the 1st industrial solution on the visionOS App Store (secured Vision Pro Dev Kit after Apple review)",
          "Operational Excellence: Major refactoring effort that raised stability to 99.999% crash-free and doubled test coverage (30% to 60%)",
          "CI/CD Performance: Migrated pipeline to MacStadium, accelerating builds by 50% and enabling 4 daily releases (up from 1/week)",
          "Technical Mentorship: Provided technical mentorship and code reviews for a growing distributed team of 20 developers across time zones — operational within 3 months",
          "AI Integration: Optimized workflows through adoption of generative AI tools (Claude, Warp), reducing development time by 10%",
        ],
      },
      {
        company: "Appcom",
        title: "Lead Mobile Developer",
        dates: "2019 — 2021",
        description: "Responsible for delivering mobile solutions for major clients in healthcare, media, and retail. Led the technical team through complete software development cycles for brands like Metro, Super C, and Le Devoir.",
        bullets: [
          "Technical Standardization: Designed a shared iOS framework, optimizing delivery and consistency across 15+ client projects",
          "Major Deliveries: Technical leadership for flagship applications (Metro & Moi, Biodome de Montreal, AbbVie) from design to deployment",
          "Automation: Implemented and managed CI/CD pipelines (MacStadium) for the entire client portfolio, industrializing release processes",
          "Mentorship: Coached junior developers and led knowledge-sharing sessions (lunch-and-learns) to raise overall technical proficiency",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Senior iOS Developer",
        dates: "2013 — 2019",
        description: "Senior developer responsible for designing and evolving custom mobile solutions for major clients. Led the technical aspects of critical projects from requirements definition through go-to-market.",
        bullets: [
          "CAE PreStudy: End-to-end architecture and development of a native iOS application for high-performance aviation pilot training",
          "Payfare (DiDi/Lyft): Developed mobile clients for a real-time payment platform serving mobility and transportation players (gig economy)",
          "Cross-platform Solutions: Delivered diverse applications (healthcare, retail analytics, micro-learning) using native and hybrid technologies based on business needs",
        ],
      },
      {
        company: "8D Technologies",
        title: "iOS Developer",
        dates: "2009 — 2013",
        description: "Pioneer in mobile development for urban mobility (Bixi) within a team combining software and hardware. Worked on large-scale systems under real-world urban connectivity constraints.",
        bullets: [
          "International Deployment: Developed Spotcycle and Solstice apps (bike-sharing), successfully deployed in London and New York",
          "Augmented Reality Innovation: Designed one of the first AR systems for locating shared bikes, combining video feed with geospatial data (Core Location)",
          "Network Optimization: Solved complex data synchronization challenges in offline or limited connectivity environments",
        ],
      },
      {
        company: "Accovia",
        title: "Senior Back-End Java Developer",
        dates: "2007 — 2009",
        bullets: [
          "Contributed to the recovery and complete rebuild of the Ibiza platform (Java, Spring, Hibernate) following critical client issues",
        ],
      },
      {
        company: "Compuware Montreal",
        title: "Java Consultant (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Migrated legacy mainframe systems to Java services within a globally distributed team (New York, Budapest, Tokyo)",
        ],
      },
      {
        company: "Mediagrif",
        title: "Java Developer",
        dates: "2003 — 2005",
        bullets: [
          "Developed infrastructure services and reusable components for e-commerce platforms",
        ],
      },
    ],
  },
  {
    id: "Architect",
    name: "Claude Houle",
    title: "Software Architect & Technical Leader",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",

    location: "Montreal, QC",
    phone: "450.723.3075",
    summary: "Senior hands-on software architect with deep experience designing and delivering systems across backend, mobile, and web. Combines technical breadth with a product-minded approach — aligning engineering with business outcomes through pragmatic architecture, mentorship, and cross-functional collaboration.",
    accomplishments: [
      "Transformed an 8-person iOS team into a high-performing unit — crash-free rate to 99.999%, deployments from 1/week to 4/day, build speeds improved 50%",
      "Led architecture of a visionOS-native app — 1st Connected Worker Solution on the visionOS App Store, securing an Apple Vision Pro Dev Kit",
      "Provided technical mentorship, training curriculum, and code reviews for 20 developers onboarded internationally — productive within 3 months",
      "Architected CAE's pilot training platform end-to-end: Spring backend, Angular frontend, and native iOS client",
      "Delivered the Accovia Ibiza platform rebuild on time and on budget after a critical client recovery — as a member of the core Architecture Team",
    ],
    skills: [
      { section: "Architecture & Design" },
      { label: "Disciplines", items: ["Solution Architecture", "API Design", "System Integration", "Data Modeling", "Distributed Systems"] },
      { label: "Patterns", items: ["Microservices", "Event-Driven", "CQRS", "Clean Architecture", "SOLID"] },
      { section: "Technical Stack" },
      { label: "Languages", items: ["Java", "Swift", "Kotlin", "TypeScript", "SQL", "Python"] },
      { label: "Backend", items: ["Spring Boot", "Hibernate", "Node.js", "PostgreSQL", "MySQL", "Docker"] },
      { label: "Platforms", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Mobile/Web", items: ["iOS SDK", "SwiftUI", "Android SDK", "Angular"] },
      { section: "Leadership & DevOps" },
      { label: "Leadership", items: ["Team Mentorship", "Code Reviews", "Technical Discovery", "Onboarding"] },
      { label: "CI/CD", items: ["GitHub Actions", "Fastlane", "Jenkins", "Docker", "Kubernetes"] },
      { label: "Gen AI", items: ["Claude integration (code & test acceleration)"] },
      { label: "Methods", items: ["Agile (Scrum/Kanban)", "TDD", "Continuous Integration"] },
      { label: "Spoken", items: ["French and English (fully bilingual)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Senior iOS Developer",
        dates: "2026 — Present",
        description: "Senior iOS developer at North America's largest cooperative financial group. Contributing to mobile architecture and technical conception using Swift and Kotlin Multiplatform.",
        bullets: [
          "Architecture & Conception: Contributing to iOS architecture design, technical analysis, and application conception for financial services",
          "Cross-Platform Strategy: Leveraging Kotlin Multiplatform (KMP) for shared business logic across mobile platforms",
          "Technical Documentation: Establishing documentation practices and driving testing strategy",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Architect, Lead iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Technical architect for a connected worker platform serving 200,000+ DAU. Led architectural evolution, team transformation, and cross-functional alignment across a 450K-line codebase.",
        bullets: [
          "Architecture Leadership: Introduced internal tools, reusable libraries, and standardized practices — achieved 99.999% crash-free rate",
          "Technical Mentorship: Provided technical mentorship, training curriculum, and cross-timezone code reviews for 20 developers onboarded internationally — operational within 3 months",
          "Cross-functional Alignment: Bridged engineering, Product Management, and UX Design; established collaboration workflows aligning technical solutions with business goals",
          "CI/CD Architecture: Automated App Store deployments end-to-end; increased release cadence from 1/week to 4/day, improved build speeds by 50%",
          "Quality Engineering: Increased test coverage from 30% to 60% over four years through incremental testing alongside architectural modernization",
        ],
      },
      {
        company: "Appcom",
        title: "Lead Mobile Developer",
        dates: "2019 — 2021",
        description: "Led technical architecture and team development across 15+ client projects in healthcare, media, and retail sectors.",
        bullets: [
          "Technical Standardization: Designed shared iOS framework for 15+ client projects — reduced code duplication and development effort by 50%",
          "Process Improvement: Identified communication gaps between teams; established processes and tools improving alignment with product and UX",
          "Team Development: Invested in mentorship and knowledge-sharing sessions, developing junior engineers into independent contributors",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Software Architect, Senior Developer",
        dates: "2013 — 2019",
        description: "Solution architect responsible for initial architecture design and evolution across enterprise client engagements. Led technical discovery, requirements analysis, and delivery.",
        bullets: [
          "Solution Architecture: Led requirements analysis, technical discovery, and produced API contracts, data models, and integration strategies",
          "CAE PreStudy: Designed end-to-end architecture spanning Spring backend, Angular frontend, and iOS client for aviation pilot training",
          "Architecture Artifacts: Produced documentation covering security considerations, scalability approaches, and deployment topologies",
          "Engineering Standards: Defined standards and mentored developers across multiple project teams, raising overall code quality",
          "Acosta SLTouch: Architected hybrid mobile framework for retail analytics using BackboneJS and Node.js",
        ],
      },
      {
        company: "8D Technologies",
        title: "Back-End Java Developer → iOS Developer",
        dates: "2009 — 2013",
        description: "Pioneer in urban mobility software (Bixi) within a team combining hardware and software. Designed systems for city-wide deployments under real-world constraints.",
        bullets: [
          "System Architecture: Started on backend Java team; transitioned to iOS bringing backend expertise that bridged system architecture across layers",
          "Scalability Solutions: Engineered solutions for challenging connectivity and performance constraints in London and NYC deployments",
          "AR Innovation: Pioneered first-ever Augmented Reality bike-sharing finder combining live camera feed with Core Location data",
        ],
      },
      {
        company: "Accovia",
        title: "Back-End Java Developer — Architecture Team",
        dates: "2007 — 2009",
        bullets: [
          "Platform Architecture: Rebuilt Ibiza travel platform with Java/Spring/Hibernate after critical client recovery — performance optimization and service orchestration",
        ],
      },
      {
        company: "Compuware Montreal",
        title: "Java Consultant (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Migration Architecture: Libra project — migrated mainframe to Java under financial compliance requirements; globally distributed team",
        ],
      },
      {
        company: "Mediagrif",
        title: "Java Developer",
        dates: "2003 — 2005",
        bullets: [
          "Infrastructure Architecture: Built core services and reusable components on Software Infrastructure team for e-commerce products",
        ],
      },
    ],
  },

  {
    id: "JavaDeveloper",
    name: "Claude Houle",
    title: "Senior Java Developer & Backend Engineer",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",

    location: "Montreal, QC",
    phone: "450.723.3075",
    summary: "Senior hands-on backend engineer with deep experience building enterprise Java systems, microservices architectures, and high-throughput data platforms. Strong focus on reliability, stability, testing, and pragmatic architecture across the Spring ecosystem and distributed systems.",
    accomplishments: [
      "Architected and delivered the Ibiza travel platform rebuild at Accovia — Java/Spring/Hibernate backend serving major travel operators, delivered on time after critical client recovery",
      "Built backend services for 8D Technologies' Solstice platform — Java system processing real-time events from Bixi bike-sharing kiosks deployed across cities worldwide",
      "Designed backend architecture for CAE's pilot training platform at Spiria — Spring Boot APIs, data modeling, and integration strategies supporting aviation compliance requirements",
      "Built core infrastructure services at Mediagrif adopted across multiple e-commerce product teams — reusable data access layers, service components, and API patterns",
    ],
    skills: [
      { section: "Backend Expertise" },
      { label: "Languages", items: ["Java (expert)", "Kotlin", "SQL", "TypeScript", "Python"] },
      { label: "Frameworks", items: ["Spring Boot", "Spring Security", "Hibernate/JPA", "REST APIs", "Microservices"] },
      { label: "Data", items: ["PostgreSQL", "MySQL", "Oracle", "DB2", "Redis", "ActiveMQ"] },
      { section: "Architecture & DevOps" },
      { label: "Architecture", items: ["Domain-Driven Design", "CQRS", "Event Sourcing", "API Design", "System Integration"] },
      { label: "CI/CD", items: ["Docker", "Kubernetes", "Jenkins", "GitLab CI", "GitHub Actions"] },
      { label: "Testing", items: ["JUnit", "Mockito", "Integration Testing", "TDD", "Contract Testing"] },
      { label: "Gen AI", items: ["Claude integration (code & test acceleration)"] },
      { section: "Leadership & Methodologies" },
      { label: "Leadership", items: ["Mentorship", "Code Reviews", "Technical Documentation", "Onboarding"] },
      { label: "Methods", items: ["Agile (Scrum/Kanban)", "TDD", "Continuous Integration"] },
      { label: "Spoken", items: ["French and English (fully bilingual)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Senior iOS Developer",
        dates: "2026 — Present",
        description: "Senior iOS developer at North America's largest cooperative financial group. Developing mobile solutions using Kotlin Multiplatform for shared business logic across platforms.",
        bullets: [
          "Kotlin Multiplatform: Building shared business logic with Kotlin Multiplatform (KMP), bridging iOS and Android platforms",
          "Technical Analysis: Contributing to application conception, technical analysis, and architecture design",
          "Quality & Documentation: Driving testing strategy and maintaining technical documentation",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead Developer",
        dates: "2021 — 2026",
        description: "Senior developer on a connected worker platform serving 200,000+ DAU. Designed REST API contracts and data synchronization strategies bridging frontend and backend teams.",
        bullets: [
          "API Architecture: Designed REST API contracts enabling seamless interoperability between mobile clients and backend microservices — adopted as the standard across frontend and backend teams",
          "Cross-Team Standards: Established shared engineering standards, code review practices, and API conventions across frontend and backend development teams",
          "Data Synchronization: Architected data sync strategies for offline-first mobile clients — ensuring consistency and reliability across distributed services",
          "Technical Mentorship: Provided technical mentorship and training on architecture patterns and best practices for 20 developers — operational within 3 months",
        ],
      },
      {
        company: "Appcom",
        title: "Lead Mobile Developer",
        dates: "2019 — 2021",
        description: "Led technical architecture and API integration across 15+ client projects in healthcare, media, and retail sectors.",
        bullets: [
          "Component Libraries: Designed shared component libraries and architectural patterns adopted across multiple project teams",
          "API Integration: Led integration efforts with various backend systems — established patterns for error handling, caching, and offline support",
          "Technical Mentorship: Coached developers through code reviews and knowledge-sharing sessions on architecture and design patterns",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Senior Software Developer",
        dates: "2013 — 2019",
        description: "Senior developer for enterprise client engagements. Led backend architecture design, API contracts, and data modeling for complex multi-tier systems.",
        bullets: [
          "CAE PreStudy: Designed backend architecture with Spring Boot, RESTful APIs, and data persistence layer for aviation pilot training",
          "Acosta SLTouch: Architected Node.js backend services and data aggregation pipelines for retail analytics platform",
          "Skillable: Delivered backend services for Progressive Web App micro-learning platform using TypeScript and Node.js",
          "Solution Architecture: Translated business requirements into API contracts, data models, and integration strategies",
        ],
      },
      {
        company: "8D Technologies",
        title: "Back-End Java Developer → iOS Developer",
        dates: "2009 — 2013",
        description: "Backend engineer for urban mobility systems (Bixi). Built event-driven Java services processing real-time data from bike-sharing kiosks deployed across major cities.",
        bullets: [
          "Event-Driven Services: Built Java services for Solstice using event-driven architecture — real-time transaction processing, station state management, and availability APIs",
          "Data Pipelines: Designed high-throughput pipelines processing telemetry from solar-powered POS kiosks (London, NYC) — event sourcing for station state tracking and availability",
          "Full-Stack Transition: Transitioned to iOS development, bringing backend expertise that bridged system layers and improved API design",
        ],
      },
      {
        company: "Accovia",
        title: "Back-End Java Developer — Architecture Team",
        dates: "2007 — 2009",
        bullets: [
          "Platform Rebuild: Rebuilt Ibiza travel platform with Java/Spring/Hibernate after critical client recovery — service architecture, data access patterns",
        ],
      },
      {
        company: "Compuware Montreal",
        title: "Java Consultant (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Mainframe Migration: Libra project — migrated COBOL batch processing and data pipelines to Java/DB2 with event-driven integration patterns; financial compliance, globally distributed team",
        ],
      },
      {
        company: "Mediagrif",
        title: "Java Developer",
        dates: "2003 — 2005",
        bullets: [
          "Core Services: Built core backend services and shared infrastructure patterns adopted by multiple e-commerce product teams",
        ],
      },
    ],
  },

  // ── French Variants ──

  {
    id: "JavaDeveloper-FR",
    name: "Claude Houle",
    title: "Développeur Java sénior & Ingénieur backend",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",
    location: "Montréal, QC",
    phone: "450.723.3075",
    sections: {
      profile: "Profil",
      accomplishments: "Réalisations clés",
      skills: "Compétences techniques",
      experience: "Expérience professionnelle",
      education: "Formation Académique",
    },
    education: {
      degree: "Technique de l'informatique",
      school: "Collège Édouard-Montpetit, Longueuil",
      dates: "2003",
      description: "Diplôme d'études collégiales (DEC) de trois ans couvrant le C, C++, JavaScript, SQL, Linux et l'informatique appliquée.",
      capstone: "Projet de fin d'études : Réalisation technique d'un site Internet (e-commerce) pour une entreprise.",
    },
    summary: "Ingénieur backend sénior avec une expérience approfondie dans la construction de systèmes Java d'entreprise, d'architectures microservices et de plateformes de données à haut débit. Accent marqué sur la fiabilité, la stabilité, les tests et une architecture pragmatique à travers l'écosystème Spring et les systèmes distribués.",
    accomplishments: [
      "Conçu et livré la reconstruction de la plateforme de voyage Ibiza chez Accovia — backend Java/Spring/Hibernate servant les principaux opérateurs de voyage, livré à temps après un redressement client critique",
      "Construit les services backend de la plateforme Solstice de 8D Technologies — système Java traitant les événements en temps réel des kiosques de vélo-partage Bixi déployés dans des villes à travers le monde",
      "Conçu l'architecture backend de la plateforme de formation des pilotes de CAE chez Spiria — APIs Spring Boot, modélisation de données et stratégies d'intégration supportant les exigences de conformité aéronautique",
      "Construit les services d'infrastructure de base chez Mediagrif adoptés par plusieurs équipes de produits e-commerce — couches d'accès aux données réutilisables, composants de service et patterns d'API",
    ],
    skills: [
      { section: "Expertise Backend" },
      { label: "Langages", items: ["Java (expert)", "Kotlin", "SQL", "TypeScript", "Python"] },
      { label: "Frameworks", items: ["Spring Boot", "Spring Security", "Hibernate/JPA", "REST APIs", "Microservices"] },
      { label: "Données", items: ["PostgreSQL", "MySQL", "Oracle", "DB2", "Redis", "ActiveMQ"] },
      { section: "Architecture & DevOps" },
      { label: "Architecture", items: ["Domain-Driven Design", "CQRS", "Event Sourcing", "API Design", "System Integration"] },
      { label: "CI/CD", items: ["Docker", "Kubernetes", "Jenkins", "GitLab CI", "GitHub Actions"] },
      { label: "Tests", items: ["JUnit", "Mockito", "Integration Testing", "TDD", "Contract Testing"] },
      { label: "IA Générative", items: ["Claude (accélération code & tests)"] },
      { section: "Leadership & Méthodologies" },
      { label: "Leadership", items: ["Mentorat", "Code Reviews", "Documentation technique", "Onboarding"] },
      { label: "Méthodes", items: ["Agile (Scrum/Kanban)", "TDD", "Intégration continue"] },
      { label: "Langues", items: ["Français et Anglais (parfaitement bilingue)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Développeur iOS sénior",
        dates: "2026 — Présent",
        description: "Développeur iOS sénior au sein du plus grand groupe financier coopératif en Amérique du Nord. Développement de solutions mobiles avec Kotlin Multiplatform pour la logique d'affaires partagée entre plateformes.",
        bullets: [
          "Kotlin Multiplatform : Construction de la logique d'affaires partagée avec Kotlin Multiplatform (KMP), reliant les plateformes iOS et Android",
          "Analyse technique : Contribution à la conception applicative, l'analyse technique et la conception architecturale",
          "Qualité & Documentation : Pilotage de la stratégie de tests et maintenance de la documentation technique",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead développeur",
        dates: "2021 — 2026",
        description: "Développeur sénior d'une plateforme pour travailleurs connectés servant plus de 200 000 utilisateurs actifs quotidiens. Conception des contrats d'API REST et stratégies de synchronisation reliant les équipes frontend et backend.",
        bullets: [
          "Architecture API : Conception des contrats d'API REST assurant l'interopérabilité entre clients mobiles et microservices backend — adoptés comme standard par les équipes frontend et backend",
          "Standards inter-équipes : Établissement de standards d'ingénierie partagés, pratiques de revue de code et conventions d'API à travers les équipes frontend et backend",
          "Synchronisation de données : Architecture des stratégies de synchronisation pour clients mobiles offline-first — cohérence et fiabilité à travers services distribués",
          "Mentorat technique : Mentorat technique et formation sur les patterns d'architecture et meilleures pratiques pour 20 développeurs — opérationnels en 3 mois",
        ],
      },
      {
        company: "Appcom",
        title: "Lead développeur mobile",
        dates: "2019 — 2021",
        description: "Direction de l'architecture technique et de l'intégration API sur plus de 15 projets clients dans les secteurs de la santé, des médias et du commerce de détail.",
        bullets: [
          "Bibliothèques de composants : Conception de bibliothèques partagées et patterns architecturaux adoptés par plusieurs équipes de projet",
          "Intégration API : Direction des efforts d'intégration avec divers systèmes backend — patterns de gestion d'erreurs, mise en cache et support hors ligne",
          "Mentorat technique : Accompagnement des développeurs via revues de code et sessions de partage de connaissances sur l'architecture",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Développeur logiciel sénior",
        dates: "2013 — 2019",
        description: "Développeur sénior pour engagements clients d'entreprise. Direction de l'architecture backend, contrats d'API et modélisation de données pour systèmes multi-tiers complexes.",
        bullets: [
          "CAE PreStudy : Architecture backend avec Spring Boot, APIs RESTful et couche de persistance pour plateforme de formation des pilotes d'aviation",
          "Acosta SLTouch : Architecture des services backend Node.js et pipelines d'agrégation de données pour plateforme d'analytique de détail",
          "Skillable : Livraison des services backend pour plateforme de micro-apprentissage Progressive Web App avec TypeScript et Node.js",
          "Architecture de solutions : Traduction des exigences d'affaires en contrats d'API, modèles de données et stratégies d'intégration",
        ],
      },
      {
        company: "8D Technologies",
        title: "Développeur Java back-end → Développeur iOS",
        dates: "2009 — 2013",
        description: "Ingénieur backend pour systèmes de mobilité urbaine (Bixi). Construction de services Java événementiels traitant les données en temps réel des kiosques de vélo-partage déployés dans les grandes villes.",
        bullets: [
          "Services événementiels : Construction des services Java pour Solstice avec architecture événementielle — traitement transactionnel en temps réel, gestion d'état des stations et APIs de disponibilité",
          "Pipelines de données : Conception de pipelines à haut débit traitant la télémétrie des kiosques solaires (Londres, New York) — event sourcing pour le suivi d'état et de disponibilité des stations",
          "Transition full-stack : Passage au développement iOS, apportant l'expertise backend pour améliorer la conception des API",
        ],
      },
      {
        company: "Accovia",
        title: "Développeur Java back-end — Équipe d'architecture",
        dates: "2007 — 2009",
        bullets: [
          "Reconstruction de plateforme : Reconstruction de la plateforme de voyage Ibiza avec Java/Spring/Hibernate après redressement client — architecture de services, patterns d'accès aux données",
        ],
      },
      {
        company: "Compuware Montréal",
        title: "Consultant Java (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Migration mainframe : Projet Libra — migration du traitement batch COBOL et pipelines de données vers Java/DB2 avec patterns d'intégration événementiels ; conformité financière, équipe distribuée mondialement",
        ],
      },
      {
        company: "Mediagrif",
        title: "Développeur Java",
        dates: "2003 — 2005",
        bullets: [
          "Services de base : Construction des services backend et patterns d'infrastructure partagés adoptés par plusieurs équipes e-commerce",
        ],
      },
    ],
  },
  {
    id: "FullStack-FR",
    name: "Claude Houle",
    title: "Développeur Full-Stack sénior",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",
    location: "Montréal, QC",
    phone: "450.723.3075",
    sections: {
      profile: "Profil",
      accomplishments: "Réalisations clés",
      skills: "Compétences techniques",
      experience: "Expérience professionnelle",
      education: "Formation Académique",
    },
    education: {
      degree: "Technique de l'informatique",
      school: "Collège Édouard-Montpetit, Longueuil",
      dates: "2003",
      description: "Diplôme d'études collégiales (DEC) de trois ans couvrant le C, C++, JavaScript, SQL, Linux et l'informatique appliquée.",
      capstone: "Projet de fin d'études : Réalisation technique d'un site Internet (e-commerce) pour une entreprise.",
    },
    summary: "Ingénieur logiciel sénior avec une expérience approfondie dans la livraison de logiciels de production sur l'ensemble de la pile — des backends Spring Boot et frontends Angular aux clients natifs iOS et Android. Accent marqué sur la stabilité, les tests et une architecture pragmatique en environnements d'entreprise et produit.",
    accomplishments: [
      "Dirigé une application iOS en production servant plus de 200 000 utilisateurs actifs quotidiens avec un taux sans plantage de 99,999 % sur une base de code Swift de 450K lignes",
      "Conçu des solutions full-stack chez Spiria : plateforme de formation des pilotes de CAE (Spring/Angular/iOS) et plateforme d'analytique de détail Acosta (Node.js/BackboneJS)",
      "Dirigé le développement complet d'une application native visionOS — 1re solution pour travailleurs connectés sur l'App Store visionOS, obtention d'un Apple Vision Pro Dev Kit",
      "Intégré un pipeline CI/CD améliorant la vitesse de compilation de 50 % et augmentant les déploiements de 1/semaine à 4/jour grâce à l'automatisation complète de l'App Store",
      "Doublé la couverture de tests (30 % → 60 %) sur quatre ans grâce à une croissance disciplinée et incrémentale parallèlement à la modernisation de la base de code",
    ],
    skills: [
      { section: "Expertise Technique" },
      { label: "Langages", items: ["Java", "Swift", "Kotlin", "TypeScript", "SQL", "Python"] },
      { label: "Backend", items: ["Spring Boot", "Hibernate", "Node.js", "PostgreSQL", "MySQL"] },
      { label: "Frontend", items: ["Angular", "React", "SwiftUI", "UIKit"] },
      { label: "Plateformes", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Mobile", items: ["iOS SDK", "Android SDK", "Kotlin Multiplatform", "Combine"] },
      { label: "Architecture", items: ["REST API Design", "MVVM", "SOLID", "Microservices", "Clean Architecture"] },
      { section: "DevOps & Outils" },
      { label: "CI/CD", items: ["GitHub Actions", "Fastlane", "Jenkins", "Docker", "Kubernetes"] },
      { label: "Tests", items: ["JUnit", "Mockito", "XCTest", "Swift Testing", "Jest"] },
      { label: "IA Générative", items: ["Claude (accélération code & tests)"] },
      { section: "Leadership & Méthodologies" },
      { label: "Méthodes", items: ["Agile (Scrum/Kanban)", "TDD", "Intégration continue"] },
      { label: "Langues", items: ["Français et Anglais (parfaitement bilingue)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Développeur iOS sénior",
        dates: "2026 — Présent",
        description: "Développeur iOS sénior au sein du plus grand groupe financier coopératif en Amérique du Nord. Construction et évolution de solutions mobiles avec Swift et Kotlin Multiplatform.",
        bullets: [
          "Développement iOS : Construction de fonctionnalités avec Swift et Kotlin Multiplatform (KMP) pour la logique partagée multiplateforme",
          "Architecture & Conception : Contribution à la conception architecturale iOS, l'analyse technique et la conception applicative",
          "Qualité & Documentation : Pilotage de la stratégie de tests et maintenance de la documentation technique",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead développeur, iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Développeur sénior d'une plateforme pour travailleurs connectés servant plus de 200 000 utilisateurs actifs quotidiens. Pilotage de l'évolution full-stack des clients mobiles et intégrations backend, garantissant une stabilité de 99,999 %.",
        bullets: [
          "Excellence opérationnelle : Refactorisation majeure d'une base de code de 450K lignes — stabilité portée à 99,999 % et couverture de tests doublée (30 % à 60 %)",
          "Performance CI/CD : Migration du pipeline sur MacStadium, accélérant la compilation de 50 % et permettant 4 mises en production quotidiennes (vs 1/semaine)",
          "Mentorat technique : Mentorat technique et revues de code pour une équipe distribuée de 20 développeurs à l'international — opérationnelle en 3 mois",
          "Intégration de l'IA : Optimisation des flux de travail via adoption d'outils d'IA générative (Claude, Warp), réduisant le temps de développement de 10 %",
        ],
      },
      {
        company: "Appcom",
        title: "Lead développeur mobile",
        dates: "2019 — 2021",
        description: "Direction technique des solutions mobiles pour clients majeurs dans les secteurs de la santé, des médias et du commerce de détail. Gestion des cycles complets de développement pour des marques comme Metro, Super C et Le Devoir.",
        bullets: [
          "Standardisation technique : Conception d'un framework iOS partagé pour 15+ projets clients — réduction de 50 % de la duplication de code et de l'effort de développement",
          "Livraisons d'envergure : Leadership technique des applications principales (Metro & Moi, Biodôme de Montréal, AbbVie) de la conception au déploiement",
          "Automatisation : Mise en place des pipelines CI/CD (MacStadium) pour l'ensemble du portfolio client, industrialisant les processus de mise en production",
          "Mentorat : Accompagnement des développeurs juniors et animation de sessions de partage de connaissances pour élever le niveau technique global",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Développeur logiciel sénior",
        dates: "2013 — 2019",
        description: "Développeur sénior pour engagements logiciels sur mesure couvrant backend, frontend et mobile. Direction de la découverte technique, conception d'architecture et livraison pour clients d'entreprise.",
        bullets: [
          "CAE PreStudy : Architecture de bout en bout couvrant backend Spring, frontend Angular et iOS natif pour formation des pilotes d'aviation",
          "Acosta SLTouch : Construction d'une application mobile hybride et framework pour l'analytique de détail avec BackboneJS/MarionetteJS et Node.js",
          "Skillable : Livraison d'une Progressive Web App pour le micro-apprentissage avec Angular et TypeScript",
          "Architecture de solutions : Traduction des exigences d'affaires en contrats d'API, modèles de données et stratégies d'intégration",
        ],
      },
      {
        company: "8D Technologies",
        title: "Développeur Java back-end → Développeur iOS",
        dates: "2009 — 2013",
        description: "Pionnier de la mobilité urbaine (Bixi) au sein d'une équipe alliant logiciel et matériel. Construction de systèmes backend et clients mobiles pour déploiements à l'échelle des villes.",
        bullets: [
          "Transition full-stack : Démarrage dans l'équipe backend Java pour Solstice ; transition vers iOS avec expertise backend",
          "Déploiement international : Développement des applications Spotcycle et Solstice, déployées avec succès à Londres et New York",
          "Innovation AR : Pionnier du premier système de réalité augmentée pour localiser les vélos en libre-service (flux caméra + Core Location)",
        ],
      },
      {
        company: "Accovia",
        title: "Développeur Java back-end sénior",
        dates: "2007 — 2009",
        bullets: [
          "Redressement de plateforme : Membre de l'équipe d'architecture du projet Ibiza — reconstruction de la plateforme de voyage avec Java/Spring/Hibernate après crise client",
        ],
      },
      {
        company: "Compuware Montréal",
        title: "Consultant Java (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Migration mainframe : Projet Libra — migration des systèmes legacy vers services Java ; équipe distribuée mondialement (NY, Budapest, Tokyo)",
        ],
      },
      {
        company: "Mediagrif",
        title: "Développeur Java",
        dates: "2003 — 2005",
        bullets: [
          "Services d'infrastructure : Construction des services de base et composants réutilisables pour produits e-commerce",
        ],
      },
    ],
  },
  {
    id: "iOS-FR",
    name: "Claude Houle",
    title: "Développeur iOS sénior",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",
    location: "Montréal, QC",
    phone: "450.723.3075",
    sections: {
      profile: "Profil",
      accomplishments: "Réalisations clés",
      skills: "Compétences techniques",
      experience: "Expérience professionnelle",
      education: "Formation Académique",
    },
    education: {
      degree: "Technique de l'informatique",
      school: "Collège Édouard-Montpetit, Longueuil",
      dates: "2003",
      description: "Diplôme d'études collégiales (DEC) de trois ans couvrant le C, C++, JavaScript, SQL, Linux et l'informatique appliquée.",
      capstone: "Projet de fin d'études : Réalisation technique d'un site Internet (e-commerce) pour une entreprise.",
    },
    summary: "Ingénieur iOS sénior avec une expérience approfondie dans la création de produits mobiles fiables et évolutifs sur les plateformes Apple. Passionné par la qualité du code, l'automatisation CI/CD et les technologies émergentes comme visionOS, avec un accent marqué sur la stabilité, les tests et une architecture pragmatique.",
    accomplishments: [
      "Stabilisé une base de code Swift de 450 000 lignes (200 000 DAU) : Atteint un taux de sessions sans incident de 99,999 % et accéléré la cadence de mise en production de 1/semaine à 4/jour.",
      "Conçu et livré une application native visionOS sélectionnée par Apple pour l'obtention d'un Vision Pro Dev Kit ; lancée en tant que 1re solution pour travailleurs connectés sur l'App Store visionOS.",
      "Automatisé les déploiements App Store de bout en bout : Augmentation de la cadence de mise en production de 1/semaine à 4/jour et accélération de la compilation CI de 50 %.",
      "Mentorat technique et revues de code pour 20 développeurs intégrés à l'international — équipe opérationnelle en 3 mois.",
      "Conçu une bibliothèque de composants iOS partagée, standardisant les pratiques et accélérant la livraison de plus de 15 projets clients.",
    ],
    skills: [
      { section: "Expertise iOS & Apple" },
      { label: "Langages", items: ["Swift (expert)", "SwiftUI", "Objective-C (legacy)"] },
      { label: "Plateformes", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Frameworks", items: ["Combine", "Kotlin Multiplatform", "ARKit", "Core Data", "Core Location", "MapKit", "AVFoundation"] },
      { label: "Architecture", items: ["Modular Architecture", "MVVM", "Clean Architecture", "Design Patterns", "SOLID"] },
      { label: "Concurrence", items: ["Swift Concurrency (Async/Await)", "GCD"] },
      { section: "Outillage & DevOps" },
      { label: "CI/CD", items: ["Fastlane", "GitHub Actions", "Xcode Cloud", "MacStadium", "Jenkins"] },
      { label: "Outils", items: ["Xcode", "Instruments (Profiling)", "Firebase", "Sentry", "Git"] },
      { label: "IA Générative", items: ["Claude (accélération code & tests)"] },
      { section: "Leadership & Méthodologies" },
      { label: "Leadership", items: ["Mentorat", "Code Review", "Standardisation de code"] },
      { label: "Méthodes", items: ["Agile (Scrum/Kanban)", "TDD", "Intégration continue"] },
      { label: "Langues", items: ["Français et Anglais (parfaitement bilingue)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Développeur iOS sénior",
        dates: "2026 — Présent",
        description: "Développeur iOS sénior au sein du plus grand groupe financier coopératif en Amérique du Nord. Développement et architecture de solutions mobiles avec Swift et Kotlin Multiplatform pour des millions de membres.",
        bullets: [
          "Développement iOS : Construction de fonctionnalités natives iOS avec Swift et logique d'affaires partagée via Kotlin Multiplatform (KMP)",
          "Architecture iOS : Contribution à la conception architecturale, assurant la scalabilité et la maintenabilité de la plateforme mobile",
          "Qualité logicielle : Pilotage de la stratégie de tests, analyse technique et pratiques de documentation complètes",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Lead développeur, iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Développeur sénior d'une plateforme de référence pour travailleurs connectés servant quotidiennement plus de 200 000 utilisateurs actifs. Pilotage de l'évolution vers des architectures modernes (SwiftUI, Combine) et maintenance du legacy (Obj-C), tout en garantissant une stabilité critique de 99,999 %.",
        bullets: [
          "Innovation visionOS : Encadrement complet du développement de la 1re solution industrielle sur l'App Store visionOS (obtention du Vision Pro Dev Kit après revue par Apple)",
          "Excellence opérationnelle : Refactorisation majeure ayant augmenté le taux de stabilité à 99,999 % et doublé la couverture de tests (de 30 % à 60 %)",
          "Performance CI/CD : Migration du pipeline sur MacStadium, accélérant la compilation de 50 % et permettant de passer de 1 à 4 mises en production quotidiennes",
          "Mentorat technique : Mentorat technique et revues de code pour une équipe distribuée de 20 développeurs à l'international — opérationnelle en 3 mois",
          "Intégration de l'IA : Optimisation des flux de travail via l'adoption d'outils d'IA générative (Claude, Warp), réduisant le temps de développement de 10 %",
        ],
      },
      {
        company: "Appcom",
        title: "Lead développeur mobile",
        dates: "2019 — 2021",
        description: "Responsable de la livraison de solutions mobiles pour des clients de grande envergure dans les secteurs de la santé, des médias et du commerce de détail. J'ai dirigé l'équipe technique à travers des cycles complets de développement logiciel pour des marques comme Metro, Super C et Le Devoir.",
        bullets: [
          "Standardisation technique : Conception d'un framework iOS partagé, optimisant la livraison et la cohérence sur plus de 15 projets clients",
          "Livraisons d'envergure : Leadership technique des applications principales (Metro & Moi, Biodôme de Montréal, AbbVie) de la conception au déploiement",
          "Automatisation : Mise en place et gestion des pipelines CI/CD (MacStadium) pour l'ensemble du portfolio client, industrialisant les processus de mise en production",
          "Mentorat : Accompagnement de développeurs juniors et animation de sessions de partage de connaissances (lunch-and-learns) pour élever le niveau technique global",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Développeur iOS sénior",
        dates: "2013 — 2019",
        description: "Développeur sénior responsable de la conception et de l'évolution de solutions mobiles sur mesure pour des clients d'envergure. Pilotage de l'aspect technique de projets critiques, de la définition des exigences jusqu'à la mise en marché.",
        bullets: [
          "CAE PreStudy : Architecture et développement de bout en bout d'une application native iOS destinée à la formation haute performance des pilotes d'aviation",
          "Payfare (DiDi/Lyft) : Développement des clients mobiles pour une plateforme de paiement en temps réel pour les acteurs des services de mobilité et de transport (économie collaborative)",
          "Solutions multiplateformes : Livraison d'applications variées (santé, analytique de détail, micro-apprentissage) utilisant des technologies natives et hybrides selon les besoins d'affaires",
        ],
      },
      {
        company: "8D Technologies",
        title: "Développeur iOS",
        dates: "2009 — 2013",
        description: "Pionnier du développement mobile pour la mobilité urbaine (Bixi) au sein d'une équipe alliant logiciel et matériel. Travail sur des systèmes à grande échelle sous des contraintes réelles de connectivité urbaine.",
        bullets: [
          "Déploiement international : Développement des applications Spotcycle et Solstice (vélo-partage), déployées avec succès à Londres et New York",
          "Innovation en Réalité Augmentée (AR) : Conception d'un des premiers systèmes de Réalité Augmentée pour la localisation de vélos en libre-service, combinant flux vidéo et données géospatiales (Core Location)",
          "Optimisation réseau : Résolution de défis complexes de synchronisation de données en mode hors-ligne ou connectivité limitée",
        ],
      },
      {
        company: "Accovia",
        title: "Développeur Java back-end sénior",
        dates: "2007 — 2009",
        bullets: [
          "Contribution au redressement et à la reconstruction complète de la plateforme Ibiza (Java, Spring, Hibernate) suite à des enjeux clients critiques",
        ],
      },
      {
        company: "Compuware Montréal",
        title: "Consultant Java (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Migration de systèmes mainframe legacy vers des services Java au sein d'une équipe distribuée mondialement (New York, Budapest, Tokyo)",
        ],
      },
      {
        company: "Mediagrif",
        title: "Développeur Java",
        dates: "2003 — 2005",
        bullets: [
          "Développement de services d'infrastructure et de composants réutilisables pour des plateformes de commerce électronique",
        ],
      },
    ],
  },
  {
    id: "Architect-FR",
    name: "Claude Houle",
    title: "Architecte logiciel & Leader technique",
    email: "claude.houle@gmail.com",
    web: "choule99.github.io/me",
    location: "Montréal, QC",
    phone: "450.723.3075",
    sections: {
      profile: "Profil",
      accomplishments: "Réalisations clés",
      skills: "Compétences techniques",
      experience: "Expérience professionnelle",
      education: "Formation Académique",
    },
    education: {
      degree: "Technique de l'informatique",
      school: "Collège Édouard-Montpetit, Longueuil",
      dates: "2003",
      description: "Diplôme d'études collégiales (DEC) de trois ans couvrant le C, C++, JavaScript, SQL, Linux et l'informatique appliquée.",
      capstone: "Projet de fin d'études : Réalisation technique d'un site Internet (e-commerce) pour une entreprise.",
    },
    summary: "Architecte logiciel sénior avec une expérience approfondie dans la conception et la livraison de systèmes backend, mobiles et web. Combine une vaste expertise technique avec une approche orientée produit — alignant l'ingénierie avec les objectifs d'affaires à travers une architecture pragmatique, le mentorat et la collaboration interfonctionnelle.",
    accomplishments: [
      "Transformé une équipe iOS de 8 personnes en une unité hautement performante — taux sans plantage à 99,999 %, déploiements de 1/semaine à 4/jour, vitesse de compilation améliorée de 50 %",
      "Dirigé l'architecture d'une application native visionOS — 1re solution pour travailleurs connectés sur l'App Store visionOS, obtention d'un Apple Vision Pro Dev Kit",
      "Mentorat technique, programme de formation sur mesure et revues de code inter-fuseaux pour 20 développeurs intégrés à l'international — productifs en 3 mois",
      "Conçu la plateforme de formation des pilotes de CAE de bout en bout : backend Spring, frontend Angular et client iOS natif",
      "Livré la reconstruction de la plateforme Ibiza d'Accovia dans les délais et le budget après un redressement client critique — en tant que membre de l'équipe d'architecture",
    ],
    skills: [
      { section: "Architecture & Design" },
      { label: "Disciplines", items: ["Solution Architecture", "API Design", "System Integration", "Data Modeling", "Distributed Systems"] },
      { label: "Patterns", items: ["Microservices", "Event-Driven", "CQRS", "Clean Architecture", "SOLID"] },
      { section: "Stack Technique" },
      { label: "Langages", items: ["Java", "Swift", "Kotlin", "TypeScript", "SQL", "Python"] },
      { label: "Backend", items: ["Spring Boot", "Hibernate", "Node.js", "PostgreSQL", "MySQL", "Docker"] },
      { label: "Plateformes", items: ["iOS", "iPadOS", "watchOS", "visionOS", "Android"] },
      { label: "Mobile/Web", items: ["iOS SDK", "SwiftUI", "Android SDK", "Angular"] },
      { section: "Leadership & DevOps" },
      { label: "Leadership", items: ["Mentorat d'équipe", "Code Reviews", "Découverte technique", "Onboarding"] },
      { label: "CI/CD", items: ["GitHub Actions", "Fastlane", "Jenkins", "Docker", "Kubernetes"] },
      { label: "IA Générative", items: ["Claude (accélération code & tests)"] },
      { label: "Méthodes", items: ["Agile (Scrum/Kanban)", "TDD", "Intégration continue"] },
      { label: "Langues", items: ["Français et Anglais (parfaitement bilingue)"] },
    ],
    experience: [
      {
        company: "Desjardins",
        title: "Développeur iOS sénior",
        dates: "2026 — Présent",
        description: "Développeur iOS sénior au sein du plus grand groupe financier coopératif en Amérique du Nord. Contribution à l'architecture mobile et à la conception technique avec Swift et Kotlin Multiplatform.",
        bullets: [
          "Architecture & Conception : Contribution à la conception architecturale iOS, l'analyse technique et la conception applicative pour les services financiers",
          "Stratégie multiplateforme : Utilisation de Kotlin Multiplatform (KMP) pour la logique d'affaires partagée entre plateformes mobiles",
          "Documentation technique : Établissement de pratiques de documentation et pilotage de la stratégie de tests",
        ],
      },
      {
        company: "Poka Inc.",
        title: "Architecte, Lead iOS & VisionOS",
        dates: "2021 — 2026",
        description: "Architecte technique d'une plateforme pour travailleurs connectés servant plus de 200 000 utilisateurs actifs quotidiens. Direction de l'évolution architecturale, transformation d'équipe et alignement interfonctionnel sur une base de code de 450K lignes.",
        bullets: [
          "Leadership architectural : Introduction d'outils internes, bibliothèques réutilisables et pratiques standardisées — stabilité portée à 99,999 %",
          "Mentorat technique : Mentorat technique, programme de formation sur mesure et revues de code inter-fuseaux pour 20 développeurs intégrés à l'international — opérationnels en 3 mois",
          "Alignement interfonctionnel : Création de ponts entre ingénierie, gestion de produit et design UX ; établissement de flux de collaboration alignant solutions techniques et objectifs d'affaires",
          "Architecture CI/CD : Automatisation complète des déploiements App Store ; cadence portée de 1/semaine à 4/jour, compilation accélérée de 50 %",
          "Qualité logicielle : Couverture de tests portée de 30 % à 60 % en quatre ans via initiative incrémentale parallèle à la modernisation architecturale",
        ],
      },
      {
        company: "Appcom",
        title: "Lead développeur mobile",
        dates: "2019 — 2021",
        description: "Direction de l'architecture technique et du développement d'équipe sur plus de 15 projets clients dans les secteurs de la santé, des médias et du commerce de détail.",
        bullets: [
          "Standardisation technique : Conception d'un framework iOS partagé pour 15+ projets clients — réduction de 50 % de la duplication et de l'effort de développement",
          "Amélioration des processus : Identification des lacunes de communication ; établissement de processus et outils améliorant l'alignement avec produit et UX",
          "Développement d'équipe : Investissement dans le mentorat et sessions de partage de connaissances, développant les juniors en contributeurs autonomes",
        ],
      },
      {
        company: "Spiria Digital",
        title: "Architecte logiciel, Développeur sénior",
        dates: "2013 — 2019",
        description: "Architecte de solutions responsable de la conception initiale et de l'évolution des architectures selon les exigences clients d'entreprise. Direction de la découverte technique, analyse des exigences et livraison.",
        bullets: [
          "Architecture de solutions : Direction de l'analyse des exigences, découverte technique ; production des contrats d'API, modèles de données et stratégies d'intégration",
          "CAE PreStudy : Conception de l'architecture de bout en bout — backend Spring, frontend Angular et client iOS pour formation des pilotes d'aviation",
          "Artéfacts d'architecture : Production de documentation couvrant sécurité, approches de mise à l'échelle et topologies de déploiement",
          "Standards d'ingénierie : Définition des standards et mentorat des développeurs sur plusieurs équipes, élevant la qualité globale du code",
          "Acosta SLTouch : Architecture d'un framework mobile hybride pour l'analytique de détail avec BackboneJS et Node.js",
        ],
      },
      {
        company: "8D Technologies",
        title: "Développeur Java back-end → Développeur iOS",
        dates: "2009 — 2013",
        description: "Pionnier du logiciel de mobilité urbaine (Bixi) au sein d'une équipe alliant logiciel et matériel. Conception de systèmes pour déploiements à l'échelle des villes sous contraintes réelles.",
        bullets: [
          "Architecture système : Démarrage dans l'équipe backend Java ; transition vers iOS avec expertise backend créant un pont entre les couches d'architecture",
          "Solutions de scalabilité : Conception de solutions pour les contraintes de connectivité et performance des déploiements de Londres et New York",
          "Innovation AR : Pionnier du premier système de réalité augmentée pour localiser les vélos (flux caméra + Core Location)",
        ],
      },
      {
        company: "Accovia",
        title: "Développeur Java back-end — Équipe d'architecture",
        dates: "2007 — 2009",
        bullets: [
          "Architecture de plateforme : Reconstruction de la plateforme de voyage Ibiza avec Java/Spring/Hibernate après redressement client — optimisation performance et orchestration de services",
        ],
      },
      {
        company: "Compuware Montréal",
        title: "Consultant Java (Morgan Stanley)",
        dates: "2005 — 2007",
        bullets: [
          "Architecture de migration : Projet Libra — migration mainframe vers Java sous exigences de conformité financière ; équipe distribuée mondialement",
        ],
      },
      {
        company: "Mediagrif",
        title: "Développeur Java",
        dates: "2003 — 2005",
        bullets: [
          "Architecture d'infrastructure : Construction des services de base et composants réutilisables pour produits e-commerce",
        ],
      },
    ],
  },
];

// ── Generate PDFs ──

const templatePath = join(__dirname, 'templates', 'cv.typ');
const outputDir = join(ROOT, 'public', 'files');

for (const variant of variants) {
  const dataFile = join(__dirname, 'templates', `cv-${variant.id}.json`);
  const outputFile = join(outputDir, `CV-${variant.id}.pdf`);

  const data = { ...variant };
  delete data.id;
  writeFileSync(dataFile, JSON.stringify(data, null, 2));

  console.log(`Generating CV-${variant.id}.pdf...`);
  try {
    execSync(`typst compile --root "${ROOT}" --input data-file="cv-${variant.id}.json" "${templatePath}" "${outputFile}"`, {
      stdio: 'inherit',
    });
    console.log(`  ✓ ${outputFile}`);
  } catch (err) {
    console.error(`  ✗ Failed to generate CV-${variant.id}.pdf`);
    process.exit(1);
  }
}

console.log(`\nDone! Generated ${variants.length} CV variants.`);
