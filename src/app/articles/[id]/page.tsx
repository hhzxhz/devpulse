import { notFound } from "next/navigation";
import type { Article } from "@/types/article";
import { getArticleById } from "@/data/articles";
import { formatDate } from "@/utils/date";

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const article = getArticleById(parseInt(id));

  if (!article) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <article className="bg-white dark:bg-zinc-800 rounded-lg p-8 shadow-sm border border-zinc-200 dark:border-zinc-700">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
          {article.title}
        </h1>
        <div className="flex items-center text-sm text-zinc-500 dark:text-zinc-400 mb-6">
          <span>{formatDate(article.date)}</span>
          <span className="mx-2">•</span>
          <span>By {article.author}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-sm bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-zinc-700 dark:text-zinc-300">{article.content}</p>
        </div>
      </article>
    </main>
  );
}