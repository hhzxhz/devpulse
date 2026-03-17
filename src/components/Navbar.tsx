import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-zinc-900 dark:text-white">
              DevPulse
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white">
              Home
            </Link>
            <Link href="/articles" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white">
              Articles
            </Link>
            <Link href="/about" className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}