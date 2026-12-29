const BLOG_POSTS = [
  {
    id: "modern-css-grid-patterns",
    title: "Modern CSS Grid Patterns Every Frontend Intern Should Know",
    excerpt: "Stop fighting floats and nested wrappers. Learn responsive intrinsic grids, fluid typography, and clean card layouts in minutes.",
    category: "Engineering",
    tags: ["CSS", "Responsive", "Frontend"],
    author: "Aarav Mehta",
    date: "2026-12-20",
    readTime: "6 min read",
    featured: true,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    content: [
      { type: "p", text: "Building responsive layouts used to require complex media-query chains and brittle width calculations. Modern CSS Grid lets you declare flexible, self-adapting interfaces with just a few lines of code." },
      { type: "h2", text: "1. The Auto-Fit Card Grid" },
      { type: "p", text: "Using repeat(auto-fit, minmax(260px, 1fr)) creates a grid that automatically wraps cards cleanly from desktop monitors down to small phones without writing breakpoint overrides." },
      { type: "h2", text: "2. Consistent Spacing with Gap" },
      { type: "p", text: "The gap property eliminates outer margin hacks on cards and keeps vertical and horizontal rhythm predictable across every screen size." }
    ]
  },
  {
    id: "designing-readable-blogs",
    title: "Designing Editorial Blogs People Actually Want to Read",
    excerpt: "Line length, visual hierarchy, whitespace, and contrast choices that turn dense articles into effortless reading experiences.",
    category: "Design",
    tags: ["UI/UX", "Typography", "Accessibility"],
    author: "Nisha Verma",
    date: "2026-12-16",
    readTime: "5 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Great content still gets skipped if the page feels cramped. Comfortable line lengths around 65–75 characters and generous line-height dramatically reduce eye strain." },
      { type: "h2", text: "Prioritize Contrast & Calm Color" },
      { type: "p", text: "Support both light and dark themes using CSS custom properties so readers can pick whatever feels best for their environment." }
    ]
  },
  {
    id: "localstorage-best-practices",
    title: "Using Local Storage Without Breaking Your Web App",
    excerpt: "Practical tips for JSON serialization, schema versioning, and graceful error handling in client-side JavaScript apps.",
    category: "Engineering",
    tags: ["JavaScript", "Web APIs", "Frontend"],
    author: "Rohan Kapoor",
    date: "2026-12-12",
    readTime: "4 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Local Storage is perfect for lightweight persistence such as theme preferences, saved comments, and drafts. Always wrap JSON.parse calls inside try/catch blocks so corrupted entries never crash your UI." },
      { type: "h2", text: "Version Your Keys" },
      { type: "p", text: "Append a version suffix like _v1 to your storage keys so future schema updates stay clean and predictable." }
    ]
  },
  {
    id: "landing-your-first-internship",
    title: "How to Make Your Frontend Internship Portfolio Stand Out",
    excerpt: "Recruiters spend less than 60 seconds reviewing a portfolio. Here is how to present clean code, live demos, and clear storytelling.",
    category: "Career",
    tags: ["Portfolio", "Internship", "Career"],
    author: "Priya Nair",
    date: "2026-12-08",
    readTime: "5 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Instead of ten tiny clones, showcase three polished projects with responsive layouts, accessible controls, and well-structured README files explaining your design decisions." },
      { type: "h2", text: "Show Polish in the Details" },
      { type: "p", text: "Empty states, keyboard accessibility, dark mode, and clean mobile navigation immediately signal production-minded thinking." }
    ]
  },
  {
    id: "accessible-navigation-bars",
    title: "Building Accessible Navigation Bars for Every Device",
    excerpt: "Semantic landmarks, clear focus states, and mobile-friendly menus that work smoothly with keyboards and screen readers.",
    category: "Design",
    tags: ["Accessibility", "HTML", "UI/UX"],
    author: "Aarav Mehta",
    date: "2026-12-03",
    readTime: "4 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Start with semantic <header> and <nav> elements paired with aria-label attributes. Always ensure buttons for mobile drawers and theme toggles have readable labels." }
    ]
  },
  {
    id: "vanilla-js-state-management",
    title: "Clean State Management in Vanilla JavaScript",
    excerpt: "You don't always need a heavy framework to build interactive search, filtering, and pagination cleanly.",
    category: "Engineering",
    tags: ["JavaScript", "Architecture", "Frontend"],
    author: "Rohan Kapoor",
    date: "2026-11-28",
    readTime: "6 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Keep a single source of truth for active filters, search queries, and pagination counts. Whenever state changes, re-run one pure render function to keep the DOM in sync." }
    ]
  },
  {
    id: "dark-mode-css-tokens",
    title: "Implementing Flicker-Free Dark Mode with CSS Variables",
    excerpt: "Structure your color tokens properly so switching themes feels intentional, balanced, and easy on the eyes.",
    category: "Design",
    tags: ["CSS", "UI/UX", "Accessibility"],
    author: "Nisha Verma",
    date: "2026-11-22",
    readTime: "3 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Define semantic tokens like --bg, --surface, --text, and --border on :root, then override them under [data-theme='dark']. Avoid pure #000 backgrounds in favor of deep slate tones." }
    ]
  },
  {
    id: "preparing-for-frontend-interviews",
    title: "5 Frontend Interview Concepts Worth Mastering This Week",
    excerpt: "Event delegation, debouncing, CSS specificity, semantic HTML, and how to explain your side projects with confidence.",
    category: "Career",
    tags: ["Interview", "JavaScript", "Career"],
    author: "Priya Nair",
    date: "2026-11-15",
    readTime: "7 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    content: [
      { type: "p", text: "Interviewers love candidates who understand fundamentals deeply. Be ready to walk through how your blog handles filtering, pagination, and responsive grids without external libraries." }
    ]
  }
];
