import { notFound } from "next/navigation";
import type { Article } from "@/types/article";
import { articles } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";
import { CATEGORIES } from "@/constants/categories";
import { toSlug } from "@/utils/slug";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  // Find matching category by comparing slugified names
  const category = CATEGORIES.find((cat) => toSlug(cat) === slug);

  // Check if category exists
  if (!category) {
    notFound();
  }

  // Filter articles by category (compare slugified tag names)
  const filteredArticles = articles.filter((article) =>
    article.tags.some((tag) => toSlug(tag) === slug)
  );

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
          Category: {category}
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          {filteredArticles.length} article{filteredArticles.length !== 1 ? "s" : ""} found
        </p>
      </div>

      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <p className="text-zinc-600 dark:text-zinc-300">
          No articles found in this category.
        </p>
      )}
    </main>
  );
}
