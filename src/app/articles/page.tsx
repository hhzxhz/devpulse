import ArticleList from "@/components/ArticleList";

export default function ArticlesPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">All Articles</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          Browse all articles on DevPulse
        </p>
      </div>
      <ArticleList />
    </main>
  );
}