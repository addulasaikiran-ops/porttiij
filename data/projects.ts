export const EMAIL = "addulasrihari@gmail.com";
export const GITHUB = "https://github.com/addulasaikiran-ops";
export const LINKEDIN = "https://www.linkedin.com/in/sai-kiran-addula-36708b378/";
export const SPORTSLINK_LIVE = "https://sportslink.up.railway.app";
export const MOOG_LIVE = "https://moog-1-0.vercel.app";

export type Project = {
  id: string; index: string; name: string; status: "Built" | "In Progress";
  statusLabel: string; stack: string[]; outcome: string; bullets: string[];
  live?: string; source?: string;
  caseStudy: { problem: string; built: string; works: string[]; prototype: string[]; challenges: string[]; lessons: string[] };
};

export const PROJECTS: Project[] = [
  {
    id: "sportslink", index: "01", name: "SportsLink", status: "In Progress", statusLabel: "In Progress",
    stack: ["Next.js", "React", "JavaScript", "Java", "Spring Boot", "REST APIs", "Supabase", "PostgreSQL"],
    outcome: "Sports networking platform with member auth, discovery, and community feed.",
    bullets: [
      "Implemented member sign-up/login and profile workflows using Supabase auth.",
      "Built frontend workflows for member discovery, networking and community feed.",
      "Developed Spring Boot REST APIs for profiles, posts, follows and conversations (29 documented operations).",
      "Integrated selected authenticated workflows; further integration in progress."
    ],
    live: SPORTSLINK_LIVE, source: "https://github.com/addulasaikiran-ops/SportsLink",
    caseStudy: {
      problem: "Sports people need a focused place to find each other, share progress, and build community — not another generic social feed.",
      built: "A full-stack platform with member accounts, profiles, discovery, networking, and a community feed. The frontend is Next.js 15 / React 19; Supabase handles auth and Postgres data; Spring Boot provides REST APIs.",
      works: ["Auth", "Profiles", "Directory"], prototype: ["Messaging", "Opportunities", "Events"],
      challenges: ["Keeping Supabase auth and Spring Boot API responsibilities clear.", "Designing profile, post, follow and conversation APIs that stay consistent.", "Integrating authenticated flows incrementally without breaking what already works."],
      lessons: ["Ship the authenticated core first, then extend.", "Document API operations so frontend and backend stay aligned.", "Honest status labels keep a project credible while it is still growing."]
    }
  },
  {
    id: "sriram-travels", index: "02", name: "Sriram Travels", status: "Built", statusLabel: "Built",
    stack: ["Next.js", "Cloudflare", "OpenNext"],
    outcome: "Travel website with enquiry flow that creates a WhatsApp message.",
    bullets: ["Customer-facing site for local/outstation rides, family/group travel, towing/recovery enquiries.", "Enquiry form handles towing vs travel fields and builds a WhatsApp message."],
    source: "https://github.com/addulasaikiran-ops/sriramweb",
    caseStudy: {
      problem: "A travel service needs a simple way for visitors to describe a ride and start the conversation without a heavy booking system.",
      built: "A Next.js site deployed on Cloudflare via OpenNext. The enquiry form adapts to towing or travel and builds a WhatsApp message from the details entered.",
      works: ["Enquiry flow", "Towing vs travel fields", "WhatsApp message"], prototype: [],
      challenges: ["Making one form serve two very different enquiry types.", "Keeping the generated message clear and complete.", "Deploying Next.js on Cloudflare with OpenNext."],
      lessons: ["A small, well-shaped flow can be more useful than a full booking system.", "Deployment choices are part of the product, not an afterthought."]
    }
  },
  {
    id: "moog", index: "03", name: "Moog 1.0", status: "Built", statusLabel: "Built",
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL"],
    outcome: "Temporary text-sharing app with expiring links.",
    bullets: ["Creates share links with configurable expiration.", "Optional password, view-once, revocation, rate limiting.", "Prisma + Postgres, storing token digests instead of raw tokens."],
    live: MOOG_LIVE, source: "https://github.com/addulasaikiran-ops/Moog-1.0",
    caseStudy: {
      problem: "Sometimes text only needs to exist for a short time — and the link that shares it should stop working when it should.",
      built: "A temporary text-sharing app. Users create share links with configurable expiration, plus optional password, view-once, revocation, and rate limiting. Prisma and Postgres store token digests instead of raw tokens.",
      works: ["Expiring links", "Password & view-once", "Revocation", "Rate limiting"], prototype: [],
      challenges: ["Designing expiration and view-once so the rules are predictable.", "Handling secrets safely by storing digests, not raw tokens.", "Making revocation immediate and understandable."],
      lessons: ["Security details belong in the data model, not only in the UI.", "Constraints — expiry, views, revocation — are the feature."]
    }
  }
];