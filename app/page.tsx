import Link from "next/link";
import { tools } from "@/data/tools";
import { articles } from "@/data/articles";

export default function HomePage() {
  const categories = [
    { id: "writing", name: "AI写作", icon: "✍️", description: "写作、翻译、润色" },
    { id: "coding", name: "AI编程", icon: "💻", description: "代码生成、调试" },
    { id: "design", name: "AI设计", icon: "🎨", description: "图像、UI、视频" },
    { id: "productivity", name: "AI效率", icon: "⚡", description: "自动化、工作流" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🧰</span>
            <span className="font-bold text-xl">AI工具箱</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-primary-600 transition">首页</Link>
            <Link href="/articles" className="hover:text-primary-600 transition">文章</Link>
            <Link href="/tools" className="hover:text-primary-600 transition">分类</Link>
            <Link href="/about" className="hover:text-primary-600 transition">关于</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-primary-50 to-transparent">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-purple-600">
            发现最好用的<br className="hidden sm:block" />
            <span className="text-primary-600">AI工具</span>与技巧
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            深度测评、实战教程、真实对比。<br className="hidden sm:block" />
            帮你找到真正能提升效率的AI工具，而不是下一个吃灰的收藏品。
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/articles"
              className="px-8 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700 transition shadow-lg"
            >
              浏览文章 →
            </Link>
            <Link
              href="/tools"
              className="px-8 py-3 border-2 border-primary-600 text-primary-600 rounded-full font-medium hover:bg-primary-50 transition"
            >
              按分类查看
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-8 bg-primary-600 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg">
            ⚡ 持续更新中 · 已收录 <span className="font-bold text-2xl">{tools.length}+</span> AI工具
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">工具分类</h2>
          <p className="text-gray-600 mb-8">按用途快速找到你需要的AI工具</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/tools?category=${category.id}`}
                className="group p-6 bg-white border border-gray-200 rounded-xl hover:border-primary-500 hover:shadow-lg transition-all duration-200"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm">{category.description}</p>
                <div className="mt-4 text-primary-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                  查看 →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section id="articles" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">最新文章</h2>
              <p className="text-gray-600 mt-1">更新于 2026年3月22日</p>
            </div>
            <Link
              href="/articles"
              className="text-primary-600 font-medium hover:text-primary-700 hidden sm:block"
            >
              查看全部 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(0, 9).map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{article.icon}</span>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-400">{article.date}</span>
                  </div>

                  <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-primary-600 cursor-pointer">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center text-primary-600 font-medium text-sm hover:translate-x-1 transition-transform">
                    阅读全文 →
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/articles"
              className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700 transition"
            >
              查看全部文章
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">不想错过新工具推荐？</h2>
          <p className="mb-8 opacity-90">
            每周精选 3-5 个真正好用的 AI 工具，直达你的邮箱。不发垃圾邮件，随时退订。
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-gray-100 transition whitespace-nowrap"
            >
              订阅更新
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">🧰</span>
                <span className="font-bold text-xl text-white">AI工具箱</span>
              </div>
              <p className="text-sm opacity-75">© 2026 AI工具箱. 保留所有权利.</p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/" className="hover:text-white transition">首页</Link>
              <Link href="/articles" className="hover:text-white transition">文章</Link>
              <Link href="/tools" className="hover:text-white transition">分类</Link>
              <Link href="/about" className="hover:text-white transition">关于</Link>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm opacity-75">
            <p className="mb-2">
              本网站包含 affiliate 链接。如果您通过这些链接购买，我们可能会获得佣金，但这不会影响您的价格。
            </p>
            <p> Powered by Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
