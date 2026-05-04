

export const personalInfo = {
  name: "Swanandini Kamble",
  role: "Front-End Developer",
  tagline: "Building fast, scalable React apps. Performance-obsessed.",
  description:
    "Front-End Developer from Pune with hands-on experience building 7+ production React apps. I care deeply about performance, clean component architecture, and user experience.",
  email: "swanandinikamble@gmail.com",
  phone: "+91-9075943169",
  location: "Pune, Maharashtra",
  // REPLACE THESE with your real URLs
  linkedin: "https://www.linkedin.com/in/swanandini-kamble2004/",
  github: "https://github.com/swanandiniKamble",
  lighthouseBefore: 65,
  lighthouseAfter: 90,
}

// Skills grouped by category
export const skills = [
  {
    id: 1,
    category: "Frontend",
    icon: "⚛",
    variant: "purple",
    items: ["React.js", "TypeScript", "JavaScript ES6+", "HTML5", "CSS3", "Tailwind CSS", "Context API","Bootstrap"],
  },
  {
    id: 2,
    category: "Backend & APIs",
    icon: "⚙",
    variant: "teal",
    items: ["Node.js", "Express.js", "REST API Development", "MySQL", "MongoDB","Java","Firebase","Postman","Python"],
  },
  {
    id: 3,
    category: "Performance",
    icon: "⚡",
    variant: "purple",
    items: ["Lazy Loading", "Code Splitting", "Image Optimization", "Lighthouse Audits"],
  },
  {
    id: 4,
    category: "Mobile & Deploy",
    icon: "📱",
    variant: "coral",
    items: ["Android Studio", "WebView Apps", "Vercel", "Netlify", "Git & GitHub"],
  },
]

// Your live projects — add/remove as you build more
export const projects = [
  {
    id: 1,
    number: "01",
    category: "E-Commerce Platform",
    title: "1VisiionKart",
    description:
      "Full-featured e-commerce frontend with product catalog, filtering, search, and cart. Built with Context API for complex state management across components.",
    url: "https://www.1visiionkart.com",
    github: null, // add if public
    highlight: "Lighthouse 90+",
    tags: ["React.js", "Tailwind CSS", "Context API", "REST API", "Lazy Loading"],
    featured: true,
  },
  {
    id: 2,
    number: "02",
    category: "Service Booking Platform",
    title: "1VisiionFamily",
    description:
      "Multi-step service booking interface with dynamic routing, API-driven listings, and custom form validation using controlled components.",
    url: "https://www.1visiionfamily.com",
    github: null,
    highlight: null,
    tags: ["React.js", "Dynamic Routing", "Form Validation", "REST API"],
    featured: true,
  },
  {
    id: 3,
    number: "03",
    category: "Business Website",
    title: "SAEE Catering",
    description:
      "Mobile-first responsive site with aggressive performance work — image optimization, lazy loading, and semantic accessibility improvements.",
    url: "https://www.saeecatering.com",
    github: null,
    highlight: "65 → 90+ Lighthouse",
    tags: ["React.js", "Mobile-first", "Lazy Loading", "Accessibility"],
    featured: false,
  },
  {
    id: 4,
    number: "04",
    category: "Service Platform",
    title: "Durustiwala",
    description:
      "Accessible service platform with semantic HTML, keyboard navigation, and clean reusable component architecture.",
    url: "https://www.durustiwala.com",
    github: null,
    highlight: null,
    tags: ["React.js", "Accessibility", "Semantic HTML", "Reusable Components"],
    featured: false,
  },
  {
    id: 5,
    number: "05",
    category: "Android Apps",
    title: "WebView Mobile Apps",
    description:
      "Native Android wrappers for 1VisiionKart and 1VisiionFamily — with JS bridge, back navigation, error handling, and loading indicators.",
    url: null,
    github: null,
    highlight: null,
    tags: ["Android Studio", "WebView", "Java", "JavaScript Bridge"],
    featured: false,
  },
]

export const experience = [
  {
    id: 1,
    role: "Front-End Developer",
    company: "Darshan Productions",
    location: "Pune",
    period: "Dec 2025 — Present",
    current: true,
    bullets: [
      "Shipped 7+ live client websites across e-commerce, catering, and service verticals",
      "Improved Lighthouse score from ~65 to 90+ by optimizing assets, lazy loading, and reducing render-blocking resources",
      "Built reusable component library (cards, carousels, forms) used across all projects",
      "Integrated REST APIs for dynamic data and form handling",
      "Collaborated with backend devs and designers on UI/UX improvements",
    ],
  },
]

export const education = [
  {
    id: 1,
    degree: "Master of Computer Applications (MCA)",
    institution: "Pimpri Chinchwad University",
    period: "Expected May 2026",
    score: "SGPA: 8.48",
    courses: "Data Structures · DBMS · Web Technologies · Software Engineering",
  },
  {
    id: 2,
    degree: "Bachelor of Commerce (Computer Applications)",
    institution: "RTM Nagpur University",
    period: "June 2024",
    score: "CGPA: 7.83",
    courses: null,
  },
]

export const certifications = [
  "Web Development — Webdroid Edutech",
  "Java Full Stack Development — Webdroid Edutech",
]
