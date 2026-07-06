import { ServiceCard, ProjectCard, ProcessStep } from "./types";

export const servicesData: ServiceCard[] = [
  {
    id: 1,
    title: "GoHighLevel Website Development",
    description: "Custom websites, landing pages, funnels, forms, checkout flows, and lead capture pages built inside GoHighLevel.",
    iconName: "Globe",
    color: "cyan"
  },
  {
    id: 2,
    title: "Backend Workflows & Automation",
    description: "Automated lead routing, internal notifications, pipelines, tagging, email workflows, follow-ups, and CRM systems.",
    iconName: "Cpu",
    color: "purple"
  },
  {
    id: 3,
    title: "Full-Stack Website Development",
    description: "Responsive websites with clean UI, functional backend logic, and scalable structure.",
    iconName: "Code",
    color: "cyan"
  },
  {
    id: 4,
    title: "Dashboard Development",
    description: "Custom dashboards for business tracking, client data, sales activity, mortgage workflows, and reporting.",
    iconName: "LayoutDashboard",
    color: "purple"
  },
  {
    id: 5,
    title: "Python Automation Tools",
    description: "Custom Python tools that extract, organize, scan, and process business data.",
    iconName: "Terminal",
    color: "cyan"
  },
  {
    id: 6,
    title: "CRM & Pipeline Setup",
    description: "Opportunity pipelines, contact segmentation, lead tracking, workflow triggers, and follow-up systems.",
    iconName: "Settings",
    color: "purple"
  }
];

export const projectsData: ProjectCard[] = [
  {
    id: 1,
    title: "GoHighLevel Website & Workflow System",
    description: "Built website pages, lead capture forms, CRM tagging, backend workflows, opportunity pipelines, and internal notifications for different lead types.",
    tags: ["GoHighLevel", "Funnels", "CRM Workflows", "API triggers"],
    category: "GoHighLevel Ecosystem",
    imageAlt: "A high-tech digital screenshot of a sophisticated website dashboard with glowing cyan data lines, glassmorphic UI elements, and a clean automation workflow diagram in the background.",
    imageUrl: "/src/assets/images/regenerated_image_1782889904436.png",
    externalUrl: "https://www.uplending.ca",
    buttonText: "Visit website"
  },
  {
    id: 2,
    title: "PDF Editor Tool",
    description: "A highly-functional PDF editor and document builder built with React + TypeScript + Vite + Tailwind CSS. Supports client-side form field placement, custom page formatting, and interactive layout assembly directly in the browser.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    category: "Web Application",
    imageAlt: "A highly-polished visual of a PDF editor tool showing an interactive workspace with document layout options, custom inputs, and dynamic styling controls.",
    imageUrl: "/src/assets/images/regenerated_image_1783181019802.png",
    externalUrl: "https://pdfdoer.vercel.app/",
    buttonText: "Live App"
  },
  {
    id: 3,
    title: "Python Mortgage Document Extractor",
    description: "Built a Python automation tool that scans mortgage documents and extracts key details such as renewal dates, mortgage amount, client name, and rate type. The tool can scan files from Google Drive or run locally from a folder, then organize the extracted data into Google Sheets.",
    tags: ["Python", "OCR Automation", "Google Sheets API", "Drive API"],
    category: "Python Automation",
    imageAlt: "A minimalist abstract visualization of code and data flow. Vertical light beams represent data extraction, with subtle Python logos and terminal symbols integrated into a matrix-like dark digital space with vibrant cyan accents.",
    imageUrl: "/src/assets/images/regenerated_image_1782980963156.png",
    externalUrl: "https://ai-document-extractor-demo.vercel.app/",
    buttonText: "Live Demo"
  },
  {
    id: 4,
    title: "GoHighLevel Lead Management Workflow",
    description: "A robust, fully automated lead management workflow designed so no lead falls through the cracks. It instantly creates pipeline opportunities, personalizes outgoing emails to incoming prospects, and sends immediate notifications to the internal team so that leads are responded to within seconds.",
    tags: ["GoHighLevel", "Lead Management", "CRM Workflows", "Email Personalization"],
    category: "GoHighLevel Ecosystem",
    imageAlt: "A highly-polished flowchart visualization of a CRM automated workflow tracking lead intake, instant pipeline opportunity creation, customized email replies, and real-time slack/push notifications.",
    imageUrl: "/src/assets/images/regenerated_image_1783338744125.png"
  }
];

export const skillsList: string[] = [
  "Full-Stack Development",
  "GoHighLevel",
  "Website Development",
  "Landing Pages",
  "Sales Funnels",
  "Backend Workflows",
  "CRM Automation",
  "Pipeline Setup",
  "Forms & Lead Capture",
  "Email Notifications",
  "Python",
  "Google Sheets Automation",
  "Google Drive Automation",
  "Dashboard Design",
  "HTML",
  "CSS",
  "JavaScript",
  "API Integration",
  "Business Process Automation"
];

export const processSteps: ProcessStep[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Discovery",
    description: "I understand the business goal, users, lead flow, and backend process.",
    iconName: "Search",
    color: "cyan"
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Website Build",
    description: "I design and build clean, responsive, high-converting website pages or funnels.",
    iconName: "Layers",
    color: "purple"
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Workflow Setup",
    description: "I connect forms, tags, pipelines, notifications, automations, and CRM actions.",
    iconName: "GitCommit",
    color: "cyan"
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Testing",
    description: "I test forms, triggers, routing logic, notifications, and end-to-end data flow.",
    iconName: "CheckCircle2",
    color: "purple"
  },
  {
    id: "step-5",
    stepNumber: "05",
    title: "Launch & Improve",
    description: "I refine the system so it becomes easier to manage and more effective for the business.",
    iconName: "TrendingUp",
    color: "cyan"
  }
];
