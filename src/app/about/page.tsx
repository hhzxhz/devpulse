export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white dark:bg-zinc-800 rounded-lg p-8 shadow-sm border border-zinc-200 dark:border-zinc-700">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
          About DevPulse
        </h1>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-zinc-700 dark:text-zinc-300 mb-4">
            DevPulse is a technology blog platform dedicated to sharing knowledge about web development, programming, and software engineering.
          </p>
          <p className="text-zinc-700 dark:text-zinc-300 mb-4">
            Our mission is to provide high-quality, up-to-date content that helps developers of all skill levels improve their craft and stay current with the latest technologies and best practices.
          </p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mt-6 mb-3">
            What We Cover
          </h2>
          <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-2">
            <li>Frontend development (React, Vue, Angular)</li>
            <li>Backend development (Node.js, Python, Go)</li>
            <li>DevOps and cloud technologies</li>
            <li>Software architecture and design patterns</li>
            <li>Testing and quality assurance</li>
            <li>Performance optimization</li>
          </ul>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white mt-6 mb-3">
            Our Team
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 mb-4">
            DevPulse is run by a team of experienced developers who are passionate about sharing knowledge and helping others grow in their careers.
          </p>
        </div>
      </div>
    </main>
  );
}