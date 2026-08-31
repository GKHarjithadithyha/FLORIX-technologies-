export interface FAQItem {
  id: string;
  category: "General" | "Services & Solutions" | "Consultation & Process" | "Technology & Security";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  "General",
  "Services & Solutions",
  "Consultation & Process",
  "Technology & Security"
] as const;

export const FAQS: FAQItem[] = [
  {
    id: "gen-1",
    category: "General",
    question: "What does Florix Technologies do?",
    answer: "Florix Technologies provides integrated technology solutions including IT managed services, cloud, software development, infrastructure, business automation and professional training to help businesses simplify operations and accelerate growth."
  },
  {
    id: "gen-2",
    category: "General",
    question: "Which industries do you serve?",
    answer: "We deliver specialized technology solutions for Corporate & SMEs, Healthcare, Education, Retail & E-Commerce, Manufacturing & Industrial, Hospitality & Tourism, and Professional Services."
  },
  {
    id: "gen-3",
    category: "General",
    question: "Where is Florix Technologies located?",
    answer: "Our headquarters is located at 1st Floor, 53/200, UDAYA Buildings, Vytilla, Kochi, Ernakulam, Kerala 682019, India. We serve clients across regional and global markets."
  },
  {
    id: "gen-4",
    category: "General",
    question: "Can I choose individual services instead of a complete package?",
    answer: "Yes. You can engage Florix for a specific service — such as website development, managed IT, cloud migration, AI chatbots, or hardware setup — or choose a comprehensive Business Solution Package."
  },
  {
    id: "serv-1",
    category: "Services & Solutions",
    question: "Do you provide customized solutions?",
    answer: "Absolutely. Every business has unique workflows and objectives. We analyze your requirements and tailor software, cloud infrastructure, and IT setups specifically to your operational model."
  },
  {
    id: "serv-2",
    category: "Services & Solutions",
    question: "Do you offer ongoing support after project completion?",
    answer: "Yes. We provide 24/7 monitoring, preventative maintenance, technical helpdesk support, system updates, and Annual Maintenance Contracts (AMC) to ensure long-term stability."
  },
  {
    id: "serv-3",
    category: "Services & Solutions",
    question: "Can Florix help businesses with digital transformation?",
    answer: "Yes. Digital transformation is a core strength. We modernize legacy software, automate manual workflows, implement AI solutions, and migrate data to secure cloud environments."
  },
  {
    id: "proc-1",
    category: "Consultation & Process",
    question: "How do I get started with Florix?",
    answer: "Getting started is easy: book a free consultation through our online wizard or contact us directly. We will discuss your goals, evaluate your technology needs, and propose a structured roadmap."
  },
  {
    id: "proc-2",
    category: "Consultation & Process",
    question: "How long does a typical project take?",
    answer: "Timelines depend on project scope. Basic cloud setups or websites typically take 2–3 weeks, while enterprise software or custom digital transformations range from 6 to 12 weeks with phased milestones."
  },
  {
    id: "proc-3",
    category: "Consultation & Process",
    question: "Will I have a dedicated point of contact?",
    answer: "Yes. Every client is assigned a dedicated technical project lead and account manager who coordinate all engineering deliverables and provide regular progress updates."
  },
  {
    id: "sec-1",
    category: "Technology & Security",
    question: "How do you ensure data security and privacy?",
    answer: "We adhere to industry-standard cybersecurity best practices: multi-factor authentication, end-to-end encryption at rest and in transit, strict access control matrices, and automated backup redundancies."
  },
  {
    id: "sec-2",
    category: "Technology & Security",
    question: "Do you work with the latest technologies?",
    answer: "Yes. Our engineering stack leverages Next.js, React, TypeScript, Microsoft Azure, AWS, Microsoft 365, modern generative AI models, and enterprise networking hardware from certified leaders."
  },
  {
    id: "sec-3",
    category: "Technology & Security",
    question: "How is pricing structured?",
    answer: "We offer transparent pricing models: fixed-price milestone packages for software and infrastructure projects, and predictable monthly SLA tiers for Managed IT and AMC support."
  }
];
