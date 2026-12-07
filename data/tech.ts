export type Tech = { name: string; abbr: string; tier: "Building with" | "Learning"; projects: string[]; usedIn: string[]; role: string };
export const TECHS: Tech[] = [
  { name: "Next.js", abbr: "N", tier: "Building with", projects: ["sportslink", "sriram-travels", "moog"], usedIn: ["SportsLink", "Sriram Travels", "Moog"], role: "Frontend + routing, App Router" },
  { name: "React", abbr: "R", tier: "Building with", projects: ["sportslink", "moog"], usedIn: ["SportsLink", "Moog"], role: "UI components + interactive views" },
  { name: "TypeScript", abbr: "TS", tier: "Building with", projects: ["moog"], usedIn: ["Moog"], role: "Type-safe frontend + API routes" },
  { name: "JavaScript", abbr: "JS", tier: "Building with", projects: ["sportslink"], usedIn: ["SportsLink"], role: "Frontend workflows + interactions" },
  { name: "Java", abbr: "J", tier: "Building with", projects: ["sportslink"], usedIn: ["SportsLink"], role: "Service code for Spring Boot APIs" },
  { name: "Spring Boot", abbr: "SB", tier: "Building with", projects: ["sportslink"], usedIn: ["SportsLink"], role: "REST APIs for profiles, posts, follows, conversations (29 ops)" },
  { name: "REST APIs", abbr: "API", tier: "Building with", projects: ["sportslink"], usedIn: ["SportsLink"], role: "Profiles, posts, follows, conversations" },
  { name: "PostgreSQL", abbr: "PG", tier: "Building with", projects: ["sportslink", "moog"], usedIn: ["SportsLink", "Moog"], role: "Primary data store" },
  { name: "Supabase", abbr: "S", tier: "Building with", projects: ["sportslink"], usedIn: ["SportsLink"], role: "Auth + Postgres for profiles" },
  { name: "Prisma", abbr: "P", tier: "Building with", projects: ["moog"], usedIn: ["Moog"], role: "DB access for Moog shares, token digests" },
  { name: "HTML", abbr: "H", tier: "Building with", projects: [], usedIn: ["General"], role: "Structure for web pages" },
  { name: "CSS", abbr: "C", tier: "Building with", projects: [], usedIn: ["General"], role: "Layout + styling" },
  { name: "Git", abbr: "G", tier: "Building with", projects: ["sportslink", "sriram-travels", "moog"], usedIn: ["All projects"], role: "Version control" },
  { name: "GitHub", abbr: "GH", tier: "Building with", projects: ["sportslink", "sriram-travels", "moog"], usedIn: ["All projects"], role: "Code hosting + collaboration" },
  { name: "VS Code", abbr: "VS", tier: "Building with", projects: ["sportslink", "sriram-travels", "moog"], usedIn: ["All projects"], role: "Editor for all projects" },
  { name: "Cloudflare", abbr: "CF", tier: "Building with", projects: ["sriram-travels"], usedIn: ["Sriram Travels"], role: "Edge hosting for Sriram Travels" },
  { name: "OpenNext", abbr: "ON", tier: "Building with", projects: ["sriram-travels"], usedIn: ["Sriram Travels"], role: "Edge hosting for Sriram Travels" },
  { name: "Python", abbr: "Py", tier: "Building with", projects: [], usedIn: ["General"], role: "General toolkit + scripting" },
  { name: "Kotlin", abbr: "K", tier: "Learning", projects: [], usedIn: [], role: "Learning — not used in shipped projects yet" },
  { name: "Jetpack Compose", abbr: "JC", tier: "Learning", projects: [], usedIn: [], role: "Learning — not used in shipped projects yet" }
];
export const BUILDING = TECHS.filter(t => t.tier === "Building with");
export const LEARNING = TECHS.filter(t => t.tier === "Learning");
export const techByName = (name: string) => TECHS.find(t => t.name === name);
export const BADGE_STYLES: Record<string, {bg:string;fg:string;border?:string}> = {
  "Next.js":{bg:"#000000",fg:"#FFFFFF",border:"#FFFFFF"},React:{bg:"#61DAFB",fg:"#000000"},TypeScript:{bg:"#3178C6",fg:"#FFFFFF"},JavaScript:{bg:"#F7DF1E",fg:"#000000"},Java:{bg:"#ED8B00",fg:"#FFFFFF"},"Spring Boot":{bg:"#6DB33F",fg:"#FFFFFF"},"REST APIs":{bg:"#0E7490",fg:"#FFFFFF"},PostgreSQL:{bg:"#336791",fg:"#FFFFFF"},Supabase:{bg:"#3ECF8E",fg:"#000000"},Prisma:{bg:"#2D3748",fg:"#FFFFFF"},HTML:{bg:"#E34F26",fg:"#FFFFFF"},CSS:{bg:"#1572B6",fg:"#FFFFFF"},Git:{bg:"#F05032",fg:"#FFFFFF"},GitHub:{bg:"#181717",fg:"#FFFFFF",border:"#FFFFFF"},"VS Code":{bg:"#007ACC",fg:"#FFFFFF"},Cloudflare:{bg:"#F48120",fg:"#FFFFFF"},OpenNext:{bg:"#000000",fg:"#FFFFFF",border:"#FFFFFF"},Python:{bg:"#3776AB",fg:"#FFFFFF"},Kotlin:{bg:"#7F52FF",fg:"#FFFFFF"},"Jetpack Compose":{bg:"#4285F4",fg:"#FFFFFF"}
};