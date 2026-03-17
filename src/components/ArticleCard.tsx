import React from 'react'
import Link from "next/link";
import type { Article } from "@/types/article";
import { formatDate } from "@/utils/date";

interface ArticleCardProps {
  article: Article;
}

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-white dark:bg-zinc-800 rounded-lg p-6 shadow-sm border border-zinc-200 dark:border-zinc-700 hover:shadow-md transition-shadow">
      <Link href={`/articles/${article.id}`}>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400">
          {article.title}
        </h3>
      </Link>
      <p className="text-zinc-600 dark:text-zinc-300 mb-3">{article.excerpt}</p>
      <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
        <span>{formatDate(article.date)}</span>
        <span>By {article.author}</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default React.memo(ArticleCard);