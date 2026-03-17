import type { Article } from "@/types/article";
import { articles } from "@/data/articles";
import ArticleCard from "./ArticleCard";

interface ArticleListProps {
  articles?: Article[];
  limit?: number;
}

export default function ArticleList({ articles: propArticles, limit }: ArticleListProps) {
  const displayArticles = propArticles || articles;
  const articlesToDisplay = limit ? displayArticles.slice(0, limit) : displayArticles;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Latest Articles</h2>
      <div className="space-y-4">
        {articlesToDisplay.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}