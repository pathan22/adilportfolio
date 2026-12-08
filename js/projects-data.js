window.AGENCY_PROJECTS = [
  {
    id: "tharun-scientific",
    title: "Tharun Scientific",
    subtitle: "Business Website & Scientific Product Management System",
    status: "Completed",
    category: "completed",
    year: "Live Production",
    image: "assets/images/tharunscientific.png",
    imageAlt: "Tharun Scientific business website and product management interface",
    summary:
      "Full-featured business web platform and scientific product management system built to streamline laboratory supply discovery, catalogue management, and internal operations.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Firebase Auth",
      "Cloudflare R2",
      "AI Assistant"
    ],
    liveUrl: "https://tharunscientific.onrender.com/",
    githubUrl: "https://github.com/pathan22/tharunscientific.git",
    implementedFeatures: [
      "Structured scientific product catalogue with responsive browsing",
      "Dedicated admin panel for catalogue and business operations",
      "Firebase authentication for secure administrative access",
      "Bulk catalogue import workflows for onboarding product records",
      "Cloudflare R2 object storage integration for product media and assets",
      "Integrated AI assistant for product and workflow assistance",
      "Inventory-related workflows for tracking stock and updates"
    ],
    plannedFeatures: [],
    caseStudy: {
      problem:
        "Managing an expanding catalogue of scientific products manually made product updates, media asset handling, and inventory coordination slow and fragmented across static pages.",
      solution:
        "Engineered a unified business website paired with an authenticated admin panel, bulk catalogue import pipeline, Cloudflare R2 media storage, and an AI assistant to simplify both customer browsing and internal catalogue workflows.",
      architectureHighlights: [
        "Role-gated admin management backed by Firebase authentication",
        "Scalable media asset storage offloaded to Cloudflare R2",
        "Automated catalogue import tooling paired with inventory workflows"
      ]
    }
  },
  {
    id: "adil-ai",
    title: "Adil AI",
    subtitle: "Personal AI Chatbot Web Application",
    status: "Completed",
    category: "completed",
    year: "Live Production",
    image: "assets/images/adilai.png",
    imageAlt: "Adil AI personal chatbot web application interface",
    summary:
      "Responsive personal AI chatbot web application featuring a clean conversational interface, smooth UI animations, and a Python Flask backend.",
    techStack: ["HTML", "CSS", "JavaScript", "Python", "Flask"],
    liveUrl: "https://adilai.onrender.com/",
    githubUrl: "https://github.com/pathan22/adilai.git",
    implementedFeatures: [
      "Interactive conversational web UI with smooth frontend animations",
      "Responsive layout tailored for desktop and mobile browsers",
      "Python and Flask server backend handling chat request routing",
      "Live web deployment hosted on Render with public GitHub repository"
    ],
    plannedFeatures: [],
    caseStudy: null
  },
  {
    id: "health-ai",
    title: "Health AI",
    subtitle: "AI-Powered Health Information & Report-Understanding Project",
    status: "Live Project",
    category: "completed",
    year: "Live on Render",
    image: "assets/images/health_ai_visual.jpg",
    imageAlt: "Healthcare AI visualization representing health information and report analysis",
    summary:
      "AI-powered health information and report-understanding project designed to help users explore health information and make sense of medical reports in clear language.",
    techStack: ["HTML", "CSS", "JavaScript", "AI Integration"],
    liveUrl: "https://healthai-of1x.onrender.com",
    githubUrl: null,
    implementedFeatures: [
      "AI-powered health information interface",
      "Report-understanding assistance workflow",
      "Responsive web application deployed live on Render"
    ],
    plannedFeatures: [],
    caseStudy: {
      problem:
        "Medical reports and health terminology are often difficult for everyday users to interpret quickly without clear, plain-language explanations.",
      solution:
        "Built Health AI, an AI-powered health information and report-understanding web application deployed live on Render to help users explore health topics and understand report details clearly.",
      architectureHighlights: [
        "Focused AI-assisted health information and report-explanation workflow",
        "Responsive web layout accessible across desktop and mobile devices",
        "Live web deployment hosted on Render"
      ]
    }
  },
  {
    id: "gym-management-saas",
    title: "Gym Management SaaS",
    subtitle: "Multi-Tenant Fitness Operations Platform (Upcoming Concept)",
    status: "Upcoming Concept",
    category: "upcoming",
    year: "Concept Stage",
    image: "assets/images/gym.png",
    imageAlt: "Titan Fitness prototype reference informing the upcoming Gym Management SaaS concept",
    summary:
      "Upcoming SaaS platform concept evolving from the earlier Titan Fitness web project, aimed at giving independent gyms unified member management, plan billing, and attendance tracking.",
    techStack: ["Web Platform", "Admin Dashboard", "Billing Workflows", "Python / Node"],
    liveUrl: null,
    githubUrl: null,
    referenceProject: {
      title: "Titan Fitness (Earlier Web Prototype)",
      liveUrl: "https://titan-fitness-pyqv.onrender.com/",
      githubUrl: "https://github.com/pathan22/gym.git"
    },
    implementedFeatures: [
      "Prior single-gym marketing & membership UI prototype (Titan Fitness)"
    ],
    plannedFeatures: [
      "Multi-branch member directory, subscription tiers, and renewal alerts",
      "Automated invoice generation and attendance check-in dashboard",
      "Trainer scheduling and retention analytics for gym owners"
    ],
    caseStudy: null
  }
];
