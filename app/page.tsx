"use client";

import { useState } from "react";
import Link from "next/link";
import { tools, articles, categories, dailyNews } from "@/data/tools";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchModal, SearchButton } from "@/components/SearchModal";

type TabType = "featured" | "latest" | "categories";

export default function HomePage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("featured");

  // 筛选数据
  const featuredTools = tools.filter((tool) => tool.featured);
  const latestTools = [...tools]
    .sort((a, b) => new Date(b.added_date).getTime() - new Date(a.added_date).getTime())
    .slice(0, 12);

  // 结构化数据 - JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AI工具箱",
    description: "深度测评、实战教程、真实对比。帮你找到真正能提升效率的AI工具。",
    url: "https://www.autoclaw321.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.autoclaw321.com/tools?search={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const tabs = [
    { id: "featured", label: "热门推荐", icon: "🔥", description: "编辑精选优质工具" },
    { id: "latest", label: "最新收录", icon: "✨", description: "最新上线的AI工具" },
    { id: "categories", label: "分类浏览", icon: "📂", description: "按用途快速查找" },
  ] as const;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigation */}
      <nav className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🧰</span>
            <span className="font-bold text-xl text-gray-900 dark:text-white">AI工具箱</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition">
              首页
            </Link>
            <Link
              href="/articles"
              className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition"
            >
              文章
            </Link>
            <Link
              href="/tools"
              className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition"
            >
              分类
            </Link>
            <Link
              href="/about"
              className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition"
            >
              关于
            </Link>
          </div>
          <div className="flex items-center space-x-2">
            <SearchButton onClick={() => setIsSearchOpen(true)} />
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-primary-50 dark:from-gray-800 to-transparent">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-purple-600">
            发现最好用的
            <br className="hidden sm:block" />
            <span className="text-primary-600">AI工具</span>与技巧
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            深度测评、实战教程、真实对比。
            <br className="hidden sm:block" />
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
              className="px-8 py-3 border-2 border-primary-600 text-primary-600 dark:text-primary-400 rounded-full font-medium hover:bg-primary-50 dark:hover:bg-gray-800 transition"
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
            ⚡ 持续更新中 · 已收录 <span className="font-bold text-2xl">{tools.length}+</span> AI工具 ·{" "}
            <span className="font-bold text-2xl">{articles.length}+</span> 篇教程文章
          </p>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-primary-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <div className="text-left">
                  <div className="font-bold">{tab.label}</div>
                  <div className="text-xs opacity-75 hidden sm:block">{tab.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Tab: Featured Tools */}
          {activeTab === "featured" && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">🔥 热门推荐</h2>
                <p className="text-gray-600 dark:text-gray-400">编辑精选的优质AI工具，闭眼入不踩雷</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          )}

          {/* Tab: Latest Tools */}
          {activeTab === "latest" && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">✨ 最新收录</h2>
                <p className="text-gray-600 dark:text-gray-400"> freshly added AI tools and platforms</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {latestTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          )}

          {/* Tab: Categories */}
          {activeTab === "categories" && (
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">📂 全部分类</h2>
                <p className="text-gray-600 dark:text-gray-400">按用途快速找到你需要的AI工具</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    href={`/tools?category=${category.id}`}
                    className="group p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-lg transition-all duration-200"
                  >
                    <div className={`text-4xl mb-4 ${category.color.split(" ")[0]}`}>{category.icon}</div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{category.description}</p>
                    <div className="text-primary-600 dark:text-primary-400 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                      查看 →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Daily AI News Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">每日AI快讯</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">最新AI行业动态和热点新闻</p>
            </div>
            <Link
              href="/daily-news"
              className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 hidden sm:block"
            >
              查看全部 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dailyNews.slice(0, 8).map((news) => (
              <article
                key={news.id}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow group"
              >
                {news.imageUrl && (
                  <div className="relative h-40 bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <img
                      src={news.imageUrl}
                      alt={news.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>{news.source}</span>
                    <span>·</span>
                    <span>{news.publishedAt}</span>
                  </div>

                  <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition text-gray-900 dark:text-white">
                    {news.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                    {news.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {news.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section id="articles" className="py-16 px-4 bg-gray-50 dark:bg-gray-800 transition-colors">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">最新文章</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">更新于 2026年3月22日</p>
            </div>
            <Link
              href="/articles"
              className="text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 hidden sm:block"
            >
              查看全部 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(0, 9).map((article) => (
              <article
                key={article.id}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{article.icon}</span>
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-400">{article.date}</span>
                  </div>

                  <h3 className="text-lg font-bold mb-2 line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer text-gray-900 dark:text-white">
                    {article.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

                  <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium text-sm hover:translate-x-1 transition-transform">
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
      <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12 px-4">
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
              <Link href="/" className="hover:text-white transition">
                首页
              </Link>
              <Link href="/articles" className="hover:text-white transition">
                文章
              </Link>
              <Link href="/tools" className="hover:text-white transition">
                分类
              </Link>
              <Link href="/about" className="hover:text-white transition">
                关于
              </Link>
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

// Tool Card Component
function ToolCard({ tool }: { tool: (typeof tools)[0] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group">
      {/* Tool Image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
        {tool.image ? (
          <img
            src={tool.image}
            alt={`${tool.name} logo`}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">{tool.icon}</div>
        )}
        {/* Pricing Badge */}
        <div className="absolute top-3 right-3">
          <PricingBadge pricing={tool.pricing} />
        </div>
        {/* Rating Badge */}
        {tool.rating && (
          <div className="absolute top-3 left-3 bg-white dark:bg-gray-900 px-2 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <span>⭐</span>
            <span>{tool.rating}</span>
          </div>
        )}
      </div>

      {/* Tool Info */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition text-gray-900 dark:text-white">
          {tool.name}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{tool.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <span>{tool.reviews} 条评价</span>
          <span>收录于 {tool.added_date}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={tool.affiliate_url || tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-primary-600 text-white text-center rounded-lg font-medium hover:bg-primary-700 transition"
          >
            立即试用 →
          </a>
          <Link
            href={`/tools/${tool.id}`}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:border-primary-500 dark:hover:border-primary-500 transition"
            title="查看详情"
          >
            详情
          </Link>
        </div>
      </div>
    </div>
  );
}

function PricingBadge({ pricing }: { pricing: string }) {
  const config: Record<string, { label: string; color: string }> = {
    free: { label: "免费", color: "bg-green-500" },
    freemium: { label: "部分免费", color: "bg-blue-500" },
    paid: { label: "付费", color: "bg-orange-500" },
    enterprise: { label: "企业版", color: "bg-purple-500" },
  };

  const { label, color } = config[pricing] || { label: pricing, color: "bg-gray-500" };

  return (
    <span className={`${color} text-white text-xs px-2 py-1 rounded-full font-medium`}>{label}</span>
  );
}
