import type { Article } from "@/types/article";

export const articles: Article[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 14 App Router",
    excerpt: "Learn how to use the App Router in Next.js 14 to build modern React applications.",
    content: "This is the full content of the article about Next.js 14 App Router...",
    date: "2024-01-15",
    author: "John Doe",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "A comprehensive guide to building beautiful UIs with Tailwind CSS.",
    content: "This is the full content of the article about Tailwind CSS...",
    date: "2024-01-10",
    author: "Jane Smith",
    tags: ["Tailwind CSS", "CSS", "Design"],
  },
  {
    id: 3,
    title: "TypeScript Best Practices",
    excerpt: "Improve your TypeScript code with these best practices and patterns.",
    content: "This is the full content of the article about TypeScript Best Practices...",
    date: "2024-01-05",
    author: "Mike Johnson",
    tags: ["TypeScript", "JavaScript", "Programming"],
  },
];

export function getArticleById(id: number): Article | undefined {
  return articles.find((article) => article.id === id);
}