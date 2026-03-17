export const CATEGORIES = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "CSS",
  "DevOps",
] as const;

export type Category = (typeof CATEGORIES)[number];