export const profile = {
  name: "Rohit Mandavkar",
  role: "Web Engineer",
  tagline: "Building tools, platforms, and infrastructure for the web.",
  bio: "Computer Science student at BITS Pilani. I build products across the stack, from interfaces to infrastructure, and I am expanding into DevOps and AI/ML.",
  now: "Shipping cybercrate.tech",
};

export const facts = [
  { label: "Based in", value: "India" },
  { label: "Studying", value: "BITS Pilani WILP" },
  { label: "Focus", value: "Web · DevOps · AI/ML" },
  { label: "Editor", value: "Neovim, no autocomplete" },
];

export type SocialKey =
  | "email"
  | "github"
  | "linkedin"
  | "x"
  | "codeberg"
  | "coffee";

export const socials: {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
}[] = [
  {
    key: "email",
    label: "Email",
    handle: "hello@rohitmandavkar.dev",
    href: "mailto:hello@rohitmandavkar.dev",
  },
  {
    key: "github",
    label: "GitHub",
    handle: "@rohitmandavkar",
    href: "https://github.com/rohitmandavkar",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "in/rohitmandavkar",
    href: "https://linkedin.com/in/rohitmandavkar",
  },
  {
    key: "x",
    label: "X",
    handle: "@rohitcpp",
    href: "https://x.com/rohitcpp",
  },
  {
    key: "codeberg",
    label: "Codeberg",
    handle: "Shiranui",
    href: "https://codeberg.org/Shiranui",
  },
  {
    key: "coffee",
    label: "Coffee",
    handle: "buymeacoffee.com/rohit77",
    href: "https://buymeacoffee.com/rohit77",
  },
];

export const work = [
  {
    name: "cybercrate.tech",
    href: "https://cybercrate.tech",
    role: "Founder & Engineer",
    description: "Attack Surface Monitoring platform",
    years: "2024 —",
  },
  {
    name: "MY-CRATE",
    href: "https://my-crate.app",
    role: "Product Engineer",
    description: "Obsidian vault publisher",
    years: "2024 —",
  },
  {
    name: "The Culling Wire",
    href: "https://thecullingwire.com",
    role: "Designer & Engineer",
    description: "JJK-themed newspaper-aesthetic site, hand-coded",
    years: "2024",
  },
];

export const projects: {
  name: string;
  href: string;
  description: string;
  status: "Building" | "Archived";
  tags: string[];
}[] = [
  {
    name: "CYBERDECK",
    href: "https://github.com/rohitmandavkar/cyberdeck",
    description: "Cyberpunk 2077-themed project manager",
    status: "Building",
    tags: ["TypeScript", "React"],
  },
  {
    name: "GRIDCORE",
    href: "https://github.com/rohitmandavkar/gridcore",
    description: "Procedurally generated 3D mini city",
    status: "Building",
    tags: ["3D", "Procedural"],
  },
  {
    name: "Himotoku",
    href: "https://github.com/rohitmandavkar/himotoku",
    description: "Browser-based investigation game",
    status: "Building",
    tags: ["Game", "Web"],
  },
  {
    name: "Leech",
    href: "https://github.com/rohitmandavkar/leech",
    description: "Rust DNS-capture TUI",
    status: "Building",
    tags: ["Rust", "TUI"],
  },
  {
    name: "Minecraft admin dashboard",
    href: "https://github.com/rohitmandavkar/mc-admin",
    description: "Admin and productivity app for Minecraft servers",
    status: "Building",
    tags: ["Dashboard"],
  },
  {
    name: "Adversary DST",
    href: "https://github.com/rohitmandavkar/adversary-dst",
    description: "Deterministic simulation testing framework",
    status: "Archived",
    tags: ["Testing"],
  },
];

export const stack = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML / CSS"],
  },
  {
    category: "Backend & Infra",
    items: ["Node.js", "PostgreSQL", "Docker", "AWS", "Linux"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub Actions", "Figma", "Obsidian"],
  },
];

export const nav = [
  { id: "work", title: "Work" },
  { id: "projects", title: "Projects" },
  { id: "writing", title: "Writing" },
  { id: "stack", title: "Stack" },
];
