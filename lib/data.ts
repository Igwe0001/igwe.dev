// Your WhatsApp number in international format, no "+" or spaces (09013391302 -> 234 + 9013391302)
export const WA_NUMBER = "2349013391302";
export const WA_TEXT = "Hi Igwe, I found your website and I’d like to talk about a project.";
export const WA = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_TEXT)}`;
export const EMAIL = "nwobodoemmanuel479@gmail.com";

// PLACEHOLDERS: replace with your real projects
export const projects = [
  { n: "3D Product Showcase", c: "3D & Motion" }, { n: "Agency Website", c: "Websites" },
  { n: "Analytics Dashboard", c: "Web Apps" }, { n: "Interactive Landing Page", c: "3D & Motion" },
  { n: "Restaurant Website", c: "Websites" }, { n: "Booking App", c: "Web Apps" },
  { n: "Portfolio Template", c: "Websites" }, { n: "WebGL Experiment", c: "3D & Motion" },
];
export const categories = ["All", "Websites", "Web Apps", "3D & Motion"];

export const services = [
  { t: "Front-end Development", d: "Responsive, accessible interfaces built with React.js, Next.js and TypeScript, from Figma designs to production-ready code." },
  { t: "Interactive & 3D Experiences", d: "Animated, immersive web pages using Three.js, WebGL and Framer Motion." },
  { t: "APIs & Integrations", d: "REST APIs, webhooks and third-party services connected to Node.js, Supabase and PostgreSQL back ends, plus n8n workflow automation." },
  { t: "WordPress & Webflow", d: "Sites built on WordPress or Webflow when you want to edit the content yourself." },
];
export const skills = ["React.js", "Next.js", "TypeScript", "Three.js", "Framer Motion", "Node.js", "Supabase", "PostgreSQL", "Git", "Figma", "WordPress", "Webflow"];
export const stack = [
  { t: "Front-end", d: "React.js, Next.js, TypeScript, Three.js, Framer Motion, WebGL" },
  { t: "Back end & APIs", d: "Node.js, Express.js, MongoDB, Supabase, PostgreSQL, Docker, REST APIs, Webhooks" },
  { t: "Tools & CMS", d: "Git/GitHub, n8n, Figma, WordPress, Webflow, Cloudflare" },
];
export const experience = [
  ["2024 — Now", "Front-End Developer", "TalkStuff Digital Services"],
  ["2025 — 2026", "Front-End Developer Intern", "M-S Space"],
  ["2021 — 2022", "Front-End Developer Intern", "Karneek Technologies"],
  ["2018 — 2022", "Computer Technician", "Frankmoore Technologies"],
  ["2019 — 2023", "B.Sc. Computer Science", "University of Abuja"],
];
export const faq = [
  { t: "How does a project start?", d: "Message me on WhatsApp with a few lines about what you need. We’ll talk through scope, timing and budget, then I’ll send a plan." },
  { t: "What do you need from me?", d: "A clear brief or designs (I work from Figma files), your content, and one person for feedback." },
  { t: "Can you work with an existing team or codebase?", d: "Yes. I collaborate with designers and backend developers, and I’m comfortable working in existing Git repositories." },
  { t: "Do you work with clients in other countries?", d: "Yes. I work remotely and keep in touch over WhatsApp or email." },
];
