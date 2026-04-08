import { dailyNews } from "@/data/news";
import Link from "next/link";

export const metadata = {
  title: "每日AI快讯 - AI工具箱",
  description: "每日AI行业最新动态、热点新闻和产品发布",
};

export default function DailyNewsPage() {
  const sortedNews = [...dailyNews].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Link href="/" className="hover:text-primary-600 dark:hover:text-primary-400">
              首页
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white">每日AI快讯</span>
          </nav>
          <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">每日AI快讯</h1>
          <p className="text-gray-600 dark:text-gray-400">最新AI行业动态和热点新闻</p>
        </div>
      </div>

      {/* News List */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {sortedNews.map((news, index) => (
            <article
              key={news.id}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row">
                {news.imageUrl && (
                  <div className="md:w-1/3 h-48 md:h-auto bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <img
                      src={news.imageUrl}
                      alt={news.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 p-6">
                  <div className="flex items-center gap-2 mb-3 text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-primary-600 dark:text-primary-400">
                      {news.source}
                    </span>
                    <span>·</span>
                    <time>{news.publishedAt}</time>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition">
                    <a href={news.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {news.title}
                    </a>
                  </h2>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {news.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex flex-wrap gap-2">
                      {news.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-sm bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={news.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto text-primary-600 dark:text-primary-400 font-medium hover:underline"
                    >
                      阅读原文 →
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {sortedNews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">暂无资讯内容</p>
          </div>
        )}
      </div>

      {/* Back to Home */}
      <div className="max-w-6xl mx-auto px-4 py-8 border-t">
        <Link
          href="/"
          className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700"
        >
          ← 返回首页
        </Link>
      </div>
    </div>
  );
}
