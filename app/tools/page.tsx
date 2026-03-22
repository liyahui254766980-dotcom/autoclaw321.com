import { tools, categories } from "@/data/tools";
import Link from "next/link";

export const metadata = {
  title: "工具分类 - AI工具箱",
  description: "按用途分类浏览AI工具，快速找到适合你的工具",
};

export default function ToolsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const selectedCategory = searchParams.category || "all";
  
  const filteredTools = selectedCategory === "all"
    ? tools
    : tools.filter((tool) => tool.category === selectedCategory);

  const featuredTools = filteredTools.filter((t) => t.featured);
  const regularTools = filteredTools.filter((t) => !t.featured);

  const getCategoryName = (id: string) => {
    const cat = categories.find((c) => c.id === id);
    return cat?.name || id;
  };

  const getCategoryIcon = (id: string) => {
    const cat = categories.find((c) => c.id === id);
    return cat?.icon || "🔧";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span>/</span>
            <span className="text-gray-900">工具分类</span>
          </nav>
          <h1 className="text-4xl font-bold mb-2">工具分类</h1>
          <p className="text-gray-600">按用途快速找到你需要的AI工具</p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/tools"
            className={`px-4 py-2 rounded-full font-medium transition ${
              selectedCategory === "all"
                ? "bg-primary-600 text-white"
                : "bg-white border border-gray-300 hover:border-primary-500"
            }`}
          >
            全部 ({tools.length})
          </Link>
          {categories.map((category) => {
            const count = tools.filter((t) => t.category === category.id).length;
            return (
              <Link
                key={category.id}
                href={`/tools?category=${category.id}`}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === category.id
                    ? "bg-primary-600 text-white"
                    : "bg-white border border-gray-300 hover:border-primary-500"
                }`}
              >
                {category.icon} {category.name} ({count})
              </Link>
            );
          })}
        </div>
      </div>

      {/* Featured Tools */}
      {featuredTools.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <span className="text-yellow-400 mr-2">⭐</span>
            精选推荐
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* All Tools */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">
          {selectedCategory === "all" ? "所有工具" : getCategoryName(selectedCategory)}
          <span className="text-lg font-normal text-gray-500 ml-2">({filteredTools.length}个工具)</span>
        </h2>
        
        {regularTools.length === 0 && featuredTools.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">暂无该分类下的工具</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ToolCard({ tool }: { tool: any }) {
  const pricingLabels = {
    free: "免费",
    freemium: "免费增值",
    paid: "付费",
    enterprise: "企业版",
  };

  const pricingColors = {
    free: "bg-green-100 text-green-800",
    freemium: "bg-blue-100 text-blue-800",
    paid: "bg-yellow-100 text-yellow-800",
    enterprise: "bg-purple-100 text-purple-800",
  };

  const affiliateLink = tool.affiliate_url || tool.url;

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-200 overflow-hidden group">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{tool.icon}</span>
            <div>
              <h3 className="font-bold text-lg group-hover:text-primary-600 transition">
                {tool.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-1 rounded ${pricingColors[tool.pricing]}`}>
                  {pricingLabels[tool.pricing]}
                </span>
                {tool.rating && (
                  <span className="text-xs text-yellow-600 flex items-center">
                    ★ {tool.rating}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {tool.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.tags.slice(0, 3).map((tag: string) => (
            <span
              key={tag}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span>{tool.reviews} 条评价</span>
          <span>收录于 {tool.added_date}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-primary-600 text-white text-center rounded-lg font-medium hover:bg-primary-700 transition"
          >
            立即试用 →
          </a>
          <Link
            href={`/tools/${tool.id}`}
            className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:border-primary-500 transition"
            title="查看详情"
          >
            详情
          </Link>
        </div>
      </div>
    </div>
  );
}
