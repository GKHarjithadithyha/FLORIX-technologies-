export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  children?: {
    title: string;
    description: string;
    href: string;
    icon?: string;
    division?: string;
  }[];
}

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Our Expertise",
    href: "/expertise",
    children: [
      {
        title: "Managed IT & Cloud",
        description: "Enterprise infrastructure, cloud migrations & Microsoft 365",
        href: "/technology-practices/managed-it-cloud",
        division: "D01"
      },
      {
        title: "Digital & Software",
        description: "Custom software, AI chatbots, automation & web platforms",
        href: "/technology-practices/digital-software",
        division: "D02"
      },
      {
        title: "Hardware & Infrastructure",
        description: "Workplace IT setup, networking, devices & maintenance",
        href: "/technology-practices/hardware-infrastructure",
        division: "D03"
      },
      {
        title: "Professional IT Programs",
        description: "Industry-focused technical training & career programs",
        href: "/technology-practices/professional-it-programs",
        division: "D04"
      }
    ]
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        title: "Startup Launch Solution",
        description: "Complete digital and IT foundation for early-stage ventures",
        href: "/solutions/startup-launch-solution",
        division: "D01 • D02"
      },
      {
        title: "Smart Office Solution",
        description: "Connected workplace with modern networking & cloud setup",
        href: "/solutions/smart-office-solution",
        division: "D01 • D02 • D03"
      },
      {
        title: "Business Growth Solution",
        description: "Scale reach with CRM, marketing, automation & BI dashboards",
        href: "/solutions/business-growth-solution",
        division: "D01 • D02 • D04"
      },
      {
        title: "Digital Transformation Solution",
        description: "Modernize legacy operations with enterprise AI & cloud",
        href: "/solutions/digital-transformation-solution",
        division: "D02 • D03 • D04"
      },
      {
        title: "Healthcare Technology",
        description: "Secure clinical IT, patient systems & compliance",
        href: "/solutions/healthcare-technology-solution",
        division: "D01 • D02 • D03"
      },
      {
        title: "Education Management",
        description: "Campus infrastructure, LMS & student portals",
        href: "/solutions/education-management-solution",
        division: "D02 • D03 • D04"
      }
    ]
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        title: "Corporate & SMEs",
        description: "Productivity, security & streamlined digital operations",
        href: "/industries/corporate-smes"
      },
      {
        title: "Healthcare",
        description: "HIPAA-grade security, clinical systems & AI assistants",
        href: "/industries/healthcare"
      },
      {
        title: "Education",
        description: "Smart campuses, digital learning & administrative systems",
        href: "/industries/education"
      },
      {
        title: "Retail & E-Commerce",
        description: "Omnichannel commerce, POS & inventory automation",
        href: "/industries/retail-ecommerce"
      },
      {
        title: "Manufacturing & Industrial",
        description: "Factory IT, plant networking, automation & analytics",
        href: "/industries/manufacturing-industrial"
      },
      {
        title: "Hospitality & Tourism",
        description: "Guest management, high-speed networks & booking engines",
        href: "/industries/hospitality-tourism"
      },
      {
        title: "Professional Services",
        description: "Secure cloud collaboration, CRM & client portals",
        href: "/industries/professional-services"
      }
    ]
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      {
        title: "Service Catalogue",
        description: "Comprehensive technical capability reference document",
        href: "/resources#catalogue"
      },
      {
        title: "Company Brochure",
        description: "Official Florix Technologies overview & solutions guide",
        href: "/resources#brochure"
      },
      {
        title: "Florix Connect",
        description: "Q&A hub & community discussion platform",
        href: "/florix-connect"
      },
      {
        title: "Knowledge Base & FAQs",
        description: "Answers to common IT, cloud & project questions",
        href: "/resources#faqs"
      }
    ]
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const COMPANY_DETAILS = {
  name: "Florix Technologies",
  tagline: "Empowering Businesses Through Smart Technology Solutions",
  description: "Florix Technologies delivers smart, scalable and secure technology solutions that help businesses simplify operations, accelerate growth and stay ahead in a digital-first world.",
  phone: "+91 87 97 43 40 38",
  email: "info@florix.in",
  website: "www.florix.in",
  address: "1st Floor, 53/200, UDAYA Buildings, Vytilla, Kochi, Ernakulam, Kerala 682019, India",
  hours: "Monday – Friday : 9:00 AM – 6:00 PM\nSaturday – Sunday : Closed",
  copyright: "© 2026 Florix Technologies. All rights reserved."
};
