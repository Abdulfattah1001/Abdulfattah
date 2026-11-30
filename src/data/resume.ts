/**
 * Single source of truth for all resume content.
 *
 * Editing guide:
 *  - Anything wrapped in [brackets] is a PLACEHOLDER — replace it with a real value.
 *  - Keep claims honest: `practical` skill groups are production/hands-on work;
 *    `exploration` groups are study and interest, and are labelled as such.
 */

export type SkillGroupKind = "practical" | "exploration" | "interest";

export interface SkillGroup {
  title: string;
  kind: SkillGroupKind;
  note?: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  url?: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string; placeholder?: boolean }[];
  featured?: boolean;
}

export interface EducationItem {
  credential: string;
  institution: string;
  period: string;
  details: string;
}

export interface ProfileLink {
  label: string;
  value: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "website";
}

export const profile = {
  name: "Aminu Fatai Shina",
  titles: ["Software Engineer", "Systems Architect"],
  founderOf: "Omnyrex",
  location: "Nigeria · Open to remote",
  availability: "Open to remote, hybrid and on-site roles",
  statement:
    "I don't just build applications. I understand the systems, architectures, and infrastructure that make them possible.",
  // Executive-style professional summary
  summary:
    "Software engineer focused on systems engineering, software architecture and real-time communication infrastructure. I build interconnected platforms rather than isolated applications, and I work to understand software beneath its abstractions — from backend services and distributed-systems concepts down to computer architecture and low-level execution. As founder of Omnyrex, I own technical direction and have designed and shipped production communication infrastructure, including an XMPP-based messaging platform with end-to-end encryption and multi-device synchronization. Final-year Computer & Communication Engineering student combining a strong electronics and systems foundation with hands-on backend, Android and protocol-level engineering.",
  roleTargets: [
    "Software Engineer",
    "Backend Engineer",
    "Android Engineer",
    "Systems Engineer",
    "Software Architect",
    "Distributed Systems Engineer",
  ],
} as const;

export const links: ProfileLink[] = [
  {
    label: "Email",
    value: "aminufattah6@gmail.com",
    href: "mailto:aminufattah6@gmail.com",
    kind: "email",
  },
  {
    label: "GitHub",
    value: "github.com/Abdulfattah1001",
    href: "https://github.com/Abdulfattah1001",
    kind: "github",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/abdulfattah-ameen",
    href: "https://www.linkedin.com/in/abdulfattah-ameen-1b1887264/",
    kind: "linkedin",
  },
  {
    label: "Company",
    value: "omnyrex.com",
    href: "https://omnyrex.com",
    kind: "website",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Software Architecture & Systems",
    kind: "practical",
    skills: [
      "Software architecture & system design",
      "Distributed systems concepts",
      "API design & integration",
      "Concurrency & asynchronous programming",
      "Application performance optimization",
      "Production deployment & maintenance",
    ],
  },
  {
    title: "Backend Engineering",
    kind: "practical",
    skills: [
      "Node.js control-plane services",
      "Firebase Auth (ID-token auth)",
      "Firestore, MySQL & PostgreSQL",
      "Redis (caching, token rotation)",
      "S3-compatible media pipelines (Sharp, ffmpeg)",
      "Rate limiting, logging & scheduled jobs",
    ],
  },
  {
    title: "Real-Time & Communication Infrastructure",
    kind: "practical",
    skills: [
      "XMPP (roster, presence, OOB media — XEP-0237 / XEP-0066)",
      "Signal Protocol & end-to-end encryption",
      "Message delivery, read states & synchronization",
      "Group messaging architecture",
      "Audio & video via Twilio",
      "Multi-device & offline considerations",
    ],
  },
  {
    title: "Android Engineering",
    kind: "practical",
    skills: [
      "Kotlin & Jetpack Compose",
      "Mobile application architecture",
      "State management",
      "Background processing & FCM",
      "Room / local persistence",
      "Multimedia integration",
    ],
  },
  {
    title: "Languages",
    kind: "practical",
    skills: ["C++", "Go", "Kotlin", "Java", "TypeScript", "JavaScript", "x86 Assembly"],
  },
  {
    title: "Systems, Hardware & Low-Level",
    kind: "exploration",
    note: "Study & hands-on exploration — not presented as production experience.",
    skills: [
      "Computer architecture",
      "Operating systems (personal OS experiment)",
      "Embedded C/C++",
      "Arduino & ESP32 microcontrollers",
      "FreeRTOS concepts",
      "Cryptography fundamentals",
    ],
  },
  {
    title: "Areas of Active Interest",
    kind: "interest",
    note: "Directions I actively read and experiment in.",
    skills: [
      "Artificial Intelligence & LLMs",
      "Robotics",
      "Distributed infrastructure",
      "Digital communication systems",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Founder & Software Engineer",
    org: "Omnyrex",
    url: "https://omnyrex.com",
    location: "Remote",
    period: "2025 – Present",
    summary:
      "Technology company building interconnected digital infrastructure across communication, commerce, AI and robotics — designed so products operate within a shared ecosystem rather than as isolated apps.",
    highlights: [
      "Own product and technical direction, and the architecture of the platform's communication infrastructure.",
      "Designed and built the Omnyrex messaging platform: a Node.js control plane for auth, conversation state and media, with XMPP handling real-time delivery.",
      "Made core architectural decisions around end-to-end encryption, message synchronization and delivery semantics.",
      "Evaluated and integrated third-party infrastructure (authentication, media, real-time communication) against reliability and cost constraints.",
      "Drove features to production readiness and maintained them in a live product.",
      "Extended the architecture toward interconnected commerce, exploring how messaging, marketplace and payments share one ecosystem.",
    ],
  },
  {
    role: "DevOps Intern",
    org: "HNG Internship",
    location: "Remote",
    period: "Completed",
    summary:
      "Remote internship on the DevOps track.",
    highlights: [
      "Completed the DevOps track of the HNG Internship",
      "Implements a CI/CD using Github Actions",
      "Configure a remote server using Ansible and terraform"
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Omnyrex Messaging",
    tagline: "Production real-time messaging platform",
    featured: true,
    description:
      "The flagship engineering effort behind Omnyrex: a WhatsApp-style instant-messaging platform built on an XMPP real-time delivery layer with a Node.js control plane. It demonstrates end-to-end ownership of communication infrastructure — from protocol-level delivery semantics to backend services and an Android client.",
    highlights: [
      "Hybrid architecture: Node.js control plane (auth, conversation state, media, group metadata) with XMPP for real-time delivery.",
      "End-to-end encryption using Signal Protocol, with recipient-specific encryption strategies for status/media.",
      "Hybrid lazy contact discovery — client-side phone-number hashing, server-side matching, local caching, and XMPP roster entries created only when a real chat relationship begins.",
      "Presence handled through the standard roster handshake with XEP-0237 roster versioning; media embedded via XEP-0066 OOB.",
      "Auth via RS256 JWTs carrying XMPP `jid` claims, with rotating refresh tokens in Redis + PostgreSQL.",
      "Pluggable S3-compatible media pipeline (Sharp for images, ffmpeg for audio/video) and FCM push with stale-token pruning.",
      "Performance work: replaced sequential membership checks with batched Redis `SMISMEMBER`, pipelined operations and parallelized reads to optimize phonebook sync.",
      "Android client in Kotlin / Jetpack Compose with Room persistence.",
    ],
    stack: ["Node.js", "XMPP", "Signal Protocol", "Kotlin", "Jetpack Compose", "Redis", "PostgreSQL", "Firestore", "Twilio"],
    links: [{ label: "Omnyrex", href: "https://omnyrex.com" }],
  },
  {
    name: "Stream",
    tagline: "End-to-end encrypted social platform",
    description:
      "A privacy-first social platform built around end-to-end encryption, applying protocol-level communication engineering to a social, rather than purely messaging, product.",
    highlights: [
      "End-to-end encryption built on the Signal Protocol.",
      "XMPP-based real-time communication layer.",
      "Android client in Jetpack Compose.",
    ],
    stack: ["Signal Protocol", "XMPP", "Kotlin", "Jetpack Compose"],
  },
  {
    name: "Omnyrex Commerce",
    tagline: "Multi-seller marketplace",
    description:
      "A multi-seller e-commerce platform: a central product catalog where independent sellers attach their own offers and pickup locations, with escrow-style payment handling so funds are held until an order is confirmed.",
    highlights: [
      "Central catalog with seller-attached offers and pickup locations.",
      "Node.js + Firestore backend with an Android Jetpack Compose client.",
      "Terminal Africa as the courier/shipping interface.",
      "Payments via OPay and Paystack, with an escrow step holding customer funds until order confirmation.",
    ],
    stack: ["Node.js", "Firestore", "Kotlin", "Jetpack Compose", "Paystack", "OPay"],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=mobi.diaspora.app&pcampaignid=web_share", placeholder: true },
    ],
  },
  {
    name: "Diaspora",
    tagline: "Published Android application",
    description:
      "A published Android application available on the Google Play Store. Diaspora is a Social media platform, that allows migrants outside the africa continent to connect  and associate",
    highlights: [
      "Architect a real-time communication between the users",
      "Reduce the time taken to search for taken username in a table contains thousands or rows using Bloom filter",
    ],
    stack: ["Kotlin", "Android"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=mobi.diaspora.app&pcampaignid=web_share", placeholder: true }],
  },
  {
    name: "C++ Key-Value Storage Engine",
    tagline: "Storage internals from scratch",
    description:
      "A custom key-value storage engine written in C++, built to understand database internals and on-disk data structures directly rather than through an abstraction.",
    highlights: [
      "Simplified B-Tree index for ordered key lookups.",
      "Hands-on exploration of storage-engine design and memory layout.",
    ],
    stack: ["C++"],
  },
  {
    name: "Distributed Search Engine",
    tagline: "Indexing & retrieval at the systems level",
    description:
      "A distributed search engine built to explore indexing, retrieval and distribution of a data-intensive workload.",
    highlights: [
      "Inverted-index construction over a document corpus.",
      "Node.js services backed by LevelDB for persistence.",
    ],
    stack: ["Node.js", "LevelDB"],
  },
  {
    name: "Sulex",
    tagline: "Offline-first point-of-sale",
    description:
      "An offline-first point-of-sale system for hospitality, designed to keep working without a reliable network connection and reconcile when connectivity returns.",
    highlights: [
      "Offline-first architecture with local SQLite persistence.",
      "Built in Go for a single, portable deployable.",
    ],
    stack: ["Go", "SQLite"],
  },
];

export const education: EducationItem[] = [
  {
    credential: "B.Eng, Computer & Communication Engineering",
    institution: "Abubakar Tafawa Balewa University",
    period: "Expected 2028 · Final-year standing",
    details:
      "Engineering foundation spanning computer systems, communication technologies, electronics and hardware–software integration — directly relevant to protocol engineering, embedded work and systems architecture.",
  },
];

export const certifications: string[] = [
  "CS50: Introduction to Computer Science — HarvardX",
  "Cisco Cybersecurity Training",
];
