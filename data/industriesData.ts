export interface IndustryItem {
  slug: string;
  name: string;
  headline: string;
  tagline: string;
  overview: string;
  challenges: {
    title: string;
    description: string;
  }[];
  howFlorixHelps: string[];
  relevantSolutions: string[];
  relevantServices: string[];
  businessOutcomes: string[];
  useCases: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: "corporate-smes",
    name: "Corporate & SMEs",
    headline: "Technology Solutions That Power Enterprise Efficiency and Scalable SME Growth",
    tagline: "We help organizations of all sizes streamline operations, enhance productivity, strengthen security and drive sustainable growth through integrated technology solutions.",
    overview: "In today's fast-moving business climate, small-to-medium enterprises and corporate organizations need agile, reliable technology that minimizes overhead and maximizes output. Florix delivers unified IT infrastructure, custom business software, cloud collaboration, and digital marketing that let you compete and win.",
    challenges: [
      {
        title: "Operational Inefficiency",
        description: "Manual repetitive tasks, fragmented communication, and slow approval workflows reduce organizational output."
      },
      {
        title: "IT Downtime & High Overhead",
        description: "Managing separate vendors for hardware, email, software, and networking creates budget unpredictability and delays."
      },
      {
        title: "Cybersecurity Vulnerabilities",
        description: "Growing threat of phishing, data theft, and unpatched systems threatening business continuity."
      }
    ],
    howFlorixHelps: [
      "End-to-end Managed IT & Cloud infrastructure with 24/7 proactive monitoring",
      "Microsoft 365 deployment and unified collaboration tools",
      "Custom CRM, ERP, and business workflow automation software",
      "Digital marketing and conversion-focused web applications"
    ],
    relevantSolutions: ["smart-office-solution", "startup-launch-solution", "business-growth-solution"],
    relevantServices: ["managed-it-services", "microsoft-365-deployment", "custom-software-development", "office-it-setup"],
    businessOutcomes: [
      "Automated business processes and elevated staff productivity",
      "Predictable, reduced IT operational expenditures",
      "Zero unmanaged downtime across all corporate workstations",
      "Robust enterprise-grade data security and compliance"
    ],
    useCases: [
      "Corporate Office IT & Structured Cabling Setup",
      "Legacy Database Migration to Azure Cloud",
      "Custom Sales & Inventory Management Portal",
      "Annual IT Maintenance Contract (AMC) for 100+ Workstations"
    ],
    faqs: [
      {
        question: "Can Florix serve as our full outsourced IT department?",
        answer: "Yes, our Managed IT services cover everything from desktop support and network administration to CIO-level strategic planning."
      }
    ]
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    headline: "Empowering Healthcare Through Reliable, Secure & Intelligent Technology",
    tagline: "Modern technology that supports better patient experiences, secure healthcare operations, and efficient administrative workflows.",
    overview: "Healthcare organizations rely on technology to deliver quality patient care while managing complex clinical, administrative, and operational processes. Florix Technologies helps clinics, hospitals, diagnostic centers, and healthcare providers build secure, efficient, and scalable technology environments.",
    challenges: [
      {
        title: "Operational & Administrative Overload",
        description: "Managing heavy patient volumes with manual paper processes causes front-desk bottlenecks and patient dissatisfaction."
      },
      {
        title: "Strict Data Privacy & Security",
        description: "Safeguarding sensitive medical records against ransomware and adhering to data compliance regulations."
      },
      {
        title: "Critical Uptime Demands",
        description: "Medical teams require zero-latency access to diagnostic databases and clinical imaging."
      }
    ],
    howFlorixHelps: [
      "Healthcare-grade IT infrastructure with 99.99% availability SLAs",
      "AI-powered patient appointment booking and consultation triage chatbots",
      "Encrypted patient record management and cloud backup solutions",
      "Diagnostic workstation deployment, hospital networking, and AMC support"
    ],
    relevantSolutions: ["healthcare-technology-solution", "smart-office-solution", "digital-transformation-solution"],
    relevantServices: ["managed-it-services", "ai-chatbots-assistants", "cloud-solutions", "office-it-setup"],
    businessOutcomes: [
      "Significantly shorter patient waiting times",
      "Flawless protection of electronic health records",
      "Seamless communication between clinical departments",
      "Reliable, uninterrupted access to medical applications"
    ],
    useCases: [
      "Hospital-Wide High-Speed Wi-Fi & Network Segmentation",
      "AI WhatsApp Appointment Booking Assistant",
      "HIPAA-Compliant Cloud Backup & Disaster Recovery",
      "Multi-Specialty Clinic IT Infrastructure Rollout"
    ],
    faqs: [
      {
        question: "Do you support small clinics as well as large hospitals?",
        answer: "Yes, our healthcare solutions scale from single-doctor private clinics to multi-floor hospital facilities."
      }
    ]
  },
  {
    slug: "education",
    name: "Education",
    headline: "Technology Solutions for Modern Schools, Colleges and Learning Campuses",
    tagline: "Empowering schools, colleges, and training institutions through digital learning platforms, campus technology, and intelligent automation.",
    overview: "Education is becoming increasingly digital. Institutions need to deliver engaging hybrid learning while smoothly managing student admissions, grading, campus networking, and administrative operations. Florix provides end-to-end campus technology.",
    challenges: [
      {
        title: "Campus Connectivity Strains",
        description: "Outdated Wi-Fi access points collapsing under the weight of thousands of simultaneous student devices."
      },
      {
        title: "Fragmented Student Data",
        description: "Disconnected systems for admissions, fee collection, grades, and attendance causing administrative gridlock."
      },
      {
        title: "Industry Skill Gaps",
        description: "Students requiring practical hands-on experience with modern software and AI technologies."
      }
    ],
    howFlorixHelps: [
      "High-density campus wireless networking and structured optical fiber cabling",
      "Student Management Systems (SMS) and online learning portals",
      "Computer lab setup with high-performance hardware and maintenance",
      "Hands-on Professional IT Programs and emerging technology workshops"
    ],
    relevantSolutions: ["education-management-solution", "smart-office-solution"],
    relevantServices: ["office-it-setup", "professional-it-training", "custom-software-development", "managed-it-services"],
    businessOutcomes: [
      "Automated student record keeping and digital fee processing",
      "Reliable campus-wide Wi-Fi across classrooms, libraries, and hostels",
      "Enhanced student employability through practical IT programs",
      "Unified digital communications for parents, teachers, and students"
    ],
    useCases: [
      "University Campus High-Density Wi-Fi Deployment",
      "Custom Student & Faculty Management Portal",
      "100-Seat Engineering Computer Lab Hardware Setup",
      "AI & Full-Stack Development Semester Workshop Series"
    ],
    faqs: [
      {
        question: "Can your campus Wi-Fi handle high student device density?",
        answer: "Yes, we install enterprise-grade Wi-Fi 6/6E access points designed specifically for high concurrency environments like lecture halls and auditoriums."
      }
    ]
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-Commerce",
    headline: "Transforming Retail Experiences Through Digital Commerce and In-Store Technology",
    tagline: "Helping retailers create seamless shopping experiences while improving inventory management, customer engagement, and digital growth.",
    overview: "Modern retail demands a unified bridge between in-store point-of-sale systems and digital e-commerce storefronts. Florix provides high-speed retail network setup, custom e-commerce web applications, inventory synchronization, and digital marketing.",
    challenges: [
      {
        title: "Disconnected Online & Offline Sales",
        description: "Stock discrepancies between physical retail stores and digital e-commerce channels."
      },
      {
        title: "In-Store POS Network Failures",
        description: "Slow billing counters and network drops during peak shopping hours causing lost revenue."
      },
      {
        title: "High Customer Acquisition Costs",
        description: "Lack of targeted digital marketing, automated customer retention, and CRM workflows."
      }
    ],
    howFlorixHelps: [
      "Custom high-performance e-commerce development with fast checkout",
      "POS hardware, barcode scanner, and billing computer deployment",
      "Centralized cloud inventory and CRM synchronization",
      "Targeted SEO, performance marketing, and automated WhatsApp promotions"
    ],
    relevantSolutions: ["business-growth-solution", "smart-office-solution"],
    relevantServices: ["custom-software-development", "office-it-setup", "ai-chatbots-assistants", "cloud-solutions"],
    businessOutcomes: [
      "Synchronized real-time inventory across all retail outlets",
      "Zero billing counter interruptions with redundant network planning",
      "Higher average order value and repeat customer retention",
      "Fast, mobile-optimized online shopping experiences"
    ],
    useCases: [
      "Multi-Branch Retail POS & Wi-Fi Network Deployment",
      "Omnichannel Next.js E-Commerce Storefront Development",
      "AI Customer Support Bot for Order Tracking",
      "Retail Brand SEO & Lead Generation Campaign"
    ],
    faqs: [
      {
        question: "Can you connect our physical store billing software with an online website?",
        answer: "Yes, we build custom API bridges that synchronize real-time stock levels, pricing, and order data between your POS and online store."
      }
    ]
  },
  {
    slug: "manufacturing-industrial",
    name: "Manufacturing & Industrial",
    headline: "Smart Technology Solutions for Modern Manufacturing & Plant Operations",
    tagline: "Supporting manufacturers with intelligent automation, operational visibility, and technology that improves efficiency across production and business processes.",
    overview: "Manufacturers operate in complex environments where machine downtime directly impacts bottom-line profitability. Florix combines industrial plant networking, IoT-ready IT infrastructure, custom workflow automation, and Business Intelligence to drive smart manufacturing.",
    challenges: [
      {
        title: "Harsh Environment Networking",
        description: "Standard networking gear failing under factory dust, vibration, and electrical interference."
      },
      {
        title: "Siloed Production Data",
        description: "Lack of live visibility into plant output, machine utilization, and supply chain bottlenecks."
      },
      {
        title: "Legacy ERP Inefficiencies",
        description: "Manual paperwork between warehouse floors, quality assurance, and dispatch."
      }
    ],
    howFlorixHelps: [
      "Industrial-grade structured cabling and multi-plant networking",
      "Custom manufacturing execution dashboards and production tracking software",
      "Workflow automation connecting procurement, inventory, and logistics",
      "24/7 Managed IT support and hardware maintenance for plant offices"
    ],
    relevantSolutions: ["digital-transformation-solution", "smart-office-solution"],
    relevantServices: ["custom-software-development", "office-it-setup", "cloud-solutions", "managed-it-services"],
    businessOutcomes: [
      "Substantially reduced unplanned plant downtime",
      "Real-time operational dashboards for plant managers",
      "Automated quality inspection reports and material tracking",
      "Seamless communication between factory floors and corporate headquarters"
    ],
    useCases: [
      "Multi-Acre Factory Fiber-Optic Backbone & Wi-Fi Setup",
      "Custom Plant Efficiency & Scrap Tracking Web Portal",
      "Cloud ERP Integration for Multi-Site Manufacturing",
      "Plant Hardware AMC & Critical Equipment Redundancy"
    ],
    faqs: [
      {
        question: "Do you install cabling in industrial and factory environments?",
        answer: "Yes, our engineers deploy ruggedized, armored fiber and shielded Cat6A cabling designed specifically for industrial environments."
      }
    ]
  },
  {
    slug: "hospitality-tourism",
    name: "Hospitality & Tourism",
    headline: "Creating Exceptional Guest Experiences Through Seamless Hospitality Technology",
    tagline: "Creating memorable guest experiences through reliable technology, modern booking systems, secure networks, and digital engagement.",
    overview: "From luxury hotels and resorts to travel operators, guest satisfaction hinges on uninterrupted high-speed Wi-Fi, effortless digital bookings, and responsive service. Florix delivers robust hospitality networking, booking platforms, and 24/7 IT support.",
    challenges: [
      {
        title: "Guest Wi-Fi Complaints",
        description: "Weak wireless signals in guest rooms and slow streaming bandwidth ruining guest reviews."
      },
      {
        title: "High OTA Commission Fees",
        description: "Over-reliance on third-party booking sites eating away at hotel profit margins."
      },
      {
        title: "24/7 Front-Desk Pressure",
        description: "Managing guest room service, concierge queries, and late check-ins with limited night staff."
      }
    ],
    howFlorixHelps: [
      "High-speed, seamless hotel room and public area Wi-Fi deployment",
      "Direct commission-free booking engines and responsive resort websites",
      "AI WhatsApp Concierge chatbots for automated room service and local guides",
      "Property management system (PMS) cloud hosting and IT support"
    ],
    relevantSolutions: ["smart-office-solution", "business-growth-solution"],
    relevantServices: ["office-it-setup", "custom-software-development", "ai-chatbots-assistants", "managed-it-services"],
    businessOutcomes: [
      "5-star guest Wi-Fi satisfaction and positive online reviews",
      "Increased direct, commission-free website room bookings",
      "24/7 automated concierge assistance for international travelers",
      "Stable, secure property management systems across all hotel desks"
    ],
    useCases: [
      "Resort-Wide Mesh Wi-Fi & Guest Portal Integration",
      "Direct Hotel Booking Engine & Payment Gateway",
      "AI WhatsApp Virtual Concierge Assistant",
      "Front-Desk & Back-Office IT Maintenance AMC"
    ],
    faqs: [
      {
        question: "Can guest Wi-Fi be separated securely from internal hotel operations?",
        answer: "Yes, we implement enterprise VLAN network segmentation with bandwidth throttling and branded captive portal logins."
      }
    ]
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    headline: "Secure, Agile Technology for Legal, Consulting, Accounting and Financial Firms",
    tagline: "Helping consulting firms, legal practices, financial service providers, and other professional organizations work smarter through secure, scalable technology.",
    overview: "Professional service firms trade on client trust, confidentiality, and billable team efficiency. Florix equips law firms, accounting practices, and consultants with enterprise-grade cloud security, Microsoft 365, secure client portals, and responsive IT support.",
    challenges: [
      {
        title: "Confidentiality & Compliance Risks",
        description: "Exchanging sensitive client financial or legal records over unencrypted channels."
      },
      {
        title: "Remote Collaboration Hurdles",
        description: "Consultants working on client sites needing secure, fast access to central document repositories."
      },
      {
        title: "Billable Hour Tracking & Invoicing",
        description: "Manual timesheet and invoice management reducing administrative efficiency."
      }
    ],
    howFlorixHelps: [
      "Encrypted cloud document management and Microsoft 365 SharePoint setups",
      "Encrypted VPNs and zero-trust remote access for traveling consultants",
      "Custom client portal development for secure document exchange",
      "Rapid-response IT helpdesk ensuring partners and staff never face downtime"
    ],
    relevantSolutions: ["smart-office-solution", "business-growth-solution"],
    relevantServices: ["microsoft-365-deployment", "managed-it-services", "custom-software-development", "cloud-solutions"],
    businessOutcomes: [
      "Flawless client data confidentiality and compliance adherence",
      "Frictionless collaboration on complex client deliverables from anywhere",
      "Professional, branded client document portals",
      "Guaranteed IT uptime for critical court filings and tax deadlines"
    ],
    useCases: [
      "Law Firm Document Encryption & SharePoint Intranet Migration",
      "Accounting Practice Multi-User Cloud Server Hosting",
      "Consulting Firm Secure Client Portal Development",
      "Complete Office IT Setup with Dual-Monitor Workstations"
    ],
    faqs: [
      {
        question: "How do you protect confidential client documents?",
        answer: "We implement multi-factor authentication, end-to-end data encryption, conditional access policies, and automated audit logging."
      }
    ]
  }
];
