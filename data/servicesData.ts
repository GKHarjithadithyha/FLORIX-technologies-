export interface ServiceItem {
  slug: string;
  title: string;
  divisionId: "D01" | "D02" | "D03" | "D04";
  divisionName: string;
  practiceSlug: string;
  tagline: string;
  overview: string;
  tags: string[];
  features: {
    title: string;
    description: string;
  }[];
  challengesSolved: {
    title: string;
    description: string;
  }[];
  florixSolution: string;
  benefits: string[];
  idealFor: string[];
  relatedSolutions: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const DIVISIONS = [
  {
    id: "D01",
    name: "Managed IT & Cloud Solutions",
    tagline: "Keeping Your Business Connected, Secure, and Future-Ready",
    description: "Reliable IT management, cloud adoption, network infrastructure and ongoing technical support designed to keep your business operating securely without interruption.",
    tags: ["IT Management", "Cloud Services", "Security", "Monitoring", "Support"],
    servicesCount: "8+ Services",
    href: "/services?division=D01"
  },
  {
    id: "D02",
    name: "Digital & Software Solutions",
    tagline: "Building Digital Experiences That Drive Business Growth",
    description: "Custom software, modern web platforms, AI chatbots, automation workflows, CRM and business intelligence dashboards built for agility and measurable impact.",
    tags: ["Software Development", "AI & Automation", "Enterprise Apps", "Integration", "Analytics"],
    servicesCount: "12+ Services",
    href: "/services?division=D02"
  },
  {
    id: "D03",
    name: "Hardware & Infrastructure Solutions",
    tagline: "Reliable Technology Infrastructure for Modern Workplaces",
    description: "End-to-end workplace IT setup, hardware deployment, network configuration, device maintenance and Annual Maintenance Contracts (AMC) for smooth operations.",
    tags: ["Hardware Solutions", "Networking", "Deployment", "Maintenance", "Infrastructure Planning"],
    servicesCount: "8+ Services",
    href: "/services?division=D03"
  },
  {
    id: "D04",
    name: "Professional IT Programs",
    tagline: "Developing Future-Ready Technology Professionals",
    description: "Industry-oriented training, practical technology workshops, AI courses and workforce skill development programs that bridge academia and enterprise expectations.",
    tags: ["IT Training", "Certifications", "Workshops", "Career Programs", "Emerging Tech"],
    servicesCount: "6+ Programs",
    href: "/services?division=D04"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "managed-it-services",
    title: "Managed IT Services",
    divisionId: "D01",
    divisionName: "Managed IT & Cloud Solutions",
    practiceSlug: "managed-it-cloud",
    tagline: "Proactive, reliable IT management and support for seamless business operations",
    overview: "Florix Managed IT Services act as a dedicated extension of your technology team. We proactively monitor, maintain, and optimize your entire IT environment — preventing downtime before it happens and resolving issues rapidly.",
    tags: ["Proactive Monitoring", "24/7 Helpdesk", "Security", "Patch Management", "AMC"],
    features: [
      {
        title: "24/7 System Monitoring",
        description: "Continuous surveillance of servers, workstations, and network devices to detect anomalies instantly."
      },
      {
        title: "Dedicated Helpdesk Support",
        description: "Rapid incident resolution by experienced IT support engineers for your end-users."
      },
      {
        title: "Patch & Vulnerability Management",
        description: "Automated software updates, OS patches, and security hardening to prevent vulnerabilities."
      },
      {
        title: "Annual Maintenance Contracts (AMC)",
        description: "Comprehensive SLA-backed contracts covering scheduled health checks and preventative maintenance."
      }
    ],
    challengesSolved: [
      {
        title: "Unpredictable System Downtime",
        description: "Reactive IT repairs lead to lost productivity and frustrated staff."
      },
      {
        title: "High In-House IT Costs",
        description: "Hiring and retaining a full multi-tier IT team internally is financially prohibitive for most SMEs."
      },
      {
        title: "Security & Compliance Risks",
        description: "Unpatched systems and unmonitored networks expose business data to ransomware and breaches."
      }
    ],
    florixSolution: "We implement a standardized, managed service framework with remote monitoring agents, automated maintenance routines, and guaranteed response SLAs, giving you enterprise-grade IT stability at predictable operational costs.",
    benefits: [
      "99.9% IT Infrastructure Uptime",
      "Immediate access to multidisciplinary IT engineers",
      "Predictable monthly operational expenditure",
      "Stronger data protection and threat defense"
    ],
    idealFor: ["Startups", "SMEs", "Healthcare Clinics", "Educational Campuses", "Professional Services"],
    relatedSolutions: ["smart-office-solution", "startup-launch-solution", "healthcare-technology-solution"],
    faqs: [
      {
        question: "How quickly does Florix respond to support requests?",
        answer: "Critical issues are addressed within 15–30 minutes under our SLA agreements, with 24/7 automated monitoring catching many issues before users notice them."
      },
      {
        question: "Can you manage our hybrid work and remote employees?",
        answer: "Yes, our remote management tooling allows secure configuration, troubleshooting, and patching for staff working from home, satellite offices, or in transit."
      }
    ]
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions & Migration",
    divisionId: "D01",
    divisionName: "Managed IT & Cloud Solutions",
    practiceSlug: "managed-it-cloud",
    tagline: "Scalable, secure cloud infrastructure and seamless migration services",
    overview: "Migrate, modernize, and scale with confidence. Florix designs and manages cloud environments on Microsoft Azure and AWS, ensuring high availability, disaster recovery, and cost-optimized compute resources tailored to your workload.",
    tags: ["Azure", "AWS", "Cloud Migration", "Disaster Recovery", "Cost Optimization"],
    features: [
      {
        title: "Cloud Migration Strategy",
        description: "Zero-downtime migration of servers, databases, and enterprise applications to public or private cloud."
      },
      {
        title: "Cloud Architecture Design",
        description: "Well-architected frameworks focusing on security, resilience, performance efficiency, and cost control."
      },
      {
        title: "Backup & Disaster Recovery (BDR)",
        description: "Automated off-site cloud backups with failover mechanisms to protect against data loss."
      }
    ],
    challengesSolved: [
      {
        title: "Aging On-Premise Servers",
        description: "High replacement hardware costs and physical server failure risks."
      },
      {
        title: "Scalability Bottlenecks",
        description: "Inability to quickly handle fluctuating business traffic or remote branch expansion."
      }
    ],
    florixSolution: "We evaluate your workloads, design an optimized cloud architecture, orchestrate phased migration with zero data loss, and provide 24/7 cloud management and cost governance.",
    benefits: [
      "Access business files and apps securely from anywhere",
      "Pay only for the cloud compute and storage you actually use",
      "Guaranteed disaster recovery and business continuity",
      "Automatic scaling to match organizational growth"
    ],
    idealFor: ["Growing Enterprises", "Retail & E-commerce", "Financial Firms", "Healthcare"],
    relatedSolutions: ["digital-transformation-solution", "business-growth-solution"],
    faqs: [
      {
        question: "Will our operations stop during cloud migration?",
        answer: "No. We perform phased migrations and data synchronization during off-peak hours to guarantee zero disruption to your daily operations."
      }
    ]
  },
  {
    slug: "microsoft-365-deployment",
    title: "Microsoft 365 Deployment & Support",
    divisionId: "D01",
    divisionName: "Managed IT & Cloud Solutions",
    practiceSlug: "managed-it-cloud",
    tagline: "Empower your workforce with enterprise collaboration and modern productivity tools",
    overview: "Seamlessly deploy, configure, and secure Microsoft 365. Florix handles email migration, Teams collaboration setup, SharePoint intranet design, OneDrive sync, and enterprise security policies.",
    tags: ["Exchange Online", "Microsoft Teams", "SharePoint", "Security Compliance", "License Management"],
    features: [
      {
        title: "Exchange Online Migration",
        description: "Clean migration of mailboxes, calendars, and contacts from legacy email servers with zero data loss."
      },
      {
        title: "Teams & SharePoint Collaboration",
        description: "Structured team channels, document libraries, permission matrices, and departmental intranets."
      },
      {
        title: "Identity & Endpoint Security",
        description: "Multi-Factor Authentication (MFA), Conditional Access policies, and Microsoft Intune device protection."
      }
    ],
    challengesSolved: [
      {
        title: "Fragmented Communication",
        description: "Scattered emails, unshared file versions, and disjointed team communication."
      },
      {
        title: "Spam & Phishing Threats",
        description: "Legacy email systems lacking modern anti-phishing, safe links, and quarantine filters."
      }
    ],
    florixSolution: "We configure an enterprise Microsoft 365 tenant tailored to your organizational structure, execute smooth email migration, train your team, and manage licenses and security policies.",
    benefits: [
      "Unified communication across Teams, Outlook, and OneDrive",
      "Enterprise-grade spam, malware, and phishing protection",
      "Real-time co-authoring on Word, Excel, and PowerPoint files",
      "Centralized device and identity management"
    ],
    idealFor: ["Corporate Offices", "Schools & Colleges", "Legal & Consulting", "SMEs"],
    relatedSolutions: ["smart-office-solution", "startup-launch-solution"],
    faqs: [
      {
        question: "Can we keep our existing company email domain (@company.com)?",
        answer: "Yes, all your custom domain email addresses and past emails are completely preserved and securely migrated to Microsoft 365."
      }
    ]
  },
  {
    slug: "custom-software-development",
    title: "Custom Software & Web Applications",
    divisionId: "D02",
    divisionName: "Digital & Software Solutions",
    practiceSlug: "digital-software",
    tagline: "Tailor-made software applications engineered for efficiency, agility and scale",
    overview: "When off-the-shelf software doesn't fit your unique business processes, Florix engineers custom software, enterprise web applications, and customer-facing portals that automate workflows and drive growth.",
    tags: ["Full-Stack Development", "React & Next.js", "Cloud Backends", "API Integration", "Database Architecture"],
    features: [
      {
        title: "Bespoke Web Applications",
        description: "Modern, responsive, cloud-native web portals built with React, Next.js, and TypeScript."
      },
      {
        title: "Enterprise Process Automation",
        description: "Tailored software that connects operational data, eliminates manual paperwork, and streamlines approvals."
      },
      {
        title: "API & System Integration",
        description: "Connect legacy databases, third-party payment gateways, CRMs, and ERPs seamlessly."
      }
    ],
    challengesSolved: [
      {
        title: "Rigid Off-The-Shelf Software",
        description: "Generic software forcing you into inefficient workflows with unnecessary recurring fees."
      },
      {
        title: "Manual Paper & Spreadsheet Work",
        description: "Human errors, duplicate data entry, and slow departmental communication."
      }
    ],
    florixSolution: "We follow an agile development lifecycle: requirement analysis, UI/UX prototyping, full-stack architecture, rigorous QA testing, and secure cloud deployment.",
    benefits: [
      "Software 100% aligned with your exact operational model",
      "Full ownership of intellectual property and source code",
      "High performance, scalability, and security standards",
      "Elimination of manual spreadsheets and repetitive tasks"
    ],
    idealFor: ["Enterprises", "Logistics & Supply Chain", "Manufacturing", "Healthcare Providers"],
    relatedSolutions: ["digital-transformation-solution", "business-growth-solution"],
    faqs: [
      {
        question: "Do we own the software code after completion?",
        answer: "Yes, you receive complete ownership of all intellectual property, source code, and assets upon project completion."
      }
    ]
  },
  {
    slug: "ai-chatbots-assistants",
    title: "AI Chatbots & Intelligent Assistants",
    divisionId: "D02",
    divisionName: "Digital & Software Solutions",
    practiceSlug: "digital-software",
    tagline: "Transform customer engagement and internal operations with conversational AI",
    overview: "Deploy intelligent, 24/7 AI-powered chatbots and virtual assistants that understand natural language, answer complex customer queries, automate booking, and support employees with document intelligence.",
    tags: ["Generative AI", "NLP", "24/7 Customer Support", "CRM Sync", "Document Intelligence"],
    features: [
      {
        title: "Customer Support AI Chatbots",
        description: "Intelligent conversational agents trained on your business knowledge base for 24/7 instant support."
      },
      {
        title: "Internal Operations Assistants",
        description: "AI assistants that query internal company documents, manuals, and policy repositories in seconds."
      },
      {
        title: "Lead Generation & Booking Bots",
        description: "Automated qualification of web visitors, appointment scheduling, and direct CRM synchronization."
      }
    ],
    challengesSolved: [
      {
        title: "High Support Ticket Volumes",
        description: "Customer service teams overwhelmed by repetitive inquiries, resulting in long response times."
      },
      {
        title: "Lost Out-of-Hours Leads",
        description: "Website visitors leaving without engaging when support staff is offline."
      }
    ],
    florixSolution: "We design and train secure conversational AI models tailored to your brand voice, integrated directly into your website, WhatsApp, and internal communications.",
    benefits: [
      "Instant response time for 80%+ of common customer queries",
      "24/7 automated lead capture and qualification",
      "Substantially reduced customer service overhead",
      "Seamless escalation to human agents when needed"
    ],
    idealFor: ["E-Commerce & Retail", "Healthcare Clinics", "Educational Institutions", "Hospitality"],
    relatedSolutions: ["business-growth-solution", "digital-transformation-solution"],
    faqs: [
      {
        question: "Can the chatbot answer specific questions about our products?",
        answer: "Yes, the AI is trained directly on your product catalogues, FAQs, service documents, and company guidelines."
      }
    ]
  },
  {
    slug: "office-it-setup",
    title: "Office IT Setup & Hardware Solutions",
    divisionId: "D03",
    divisionName: "PC Station — Hardware & Device Solutions",
    practiceSlug: "hardware-infrastructure",
    tagline: "Complete workplace technology design, structured cabling, hardware rollout and maintenance",
    overview: "Set up your new office or modernize your current workplace without headaches. Florix PC Station provides end-to-end IT setup: structured network cabling, server racks, workstations, laptops, printers, Wi-Fi access points, and ongoing hardware AMC.",
    tags: ["Workplace Setup", "Structured Cabling", "Workstations & Laptops", "Firewalls", "Hardware AMC"],
    features: [
      {
        title: "Turnkey Office IT Setup",
        description: "End-to-end design and deployment of workstations, servers, conference rooms, and network infrastructure."
      },
      {
        title: "Structured Cabling & High-Speed Wi-Fi",
        description: "Professional Cat6/Cat6A cabling, patch panels, enterprise routers, firewalls, and mesh Wi-Fi."
      },
      {
        title: "Hardware Procurement & Rollout",
        description: "Supply and configuration of branded PCs, laptops, monitors, UPS power backup, and peripherals."
      },
      {
        title: "Hardware Maintenance & Upgrades",
        description: "On-site component diagnostics, RAM/SSD upgrades, thermal maintenance, and annual maintenance contracts."
      }
    ],
    challengesSolved: [
      {
        title: "Chaotic Multi-Vendor Coordination",
        description: "Dealing with separate vendors for cabling, computers, internet, and printers creates delays and finger-pointing."
      },
      {
        title: "Weak Wi-Fi & Network Dead Zones",
        description: "Improperly planned wireless networks causing conference room drops and slow file transfers."
      }
    ],
    florixSolution: "One single technology partner handles everything from physical cable laying and network rack configuration to desktop OS deployment and ongoing hardware warranty support.",
    benefits: [
      "Fast, turnkey deployment with guaranteed completion timelines",
      "Clean, labeled, enterprise-grade structured network cabling",
      "High-speed, seamless Wi-Fi coverage across all office floors",
      "Single-point accountability for all hardware repairs and maintenance"
    ],
    idealFor: ["New Corporate Offices", "Expanding Startups", "Retail Stores", "Medical Clinics", "Schools"],
    relatedSolutions: ["smart-office-solution", "startup-launch-solution"],
    faqs: [
      {
        question: "Do you supply hardware or only do installation?",
        answer: "We handle both: procuring certified hardware at enterprise pricing and completing professional on-site deployment."
      }
    ]
  },
  {
    slug: "professional-it-training",
    title: "Professional IT Programs & Training",
    divisionId: "D04",
    divisionName: "Professional IT Programs",
    practiceSlug: "professional-it-programs",
    tagline: "Industry-aligned technology programs and hands-on skill development workshops",
    overview: "Bridging the gap between academic education and industry standards. Florix delivers practical, project-driven training programs in software engineering, AI, cloud systems, and IT infrastructure for students, graduates, and corporate teams.",
    tags: ["Hands-On Workshops", "AI & Full-Stack", "Industry Mentorship", "Career Readiness", "Corporate Upskilling"],
    features: [
      {
        title: "Industry-Oriented Software Training",
        description: "Intensive, practical training covering modern web frameworks, cloud APIs, and databases."
      },
      {
        title: "AI & Emerging Technologies Workshops",
        description: "Hands-on workshops in prompt engineering, conversational AI models, and workflow automation."
      },
      {
        title: "Corporate Technical Upskilling",
        description: "Tailored training modules designed to enhance the productivity and digital skills of enterprise staff."
      }
    ],
    challengesSolved: [
      {
        title: "Outdated Academic Curriculums",
        description: "Fresh graduates often lack practical exposure to modern enterprise development workflows."
      },
      {
        title: "Rapidly Evolving Tech Landscape",
        description: "Organizations struggle to keep internal engineering teams up-to-date with AI and cloud technologies."
      }
    ],
    florixSolution: "We combine real project simulations, code reviews by senior engineers, and mentor-led instruction to build tangible, industry-ready technical competencies.",
    benefits: [
      "Real-world project portfolio creation",
      "Mentorship from active technology practitioners",
      "Recognized certificates of completion",
      "Accelerated career placement and team productivity"
    ],
    idealFor: ["Engineering Students", "Fresh Graduates", "Working Professionals", "Corporate Teams"],
    relatedSolutions: ["business-growth-solution"],
    faqs: [
      {
        question: "Are the training programs theoretical or hands-on?",
        answer: "All Florix Professional IT Programs are heavily project-based, with 70%+ of course time spent building practical applications."
      }
    ]
  }
];
