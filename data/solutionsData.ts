export interface SolutionItem {
  slug: string;
  title: string;
  type: "division" | "industry";
  divisionCodes: string[];
  idealFor: string;
  tagline: string;
  overview: string;
  businessChallenge: string;
  florixApproach: string;
  includedDivisions: {
    id: string;
    name: string;
    services: string[];
  }[];
  expectedOutcomes: {
    title: string;
    description: string;
  }[];
  optionalAddons: string[];
  relatedServices: string[];
  relatedIndustries: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "startup-launch-solution",
    title: "Startup Launch Solution",
    type: "division",
    divisionCodes: ["D01", "D02"],
    idealFor: "Startups & Early-Stage Businesses",
    tagline: "Quickly launch, set up and scale your business with the right technology foundation.",
    overview: "Building a startup requires speed, agility, and a rock-solid digital infrastructure. The Florix Startup Launch Package gives you everything needed to hit the market: professional website development, custom domain email & Microsoft 365, cloud environment setup, and managed IT support.",
    businessChallenge: "Early-stage founders waste critical weeks coordinating multiple freelancers and vendors for domains, emails, websites, security, and hardware, leading to fragmented systems and delayed launches.",
    florixApproach: "Florix provides a single, unified deployment roadmap. We establish your enterprise brand assets, launch a conversion-optimized web platform, set up secure cloud email, and provide ongoing technical backing.",
    includedDivisions: [
      {
        id: "D01",
        name: "Managed IT & Cloud Solutions",
        services: ["Microsoft 365 Email Setup", "Cloud Storage & Backup", "Endpoint Security", "Startup IT Support"]
      },
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["Modern Website Development", "Branding & Creative Design", "Lead Capture Automation", "Basic SEO Setup"]
      }
    ],
    expectedOutcomes: [
      {
        title: "Fast-Track Market Entry",
        description: "Go from concept to a fully operational digital brand in less than 3 weeks."
      },
      {
        title: "Unified Brand Identity",
        description: "Consistent, professional digital presence that establishes immediate credibility with investors and clients."
      },
      {
        title: "Scalable Cloud Architecture",
        description: "Infrastructure designed to expand seamlessly as your user base and team grow."
      }
    ],
    optionalAddons: ["Custom CRM Setup", "Mobile App MVP Development", "PC Station Hardware Procurement"],
    relatedServices: ["website-development", "microsoft-365-deployment", "managed-it-services"],
    relatedIndustries: ["corporate-smes"],
    faqs: [
      {
        question: "How long does the Startup Launch package take to deploy?",
        answer: "Typically between 2 to 4 weeks depending on the custom features required on your website."
      },
      {
        question: "Can we upgrade our services as we grow?",
        answer: "Yes, our modular architecture allows you to add custom software, CRM, and hardware AMC seamlessly at any time."
      }
    ]
  },
  {
    slug: "smart-office-solution",
    title: "Smart Office Solution",
    type: "division",
    divisionCodes: ["D01", "D02", "D03"],
    idealFor: "SMEs & Growing Teams",
    tagline: "Modernize your workplace and improve productivity with secure, connected and efficient IT systems.",
    overview: "Create a modern, highly collaborative, and secure workplace. The Smart Office Solution combines structured networking cabling, high-speed Wi-Fi, hardware workstations, Microsoft 365 cloud collaboration, and proactive IT maintenance.",
    businessChallenge: "Growing companies suffer from slow Wi-Fi dead spots, disjointed team communication, unmanaged devices, and unexpected hardware failures that halt daily work.",
    florixApproach: "We execute a complete workplace audit, install high-grade structured cabling and firewalls, deploy configured business laptops/PCs, and implement Microsoft 365 cloud tools with 24/7 proactive monitoring.",
    includedDivisions: [
      {
        id: "D01",
        name: "Managed IT & Cloud Solutions",
        services: ["Microsoft 365 Deployment", "Network Security & Firewall", "Proactive System Monitoring", "AMC Support"]
      },
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["Departmental Intranet & SharePoint", "Workflow Approval Automation", "Internal Helpdesk"]
      },
      {
        id: "D03",
        name: "Hardware & Infrastructure Solutions",
        services: ["Workplace IT Setup", "Structured Cat6 Cabling", "Enterprise Wi-Fi Access Points", "Hardware Deployment"]
      }
    ],
    expectedOutcomes: [
      {
        title: "Zero Network Bottlenecks",
        description: "Blazing fast, uninterrupted internet and secure VPN connectivity across all office floors."
      },
      {
        title: "Enhanced Team Collaboration",
        description: "Seamless file sharing, chat, video conferencing, and co-authoring via Microsoft Teams."
      },
      {
        title: "Total Asset Security",
        description: "Centralized endpoint protection and automated backups safeguarding company data."
      }
    ],
    optionalAddons: ["Biometric Attendance Integration", "Conference Room AV Setup", "Cloud PBX Phone Systems"],
    relatedServices: ["office-it-setup", "managed-it-services", "microsoft-365-deployment"],
    relatedIndustries: ["corporate-smes", "professional-services"],
    faqs: [
      {
        question: "Can this solution be implemented in an existing operating office?",
        answer: "Yes, we schedule cabling and hardware cutovers during weekends or off-hours to prevent operational downtime."
      }
    ]
  },
  {
    slug: "business-growth-solution",
    title: "Business Growth Solution",
    type: "division",
    divisionCodes: ["D01", "D02", "D04"],
    idealFor: "Scaling Businesses & Expanding Companies",
    tagline: "Streamline operations, enhance performance and unlock new growth opportunities.",
    overview: "Accelerate your company's expansion with data-driven digital capabilities: advanced CRM implementation, automated marketing funnels, AI-powered customer support chatbots, and Business Intelligence reporting dashboards.",
    businessChallenge: "Scaling businesses struggle with customer leads slipping through the cracks, manual sales tracking, and lack of real-time visibility into revenue and operational metrics.",
    florixApproach: "We connect your marketing, sales, and operations into a streamlined engine. We implement custom CRM pipelines, automate lead qualification with AI chatbots, and build executive BI dashboards for real-time decision-making.",
    includedDivisions: [
      {
        id: "D01",
        name: "Managed IT & Cloud Solutions",
        services: ["Cloud Database Management", "Data Backup & Security", "High-Availability Hosting"]
      },
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["CRM Implementation", "AI Chatbots & Assistants", "Business Intelligence Dashboards", "SEO & Digital Marketing"]
      },
      {
        id: "D04",
        name: "Professional IT Programs",
        services: ["Sales & CRM Team Training", "Data Analytics Workshops"]
      }
    ],
    expectedOutcomes: [
      {
        title: "Higher Lead Conversion",
        description: "Automated lead capture, 24/7 AI chatbot qualification, and structured CRM follow-up pipelines."
      },
      {
        title: "Actionable Executive Insights",
        description: "Live BI dashboards showing revenue, sales velocity, and customer retention metrics."
      },
      {
        title: "Operational Cost Reduction",
        description: "Automated repetitive workflows freeing team hours for strategic client engagements."
      }
    ],
    optionalAddons: ["Custom ERP Modules", "Omnichannel WhatsApp API Integration", "Advanced Predictive Analytics"],
    relatedServices: ["ai-chatbots-assistants", "custom-software-development", "cloud-solutions"],
    relatedIndustries: ["retail-ecommerce", "corporate-smes", "professional-services"],
    faqs: [
      {
        question: "Can you migrate data from our existing spreadsheets into the new CRM?",
        answer: "Yes, we perform complete data cleaning, mapping, and migration from spreadsheets or legacy software into the new CRM."
      }
    ]
  },
  {
    slug: "digital-transformation-solution",
    title: "Digital Transformation Solution",
    type: "division",
    divisionCodes: ["D02", "D03", "D04"],
    idealFor: "Enterprises & Digitally Evolving Organizations",
    tagline: "Transform legacy systems and processes into agile, intelligent and future-ready digital operations.",
    overview: "Reimagine how your enterprise operates. We modernize legacy software architectures, automate complex multi-departmental workflows, implement intelligent document processing, and train internal staff on modern digital tools.",
    businessChallenge: "Established enterprises are held back by monolithic legacy software, paper-based approval chains, and fragmented data silos that slow down innovation.",
    florixApproach: "A comprehensive digital transformation roadmap: evaluating legacy bottlenecks, engineering modern cloud-native web applications, integrating AI document intelligence, and conducting hands-on workforce enablement.",
    includedDivisions: [
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["Custom Enterprise Software", "Document Intelligence", "Workflow Automation", "API & Legacy Integration"]
      },
      {
        id: "D03",
        name: "Hardware & Infrastructure Solutions",
        services: ["Server Virtualization", "Hybrid Cloud Network Infrastructure", "High-Performance Workstations"]
      },
      {
        id: "D04",
        name: "Professional IT Programs",
        services: ["Workforce Digital Upskilling", "Enterprise AI & Cloud Training Programs"]
      }
    ],
    expectedOutcomes: [
      {
        title: "End-to-End Paperless Operations",
        description: "Digital workflows and automated approval pipelines across procurement, HR, and finance."
      },
      {
        title: "Agile, Resilient Architecture",
        description: "Cloud-native applications capable of adapting rapidly to changing market conditions."
      },
      {
        title: "Digital-First Culture",
        description: "Empowered employees confident in using modern digital tools and AI assistants."
      }
    ],
    optionalAddons: ["Microservices Migration", "Enterprise Single Sign-On (SSO)", "Dedicated DevSecOps Pipeline"],
    relatedServices: ["custom-software-development", "ai-chatbots-assistants", "cloud-solutions"],
    relatedIndustries: ["manufacturing-industrial", "healthcare", "education"],
    faqs: [
      {
        question: "How do you handle change management during transformation?",
        answer: "We employ phased cutovers, side-by-side validation testing, and comprehensive workforce training to ensure smooth employee adoption."
      }
    ]
  },
  {
    slug: "healthcare-technology-solution",
    title: "Healthcare Technology Solution",
    type: "industry",
    divisionCodes: ["D01", "D02", "D03"],
    idealFor: "Clinics, Hospitals, Diagnostic Centers & Healthcare Providers",
    tagline: "Deliver better patient care and operational excellence with secure, compliant and integrated technology.",
    overview: "Healthcare providers face strict data privacy requirements and critical uptime demands. Our Healthcare Technology Solution provides compliant IT infrastructure, patient management integration, 24/7 AI appointment booking, and dependable hardware maintenance.",
    businessChallenge: "Hospitals and clinics struggle with disconnected patient records, slow administrative check-ins, medical device networking vulnerabilities, and high downtime risks.",
    florixApproach: "We design resilient healthcare IT ecosystems: HIPAA-compliant data encryption, automated patient reminders via AI chatbots, reliable hospital network infrastructure, and SLA-backed maintenance.",
    includedDivisions: [
      {
        id: "D01",
        name: "Managed IT & Cloud Solutions",
        services: ["Healthcare Cloud Infrastructure", "Data Encryption & Compliance", "24/7 Clinical IT Helpdesk", "AMC"]
      },
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["Patient Portal Integration", "AI Appointment Booking Chatbots", "Clinic Workflow Automation"]
      },
      {
        id: "D03",
        name: "Hardware & Infrastructure Solutions",
        services: ["Hospital Network & Wi-Fi Setup", "Medical Diagnostic PC Rollout", "UPS Power Redundancy"]
      }
    ],
    expectedOutcomes: [
      {
        title: "Protected Patient Health Information",
        description: "Multi-layer security defending electronic medical records against unauthorized access."
      },
      {
        title: "Reduced Patient Wait Times",
        description: "Automated digital booking and check-in workflows easing front-desk congestion."
      },
      {
        title: "99.99% Clinical System Availability",
        description: "Redundant network planning ensuring medical staff have uninterrupted access to diagnostic data."
      }
    ],
    optionalAddons: ["Telemedicine Video Module", "Lab Information System (LIS) Integration", "PACS Cloud Storage"],
    relatedServices: ["managed-it-services", "ai-chatbots-assistants", "office-it-setup"],
    relatedIndustries: ["healthcare"],
    faqs: [
      {
        question: "Is data security and compliance guaranteed?",
        answer: "Yes, our healthcare architecture strictly adheres to healthcare data security standards, encrypted at rest and in transit."
      }
    ]
  },
  {
    slug: "education-management-solution",
    title: "Education Management Solution",
    type: "industry",
    divisionCodes: ["D02", "D03", "D04"],
    idealFor: "Schools, Colleges, Universities & Training Institutes",
    tagline: "Digitize learning, administration and communication for smarter and more connected education.",
    overview: "Empower modern campuses with digital learning platforms, student management systems, high-density campus Wi-Fi, computer lab setups, and practical technology workshops for students.",
    businessChallenge: "Educational institutions struggle with paper-heavy admissions, unorganized student record systems, unstable campus Wi-Fi networks, and students lacking practical industry exposure.",
    florixApproach: "Florix equips campuses with integrated student portals, high-capacity campus-wide wireless networking, dedicated computer laboratory deployments, and hands-on emerging tech training programs.",
    includedDivisions: [
      {
        id: "D02",
        name: "Digital & Software Solutions",
        services: ["Student Management Systems (SMS)", "LMS & Digital Portals", "AI Student Helpbots"]
      },
      {
        id: "D03",
        name: "Hardware & Infrastructure Solutions",
        services: ["Campus Wi-Fi Deployment", "Computer Lab Setup", "Smart Classroom Interactive Displays", "Hardware AMC"]
      },
      {
        id: "D04",
        name: "Professional IT Programs",
        services: ["Student Technology Workshops", "Industry Certification Seminars", "Faculty Digital Enablement"]
      }
    ],
    expectedOutcomes: [
      {
        title: "Streamlined Campus Administration",
        description: "Automated fee collection, admissions tracking, and digital report card generation."
      },
      {
        title: "Reliable Campus-Wide Connectivity",
        description: "Enterprise access points supporting thousands of concurrent student and faculty devices."
      },
      {
        title: "Industry-Ready Graduates",
        description: "Practical workshops giving students hands-on skills in AI, cloud, and modern programming."
      }
    ],
    optionalAddons: ["RFID Campus Gate Access", "Online Examination System", "Alumni Networking Portal"],
    relatedServices: ["office-it-setup", "professional-it-training", "custom-software-development"],
    relatedIndustries: ["education"],
    faqs: [
      {
        question: "Can the Student Management System integrate with our existing fee payment gateway?",
        answer: "Yes, we support integration with all major banking APIs, Razorpay, Stripe, and localized educational payment gateways."
      }
    ]
  }
];
