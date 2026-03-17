import Link from "next/link";
import { CATEGORIES } from "@/constants/categories";
import { TAGS } from "@/constants/tags";
import { toSlug } from "@/utils/slug";

const cardClassName = "bg-white dark:bg-zinc-800 rounded-lg p-6 shadow-sm border border-zinc-200 dark:border-zinc-700";

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      {/* About Section */}
      <div className={cardClassName}>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">About DevPulse</h3>
        <p className="text-zinc-600 dark:text-zinc-300 text-sm">
          DevPulse is a technology blog platform dedicated to sharing knowledge about web development, programming, and software engineering.
        </p>
      </div>

      {/* Categories Section */}
      <div className={cardClassName}>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Categories</h3>
        <ul className="space-y-2">
          {CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                href={`/categories/${toSlug(category)}`}
                className="text-zinc-600 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 text-sm"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Tags Section */}
      <div className={cardClassName}>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-3">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${toSlug(tag)}`}
              className="px-3 py-1 text-xs bg-zinc-100 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-400"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 shadow-sm text-white">
        <h3 className="text-lg font-semibold mb-2">Subscribe to Newsletter</h3>
        <p className="text-sm opacity-90 mb-4">
          Get the latest articles delivered to your inbox.
        </p>
        <input
          type="email"
          placeholder="Your email"
          className="w-full px-4 py-2 rounded-lg text-zinc-900 text-sm mb-3"
        />
        <button className="w-full bg-white text-blue-600 font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors">
          Subscribe
        </button>
      </div>
    </aside>
  );
}