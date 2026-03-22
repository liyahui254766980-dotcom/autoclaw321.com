import Link from "next/link";
import { articles } from "@/data/articles";

export const metadata = {
  title: "文章 - AI工具箱",
  description: "AI工具评测、使用技巧、行业分析文章",
};

export default function ArticlesPage() {
  const featuredArticles = articles.filter((a) => a.featured);
  const regularArticles = articles.filter((a) => !a.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span>/</span>
            <span className="text-gray-900">文章</span>
          </nav>
          <h1 className="text-4xl font-bold mb-2">文章</h1>
          <p className="text-gray-600">深度测评、实战教程、真实对比</p>
        </div>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-yellow-400 mr-2">⭐</span>
            精选推荐
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArticles.slice(0, 4).map((article) => (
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
                  <h2 className="text-xl font-bold mb-2 hover:text-primary-600 cursor-pointer">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{article.reading_time} 分钟阅读</span>
                    <Link
                      href={`/articles/${article.id}`}
                      className="text-primary-600 font-medium hover:translate-x-1 transition-transform inline-flex items-center"
                    >
                      阅读全文 →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">全部文章</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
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

                <h3 className="text-lg font-bold mb-2 hover:text-primary-600 cursor-pointer">
                  {article.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{article.reading_time} 分钟</span>
                  <Link
                    href={`/articles/${article.id}`}
                    className="text-primary-600 font-medium hover:translate-x-1 transition-transform inline-flex items-center"
                  >
                    阅读 →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
