export const TAGS = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "CSS",
  "Node.js",
  "API",
  "Testing",
  "Design",
  "JavaScript",
  "Programming",
] as const;

export type Tag = (typeof TAGS)[number];